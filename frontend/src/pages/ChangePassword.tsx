import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

export default function ChangePassword() {
  const [formData, setFormData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (formData.newPassword !== formData.confirmPassword) {
      return setError('New passwords do not match');
    }
    
    if (formData.newPassword.length < 6) {
      return setError('Password must be at least 6 characters');
    }

    setLoading(true);

    try {
      const response = await axios.post('/api/auth/change-password', {
        email: user?.email,
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword
      });
      
      login(response.data.accessToken, response.data.user);
      
      if (response.data.user.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-ivory flex items-center justify-center py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-ink-black/40 backdrop-blur-md p-8 md:p-12 shadow-2xl border border-ivory/10 z-10"
      >
        <div className="text-center mb-10">
          <h1 className="font-serif text-2xl md:text-3xl text-ivory mb-3">Update Password</h1>
          <p className="text-ivory/50 text-sm font-light">For security reasons, you must change your password before continuing.</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">Current Password</label>
            <input 
              type="password" 
              name="oldPassword"
              required
              value={formData.oldPassword}
              onChange={handleChange}
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
            />
          </div>
          
          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">New Password</label>
            <input 
              type="password" 
              name="newPassword"
              required
              value={formData.newPassword}
              onChange={handleChange}
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
            />
          </div>
          
          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">Confirm New Password</label>
            <input 
              type="password" 
              name="confirmPassword"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#cfa45d] text-ink-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-ivory transition-colors mt-8"
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
