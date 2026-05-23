import { NextRequest, NextResponse } from 'next/server';

// Doctor data - in production, this would come from a database
const doctors = [
  { 
    id: 'D0001', 
    name: 'Dr. Sarah Anderson', 
    specialty: 'Internal Medicine', 
    experience: '15 years', 
    rating: 4.9,
    patients: 3200,
    education: 'Harvard Medical School',
    availability: ['Mon', 'Wed', 'Fri'],
    avatar: '👩‍⚕️',
    phone: '+251 912 345 670',
    email: 'dr.anderson@alatyon.com',
    location: 'Main Building, Floor 3',
    department: 'Internal Medicine',
    languages: ['English', 'Amharic']
  },
  { 
    id: 'D0002', 
    name: 'Dr. Raj Patel', 
    specialty: 'Cardiology', 
    experience: '12 years', 
    rating: 4.8,
    patients: 2800,
    education: 'Johns Hopkins University',
    availability: ['Tue', 'Thu', 'Sat'],
    avatar: '👨‍⚕️',
    phone: '+251 923 456 781',
    email: 'dr.patel@alatyon.com',
    location: 'Heart Center, Floor 1',
    department: 'Cardiology',
    languages: ['English', 'Hindi']
  },
  { 
    id: 'D0003', 
    name: 'Dr. Emily Chen', 
    specialty: 'Pediatrics', 
    experience: '10 years', 
    rating: 4.9,
    patients: 3500,
    education: 'Stanford University',
    availability: ['Mon', 'Tue', 'Wed'],
    avatar: '👩‍⚕️',
    phone: '+251 934 567 892',
    email: 'dr.chen@alatyon.com',
    location: "Children's Wing, Floor 2",
    department: 'Pediatrics',
    languages: ['English', 'Mandarin']
  },
  { 
    id: 'D0004', 
    name: 'Dr. Michael Kebede', 
    specialty: 'Neurology', 
    experience: '18 years', 
    rating: 4.7,
    patients: 2100,
    education: 'Oxford University',
    availability: ['Thu', 'Fri', 'Sat'],
    avatar: '👨‍⚕️',
    phone: '+251 945 678 903',
    email: 'dr.kebede@alatyon.com',
    location: 'Neuroscience Center, Floor 4',
    department: 'Neurology',
    languages: ['English', 'Amharic']
  },
  { 
    id: 'D0005', 
    name: 'Dr. Tigist Haile', 
    specialty: 'Obstetrics & Gynecology', 
    experience: '14 years', 
    rating: 4.9,
    patients: 4100,
    education: 'Johns Hopkins University',
    availability: ['Mon', 'Wed', 'Thu'],
    avatar: '👩‍⚕️',
    phone: '+251 956 789 014',
    email: 'dr.haile@alatyon.com',
    location: "Women's Health Center, Floor 2",
    department: 'OB/GYN',
    languages: ['English', 'Amharic']
  },
  { 
    id: 'D0006', 
    name: 'Dr. Yonas Desta', 
    specialty: 'Orthopedics', 
    experience: '20 years', 
    rating: 4.8,
    patients: 1900,
    education: 'Mayo Clinic',
    availability: ['Tue', 'Wed', 'Fri'],
    avatar: '👨‍⚕️',
    phone: '+251 967 890 125',
    email: 'dr.desta@alatyon.com',
    location: 'Orthopedic Center, Floor 1',
    department: 'Orthopedics',
    languages: ['English', 'Amharic']
  }
];

export async function GET(request: NextRequest) {
  try {
    // Add CORS headers
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };

    return NextResponse.json({
      success: true,
      data: doctors,
      count: doctors.length
    }, { status: 200, headers });
    
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch doctors'
    }, { status: 500 });
  }
}

export async function OPTIONS() {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
  return new NextResponse(null, { status: 200, headers });
}