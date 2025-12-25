// app/api/logout/route.js
import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ message: "Logged out" });
  res.cookies.set("user_id", "", { path: "/", maxAge: 0 });
  return res;
}
