import { NextResponse } from "next/server";
import { db } from "../../../lib/db.js";


export async function GET() {
  try {
    const [rows] = await db.query("SELECT id, username, email FROM users");
    return NextResponse.json(rows);
  } catch (err) {
    console.error(err);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { fullname, username, email, password } = await req.json();

    if (!fullname || !username || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check if username already exists
    const [existingUser] = await db.query(
      "SELECT user_id FROM accounts WHERE username = ?",
      [username]
    );

    if (existingUser.length > 0) {
      return NextResponse.json(
        { error: "Username already taken" },
        { status: 400 }
      );
    }

    // Insert into MySQL
    const user_type = "user";
    const [result] = await db.query(
      "INSERT INTO accounts (fullname, username, email, password,user_type) VALUES (?, ?, ?, ?,?)",
      [fullname, username, email, password,user_type]
    );

    return NextResponse.json({
      message: "User registered successfully",
      id: result.insertId,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
