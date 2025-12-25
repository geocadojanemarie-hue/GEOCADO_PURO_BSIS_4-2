import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

// MySQL connection
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "puro_db",
});

// GET reports
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT * FROM reports ORDER BY id DESC"
    );
    return NextResponse.json(rows);
  } catch (err) {
    console.error("GET /api/reports error:", err);
    return NextResponse.json(
      { error: "Failed to fetch reports" },
      { status: 500 }
    );
  }
}

// POST new report
export async function POST(req) {
  try {
    const { username, title, description, location } = await req.json();

    if (
      !username?.trim() ||
      !title?.trim() ||
      !description?.trim() ||
      !location?.trim()
    ) {
      return NextResponse.json(
        { error: "Username, title, description, and location are required" },
        { status: 400 }
      );
    }
    const status = 'Pending';
    const [result] = await db.query(
      "INSERT INTO reports (username, title, description, location,status) VALUES (?, ?, ?, ?,?)",
      [username, title, description, location,status]
    );

    return NextResponse.json(
      {
        id: result.insertId,
        username,
        title,
        description,
        location,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/reports error:", err);
    return NextResponse.json(
      { error: "Failed to create report" },
      { status: 500 }
    );
  }
}
