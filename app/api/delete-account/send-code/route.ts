import { send } from "./send";

export const runtime = "nodejs";
export const maxDuration = 10;

export function POST(request: Request) {
  return send(request, process.env);
}

// Next otherwise generates a successful OPTIONS response.
export const OPTIONS = POST;
export const GET = POST;
export const HEAD = POST;
export const PUT = POST;
export const PATCH = POST;
export const DELETE = POST;
