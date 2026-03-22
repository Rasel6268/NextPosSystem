import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request) {
  const token = request.cookies.get("token")?.value;
  
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);

    const { payload } = await jwtVerify(token, secret);

    // ✅ Optional: role check
    if (payload.role !== "manager") {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }

    // ✅ Allow request
    return NextResponse.next();
  } catch (error) {
    // ❌ Invalid token
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/manager/:path*"], // protect all manager routes
};