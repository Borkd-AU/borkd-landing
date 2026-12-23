const resendDelay = 60_000;
const retryDelay = 30_000;
const windowLength = 600_000;

type Step = "number" | "code" | "verified" | "deleted" | "started" | "venue" | "uncertain";
type Notice = "format" | "refused" | "offline" | "busy" | "ended";
type View = {
  step: Step;
  phone: string;
  code: string;
  pending?: "send" | "verify" | "delete";
  notice?: Notice;
  resendError?: boolean;
  resendReady?: boolean;
  eligible?: boolean;
  retryReady?: boolean;
  focus?: "phone" | "code" | "notice" | "result" | "working" | "resent";
};

export const empty: View = { step: "number", phone: "", code: "" };

async function post(url: string, body: object | undefined, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body), credentials: "omit", redirect: "error",
    cache: "no-store", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(30_000),
  });
  return { status: response.status, data: await response.json().catch(() => null) };
}

// One instance per mounted page. Only the view is sent to React.
export class DeletionFlow {
  private view = empty;
  private generation = 0;
  private token = "";
  private inFlight?: Promise<unknown>;
  private until = 0;
  private retryAt = 0;
  private resendAt = 0;
  private timer?: ReturnType<typeof setTimeout>;
  private url: string;
  private key: string;
  private render: (view: View) => void;

  constructor(url: string, key: string, render: (view: View) => void) {
    this.url = url;
    this.key = key;
    this.render = render;
  }

  private show(changes: Partial<View>) {
    this.view = { ...this.view, focus: undefined, ...changes };
    this.render(this.view);
  }

  private signOut(token: string) {
    if (!token) return;
    void fetch(this.url + "/auth/v1/logout?scope=local", {
      method: "POST", headers: { apikey: this.key, Authorization: "Bearer " + token },
      credentials: "omit", redirect: "error", keepalive: true, referrerPolicy: "no-referrer",
    }).catch(() => {});
  }

  private release() {
    clearTimeout(this.timer);
    const token = this.token;
    // Clear eligibility now, but let an already dispatched delete finish first.
    if (this.inFlight) void this.inFlight.then(() => this.signOut(token));
    else this.signOut(token);
    this.inFlight = undefined;
    this.token = "";
    this.until = this.retryAt = 0;
  }

  reset = (focus = false) => {
    this.generation++;
    this.release();
    this.resendAt = 0;
    this.view = empty;
    this.show({ focus: focus ? "phone" : undefined });
  };

  edit(value: string) {
    if (this.view.pending) return;
    if (this.view.step === "number") this.show({ phone: value, notice: undefined });
    if (this.view.step === "code") this.show({ code: value, notice: undefined });
  }

  async send() {
    const { step, phone, pending } = this.view;
    const resend = step === "code";
    if (pending || (!resend && step !== "number") || !phone.trim() ||
        (resend && Date.now() < this.resendAt)) return;
    const number = phone.replace(/[ -]/g, "").replace(/^(?:04|614)/, "+614");
    if (!/^\+614[0-9]{8}$/.test(number)) {
      this.show({ notice: "format", focus: "phone" });
      return;
    }
    const id = this.generation;
    this.show({ pending: "send", code: "", notice: undefined, resendReady: false });
    const reply = await post("/api/delete-account/send-code", { phone: number }).catch(() => null);
    if (id !== this.generation) return;
    this.resendAt = Date.now() + resendDelay;
    if (reply?.status === 400) {
      this.show({ step: "number", pending: undefined, notice: "format", focus: "phone" });
    } else if (reply?.status === 200 && reply.data?.busy === false) {
      this.show({ step: "code", phone: number, pending: undefined, focus: resend ? "resent" : "result" });
    } else {
      const busy = reply && (reply.status >= 400 || reply.data?.busy === true);
      this.show({ pending: undefined, resendError: resend, notice: busy ? "busy" : "offline", focus: "notice" });
    }
    this.schedule();
  }

  async confirm() {
    const { step, code, phone, pending } = this.view;
    if (step !== "code" || pending || !code.trim()) return;
    const id = this.generation;
    clearTimeout(this.timer);
    this.show({ pending: "verify", resendError: false, notice: undefined, code: "", focus: "working" });
    const reply = await post(this.url + "/auth/v1/verify", {
      phone, type: "sms", token: code.trim(),
    }, { apikey: this.key }).catch(() => null);
    const data = reply?.data;
    const token = reply?.status === 200 && typeof data?.access_token === "string"
      ? data.access_token.trim() : "";
    const now = Date.now();
    const expiry = typeof data?.expires_in === "number" ? now + data.expires_in * 1000 :
      typeof data?.expires_at === "number" ? data.expires_at * 1000 : NaN;
    if (id !== this.generation) {
      this.signOut(token);
      return;
    }
    if (!token || !Number.isFinite(expiry)) {
      this.signOut(token);
      this.show({ pending: undefined, notice: reply ? "refused" : "offline", focus: reply ? "code" : "notice" });
      this.schedule();
      return;
    }
    this.token = token;
    this.until = Math.min(expiry, now + windowLength);
    this.show({ step: "verified", pending: "delete", eligible: true });
    return this.remove();
  }

  // Recompute on return from a background tab as well as at each deadline.
  schedule = () => {
    clearTimeout(this.timer);
    const now = Date.now();
    const { step, pending, resendReady, retryReady } = this.view;
    if (step === "code" && !pending) {
      if (now < this.resendAt) this.timer = setTimeout(this.schedule, this.resendAt - now);
      else if (!resendReady) this.show({ resendReady: true });
      return;
    }
    if (!this.token) return;
    if (now >= this.until) {
      this.release();
      this.show({ eligible: false, retryReady: false });
      return;
    }
    const due = !pending && this.retryAt <= now;
    if (due && step === "started") {
      void this.remove();
      return;
    }
    if (due && !retryReady) this.show({ retryReady: true });
    const next = pending || due ? this.until : Math.min(this.until, this.retryAt);
    this.timer = setTimeout(this.schedule, next - now);
  };

  async retry() {
    if (this.view.step === "uncertain" && !this.view.pending && Date.now() >= this.retryAt)
      await this.remove();
  }

  private async remove() {
    const { step } = this.view;
    const first = step === "verified";
    if (!this.token || Date.now() >= this.until) {
      if (first) {
        this.reset();
        this.show({ notice: "ended", focus: "phone" });
      } else this.schedule();
      return;
    }
    const id = this.generation;
    this.retryAt = Date.now() + retryDelay;
    this.show({ pending: "delete", retryReady: false });
    this.schedule();
    // The server accepts a receipt or an empty body. Web has no receipt.
    const pendingDelete = post(this.url + "/functions/v1/delete-account", undefined, {
      apikey: this.key, Authorization: "Bearer " + this.token,
    }).catch(() => null);
    this.inFlight = pendingDelete;
    const reply = await pendingDelete;
    if (id !== this.generation) return;
    this.inFlight = undefined;

    let next: Step = "uncertain";
    if (reply?.status === 200 && reply.data?.deleted === true) next = "deleted";
    else if (first && reply?.status === 409 &&
      reply.data?.error === "Account deletion requires venue ownership review") next = "venue";
    else if (step === "started" || (reply?.status === 202 && reply.data?.pending === true)) next = "started";

    if (next === "deleted" || next === "venue" || Date.now() >= this.until) this.release();
    this.show({ ...empty, step: next, pending: undefined, eligible: !!this.token,
      focus: step === "started" && next === step ? undefined : "result" });
    this.schedule();
  }
}
