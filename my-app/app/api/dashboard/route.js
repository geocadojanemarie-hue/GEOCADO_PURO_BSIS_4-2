import { NextResponse } from "next/server";
import { db } from "../../../lib/db.js";

export async function GET() {
  try {
    const [[{ count: users }]] = await db.query("SELECT COUNT(*) AS count FROM accounts");
    const [[{ count: reports }]] = await db.query("SELECT COUNT(*) AS count FROM reports");
    const [[{ count: resources }]] = await db.query("SELECT COUNT(*) AS count FROM resources");
    const [[{ count: updates }]] = await db.query("SELECT COUNT(*) AS count FROM updates");

    return NextResponse.json({ users, reports, resources, updates });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch counts" }, { status: 500 });
  }
}
