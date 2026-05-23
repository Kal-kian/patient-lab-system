// lib/userStore.ts
export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: string;
  phone?: string;
  nationalId?: string;
  dateOfBirth?: string;
  address?: string;
  status?: string;
}

// Default users
let users: User[] = [
  { id: 'P0001', email: 'test@patient.com', password: 'Patient123', name: 'Test Patient', role: 'patient', phone: '+251912345678', status: 'active' },
  { id: 'P0002', email: 'john.doe@email.com', password: 'Patient123', name: 'John Doe', role: 'patient', phone: '+251923456789', status: 'active' },
  { id: 'P0003', email: 'bob.wilson@email.com', password: 'Patient123', name: 'Bob Wilson', role: 'patient', phone: '+251934567890', status: 'active' },
  { id: 'P0004', email: 'sarah.johnson@email.com', password: 'Patient123', name: 'Sarah Johnson', role: 'patient', phone: '+251945678901', status: 'active' },
  { id: 'P0005', email: 'mike.brown@email.com', password: 'Patient123', name: 'Mike Brown', role: 'patient', phone: '+251956789012', status: 'active' },
  { id: 'D0001', email: 'dr.anderson@hospital.com', password: 'Patient123', name: 'Dr. Anderson', role: 'doctor', phone: '+251912345670', status: 'active' },
  { id: 'LT0001', email: 'lab.tech1@hospital.com', password: 'Patient123', name: 'Mike Johnson', role: 'lab_technician', phone: '+251934567801', status: 'active' },
  { id: 'ADMIN001', email: 'admin@alatyon.com', password: 'Admin123', name: 'System Administrator', role: 'admin', phone: '+251945678901', status: 'active' }
];

// Get all users
export function getAllUsers(): User[] {
  return users;
}

// Add a new user
export function addUser(user: User): void {
  users.push(user);
  console.log("✅ User added:", user.email);
  console.log("Total users:", users.length);
}

// Find user by email
export function findUserByEmail(email: string): User | undefined {
  return users.find(u => u.email === email);
}

// Find user by phone number
export function findUserByPhone(phone: string): User | undefined {
  return users.find(u => u.phone === phone);
}

// Find user by patient ID (custom_id)
export function findUserByPatientId(patientId: string): User | undefined {
  return users.find(u => u.id === patientId);
}

// Find user by email AND password
export function findUserByEmailAndPassword(email: string, password: string): User | undefined {
  return users.find(u => u.email === email && u.password === password);
}

// Get next patient ID (for auto-generation if needed)
export function getNextPatientId(): string {
  const patients = users.filter(u => u.role === 'patient');
  const nextNumber = patients.length + 1;
  return `P${String(nextNumber).padStart(4, '0')}`;
}