import { NextResponse } from "next/server";
import { db } from "../../../lib/db.js"; 

export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM resources "
    );
    return NextResponse.json(rows);
  } catch (err) {
    console.error(err);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { title, content, category, author } = body;

    if (!title || !content || !category || !author) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const [result] = await db.query(
      "INSERT INTO resources (title, content, category, author) VALUES (?, ?, ?, ?)",
      [title, content, category, author]
    );

    return NextResponse.json({ success: true, id: result.insertId });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create resource" }, { status: 500 });
  }
}
