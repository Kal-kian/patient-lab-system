🏥 Alatyon Hospital Laboratory Results Portal - Complete System Guide
📚 Table of Contents
System Overview

Who Can Use This System

How to Access the System

Patient Guide

Doctor Guide

Lab Technician Guide

Admin Guide

How Data Flows

Technical Architecture

Troubleshooting

📋 System Overview
What is this system?
This is a Hospital Laboratory Results Portal that allows:

Patients to view their lab results online

Doctors to review results and add medical notes

Lab Technicians to enter test results

Admins to manage users

The Problem It Solves
Before This System	After This System
Patients wait days for results	Instant online access
Paper records get lost	Digital storage
Patients don't understand medical terms	Simple explanations provided
Doctors can't easily track patients	Complete patient history
👥 Who Can Use This System
Four User Roles
text
┌─────────────────────────────────────────────────────────────────┐
│                         FOUR ROLES                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   👤 PATIENT        👨‍⚕️ DOCTOR        🔬 LAB TECH        👑 ADMIN │
│                                                                 │
│   View results      Review results    Enter results     Manage  │
│   Download PDF      Add notes         Run tests         Users   │
│   Book appointments View patients     View reports      View all│
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
What Each Role Can Do
Action	              Patient Doctor Lab Tech	Admin
View lab results	✅	✅	✅	✅
Download PDF	        ✅	✅	✅	✅
Enter lab results	❌	❌	✅	❌
Add medical notes	❌	✅	❌	❌
View all patients	❌	✅	❌	✅
Book appointments	✅	❌	❌	❌
Manage users	        ❌	❌	❌	✅
Dark mode	        ✅	✅	✅	✅
🚀 How to Access the System
Step 1: Start the Server
bash
# Open terminal and run:
cd patient-lab-system
npm run dev
Wait for: ✓ Ready in 2.3s on http://localhost:3000

Step 2: Open Browser
Go to: http://localhost:3000

Step 3: Login
Use one of these test accounts:

Role	Login Method	Identifier	Password
Patient	Email	test@patient.com	Patient123
Patient	Patient ID	P0001	Patient123
Doctor	Email	dr.anderson@hospital.com	Patient123
Lab Tech	Email	lab.tech1@hospital.com	Patient123
Admin	Email	admin@alatyon.com	Admin123
👤 Patient Guide
How to Create an Account
text
┌─────────────────────────────────────────────────────────────────┐
│                    REGISTRATION PROCESS                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   1. Go to http://localhost:3000                               │
│   2. Click "Create Account"                                    │
│   3. Choose registration method:                               │
│      - Email Address OR                                        │
│      - Hospital Patient ID (if you already have one)           │
│   4. Fill in your information                                  │
│   5. Click "Create Account"                                    │
│   6. Login with your credentials                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
Patient Dashboard
After logging in, you'll see:

text
┌─────────────────────────────────────────────────────────────────┐
│  🏥 ALATYON HOSPITAL                          Patient Portal    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  👋 Welcome, John!                                              │
│                                                                 │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│  │  Total Tests │ │   Ready      │ │   Pending    │           │
│  │      2       │ │      2       │ │      0       │           │
│  └──────────────┘ └──────────────┘ └──────────────┘           │
│                                                                 │
│  YOUR LABORATORY TESTS                                          │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Test Name              │ Date       │ Status │ Action   │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ Complete Blood Count   │ 2026-03-10 │ 🟢 Ready│ View     │   │
│  │ Lipid Panel            │ 2026-03-10 │ 🟢 Ready│ View     │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  Sidebar Menu:                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🏠 Dashboard    - Main page                             │   │
│  │ 📊 Lab Results  - All your test results                 │   │
│  │ 📅 Appointments - Schedule doctor visits                │   │
│  │ 👨‍⚕️ My Doctors  - View hospital doctors                 │   │
│  │ ⚙️ Settings     - Update profile, dark mode             │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
How to View Lab Results
text
Step 1: Click "Lab Results" in the sidebar
        OR
        Click "View Results" on any test in the dashboard

