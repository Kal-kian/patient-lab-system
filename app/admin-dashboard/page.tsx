'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import ThemeToggle from '../components/ThemeToggle';
import { 
  Users, UserPlus, Shield, Stethoscope, 
  Microscope, LogOut, Search, Edit2, Trash2, 
  CheckCircle, XCircle, X
} from 'lucide-react';

interface SystemUser {
  id: string;
  email: string;
  password: string;
  name: string;
  role: 'patient' | 'doctor' | 'lab_technician' | 'admin';
  phone?: string;
  specialty?: string;
  employeeId?: string;
  joinDate?: string;
  status: 'active' | 'inactive';
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [users, setUsers] = useState<SystemUser[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<SystemUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<SystemUser | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'doctor',
    phone: '',
    specialty: '',
    employeeId: ''
  });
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
      if (userData.role !== 'admin') {
        toast.error('Access denied. Admin only.');
        router.push('/dashboard');
        return;
      }
    }
    
    loadUsers();
  }, []);

  const loadUsers = () => {
    const storedUsers = localStorage.getItem('system_users');
    
    if (storedUsers) {
      const parsedUsers = JSON.parse(storedUsers);
      setUsers(parsedUsers);
      setFilteredUsers(parsedUsers);
    } else {
      const defaultUsers: SystemUser[] = [
        { id: 'P0001', name: 'Test Patient', email: 'test@patient.com', password: 'Patient123', role: 'patient', phone: '+251912345678', status: 'active', joinDate: '2026-01-15' },
        { id: 'P0002', name: 'John Doe', email: 'john.doe@email.com', password: 'Patient123', role: 'patient', phone: '+251923456789', status: 'active', joinDate: '2026-02-10' },
        { id: 'D0001', name: 'Dr. Sarah Anderson', email: 'dr.anderson@hospital.com', password: 'Patient123', role: 'doctor', phone: '+251912345670', specialty: 'Internal Medicine', employeeId: 'DOC001', status: 'active', joinDate: '2020-03-15' },
        { id: 'LT0001', name: 'Mike Johnson', email: 'lab.tech1@hospital.com', password: 'Patient123', role: 'lab_technician', phone: '+251934567801', employeeId: 'LAB001', status: 'active', joinDate: '2021-06-20' },
        { id: 'ADMIN001', name: 'System Administrator', email: 'admin@alatyon.com', password: 'Admin123', role: 'admin', phone: '+251945678901', status: 'active', joinDate: '2020-01-01' }
      ];
      setUsers(defaultUsers);
      setFilteredUsers(defaultUsers);
      localStorage.setItem('system_users', JSON.stringify(defaultUsers));
    }
    setLoading(false);
  };

  // Save users to localStorage and update state
  const saveUsers = (newUsers: SystemUser[]) => {
    setUsers(newUsers);
    localStorage.setItem('system_users', JSON.stringify(newUsers));
    
    // Apply current filters
    let filtered = [...newUsers];
    if (searchTerm) {
      filtered = filtered.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedRole !== 'all') {
      filtered = filtered.filter(u => u.role === selectedRole);
    }
    setFilteredUsers(filtered);
  };

  const handleToggleStatus = (user: SystemUser) => {
    const updatedUsers = users.map(u => 
      u.id === user.id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
    );
    saveUsers(updatedUsers);
    toast.success(`${user.name} status updated`);
  };

  const handleDeleteUser = (user: SystemUser) => {
    if (user.role === 'admin') {
      toast.error('Cannot delete admin user');
      return;
    }
    
    if (confirm(`Delete ${user.name}?`)) {
      const updatedUsers = users.filter(u => u.id !== user.id);
      saveUsers(updatedUsers);
      toast.success(`${user.name} deleted`);
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    let filtered = [...users];
    if (value) {
      filtered = filtered.filter(u => 
        u.name.toLowerCase().includes(value.toLowerCase()) ||
        u.email.toLowerCase().includes(value.toLowerCase()) ||
        u.id.toLowerCase().includes(value.toLowerCase())
      );
    }
    if (selectedRole !== 'all') {
      filtered = filtered.filter(u => u.role === selectedRole);
    }
    setFilteredUsers(filtered);
  };

  const handleRoleFilter = (role: string) => {
    setSelectedRole(role);
    
    let filtered = [...users];
    if (searchTerm) {
      filtered = filtered.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (role !== 'all') {
      filtered = filtered.filter(u => u.role === role);
    }
    setFilteredUsers(filtered);
  };

  const handleAddUser = () => {
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'doctor',
      phone: '',
      specialty: '',
      employeeId: ''
    });
    setShowAddModal(true);
  };

  const handleEditUser = (user: SystemUser) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
      phone: user.phone || '',
      specialty: user.specialty || '',
      employeeId: user.employeeId || ''
    });
    setShowEditModal(true);
  };

  const handleSubmitAdd = async () => {
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please fill all required fields');
      return;
    }

    setSubmitting(true);

    let prefix = '';
    let nextNumber = 1;
    
    if (formData.role === 'doctor') {
      prefix = 'D';
      const doctors = users.filter(u => u.role === 'doctor');
      nextNumber = doctors.length + 1;
    } else {
      prefix = 'LT';
      const techs = users.filter(u => u.role === 'lab_technician');
      nextNumber = techs.length + 1;
    }
    
    const newId = `${prefix}${String(nextNumber).padStart(4, '0')}`;

    const newUser: SystemUser = {
      id: newId,
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role: formData.role as 'doctor' | 'lab_technician',
      phone: formData.phone,
      specialty: formData.specialty,
      employeeId: formData.employeeId,
      status: 'active',
      joinDate: new Date().toISOString().split('T')[0]
    };

    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);
    
    toast.success(`${formData.name} added as ${formData.role}`);
    setShowAddModal(false);
    setSubmitting(false);
  };

  const handleSubmitEdit = async () => {
    if (!formData.name || !formData.email) {
      toast.error('Please fill all required fields');
      return;
    }

    setSubmitting(true);

    const updatedUsers = users.map(u => 
      u.id === selectedUser?.id ? {
        ...u,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        specialty: formData.specialty,
        employeeId: formData.employeeId,
        ...(formData.password && { password: formData.password })
      } : u
    );

    saveUsers(updatedUsers);
    toast.success(`${formData.name} updated`);
    setShowEditModal(false);
    setSubmitting(false);
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'doctor':
        return <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1"><Stethoscope className="w-3 h-3" /> Doctor</span>;
      case 'lab_technician':
        return <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1"><Microscope className="w-3 h-3" /> Lab Tech</span>;
      case 'patient':
        return <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1"><Users className="w-3 h-3" /> Patient</span>;
      case 'admin':
        return <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1"><Shield className="w-3 h-3" /> Admin</span>;
      default:
        return <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">{role}</span>;
    }
  };

  const stats = {
    totalDoctors: users.filter(u => u.role === 'doctor').length,
    totalLabTechs: users.filter(u => u.role === 'lab_technician').length,
    totalPatients: users.filter(u => u.role === 'patient').length,
    activeUsers: users.filter(u => u.status === 'active').length
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-2 rounded-xl">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">Admin Panel</h1>
                <p className="text-xs text-gray-500">User Management</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <button
                onClick={() => {
                  localStorage.clear();
                  router.push('/');
                }}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
            <p className="text-2xl font-bold">{stats.totalDoctors}</p>
            <p className="text-sm text-gray-500">Doctors</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
            <p className="text-2xl font-bold">{stats.totalLabTechs}</p>
            <p className="text-sm text-gray-500">Lab Techs</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
            <p className="text-2xl font-bold">{stats.totalPatients}</p>
            <p className="text-sm text-gray-500">Patients</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm">
            <p className="text-2xl font-bold">{stats.activeUsers}</p>
            <p className="text-sm text-gray-500">Active</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border p-4 mb-6">
          <div className="flex flex-wrap justify-between gap-4">
            <div className="flex gap-2">
              <button onClick={() => handleRoleFilter('all')} className={`px-3 py-1 rounded-lg text-sm ${selectedRole === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>All</button>
              <button onClick={() => handleRoleFilter('doctor')} className={`px-3 py-1 rounded-lg text-sm ${selectedRole === 'doctor' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Doctors</button>
              <button onClick={() => handleRoleFilter('lab_technician')} className={`px-3 py-1 rounded-lg text-sm ${selectedRole === 'lab_technician' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>Lab Techs</button>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search..." value={searchTerm} onChange={handleSearch} className="pl-9 pr-4 py-1 border rounded-lg w-48" />
              </div>
              <button onClick={handleAddUser} className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-lg text-sm">
                <UserPlus className="w-4 h-4" /> Add User
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr><th className="px-4 py-3 text-left text-xs">ID</th><th className="px-4 py-3 text-left text-xs">Name</th><th className="px-4 py-3 text-left text-xs">Email</th><th className="px-4 py-3 text-left text-xs">Role</th><th className="px-4 py-3 text-left text-xs">Status</th><th className="px-4 py-3 text-left text-xs">Actions</th></tr>
              </thead>
              <tbody className="divide-y">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{user.id}</td>
                    <td className="px-4 py-3 font-medium">{user.name}</td>
                    <td className="px-4 py-3 text-sm">{user.email}</td>
                    <td className="px-4 py-3">{getRoleBadge(user.role)}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => handleToggleStatus(user)} className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 ${user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {user.status === 'active' ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        {user.status}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      {user.role !== 'admin' && (
                        <div className="flex gap-2">
                          <button onClick={() => handleEditUser(user)} className="text-blue-600 hover:bg-blue-50 p-1 rounded"><Edit2 className="w-4 h-4" /></button>
                          <button onClick={() => handleDeleteUser(user)} className="text-red-600 hover:bg-red-50 p-1 rounded"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="flex justify-between p-4 border-b"><h3 className="text-lg font-bold">Add User</h3><button onClick={() => setShowAddModal(false)}><X /></button></div>
            <div className="p-4 space-y-3">
              <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded" />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-2 border rounded" />
              <input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full p-2 border rounded" />
              <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full p-2 border rounded"><option value="doctor">Doctor</option><option value="lab_technician">Lab Technician</option></select>
            </div>
            <div className="flex gap-3 p-4 pt-0"><button onClick={handleSubmitAdd} disabled={submitting} className="flex-1 bg-blue-600 text-white py-2 rounded">{submitting ? 'Adding...' : 'Add'}</button><button onClick={() => setShowAddModal(false)} className="flex-1 border py-2 rounded">Cancel</button></div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full">
            <div className="flex justify-between p-4 border-b"><h3 className="text-lg font-bold">Edit User</h3><button onClick={() => setShowEditModal(false)}><X /></button></div>
            <div className="p-4 space-y-3">
              <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded" />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-2 border rounded" />
              <input type="password" placeholder="New Password (optional)" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full p-2 border rounded" />
            </div>
            <div className="flex gap-3 p-4 pt-0"><button onClick={handleSubmitEdit} disabled={submitting} className="flex-1 bg-blue-600 text-white py-2 rounded">{submitting ? 'Saving...' : 'Save'}</button><button onClick={() => setShowEditModal(false)} className="flex-1 border py-2 rounded">Cancel</button></div>
          </div>
        </div>
      )}
    </div>
  );
}