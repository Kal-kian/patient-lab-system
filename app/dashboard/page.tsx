'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import ThemeToggle from '../components/ThemeToggle';
import { 
  Activity, Calendar, Clock, FileText, LogOut, User, 
  CheckCircle, Hourglass, ChevronRight, TrendingUp, 
  Shield, Phone, Mail, Stethoscope, 
  Calendar as CalendarIcon, Home, FileBarChart, Settings, Bell
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [tests, setTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
      // Load tests for THIS SPECIFIC patient
      loadTestsForPatient(userData.id);
    } else {
      setLoading(false);
    }
  }, []);

  const loadTestsForPatient = (patientId: string) => {
    setLoading(true);
    
    console.log("Loading tests for patient:", patientId);
    
    // First, try to get tests from localStorage (completed tests)
    const storedCompleted = localStorage.getItem('completed_tests');
    let patientTests = [];
    
    if (storedCompleted) {
      const allCompletedTests = JSON.parse(storedCompleted);
      // Filter tests for this specific patient
      patientTests = allCompletedTests.filter((test: any) => test.patient_id === patientId);
      console.log(`Found ${patientTests.length} tests for patient ${patientId} in localStorage`);
    }
    
    // If no tests found in localStorage, use default data based on patient ID
    if (patientTests.length === 0) {
      // Sample test data for different patients
      const sampleTestsByPatient: Record<string, any[]> = {
        'P0001': [
          { id: 'P0001LT0001', test_name: 'Complete Blood Count (CBC)', test_date: '2026-03-10', status: 'ready', doctor_name: 'Dr. Anderson' },
          { id: 'P0001LT0002', test_name: 'Lipid Panel', test_date: '2026-03-10', status: 'ready', doctor_name: 'Dr. Anderson' },
        ],
        'P0002': [
          { id: 'P0002LT0001', test_name: 'Thyroid Function Panel', test_date: '2026-02-15', status: 'ready', doctor_name: 'Dr. Anderson' },
          { id: 'P0002LT0003', test_name: 'Vitamin D Test', test_date: '2026-03-05', status: 'ready', doctor_name: 'Dr. Anderson' },
        ],
        'P0003': [
          { id: 'P0003LT0002', test_name: 'Basic Metabolic Panel', test_date: '2026-03-12', status: 'pending', doctor_name: 'Dr. Patel' },
        ],
        'P0004': [
          { id: 'P0004LT0001', test_name: 'Complete Blood Count (CBC)', test_date: '2026-03-08', status: 'ready', doctor_name: 'Dr. Patel' },
        ],
        'P0005': [
          { id: 'P0005LT0002', test_name: 'Lipid Panel', test_date: '2026-03-14', status: 'pending', doctor_name: 'Dr. Patel' },
        ],
      };
      
      patientTests = sampleTestsByPatient[patientId] || [];
      console.log(`Using sample data: ${patientTests.length} tests for patient ${patientId}`);
    }
    
    setTests(patientTests);
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    localStorage.removeItem('patientId');
    localStorage.removeItem('patientName');
    toast.success('Logged out successfully');
    router.push('/');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-xs font-medium">Ready</span>;
      case 'reviewed':
        return <span className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-xs font-medium">Reviewed</span>;
      default:
        return <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 px-3 py-1 rounded-full text-xs font-medium">Pending</span>;
    }
  };

  const readyCount = tests.filter(t => t.status === 'ready').length;
  const pendingCount = tests.filter(t => t.status === 'pending').length;

  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/dashboard', active: true },
    { icon: FileBarChart, label: 'Lab Results', href: '/results', active: false },
    { icon: CalendarIcon, label: 'Appointments', href: '/appointments', active: false },
    { icon: Stethoscope, label: 'My Doctors', href: '/doctors', active: false },
    { icon: Settings, label: 'Settings', href: '/settings', active: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-blue-600 to-green-500 p-2 rounded-lg">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-gray-800 dark:text-white">Alatyon Portal</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500">
              ✕
            </button>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  item.active 
                    ? 'bg-blue-50 dark:bg-blue-900 text-blue-600 dark:text-blue-300' 
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'lg:ml-64' : ''} transition-all`}>
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30">
          <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">Patient Dashboard</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back, {user?.name || 'Patient'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 relative">
                <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <ThemeToggle />
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-800 dark:text-white">{user?.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-2xl p-6 mb-8 text-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold">Welcome, {user?.name?.split(' ')[0] || 'Patient'}! 👋</h2>
                <p className="text-blue-50 mt-1">
                  {tests.length === 0 
                    ? "You don't have any lab tests yet. Please visit our lab for testing." 
                    : "Here's your laboratory results summary"}
                </p>
              </div>
              {tests.length > 0 && (
                <div className="flex gap-2">
                  <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                    <p className="text-2xl font-bold">{tests.length}</p>
                    <p className="text-xs">Total Tests</p>
                  </div>
                  <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                    <p className="text-2xl font-bold">{readyCount}</p>
                    <p className="text-xs">Ready</p>
                  </div>
                  <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                    <p className="text-2xl font-bold">{pendingCount}</p>
                    <p className="text-xs">Pending</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Tests Table */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Your Laboratory Tests</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {tests.length === 0 
                  ? "No tests found. When you have lab work done, results will appear here." 
                  : "Click on any test to view detailed results"}
              </p>
            </div>
            
            {loading ? (
              <div className="p-12 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="mt-4 text-gray-500 dark:text-gray-400">Loading your tests...</p>
              </div>
            ) : tests.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-10 h-10 text-gray-400 dark:text-gray-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-2">No Lab Tests Yet</h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                  You don't have any laboratory test results at this time. 
                  When you visit our lab and have tests done, your results will appear here.
                </p>
                <div className="mt-6">
                  <button 
                    onClick={() => window.location.href = '/appointments'}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    Schedule an Appointment
                  </button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Test Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Doctor</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {tests.map((test) => (
                      <tr key={test.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-6 py-4">
                          <span className="font-medium text-gray-800 dark:text-white">{test.test_name}</span>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                          {new Date(test.test_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{test.doctor_name}</td>
                        <td className="px-6 py-4">{getStatusBadge(test.status)}</td>
                        <td className="px-6 py-4">
                          {test.status !== 'pending' ? (
                            <Link
                              href={`/results/${test.id}`}
                              className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 font-medium text-sm"
                            >
                              View Results
                              <ChevronRight className="w-4 h-4" />
                            </Link>
                          ) : (
                            <span className="text-gray-400 dark:text-gray-500 text-sm">Awaiting results</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Contact Information */}
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex flex-col md:flex-row justify-between gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Need Help?</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">Contact our medical team for any questions about your results</p>
              </div>
              <div className="flex gap-6">
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+251 912 345 678</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">support@alatyonhospital.com</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}