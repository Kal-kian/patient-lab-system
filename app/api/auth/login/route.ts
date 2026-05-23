import { NextRequest, NextResponse } from 'next/server';
import { findUserByEmail, findUserByPhone, findUserByPatientId, getAllUsers } from '@/lib/userStore';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: corsHeaders });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { identifier, password } = body;
    
    // Support both 'identifier' and 'email' field names
    const loginIdentifier = identifier || body.email;

    console.log("🔐 Login attempt:", loginIdentifier);

    if (!loginIdentifier || !password) {
      return NextResponse.json(
        { error: 'Email/Phone/ID and password are required' },
        { status: 400, headers: corsHeaders }
      );
    }

    // Try to find user by email
    let user = findUserByEmail(loginIdentifier);
    
    // If not found by email, try by phone
    if (!user) {
      user = findUserByPhone(loginIdentifier);
    }
    
    // If still not found, try by patient ID (P0001, etc.)
    if (!user) {
      user = findUserByPatientId(loginIdentifier);
    }

    // If user not found
    if (!user) {
      console.log("❌ User not found for:", loginIdentifier);
      return NextResponse.json(
        { error: 'Invalid email/phone/ID or password' },
        { status: 401, headers: corsHeaders }
      );
    }

    // Verify password
    if (user.password !== password) {
      console.log("❌ Invalid password for:", loginIdentifier);
      return NextResponse.json(
        { error: 'Invalid email/phone/ID or password' },
        { status: 401, headers: corsHeaders }
      );
    }

    console.log("✅ Login successful:", user.id, "Role:", user.role);

    return NextResponse.json({
      success: true,
      data: {
        token: 'token-' + user.id + '-' + Date.now(),
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          phone: user.phone
        }
      }
    }, { headers: corsHeaders });

  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: corsHeaders }
    );
  }
}