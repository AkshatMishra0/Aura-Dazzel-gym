import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !body.name || !body.phone) {
    return NextResponse.json({ ok: false, message: "Invalid payload" }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