Step 2: You will see a detailed report with:
        - Test name and date
        - Each parameter tested (WBC, Hemoglobin, etc.)
        - Your result value
        - Normal reference range
        - Status (Normal/High/Low)
        - Easy-to-understand explanation

Step 3: You can:
        - Download as PDF (click "Download PDF")
        - Print the report (click "Print")
Understanding Your Results
Color	Meaning	Example
🟢 Green	Normal	WBC: 7,200 (normal: 4,000-11,000)
🔴 Red	High	Cholesterol: 240 (normal: 125-200)
🟠 Orange	Low	Vitamin D: 18 (normal: 30-100)
How to Book an Appointment
text
Step 1: Click "Appointments" in the sidebar
Step 2: Browse available doctors
Step 3: Select a doctor
Step 4: Choose date and time
Step 5: Enter reason for visit
Step 6: Click "Request Appointment"
Step 7: You will receive confirmation
👨‍⚕️ Doctor Guide
Doctor Dashboard
After logging in as doctor, you'll see:

text
┌─────────────────────────────────────────────────────────────────┐
│  🏥 ALATYON HOSPITAL                           Doctor Portal    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  👨‍⚕️ Welcome, Dr. Anderson!                                    │
│                                                                 │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│  │    Patients  │ │ Pending      │ │ Appointments │           │
│  │      5       │ │      2       │ │      3       │           │
│  └──────────────┘ └──────────────┘ └──────────────┘           │
│                                                                 │
│  📅 TODAY'S APPOINTMENTS                                        │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Patient    │ Time      │ Type         │ Action          │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ John Doe   │ 10:00 AM  │ Follow-up    │ Start Consult   │   │
│  │ Jane Smith │ 11:30 AM  │ Consultation │ Start Consult   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  👨‍👩‍👧 MY PATIENTS                                                │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Patient        │ Last Visit │ Results │ Action          │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ John Doe       │ 2026-03-10 │ 4 ready │ View Records    │   │
│  │ Jane Smith     │ 2026-02-15 │ 3 ready │ View Records    │   │
│  │ Bob Wilson     │ 2026-03-12 │ pending │ View Records    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
What Doctors Can Do
Feature	How to Use
View Patient Records	Click "View Records" on any patient
Start Consultation	Click "Start Consultation" on appointment
Add Medical Notes	Click "Add Notes" on patient, type notes, save
Review Lab Results	Click patient name → View their test results
How to Add Medical Notes
text
Step 1: Go to "My Patients" section
Step 2: Click "Add Notes" next to patient
Step 3: Type your notes (diagnosis, prescription, etc.)
Step 4: Click "Save Notes"
Step 5: Patient will see your notes in their dashboard
🔬 Lab Technician Guide
Lab Technician Dashboard
After logging in as lab tech, you'll see:

text
┌─────────────────────────────────────────────────────────────────┐
│  🏥 ALATYON HOSPITAL                           Lab Portal       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🔬 Welcome, Mike!                                              │
│                                                                 │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│  │    Pending   │ │   Completed  │ │    Today     │           │
│  │      2       │ │      3       │ │     12       │           │
│  └──────────────┘ └──────────────┘ └──────────────┘           │
│                                                                 │
│  📋 PENDING TESTS                                               │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Patient      │ Test Name           │ Priority │ Action  │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ Bob Wilson   │ Basic Metabolic Panel│ High    │ Add     │   │
│  │ Mike Brown   │ Lipid Panel         │ Normal  │ Add     │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ✅ COMPLETED TESTS                                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Patient      │ Test Name           │ Date     │ Action  │   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ John Doe     │ Complete Blood Count│ 03-10   │ View    │   │
│  │ John Doe     │ Lipid Panel         │ 03-10   │ View    │   │
│  │ Jane Smith   │ Thyroid Panel       │ 02-15   │ View    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
How to Enter Lab Results
text
Step 1: Find the test in "Pending Tests" section
Step 2: Click "Add Results" button
Step 3: A modal window will open asking for:
        - Result Value (e.g., 7200)
        - Unit (e.g., cells/mcL)
        - Reference Range (e.g., 4000-11000)
