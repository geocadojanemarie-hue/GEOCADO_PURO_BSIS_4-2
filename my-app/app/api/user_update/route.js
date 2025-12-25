import { NextResponse } from "next/server";
import { db } from "../../../lib/db.js";

export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT id, title, message FROM updates ORDER BY id DESC"
    );
    return NextResponse.json({ alerts: rows }); // must wrap as { alerts: [...] }
  } catch (error) {
    console.error(error); // see exact DB error
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
