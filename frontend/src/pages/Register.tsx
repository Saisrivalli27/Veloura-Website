import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<1 | 2>(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    let timer: any;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const requestOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.email) return setError("Email is required");
    
    setError('');
    setLoading(true);

    try {
      await axios.post('/api/auth/request-otp', { email: formData.email });
      setStep(2);
      setCountdown(120);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const verifyAndRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || otp.length !== 6) return setError("Please enter a 6-digit code");
    
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/api/auth/register', { ...formData, otp });
      login(response.data.accessToken, response.data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to register. Please check your code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-ivory flex items-center justify-center py-20 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-r from-[#cfa45d] to-transparent blur-3xl"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-l from-[#cfa45d] to-transparent blur-3xl"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-md w-full bg-ink-black/40 backdrop-blur-md p-8 md:p-12 shadow-2xl border border-ivory/10 z-10"
      >
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-ivory mb-3">
            {step === 1 ? 'Join The Atelier' : 'Verify Email'}
          </h1>
          <p className="text-ivory/50 text-sm font-light">
            {step === 1 
              ? 'Create an account to unlock premium access.'
              : `We sent a 6-digit code to ${formData.email}`}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {step === 1 ? (
          <>
            <form onSubmit={requestOtp} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">First Name</label>
                  <input 
                    type="text" 
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d] transition-colors placeholder:text-ivory/20"
                    placeholder="First Name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">Last Name</label>
                  <input 
                    type="text" 
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d] transition-colors placeholder:text-ivory/20"
                    placeholder="Last Name"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d] transition-colors placeholder:text-ivory/20"
                  placeholder="Enter your email"
                />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">Password</label>
                <input 
                  type="password" 
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d] transition-colors placeholder:text-ivory/20"
                  placeholder="Create a secure password"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#cfa45d] text-ink-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-ivory transition-colors mt-8 flex items-center justify-center gap-2"
              >
                {loading ? 'Sending Code...' : 'Continue'}
              </button>
            </form>

            <p className="text-center text-sm text-ivory/50 mt-8 font-light">
              Already have an account? <Link to="/login" className="text-[#cfa45d] font-medium hover:text-ivory transition-colors">Sign in here</Link>
            </p>
          </>
        ) : (
          <form onSubmit={verifyAndRegister} className="space-y-5">
            <div>
              <label htmlFor="otp-input" className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">6-Digit Code</label>
              <input 
                id="otp-input"
                name="otp"
                type="text" 
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-center text-2xl tracking-[0.5em] text-ivory focus:outline-none focus:border-[#cfa45d] transition-colors placeholder:text-ivory/10"
                placeholder="------"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#cfa45d] text-ink-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-ivory transition-colors mt-8 disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify & Register'}
            </button>
            
            <div className="flex flex-col items-center gap-3 mt-6">
              <button 
                type="button" 
                onClick={() => requestOtp()}
                disabled={countdown > 0 || loading}
                className="text-xs text-ivory/50 hover:text-ivory transition-colors disabled:hover:text-ivory/50"
              >
                {countdown > 0 ? `Resend code in ${countdown}s` : 'Resend code'}
              </button>
              
              <button 
                type="button" 
                onClick={() => {
                  setStep(1);
                  setOtp('');
                  setError('');
                }}
                className="text-xs text-[#cfa45d] hover:text-ivory transition-colors"
              >
                Edit details
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
