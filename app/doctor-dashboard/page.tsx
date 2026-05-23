'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import ThemeToggle from '../components/ThemeToggle';
import { 
  Activity, Users, FileText, Calendar, Clock, 
  CheckCircle, LogOut, Search, 
  Stethoscope, TrendingUp, Phone, Mail,
  User, ChevronRight, X
} from 'lucide-react';

export default function DoctorDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [patients, setPatients] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showNotesModal, setShowNotesModal] = useState(false);
  const [medicalNotes, setMedicalNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('user');
    
    if (!token) {
      router.push('/');
      return;
    }
    
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      
      if (userData.role !== 'doctor') {
        toast.error('Access denied. Doctor only.');
        router.push('/dashboard');
        return;
      }
    }
    
    loadData();
  }, []);

  const loadData = () => {
    const samplePatients = [
      { id: 'P0001', name: 'John Doe', age: 41, gender: 'Male', lastVisit: '2026-03-10', status: 'active', testResults: 4, pendingResults: 0 },
      { id: 'P0002', name: 'Jane Smith', age: 35, gender: 'Female', lastVisit: '2026-02-15', status: 'active', testResults: 3, pendingResults: 1 },
      { id: 'P0003', name: 'Bob Wilson', age: 48, gender: 'Male', lastVisit: '2026-03-12', status: 'pending', testResults: 2, pendingResults: 2 },
      { id: 'P0004', name: 'Sarah Johnson', age: 29, gender: 'Female', lastVisit: '2026-03-08', status: 'active', testResults: 5, pendingResults: 0 },
      { id: 'P0005', name: 'Mike Brown', age: 44, gender: 'Male', lastVisit: '2026-03-14', status: 'pending', testResults: 1, pendingResults: 3 },
    ];
    
    const sampleAppointments = [
      { id: 'A001', patient: 'John Doe', patientId: 'P0001', date: '2026-05-23', time: '10:00 AM', type: 'Follow-up', status: 'confirmed' },
      { id: 'A002', patient: 'Jane Smith', patientId: 'P0002', date: '2026-05-23', time: '11:30 AM', type: 'Consultation', status: 'pending' },
      { id: 'A003', patient: 'Bob Wilson', patientId: 'P0003', date: '2026-05-24', time: '09:00 AM', type: 'Review Results', status: 'confirmed' },
    ];
    
    setPatients(samplePatients);
    setAppointments(sampleAppointments);
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    router.push('/');
  };

  const handleAddNotes = (patient: any) => {
    setSelectedPatient(patient);
    setMedicalNotes('');
    setShowNotesModal(true);
  };

  const handleSubmitNotes = async () => {
    if (!medicalNotes.trim()) {
      toast.error('Please enter medical notes');
      return;
    }
    
    setSubmitting(true);
    setTimeout(() => {
      toast.success(`Medical notes added for ${selectedPatient.name}`);
      setShowNotesModal(false);
      setSubmitting(false);
    }, 1000);
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activePatients = patients.filter(p => p.status === 'active').length;
  const pendingReviews = patients.filter(p => p.pendingResults > 0).length;
  const todayAppointments = appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-500 p-2 rounded-xl">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">Doctor Portal</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Patient Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-800 dark:text-white">{user?.name || 'Dr. Anderson'}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email || 'dr.anderson@hospital.com'}</p>
              </div>
              <ThemeToggle />
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="text-2xl font-bold">Welcome, Dr. {user?.name?.split(' ')[1] || 'Anderson'}! 👨‍⚕️</h2>
              <p className="text-blue-100 mt-1">You have {pendingReviews} patients pending review</p>
            </div>
            <div className="flex gap-2">
              <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold">{activePatients}</p>
                <p className="text-xs">Active Patients</p>
              </div>
              <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold">{pendingReviews}</p>
                <p className="text-xs">Pending Review</p>
              </div>
              <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold">{todayAppointments}</p>
                <p className="text-xs">Today's Appointments</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-300" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{patients.length}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total Patients</p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-green-600 dark:text-green-300" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">24</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Lab Results</p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-300" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{appointments.length}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Appointments</p>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-yellow-600 dark:text-yellow-300" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">95%</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Recovery Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">📅 Today's Appointments</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">Scheduled consultations for today</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50 dark:bg-gray-900/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Patient</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white">{apt.patient}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{apt.patientId}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{apt.time}</td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{apt.type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        apt.status === 'confirmed' 
                          ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                          : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => router.push(`/doctor-patient/${apt.patientId}`)}
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm cursor-pointer"
                      >
                        Start Consultation
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Patients List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">👨‍👩‍👧 My Patients</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">View and manage patient records</p>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
          
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="mt-4 text-gray-500 dark:text-gray-400">Loading patients...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Patient</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Age/Gender</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Last Visit</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Test Results</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {filteredPatients.map((patientItem) => (
                    <tr key={patientItem.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-blue-600 dark:text-blue-300" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-800 dark:text-white">{patientItem.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{patientItem.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        {patientItem.age} / {patientItem.gender}
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{patientItem.lastVisit}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-green-600 dark:text-green-400">{patientItem.testResults}</span>
                          {patientItem.pendingResults > 0 && (
                            <span className="text-yellow-600 dark:text-yellow-400">(+{patientItem.pendingResults} pending)</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          patientItem.status === 'active' 
                            ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' 
                            : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
                        }`}>
                          {patientItem.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => router.push(`/doctor-patient/${patientItem.id}`)}
                            className="text-blue-600 hover:text-blue-700 text-sm"
                          >
                            View Records
                          </button>
                          <button
                            onClick={() => handleAddNotes(patientItem)}
                            className="text-green-600 hover:text-green-700 text-sm"
                          >
                            Add Notes
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Add Medical Notes Modal */}
      {showNotesModal && selectedPatient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-700">
              <div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Add Medical Notes</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{selectedPatient.name}</p>
              </div>
              <button
                onClick={() => setShowNotesModal(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <textarea
                value={medicalNotes}
                onChange={(e) => setMedicalNotes(e.target.value)}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
                placeholder="Enter medical notes, diagnosis, or prescription..."
              />
            </div>
            
            <div className="flex gap-3 p-6 pt-0">
              <button
                onClick={handleSubmitNotes}
                disabled={submitting}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {submitting ? 'Saving...' : 'Save Notes'}
              </button>
              <button
                onClick={() => setShowNotesModal(false)}
                className="flex-1 border border-gray-300 dark:border-gray-600 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}