import { RegisterUser } from "@/services/authService";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const result = await RegisterUser(body);

    return NextResponse.json(result);

  } catch (error) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}