Step 4: Click "Submit Results"
Step 5: Test moves to "Completed Tests"
Step 6: Patient can now see their results
Important Notes for Lab Techs
What to Know	Explanation
Priority Tests	Red "High Priority" tests should be done first
Reference Ranges	Always double-check normal ranges before submitting
Completed Tests	Patient sees results immediately after submission
Cannot Edit	Once submitted, results cannot be edited (admin can help)
👑 Admin Guide
Admin Dashboard
After logging in as admin, you'll see:

text
┌─────────────────────────────────────────────────────────────────┐
│  🏥 ALATYON HOSPITAL                            Admin Panel     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  👑 Administrator                                               │
│                                                                 │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│  │    Doctors   │ │  Lab Techs   │ │   Patients   │           │
│  │      2       │ │      2       │ │      5       │           │
│  └──────────────┘ └──────────────┘ └──────────────┘           │
│                                                                 │
│  USER MANAGEMENT                                                │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ ID      │ Name              │ Role      │ Status │ Action│   │
│  ├─────────────────────────────────────────────────────────┤   │
│  │ P0001   │ Test Patient      │ Patient   │ Active │ Edit  │   │
│  │ D0001   │ Dr. Anderson      │ Doctor    │ Active │ Edit  │   │
│  │ LT0001  │ Mike Johnson      │ Lab Tech  │ Active │ Edit  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  [Add User] [Export Report] [Manage Schedule]                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
What Admins Can Do
Action	How to Use
Add Doctor	Click "Add User" → Select "Doctor" → Fill details
Add Lab Tech	Click "Add User" → Select "Lab Technician" → Fill details
Edit User	Click "Edit" → Update information
Delete User	Click "Delete" → Confirm
Disable User	Toggle status button (Active/Inactive)
View All Users	See table with all users
How to Add a New Doctor
text
Step 1: Click "Add User" button
Step 2: Fill in:
        - Full Name
        - Email
        - Password
        - Role (select "Doctor")
        - Phone
        - Specialty
Step 3: Click "Add User"
Step 4: New doctor can now login
🔄 How Data Flows
Complete Lab Test Process
text
┌─────────────────────────────────────────────────────────────────┐
│                    COMPLETE WORKFLOW                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  STEP 1: DOCTOR orders test                                     │
│     ↓                                                           │
│  STEP 2: Test appears in Lab Technician's "Pending Tests"      │
│     ↓                                                           │
│  STEP 3: Lab Technician performs test                           │
│     ↓                                                           │
│  STEP 4: Lab Technician enters results                          │
│     ↓                                                           │
│  STEP 5: Test moves to "Completed Tests"                       │
│     ↓                                                           │
│  STEP 6: Patient sees "Ready" status                            │
│     ↓                                                           │
│  STEP 7: Patient views results with explanations               │
│     ↓                                                           │
│  STEP 8: Doctor reviews and adds medical notes                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
Data Storage
text
┌─────────────────────────────────────────────────────────────────┐
│                    WHERE DATA IS STORED                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  📁 localStorage (Browser)                                      │
│     - User sessions (tokens)                                    │
│     - Theme preferences (dark/light mode)                       │
│     - Temporary test data                                       │
│                                                                 │
│  🗄️ Database (PostgreSQL)                                       │
│     - User accounts                                             │
│     - Patient records                                           │
│     - Lab tests and results                                     │
│     - Medical notes                                             │
│                                                                 │
│  📁 File Storage (users.json)                                   │
│     - Registered users                                          │
│     - Persists between server restarts                          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
🛠️ Technical Architecture
System Components
text
┌─────────────────────────────────────────────────────────────────┐
│                    SYSTEM ARCHITECTURE                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🖥️ FRONTEND (Next.js)                                          │
│     - User interface                                            │
│     - Pages: Login, Dashboard, Results, Appointments            │
│     - Components: ThemeToggle, PDFExport                        │
│                                                                 │
│  🔌 API LAYER (Next.js API Routes)                              │
│     - /api/auth/login      - User authentication                │
│     - /api/auth/register   - New account creation               │
│     - /api/patients/...    - Patient data                       │
│     - /api/lab/...         - Lab results                        │
│     - /api/doctors/...     - Doctor data                        │
│                                                                 │
│  💾 DATABASE (PostgreSQL + localStorage)                        │
│     - User accounts                                             │
│     - Test results                                              │
│     - Appointments                                              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
File Structure Explained
text
patient-lab-system/
│
├── app/                          # Main application
│   ├── api/                      # BACKEND - All API endpoints
│   │   ├── auth/                 # Login/Register
│   │   ├── patients/             # Patient data
│   │   ├── doctors/              # Doctor data
│   │   └── lab/                  # Lab results
│   │
│   ├── dashboard/                # Patient dashboard
│   ├── doctor-dashboard/         # Doctor dashboard
│   ├── lab-dashboard/            # Lab tech dashboard
│   ├── admin-dashboard/          # Admin dashboard
│   ├── appointments/             # Appointment booking
│   ├── doctors/                  # Doctor directory
│   ├── results/                  # Lab results viewer
│   ├── register/                 # New account creation
│   ├── settings/                 # User preferences
│   └── page.tsx                  # Login page
│
├── lib/                          # SHARED CODE
│   ├── api.ts                    # API calls from frontend
│   ├── auth.ts                   # JWT functions
│   └── userStore.ts              # User data management
│
└── database/                     # SQL schema
    └── schema.sql
