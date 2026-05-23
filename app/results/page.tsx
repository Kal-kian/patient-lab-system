'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ThemeToggle from '../components/ThemeToggle';
import { 
  ArrowLeft, FileText, Calendar, Activity, 
  Search, Filter, ChevronRight, Clock, CheckCircle,
  User, Stethoscope
} from 'lucide-react';

export default function ResultsPage() {
  const router = useRouter();
  const [tests, setTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState<any>(null);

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
      loadTestsForPatient(userData.id);
    }
  }, []);

  const loadTestsForPatient = (patientId: string) => {
    setLoading(true);
    
    console.log("Loading results for patient:", patientId);
    
    // Complete test data for each patient
    const testsByPatient: Record<string, any[]> = {
      'P0001': [
        { id: 'P0001LT0001', test_name: 'Complete Blood Count (CBC)', test_date: '2026-03-10', status: 'ready', doctor_name: 'Dr. Anderson', category: 'Hematology' },
        { id: 'P0001LT0002', test_name: 'Lipid Panel', test_date: '2026-03-10', status: 'ready', doctor_name: 'Dr. Anderson', category: 'Cardiology' },
      ],
      'P0002': [
        { id: 'P0002LT0001', test_name: 'Thyroid Function Panel', test_date: '2026-02-15', status: 'ready', doctor_name: 'Dr. Anderson', category: 'Endocrinology' },
        { id: 'P0002LT0003', test_name: 'Vitamin D Test', test_date: '2026-03-05', status: 'ready', doctor_name: 'Dr. Anderson', category: 'Nutrition' },
      ],
      'P0003': [
        { id: 'P0003LT0002', test_name: 'Basic Metabolic Panel', test_date: '2026-03-12', status: 'pending', doctor_name: 'Dr. Patel', category: 'Metabolic' },
      ],
      'P0004': [
        { id: 'P0004LT0001', test_name: 'Complete Blood Count (CBC)', test_date: '2026-03-08', status: 'ready', doctor_name: 'Dr. Patel', category: 'Hematology' },
      ],
      'P0005': [
        { id: 'P0005LT0002', test_name: 'Lipid Panel', test_date: '2026-03-14', status: 'pending', doctor_name: 'Dr. Patel', category: 'Cardiology' },
      ],
    };
    
    const patientTests = testsByPatient[patientId] || [];
    console.log(`Found ${patientTests.length} tests for patient ${patientId}`);
    
    setTests(patientTests);
    setLoading(false);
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

  const filteredTests = tests.filter(test => 
    test.test_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/dashboard" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-800 dark:text-white">{user?.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Patient ID: {user?.id}</p>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">My Lab Results</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            View and download your laboratory test results
            {user?.id && <span className="text-blue-600"> (Patient: {user.id})</span>}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by test name or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="mt-4 text-gray-500 dark:text-gray-400">Loading your results...</p>
            </div>
          ) : filteredTests.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">No lab results found</p>
              <p className="text-sm text-gray-400 mt-1">When you have tests done, your results will appear here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-900/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Test Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Doctor</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {filteredTests.map((test) => (
                    <tr key={test.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-medium text-gray-800 dark:text-white">{test.test_name}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-500 dark:text-gray-400">{test.category}</span>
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
                            View Details
                            <ChevronRight className="w-4 h-4" />
                          </Link>
                        ) : (
                          <span className="text-gray-400 dark:text-gray-500 text-sm">In Progress</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {!loading && tests.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white">{tests.length}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Tests</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white">
                    {tests.filter(t => t.status === 'ready').length}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Results Ready</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-300" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white">
                    {tests.filter(t => t.status === 'pending').length}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">In Progress</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}