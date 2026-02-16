import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const team = String(body?.team ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !team || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const saved = await prisma.contactMessage.create({
      data: { name, email, team, message },
    });

    return NextResponse.json({ ok: true, id: saved.id });
  } catch (err) {
    return NextResponse.json(
      { error: "Server error saving message." },
      { status: 500 }
    );
  }
}
