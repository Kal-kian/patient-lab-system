'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { 
  ArrowLeft, Download, Printer, Activity, 
  TrendingUp, TrendingDown, Minus, User, Calendar, Stethoscope
} from 'lucide-react';

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const testId = params.testId as string;
  
  const [test, setTest] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      router.push('/');
      return;
    }
    loadTestData();
  }, [testId]);

  const loadTestData = () => {
    console.log("🔍 Loading test ID:", testId);
    
    // Complete database of ALL valid tests
    const testsDatabase: Record<string, any> = {
      // John Doe's tests (P0001)
      'P0001LT0001': {
        test: { id: 'P0001LT0001', test_name: 'Complete Blood Count (CBC)', test_date: '2026-03-10', patient_name: 'John Doe', patient_id: 'P0001', doctor: 'Dr. Anderson', status: 'ready' },
        results: [
          { id: '1', parameter_name: 'WBC', result_value: 15200, unit: 'cells/mcL', normal_min: 4000, normal_max: 11000, status: 'high', explanation: '⚠️ Your white blood cells are HIGHER than normal. This may indicate an infection.' },
          { id: '2', parameter_name: 'Hemoglobin', result_value: 11.2, unit: 'g/dL', normal_min: 12, normal_max: 16, status: 'low', explanation: '⚠️ Your hemoglobin is LOW. This may indicate anemia.' },
          { id: '3', parameter_name: 'Platelets', result_value: 310000, unit: 'cells/mcL', normal_min: 150000, normal_max: 450000, status: 'normal', explanation: '✅ Your platelet count is NORMAL.' }
        ]
      },
      'P0001LT0002': {
        test: { id: 'P0001LT0002', test_name: 'Lipid Panel', test_date: '2026-03-10', patient_name: 'John Doe', patient_id: 'P0001', doctor: 'Dr. Anderson', status: 'ready' },
        results: [
          { id: '1', parameter_name: 'Total Cholesterol', result_value: 240, unit: 'mg/dL', normal_min: 125, normal_max: 200, status: 'high', explanation: '⚠️ Your total cholesterol is HIGH. Please consult your doctor.' },
          { id: '2', parameter_name: 'LDL Cholesterol', result_value: 160, unit: 'mg/dL', normal_min: 0, normal_max: 100, status: 'high', explanation: '⚠️ Your LDL (bad) cholesterol is HIGH.' },
          { id: '3', parameter_name: 'HDL Cholesterol', result_value: 55, unit: 'mg/dL', normal_min: 40, normal_max: 60, status: 'normal', explanation: '✅ Your HDL cholesterol is NORMAL.' },
          { id: '4', parameter_name: 'Triglycerides', result_value: 180, unit: 'mg/dL', normal_min: 0, normal_max: 150, status: 'high', explanation: '⚠️ Your triglycerides are HIGH.' }
        ]
      },
      // Jane Smith's tests (P0002)
      'P0002LT0001': {
        test: { id: 'P0002LT0001', test_name: 'Thyroid Function Panel', test_date: '2026-02-15', patient_name: 'Jane Smith', patient_id: 'P0002', doctor: 'Dr. Anderson', status: 'ready' },
        results: [
          { id: '1', parameter_name: 'TSH', result_value: 2.5, unit: 'mIU/L', normal_min: 0.4, normal_max: 4.5, status: 'normal', explanation: '✅ Your TSH is NORMAL. Thyroid function is healthy.' },
          { id: '2', parameter_name: 'T4 Free', result_value: 1.2, unit: 'ng/dL', normal_min: 0.8, normal_max: 1.8, status: 'normal', explanation: '✅ Your Free T4 is NORMAL.' },
          { id: '3', parameter_name: 'T3 Free', result_value: 3.2, unit: 'pg/mL', normal_min: 2.3, normal_max: 4.2, status: 'normal', explanation: '✅ Your Free T3 is NORMAL.' }
        ]
      },
      'P0002LT0003': {
        test: { id: 'P0002LT0003', test_name: 'Vitamin D Test', test_date: '2026-03-05', patient_name: 'Jane Smith', patient_id: 'P0002', doctor: 'Dr. Anderson', status: 'ready' },
        results: [
          { id: '1', parameter_name: 'Vitamin D', result_value: 18, unit: 'ng/mL', normal_min: 30, normal_max: 100, status: 'low', explanation: '⚠️ Your Vitamin D is LOW. Consider supplements and sunlight exposure.' }
        ]
      },
      // Bob Wilson's tests (P0003) - Pending
      'P0003LT0002': {
        test: { id: 'P0003LT0002', test_name: 'Basic Metabolic Panel', test_date: '2026-03-12', patient_name: 'Bob Wilson', patient_id: 'P0003', doctor: 'Dr. Patel', status: 'pending' },
        results: [
          { id: '1', parameter_name: 'Test Status', result_value: 'Pending', unit: '', normal_min: 0, normal_max: 0, status: 'pending', explanation: '⏳ Your test results are being processed. Please check back later.' }
        ]
      },
      // Sarah Johnson's tests (P0004)
      'P0004LT0001': {
        test: { id: 'P0004LT0001', test_name: 'Complete Blood Count (CBC)', test_date: '2026-03-08', patient_name: 'Sarah Johnson', patient_id: 'P0004', doctor: 'Dr. Patel', status: 'ready' },
        results: [
          { id: '1', parameter_name: 'WBC', result_value: 8200, unit: 'cells/mcL', normal_min: 4000, normal_max: 11000, status: 'normal', explanation: '✅ Your WBC count is NORMAL.' },
          { id: '2', parameter_name: 'Hemoglobin', result_value: 13.8, unit: 'g/dL', normal_min: 12, normal_max: 16, status: 'normal', explanation: '✅ Your hemoglobin is NORMAL.' },
          { id: '3', parameter_name: 'Platelets', result_value: 280000, unit: 'cells/mcL', normal_min: 150000, normal_max: 450000, status: 'normal', explanation: '✅ Your platelet count is NORMAL.' }
        ]
      },
      // Mike Brown's tests (P0005)
      'P0005LT0002': {
        test: { id: 'P0005LT0002', test_name: 'Lipid Panel', test_date: '2026-03-14', patient_name: 'Mike Brown', patient_id: 'P0005', doctor: 'Dr. Patel', status: 'pending' },
        results: [
          { id: '1', parameter_name: 'Test Status', result_value: 'Pending', unit: '', normal_min: 0, normal_max: 0, status: 'pending', explanation: '⏳ Your lipid panel results are being processed. Results will be available within 24-48 hours.' }
        ]
      }
    };

    // Check if test exists
    const data = testsDatabase[testId];
    
    if (!data) {
      console.error("❌ Test not found:", testId);
      toast.error(`Test ${testId} not found.`);
      setLoading(false);
      return;
    }

    setTest(data.test);
    setResults(data.results);
    setLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'high': return 'bg-red-100 text-red-700';
      case 'low': return 'bg-orange-100 text-orange-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-green-100 text-green-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'high': return <TrendingUp className="w-4 h-4" />;
      case 'low': return <TrendingDown className="w-4 h-4" />;
      case 'pending': return <Activity className="w-4 h-4" />;
      default: return <Minus className="w-4 h-4" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'high': return 'High';
      case 'low': return 'Low';
      case 'pending': return 'Pending';
      default: return 'Normal';
    }
  };

  const handlePrint = () => window.print();
  
  const handleDownload = () => {
    const reportData = { test, results, downloadedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lab_results_${testId}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Report downloaded');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!test) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Activity className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Test Not Found</h2>
          <p className="text-gray-500 mb-4">The test "{testId}" does not exist in our records.</p>
          <Link href="/dashboard" className="text-blue-600 hover:underline">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-600">
            <ArrowLeft className="w-5 h-5" /> Back to Dashboard
          </Link>
          <div className="flex gap-2">
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <Printer className="w-4 h-4" /> Print
            </button>
            <button onClick={handleDownload} className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <Download className="w-4 h-4" /> Download
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hospital Header */}
        <div className="text-center mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-green-500 p-3 rounded-2xl inline-block mb-2">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold">Alatyon Hospital</h1>
          <p className="text-gray-500">Clinical Laboratory Department</p>
        </div>

        {/* Test Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold">{test?.test_name}</h2>
              <p className="text-gray-500 mt-1">Laboratory Test Report</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Test ID</p>
              <p className="font-mono text-sm">{test?.id}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <div><p className="text-xs text-gray-500">Patient</p><p className="font-medium text-sm">{test?.patient_name}</p></div>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <div><p className="text-xs text-gray-500">Patient ID</p><p className="font-medium text-sm">{test?.patient_id}</p></div>
            </div>
            <div className="flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-gray-400" />
              <div><p className="text-xs text-gray-500">Doctor</p><p className="font-medium text-sm">{test?.doctor}</p></div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <div><p className="text-xs text-gray-500">Date</p><p className="font-medium text-sm">{test?.test_date}</p></div>
            </div>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">Parameter</th>
                <th className="px-6 py-3 text-left">Result</th>
                <th className="px-6 py-3 text-left">Reference Range</th>
                <th className="px-6 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {results.map((result, idx) => (
                <tr key={idx}>
                  <td className="px-6 py-4 font-medium">{result.parameter_name}</td>
                  <td className="px-6 py-4">{result.result_value} {result.unit}</td>
                  <td className="px-6 py-4 text-gray-500">{result.normal_min} - {result.normal_max} {result.unit}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                      {getStatusIcon(result.status)} {getStatusText(result.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Explanations */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">📋 Understanding Your Results</h3>
          {results.map((result, idx) => (
            <div key={`exp-${idx}`} className={`p-4 rounded-xl ${
              result.status === 'pending' ? 'bg-yellow-50 border border-yellow-100' :
              result.status === 'normal' ? 'bg-green-50 border border-green-100' : 
              'bg-blue-50 border border-blue-100'
            }`}>
              <p className="font-medium">{result.parameter_name}</p>
              <p className="mt-1 text-sm">{result.explanation}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-xs text-gray-400">
          <p>This report is for informational purposes only. Please consult with your healthcare provider.</p>
        </div>
      </div>
    </div>
  );
}