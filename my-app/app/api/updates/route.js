import { NextResponse } from "next/server";
import { db } from "../../../lib/db.js";

// GET all updates, newest first
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT id, title, message FROM updates ORDER BY id DESC"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json([], { status: 500 });
  }
}

// POST a new update
export async function POST(req) {
  try {
    const { title, message } = await req.json();

    if (!title || !message) {
      return NextResponse.json(
        { error: "Title and message are required" },
        { status: 400 }
      );
    }

    await db.query(
      "INSERT INTO updates (title, message) VALUES (?, ?)",
      [title, message]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Insert failed" },
      { status: 500 }
    );
  }
}