🎨 Features Explained
Dark Mode
text
How to use: Click the sun/moon icon in top right corner
What it does: Switches between light and dark theme
Where it works: All pages
Saves preference: Yes (in localStorage)
PDF Export
text
How to use: On results page, click "Download PDF"
What it does: Creates a PDF of lab results
Where to find: Bottom of any test results page
Search & Filter
text
How to use: Type in search box on Lab Results page
What it does: Filters tests by name or category
Where it works: Lab Results page only
🐛 Troubleshooting
Common Issues and Solutions
Problem	Solution
Can't login	Check email/password, or register new account
404 Page Not Found	Make sure you're logged in with correct role
No tests showing	Login as different patient to see different data
Dark mode not saving	Clear browser cache
PDF not downloading	Check browser permissions, try Print instead
Server not starting	Run npm install then npm run dev
How to Get Help
Check the console (F12 → Console tab) for errors

Make sure backend is running (npm run dev)

Clear browser cache (Ctrl+Shift+Delete)

Restart the server (Ctrl+C then npm run dev)

📋 Quick Reference
Login Credentials
Role	Identifier	Password
Patient	test@patient.com	Patient123
Patient	P0001	Patient123
Doctor	dr.anderson@hospital.com	Patient123
Lab Tech	lab.tech1@hospital.com	Patient123
Admin	admin@alatyon.com	Admin123
URLs
Page	URL
Login	http://localhost:3000
Register	http://localhost:3000/register
Patient Dashboard	http://localhost:3000/dashboard
Doctor Dashboard	http://localhost:3000/doctor-dashboard
Lab Dashboard	http://localhost:3000/lab-dashboard
Admin Dashboard	http://localhost:3000/admin-dashboard
Patient IDs
Patient ID	Name
P0001	John Doe
P0002	Jane Smith
P0003	Bob Wilson
P0004	Sarah Johnson
P0005	Mike Brown
✅ System Status
Component	Status
Backend API	✅ Working
Frontend	✅ Working
Authentication	✅ Working
Patient Portal	✅ Working
Doctor Portal	✅ Working
Lab Portal	✅ Working
Admin Panel	✅ Working
Dark Mode	✅ Working
PDF Export	✅ Working
This system is fully functional and ready for use! 🚀

