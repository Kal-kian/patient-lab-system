'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { 
  ArrowLeft, User, Calendar, Phone, Mail, MapPin, 
  Download, Printer, Stethoscope, Activity,
  TrendingUp, TrendingDown, Minus, FileText
} from 'lucide-react';

export default function DoctorPatientPage() {
  const params = useParams();
  const router = useRouter();
  const patientId = params.id as string;
  
  const [patient, setPatient] = useState<any>(null);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [medicalNotes, setMedicalNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      router.push('/');
      return;
    }
    loadPatientData();
  }, [patientId]);

  const loadPatientData = () => {
    // Get patients from localStorage or use default
    const storedPatients = localStorage.getItem('patients_data');
    let patientsDatabase: Record<string, any> = {};
    
    if (storedPatients) {
      patientsDatabase = JSON.parse(storedPatients);
    } else {
      // Default patient database
      patientsDatabase = {
        'P0001': {
          id: 'P0001',
          name: 'John Doe',
          age: 41,
          gender: 'Male',
          email: 'john.doe@email.com',
          phone: '+251912345678',
          address: 'Addis Ababa, Ethiopia',
          bloodType: 'O+',
          allergies: 'None',
          lastVisit: '2026-03-10',
          status: 'active',
          medicalHistory: [
            { date: '2026-03-10', type: 'Checkup', notes: 'Routine checkup. Patient is healthy.' }
          ]
        },
        'P0002': {
          id: 'P0002',
          name: 'Jane Smith',
          age: 35,
          gender: 'Female',
          email: 'jane.smith@email.com',
          phone: '+251923456789',
          address: 'Addis Ababa, Ethiopia',
          bloodType: 'A+',
          allergies: 'Penicillin',
          lastVisit: '2026-02-15',
          status: 'active',
          medicalHistory: [
            { date: '2026-02-15', type: 'Consultation', notes: 'Patient reports fatigue.' }
          ]
        },
        'P0003': {
          id: 'P0003',
          name: 'Bob Wilson',
          age: 48,
          gender: 'Male',
          email: 'bob.wilson@email.com',
          phone: '+251934567890',
          address: 'Addis Ababa, Ethiopia',
          bloodType: 'B+',
          allergies: 'None',
          lastVisit: '2026-03-12',
          status: 'pending',
          medicalHistory: []
        },
        'P0004': {
          id: 'P0004',
          name: 'Sarah Johnson',
          age: 29,
          gender: 'Female',
          email: 'sarah.johnson@email.com',
          phone: '+251945678901',
          address: 'Addis Ababa, Ethiopia',
          bloodType: 'AB+',
          allergies: 'None',
          lastVisit: '2026-03-08',
          status: 'active',
          medicalHistory: []
        },
        'P0005': {
          id: 'P0005',
          name: 'Mike Brown',
          age: 44,
          gender: 'Male',
          email: 'mike.brown@email.com',
          phone: '+251956789012',
          address: 'Addis Ababa, Ethiopia',
          bloodType: 'O-',
          allergies: 'Sulfa drugs',
          lastVisit: '2026-03-14',
          status: 'pending',
          medicalHistory: []
        }
      };
      localStorage.setItem('patients_data', JSON.stringify(patientsDatabase));
    }

    // Get completed tests from localStorage
    const storedCompleted = localStorage.getItem('completed_tests');
    let completedTests = [];
    if (storedCompleted) {
      completedTests = JSON.parse(storedCompleted);
    }
    
    // Filter tests for this patient
    const patientTests = completedTests.filter((test: any) => test.patient_id === patientId);
    setTestResults(patientTests);
    
    // Get patient data
    const patientData = patientsDatabase[patientId];
    if (!patientData) {
      toast.error('Patient not found');
      router.push('/doctor-dashboard');
      return;
    }
    
    setPatient(patientData);
    setLoading(false);
  };

  const handleSaveNotes = async () => {
    if (!medicalNotes.trim()) {
      toast.error('Please enter medical notes');
      return;
    }
    
    setSaving(true);
    
    // Get existing notes from localStorage
    const existingNotes = localStorage.getItem(`patient_notes_${patientId}`);
    let notesList = existingNotes ? JSON.parse(existingNotes) : [];
    
    const newNote = {
      id: Date.now(),
      text: medicalNotes,
      doctor: 'Dr. Anderson',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString()
    };
    
    notesList.push(newNote);
    localStorage.setItem(`patient_notes_${patientId}`, JSON.stringify(notesList));
    
    toast.success('Medical notes saved successfully');
    setMedicalNotes('');
    setSaving(false);
  };

  const handleExport = () => {
    const exportData = { patient, testResults, medicalNotes: localStorage.getItem(`patient_notes_${patientId}`), exportDate: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `patient_${patientId}_record.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Patient record exported');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'high': return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">High</span>;
      case 'low': return <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium">Low</span>;
      default: return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">Normal</span>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/doctor-dashboard" className="flex items-center gap-2 text-blue-600">
            <ArrowLeft className="w-5 h-5" /> Back to Dashboard
          </Link>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
              <Printer className="w-4 h-4" /> Print
            </button>
            <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Download className="w-4 h-4" /> Export
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Patient Profile Card */}
        <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-2xl p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{patient?.name}</h1>
                <p className="text-blue-100">Patient ID: {patient?.id}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold">{patient?.age}</p>
                <p className="text-xs">Age</p>
              </div>
              <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold">{patient?.gender}</p>
                <p className="text-xs">Gender</p>
              </div>
              <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold">{patient?.bloodType}</p>
                <p className="text-xs">Blood Type</p>
              </div>
            </div>
          </div>
        </div>

        {/* Patient Info Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-600"><Mail className="w-4 h-4" /> {patient?.email}</div>
              <div className="flex items-center gap-2 text-gray-600"><Phone className="w-4 h-4" /> {patient?.phone}</div>
              <div className="flex items-center gap-2 text-gray-600"><MapPin className="w-4 h-4" /> {patient?.address}</div>
              <div className="flex items-center gap-2 text-gray-600"><Calendar className="w-4 h-4" /> Last Visit: {patient?.lastVisit}</div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Medical Information</h3>
            <div className="space-y-2">
              <div className="flex justify-between"><span className="text-gray-500">Blood Type:</span> {patient?.bloodType}</div>
              <div className="flex justify-between"><span className="text-gray-500">Allergies:</span> {patient?.allergies || 'None'}</div>
              <div className="flex justify-between"><span className="text-gray-500">Status:</span> 
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${patient?.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                  {patient?.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lab Results Section */}
        {testResults.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border mb-8">
            <div className="px-6 py-4 border-b bg-gray-50">
              <h3 className="font-semibold">📊 Laboratory Results</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs">Test Name</th>
                    <th className="px-6 py-3 text-left text-xs">Date</th>
                    <th className="px-6 py-3 text-left text-xs">Result</th>
                    <th className="px-6 py-3 text-left text-xs">Status</th>
                    <th className="px-6 py-3 text-left text-xs">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {testResults.map((test, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-6 py-4">{test.test_name}</td>
                      <td className="px-6 py-4">{test.completed_date}</td>
                      <td className="px-6 py-4">{test.result_value || 'Completed'} {test.unit || ''}</td>
                      <td className="px-6 py-4">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          {test.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Link href={`/results/${test.id}`} className="text-blue-600 hover:text-blue-700 text-sm">
                          View Full Report
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Medical History */}
        {patient?.medicalHistory && patient.medicalHistory.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border mb-8">
            <div className="px-6 py-4 border-b bg-gray-50">
              <h3 className="font-semibold">📋 Medical History</h3>
            </div>
            <div className="divide-y">
              {patient.medicalHistory.map((record: any, idx: number) => (
                <div key={idx} className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-medium">{record.type}</p>
                    <p className="text-xs text-gray-500">{record.date}</p>
                  </div>
                  <p className="text-sm text-gray-600">{record.notes}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Medical Notes */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="font-semibold mb-4">✏️ Add Medical Notes</h3>
          <textarea
            value={medicalNotes}
            onChange={(e) => setMedicalNotes(e.target.value)}
            rows={4}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Enter diagnosis, prescription, or medical notes..."
          />
          <button
            onClick={handleSaveNotes}
            disabled={saving}
            className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Notes'}
          </button>
        </div>
      </div>
    </div>
  );
}