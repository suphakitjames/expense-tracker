import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export interface AuthUser {
  id: string;
  name: string | null | undefined;
}

export interface AuthResult {
  authenticated: true;
  user: AuthUser;
}

export interface UnauthResult {
  authenticated: false;
  response: NextResponse;
}

/**
 * Authentication middleware
 * Checks if user is authenticated and returns user info
 */
export async function requireAuth(): Promise<AuthResult | UnauthResult> {
  const session = await getServerSession(authOptions);
  
  if (!session || !session.user) {
    return {
      authenticated: false,
      response: NextResponse.json(
        { message: "กรุณาเข้าสู่ระบบ" },
        { status: 401 }
      ),
    };
  }

  return {
    authenticated: true,
    user: {
      id: (session.user as any).id,
      name: session.user.name,
    },
  };
}

/**
 * Error response helper
 */
export function errorResponse(message: string, status: number = 500) {
  return NextResponse.json({ message }, { status });
}

/**
 * Success response helper
 */
export function successResponse(data: any, status: number = 200) {
  return NextResponse.json(data, { status });
}
