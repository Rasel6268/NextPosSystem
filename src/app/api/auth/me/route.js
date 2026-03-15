import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
const jwt = require('jsonwebtoken') 

export async function GET() {
  const storeToken = await cookies();
  const token = storeToken.get("token")?.value;
  if (!token) {
     return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }
  const decoded = jwt.verify(token,process.env.JWT_SECRET)
  
  if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }
    await connectDB();
    const user = await User.findById(decoded.userId).select('-password');
  return NextResponse.json(user);
}
