import { NextRequest, NextResponse } from 'next/server';
import { addUser, findUserByEmail, getNextPatientId } from '@/lib/userStore';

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
    const { name, email, patientId, password, phone, dateOfBirth, address } = body;

    console.log("📝 Registration attempt:", { email, patientId });

    // Validate required fields
    if (!name || !email || !patientId || !password || !phone) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400, headers: corsHeaders }
      );
    }

    // Validate patient ID format
    const patientIdRegex = /^[A-Z]{1,3}[0-9]{3,6}$/i;
    if (!patientIdRegex.test(patientId)) {
      return NextResponse.json(
        { error: 'Invalid Patient ID format' },
        { status: 400, headers: corsHeaders }
      );
    }

    // Check if user already exists
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409, headers: corsHeaders }
      );
    }

    // Create new user (using the hospital's Patient ID)
    const newUser = {
      id: patientId, // Use the hospital's Patient ID, not auto-generated
      name: name,
      email: email,
      password: password,
      role: 'patient',
      phone: phone,
      dateOfBirth: dateOfBirth || '',
      address: address || '',
      status: 'active'
    };

    addUser(newUser);

    console.log("✅ User registered:", newUser.id);

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          role: newUser.role
        }
      }
    }, { status: 201, headers: corsHeaders });

  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: corsHeaders }
    );
  }
}