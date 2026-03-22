import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

// Role hierarchy (higher number = more access)
const ROLE_HIERARCHY = {
  admin: 3,
  manager: 2,
  user: 1,
};

// Route permissions configuration
const ROUTE_PERMISSIONS = {
  "/admin": ["admin"],
  "/manager": ["admin", "manager"],
  "/dashboard": ["admin", "manager", "user"],
};

// Public routes that don't require authentication
const PUBLIC_ROUTES = ["/login", "/register", "/forgot-password", "/api/auth"];

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // 1️⃣ Check if route is public
  if (PUBLIC_ROUTES.some(route => pathname.startsWith(route))) {
    return NextResponse.next();
  }
  
  // 2️⃣ Get and validate token
  const token = request.cookies.get("token")?.value;
  
  if (!token) {
    return redirectToLogin(request);
  }
  
  try {
    // 3️⃣ Verify JWT
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    console.log(payload)
    
    // 4️⃣ Check token expiration
    if (payload.exp && payload.exp < Date.now() / 1000) {
      return clearTokenAndRedirect(request);
    }
    
    // 5️⃣ Role-based access control
    const hasAccess = checkRouteAccess(pathname, payload.userRole);
    
    if (!hasAccess) {
      return NextResponse.redirect(new URL("/unauthorized", request.url));
    }
    
    // 6️⃣ Add user context to headers
    const response = NextResponse.next();
    response.headers.set("X-User-Id", payload.userId);
    response.headers.set("X-User-Role", payload.userRole);
    response.headers.set("X-User-Email", payload.email);
    
    // 7️⃣ Refresh token if needed (optional)
    if (shouldRefreshToken(payload)) {
      const newToken = await refreshToken(payload);
      response.cookies.set("token", newToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60, // 7 days
        path: "/",
      });
    }
    
    return response;
    
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    return clearTokenAndRedirect(request);
  }
}

// Helper: Check route access based on role
function checkRouteAccess(pathname, userRole) {
  const userRoleLevel = ROLE_HIERARCHY[userRole] || 0;
  
  // Find matching route pattern
  const matchedRoute = Object.keys(ROUTE_PERMISSIONS).find(route => 
    pathname.startsWith(route)
  );
  
  if (!matchedRoute) {
    // If route not configured, allow access (or deny based on your policy)
    return true;
  }
  
  const allowedRoles = ROUTE_PERMISSIONS[matchedRoute];
  return allowedRoles.includes(userRole);
}

// Helper: Redirect to login with return URL
function redirectToLogin(request) {
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("from", request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

// Helper: Clear invalid token and redirect
function clearTokenAndRedirect(request) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.delete("token");
  return response;
}

// Helper: Check if token needs refresh (e.g., within 24 hours of expiration)
function shouldRefreshToken(payload) {
  if (!payload.exp) return false;
  const timeUntilExpiry = payload.exp - Date.now() / 1000;
  return timeUntilExpiry < 24 * 60 * 60; // Refresh if expires in less than 24h
}

// Helper: Refresh token (implement based on your auth system)
async function refreshToken(oldPayload) {
  // Implement your token refresh logic here
  // This is a placeholder - integrate with your auth provider
  const newPayload = { ...oldPayload };
  newPayload.exp = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60;
  
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  const { SignJWT } = await import("jose");
  
  return new SignJWT(newPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);
}

// Middleware configuration
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public|api/webhook).*)",
  ],
};