import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Save, Lock } from 'lucide-react';

export default function ProfileSettings() {
  const { user, login } = useAuth();
  const { showToast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || ''
  });
  
  const [passData, setPassData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.put('/api/profile', formData);
      const updatedUser = response.data.user;
      const token = localStorage.getItem('token') || '';
      login(token, updatedUser); // Update local context
      showToast({ message: 'Profile updated successfully!', type: 'success' });
    } catch (err) {
      showToast({ message: 'Failed to update profile.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passData.newPassword !== passData.confirmPassword) {
      showToast({ message: 'New passwords do not match.', type: 'error' });
      return;
    }
    setPassLoading(true);
    try {
      await axios.put('/api/profile/password', {
        currentPassword: passData.currentPassword,
        newPassword: passData.newPassword
      });
      showToast({ message: 'Password updated successfully!', type: 'success' });
      setPassData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      showToast({ message: err.response?.data?.message || 'Failed to update password.', type: 'error' });
    } finally {
      setPassLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-serif text-ink-black mb-6">Account Settings</h2>
      
      <div className="bg-ivory rounded-xl p-6 mb-8 border border-champagne/30">
        <h3 className="text-lg font-bold text-ink-black mb-4 flex items-center gap-2">
          <Save size={18} /> Update Details
        </h3>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">First Name</label>
              <input 
                type="text" 
                value={formData.firstName}
                onChange={e => setFormData({...formData, firstName: e.target.value})}
                className="w-full bg-white border border-champagne/40 rounded px-4 py-2 focus:outline-none focus:border-ink-black"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">Last Name</label>
              <input 
                type="text" 
                value={formData.lastName}
                onChange={e => setFormData({...formData, lastName: e.target.value})}
                className="w-full bg-white border border-champagne/40 rounded px-4 py-2 focus:outline-none focus:border-ink-black"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">Phone</label>
              <input 
                type="tel" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-white border border-champagne/40 rounded px-4 py-2 focus:outline-none focus:border-ink-black"
              />
            </div>
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="mt-4 bg-ink-black text-ivory px-6 py-2 rounded text-sm font-bold tracking-wider uppercase hover:bg-ink-black/80 transition-colors disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      <div className="bg-ivory rounded-xl p-6 mb-8 border border-champagne/30">
        <h3 className="text-lg font-bold text-ink-black mb-4 flex items-center gap-2">
          <Lock size={18} /> Change Password
        </h3>
        <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
          <div>
            <label className="block text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">Current Password</label>
            <input 
              type="password" 
              value={passData.currentPassword}
              onChange={e => setPassData({...passData, currentPassword: e.target.value})}
              className="w-full bg-white border border-champagne/40 rounded px-4 py-2 focus:outline-none focus:border-ink-black"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">New Password</label>
            <input 
              type="password" 
              value={passData.newPassword}
              onChange={e => setPassData({...passData, newPassword: e.target.value})}
              className="w-full bg-white border border-champagne/40 rounded px-4 py-2 focus:outline-none focus:border-ink-black"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">Confirm New Password</label>
            <input 
              type="password" 
              value={passData.confirmPassword}
              onChange={e => setPassData({...passData, confirmPassword: e.target.value})}
              className="w-full bg-white border border-champagne/40 rounded px-4 py-2 focus:outline-none focus:border-ink-black"
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={passLoading}
            className="mt-4 bg-ink-black text-ivory px-6 py-2 rounded text-sm font-bold tracking-wider uppercase hover:bg-ink-black/80 transition-colors disabled:opacity-50"
          >
            {passLoading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
