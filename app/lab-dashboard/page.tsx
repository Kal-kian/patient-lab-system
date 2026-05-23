'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { 
  Activity, Microscope, FileText, Clock, CheckCircle, 
  LogOut, Users, PlusCircle, AlertCircle, TrendingUp,
  X, Save
} from 'lucide-react';

export default function LabDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [pendingTests, setPendingTests] = useState<any[]>([]);
  const [completedTests, setCompletedTests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [resultValue, setResultValue] = useState('');
  const [unit, setUnit] = useState('');
  const [normalRange, setNormalRange] = useState('');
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
      
      if (userData.role !== 'lab_technician') {
        toast.error('Access denied. Lab technician only.');
        router.push('/dashboard');
        return;
      }
    }
    
    loadData();
  }, []);

  const loadData = () => {
    // Load pending tests from localStorage
    const storedPending = localStorage.getItem('pending_tests');
    let pendingTestsList = storedPending ? JSON.parse(storedPending) : [];
    
    // Load completed tests from localStorage
    const storedCompleted = localStorage.getItem('completed_tests');
    let completedTestsList = storedCompleted ? JSON.parse(storedCompleted) : [];
    
    // If no stored data, use default sample data
    if (pendingTestsList.length === 0 && completedTestsList.length === 0) {
      const samplePending = [
        { id: 'P0003LT0002', patient_name: 'Bob Wilson', patient_id: 'P0003', test_name: 'Basic Metabolic Panel', requested_date: '2026-03-12', priority: 'High', doctor: 'Dr. Patel' },
        { id: 'P0005LT0002', patient_name: 'Mike Brown', patient_id: 'P0005', test_name: 'Lipid Panel', requested_date: '2026-03-14', priority: 'Normal', doctor: 'Dr. Patel' },
      ];
      
      const sampleCompleted = [
        { id: 'P0001LT0001', patient_name: 'John Doe', patient_id: 'P0001', test_name: 'Complete Blood Count (CBC)', completed_date: '2026-03-10', status: 'ready', doctor: 'Dr. Anderson' },
        { id: 'P0001LT0002', patient_name: 'John Doe', patient_id: 'P0001', test_name: 'Lipid Panel', completed_date: '2026-03-10', status: 'ready', doctor: 'Dr. Anderson' },
        { id: 'P0002LT0001', patient_name: 'Jane Smith', patient_id: 'P0002', test_name: 'Thyroid Function Panel', completed_date: '2026-02-15', status: 'ready', doctor: 'Dr. Anderson' },
      ];
      
      pendingTestsList = samplePending;
      completedTestsList = sampleCompleted;
      
      localStorage.setItem('pending_tests', JSON.stringify(samplePending));
      localStorage.setItem('completed_tests', JSON.stringify(sampleCompleted));
    }
    
    setPendingTests(pendingTestsList);
    setCompletedTests(completedTestsList);
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    router.push('/');
  };

  const openAddResultsModal = (test: any) => {
    setSelectedTest(test);
    setResultValue('');
    setUnit('');
    setNormalRange('');
    setShowModal(true);
  };

  const handleSubmitResults = () => {
    if (!resultValue || !unit || !normalRange) {
      toast.error('Please fill in all fields');
      return;
    }
    
    setSubmitting(true);
    
    // Get existing completed tests from localStorage
    const storedCompleted = localStorage.getItem('completed_tests');
    let completedTestsList = storedCompleted ? JSON.parse(storedCompleted) : [];
    
    // Get existing pending tests from localStorage
    const storedPending = localStorage.getItem('pending_tests');
    let pendingTestsList = storedPending ? JSON.parse(storedPending) : [];
    
    // Create completed test object
    const completedTest = {
      id: selectedTest.id,
      patient_name: selectedTest.patient_name,
      patient_id: selectedTest.patient_id,
      test_name: selectedTest.test_name,
      completed_date: new Date().toISOString().split('T')[0],
      status: 'ready',
      doctor: selectedTest.doctor,
      result_value: resultValue,
      unit: unit,
      normal_range: normalRange
    };
    
    // Add to completed tests
    completedTestsList.unshift(completedTest);
    localStorage.setItem('completed_tests', JSON.stringify(completedTestsList));
    
    // Remove from pending tests
    const updatedPending = pendingTestsList.filter((t: any) => t.id !== selectedTest.id);
    localStorage.setItem('pending_tests', JSON.stringify(updatedPending));
    
    // Update state
    setCompletedTests(completedTestsList);
    setPendingTests(updatedPending);
    
    toast.success(`Results for ${selectedTest.test_name} submitted successfully!`);
    setShowModal(false);
    setSelectedTest(null);
    setSubmitting(false);
  };

  // FIXED: This is the key function - navigate to results page
  const handleViewReport = (test: any) => {
    console.log("Viewing report for test:", test.id);
    router.push(`/results/${test.id}`);
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium">⚠️ High Priority</span>;
      default:
        return <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">Normal</span>;
    }
  };

  const pendingCount = pendingTests.length;
  const completedCount = completedTests.length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-green-500 p-2 rounded-xl">
              <Microscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Alatyon Hospital Lab</h1>
              <p className="text-xs text-gray-500">Laboratory Management System</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{user?.name || 'Lab Technician'}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Welcome, {user?.name?.split(' ')[0] || 'Lab Tech'}! 🔬</h2>
              <p className="text-purple-100 mt-1">You have {pendingCount} pending test{pendingCount !== 1 ? 's' : ''} to process</p>
            </div>
            <div className="flex gap-3">
              <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold">{pendingCount}</p>
                <p className="text-xs">Pending</p>
              </div>
              <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold">{completedCount}</p>
                <p className="text-xs">Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div><p className="text-2xl font-bold">{pendingCount}</p><p className="text-sm text-gray-500">Pending Tests</p></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div><p className="text-2xl font-bold">{completedCount}</p><p className="text-sm text-gray-500">Completed</p></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div><p className="text-2xl font-bold">12</p><p className="text-sm text-gray-500">Today's Patients</p></div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div><p className="text-2xl font-bold">98%</p><p className="text-sm text-gray-500">Accuracy Rate</p></div>
            </div>
          </div>
        </div>

        {/* Pending Tests Table */}
        <div className="bg-white rounded-xl shadow-sm border mb-8">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold">📋 Pending Tests</h3>
          </div>
          {loading ? (
            <div className="p-12 text-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto"></div></div>
          ) : pendingTests.length === 0 ? (
            <div className="p-12 text-center"><CheckCircle className="w-12 h-12 text-green-300 mx-auto mb-3" /><p>No pending tests. Great job!</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs">Patient</th>
                    <th className="px-6 py-3 text-left text-xs">Test Name</th>
                    <th className="px-6 py-3 text-left text-xs">Requested Date</th>
                    <th className="px-6 py-3 text-left text-xs">Doctor</th>
                    <th className="px-6 py-3 text-left text-xs">Priority</th>
                    <th className="px-6 py-3 text-left text-xs">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {pendingTests.map((test) => (
                    <tr key={test.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4"><div><p className="font-medium">{test.patient_name}</p><p className="text-xs text-gray-500">{test.patient_id}</p></div></td>
                      <td className="px-6 py-4 font-medium">{test.test_name}</td>
                      <td className="px-6 py-4">{test.requested_date}</td>
                      <td className="px-6 py-4">{test.doctor}</td>
                      <td className="px-6 py-4">{getPriorityBadge(test.priority)}</td>
                      <td className="px-6 py-4">
                        <button onClick={() => openAddResultsModal(test)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                          <PlusCircle className="w-4 h-4" /> Add Results
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Completed Tests Table */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold">✅ Completed Tests</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs">Patient</th>
                  <th className="px-6 py-3 text-left text-xs">Test Name</th>
                  <th className="px-6 py-3 text-left text-xs">Completed Date</th>
                  <th className="px-6 py-3 text-left text-xs">Doctor</th>
                  <th className="px-6 py-3 text-left text-xs">Status</th>
                  <th className="px-6 py-3 text-left text-xs">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {completedTests.map((test) => (
                  <tr key={test.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4"><div><p className="font-medium">{test.patient_name}</p><p className="text-xs text-gray-500">{test.patient_id}</p></div></td>
                    <td className="px-6 py-4">{test.test_name}</td>
                    <td className="px-6 py-4">{test.completed_date}</td>
                    <td className="px-6 py-4">{test.doctor}</td>
                    <td className="px-6 py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">{test.status}</span></td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleViewReport(test)}
                        className="text-blue-600 hover:text-blue-700 text-sm flex items-center gap-1"
                      >
                        <FileText className="w-4 h-4" /> View Report
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Results Modal */}
      {showModal && selectedTest && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="flex justify-between items-center p-6 border-b">
              <div><h3 className="text-xl font-bold">Enter Lab Results</h3><p className="text-sm text-gray-500">{selectedTest.test_name}</p></div>
              <button onClick={() => setShowModal(false)}><X className="w-5 h-5 text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-lg p-3"><p className="text-sm text-gray-500">Patient</p><p className="font-medium">{selectedTest.patient_name}</p><p className="text-xs text-gray-500">ID: {selectedTest.patient_id}</p></div>
              <div><label className="block text-sm font-medium mb-1">Result Value *</label><input type="text" value={resultValue} onChange={(e) => setResultValue(e.target.value)} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., 7.5" /></div>
              <div><label className="block text-sm font-medium mb-1">Unit *</label><input type="text" value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., mg/dL" /></div>
              <div><label className="block text-sm font-medium mb-1">Reference Range *</label><input type="text" value={normalRange} onChange={(e) => setNormalRange(e.target.value)} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., 4.0-11.0" /></div>
            </div>
            <div className="flex gap-3 p-6 pt-0">
              <button onClick={handleSubmitResults} disabled={submitting} className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                {submitting ? 'Submitting...' : 'Submit Results'}
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 border py-2 rounded-lg hover:bg-gray-50">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}