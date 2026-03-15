import { LoginUser } from "@/services/authService";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    const result = await LoginUser(email, password);

    if (result.status !== 200) {
      return NextResponse.json(result, { status: result.status });
    }

    const cookieStore = await cookies();

    cookieStore.set("token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json(result.user, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}