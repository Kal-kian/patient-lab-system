'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { login, setToken } from '@/lib/api';
import { Activity, Lock, Mail, Hospital, Stethoscope, Microscope, Phone, IdCard } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone' | 'patientId'>('email');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await login(identifier, password);
      setToken(data.token);
      toast.success(`Welcome back, ${data.user.name || data.user.email}!`);
      
      if (data.user.role === 'patient') {
        router.push('/dashboard');
      } else if (data.user.role === 'doctor') {
        router.push('/doctor-dashboard');
      } else if (data.user.role === 'lab_technician') {
        router.push('/lab-dashboard');
      } else if (data.user.role === 'admin') {
        router.push('/admin-dashboard');
      }
    } catch (error: any) {
      toast.error(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const getPlaceholder = () => {
    switch (loginMethod) {
      case 'email':
        return 'patient@hospital.com';
      case 'phone':
        return '+251912345678 or 0912345678';
      case 'patientId':
        return 'P0001, P0002, AL12345';
      default:
        return 'Email / Phone / Patient ID';
    }
  };

  const getIcon = () => {
    switch (loginMethod) {
      case 'email':
        return <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />;
      case 'phone':
        return <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />;
      case 'patientId':
        return <IdCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />;
      default:
        return <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Hospital Header */}
      <div className="bg-white shadow-sm border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-green-500 p-2 rounded-xl">
              <Hospital className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Alatyon Hospital</h1>
              <p className="text-sm text-gray-500">Patient Laboratory Results Portal</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-green-500 px-6 py-8 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-2xl mb-4">
                <Activity className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
              <p className="text-blue-50 mt-1">Access your lab results securely</p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Login Method Selection */}
              <div className="bg-gray-50 rounded-xl p-3">
                <label className="block text-sm font-medium text-gray-700 mb-2 text-center">
                  Login with
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setLoginMethod('email')}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      loginMethod === 'email'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod('phone')}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      loginMethod === 'phone'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <Phone className="w-4 h-4" />
                    Phone
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod('patientId')}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      loginMethod === 'patientId'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <IdCard className="w-4 h-4" />
                    Patient ID
                  </button>
                </div>
              </div>

              {/* Identifier Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {loginMethod === 'email' ? 'Email Address' : loginMethod === 'phone' ? 'Phone Number' : 'Patient ID'}
                </label>
                <div className="relative">
                  {getIcon()}
                  <input
                    type={loginMethod === 'email' ? 'email' : 'text'}
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder={getPlaceholder()}
                    required
                  />
                </div>
                {loginMethod === 'phone' && (
                  <p className="mt-1 text-xs text-gray-500">Use format: +251912345678 or 0912345678</p>
                )}
                {loginMethod === 'patientId' && (
                  <p className="mt-1 text-xs text-gray-500">Enter your Patient ID from your hospital card</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>

              {/* Register Link */}
              <div className="text-center pt-2">
                <p className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Link 
                    href="/register" 
                    className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
                  >
                    Create Account
                  </Link>
                </p>
              </div>
            </form>

            <div className="px-6 pb-6 text-center">
              <p className="text-sm text-gray-500">
                Need help? Contact our support team at{' '}
                <a href="tel:+251912345678" className="text-blue-600 hover:underline">
                  +251 912 345 678
                </a>
              </p>
            </div>
          </div>

          {/* Hospital Info Cards */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-3 text-center shadow-sm">
              <Stethoscope className="w-6 h-6 text-blue-600 mx-auto mb-1" />
              <p className="text-xs text-gray-500">Expert Doctors</p>
              <p className="text-lg font-bold text-gray-800">50+</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center shadow-sm">
              <Microscope className="w-6 h-6 text-green-600 mx-auto mb-1" />
              <p className="text-xs text-gray-500">Lab Tests</p>
              <p className="text-lg font-bold text-gray-800">200+</p>
            </div>
            <div className="bg-white rounded-xl p-3 text-center shadow-sm">
              <Activity className="w-6 h-6 text-red-500 mx-auto mb-1" />
              <p className="text-xs text-gray-500">Patients</p>
              <p className="text-lg font-bold text-gray-800">10K+</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}