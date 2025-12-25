// app/api/login/route.js
import { NextResponse } from "next/server";
import { db } from "../../../lib/db.js";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    const [accounts] = await db.query(
      "SELECT * FROM accounts WHERE username = ? AND password = ?",
      [username, password]
    );

    if (accounts.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const account = accounts[0];

    const res = NextResponse.json({
      message: "Login successful",
      user: { username: account.username, user_type: account.user_type },
    });

    // Set cookie with username
    res.cookies.set("username", account.username, {
      path: "/",
      httpOnly: true,
      maxAge: 60 * 60 * 24,
    });

    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
