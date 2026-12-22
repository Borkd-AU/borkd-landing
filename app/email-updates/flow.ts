import { createClient } from "@supabase/supabase-js";

export type EmailUpdatesMode = "confirm" | "unsubscribe";

export type EmailUpdatesStep =
  | "loading"
  | "ready"
  | "confirmed"
  | "off"
  | "invalid"
  | "error";

export interface EmailUpdatesView {
  step: EmailUpdatesStep;
  pending: boolean;
}

const TOKEN_RE = /^[0-9a-f]{64}$/;
const REQUEST_TIMEOUT_MS = 30_000;

export const initialView: EmailUpdatesView = {
  step: "loading",
  pending: false,
};

/**
 * Extracts a 64-character lowercase hex token from a URL fragment (`#token=...`).
 * Returns null if missing, duplicated, or malformed.
 */
export function parseFragmentToken(hash: string): string | null {
  if (!hash) return null;
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!raw) return null;
  const params = new URLSearchParams(raw);
  const values = params.getAll("token");
  if (values.length !== 1) return null;
  const candidate = values[0];
  return TOKEN_RE.test(candidate) ? candidate : null;
}

function createSafeFetch(baseFetch: typeof fetch): typeof fetch {
  return (input, init) => {
    const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
    const signal = init?.signal
      ? AbortSignal.any([init.signal, timeoutSignal])
      : timeoutSignal;
    return baseFetch(input, {
      ...init,
      credentials: "omit",
      redirect: "error",
      cache: "no-store",
      referrerPolicy: "no-referrer",
      signal,
    });
  };
}

/**
 * Client-side state machine for `/email-updates/confirm` and
 * `/email-updates/unsubscribe`.
 *
 * Keeps the raw token only in a private field in memory (never in React view
 * state, URL, DOM, storage, or logs), scrubs the URL fragment immediately on
 * init, and sends a POST RPC only when `submit()` is invoked by a user click.
 */
export class EmailUpdatesFlow {
  private readonly mode: EmailUpdatesMode;
  private readonly url: string;
  private readonly publicKey: string;
  private readonly render: (view: EmailUpdatesView) => void;
  private readonly baseFetch: typeof fetch;
  private view: EmailUpdatesView = initialView;
  private token = "";
  private initialized = false;
  private generation = 0;

  constructor(
    mode: EmailUpdatesMode,
    url: string,
    publicKey: string,
    render: (view: EmailUpdatesView) => void,
    baseFetch: typeof fetch = globalThis.fetch.bind(globalThis),
  ) {
    this.mode = mode;
    this.url = url;
    this.publicKey = publicKey;
    this.render = render;
    this.baseFetch = baseFetch;
  }

  private emit(next: EmailUpdatesView) {
    this.view = next;
    this.render(this.view);
  }

  /**
   * Reads the fragment token once into memory and scrubs the address bar.
   * Idempotent across React StrictMode double-effect mounts.
   */
  init(hash: string, scrubAddressBar: () => void) {
    if (hash) {
      try {
        scrubAddressBar();
      } catch {
        // Never log URL or fragment contents.
      }
    }
    if (this.initialized) {
      this.render(this.view);
      return;
    }
    this.initialized = true;
    const token = parseFragmentToken(hash);
    if (!token) {
      this.token = "";
      this.emit({ step: "invalid", pending: false });
      return;
    }
    this.token = token;
    this.emit({ step: "ready", pending: false });
  }

  /**
   * Clears the in-memory token on page exit so bfcache / navigation leaves
   * nothing behind, and invalidates any in-flight response.
   */
  dispose() {
    this.generation++;
    this.token = "";
    if (this.view.step === "ready" || this.view.step === "error" || this.view.pending) {
      this.emit({ step: "invalid", pending: false });
    }
  }

  /**
   * Invokes the contract Supabase RPC on explicit user button click only.
   */
  async submit() {
    if (this.view.pending) return;
    if (this.view.step !== "ready" && this.view.step !== "error") return;
    const token = this.token;
    if (!token) {
      this.emit({ step: "invalid", pending: false });
      return;
    }
    if (!this.url || !this.publicKey) {
      this.emit({ step: "error", pending: false });
      return;
    }

    const id = this.generation;
    this.emit({ step: this.view.step, pending: true });

    const rpcName =
      this.mode === "confirm"
        ? "confirm_email_updates"
        : "unsubscribe_email_updates";

    try {
      const client = createClient(this.url, this.publicKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
        global: {
          fetch: createSafeFetch(this.baseFetch),
        },
      });
      const { data, error } = await client.rpc(rpcName, { p_token: token });
      if (id !== this.generation) return;
      if (error || !data || typeof data !== "object" || Array.isArray(data)) {
        this.emit({ step: "error", pending: false });
        return;
      }
      const status = (data as { status?: unknown }).status;
      if (this.mode === "confirm") {
        if (status === "confirmed") {
          this.token = "";
          this.emit({ step: "confirmed", pending: false });
          return;
        }
        if (status === "invalid") {
          this.token = "";
          this.emit({ step: "invalid", pending: false });
          return;
        }
      } else if (status === "off") {
        this.token = "";
        this.emit({ step: "off", pending: false });
        return;
      }
      this.emit({ step: "error", pending: false });
    } catch {
      if (id !== this.generation) return;
      // Never log errors, tokens, or response payloads.
      this.emit({ step: "error", pending: false });
    }
  }
}
