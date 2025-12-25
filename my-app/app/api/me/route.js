// app/api/me/route.js
import { NextResponse } from "next/server";
import { db } from "../../../lib/db.js";

export async function GET(req) {
  try {
    const cookie = req.cookies.get("user_id"); // read cookie
    const userId = cookie?.value;

    if (!userId) {
      return NextResponse.json({ error: "Not logged in" }, { status: 401 });
    }

    const [rows] = await db.query("SELECT user_id, username, email, user_type FROM accounts WHERE user_id = ?", [userId]);

    if (rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
