import React from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const handleGoogleLogin = () => {
    // In a real app, this redirects to backend OAuth endpoint
    window.location.href = 'http://localhost:8080/oauth2/authorize/google';
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full bg-white p-8 md:p-12 shadow-sm border border-champagne/40">
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl text-ink-black mb-2">Welcome Back</h1>
          <p className="text-ink-black/60 text-sm">Sign in to access your account, wishlist, and orders.</p>
        </div>

        {/* OAuth Button */}
        <button 
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white border border-champagne text-ink-black py-3 px-4 hover:bg-champagne/10 transition-colors mb-6"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            <path fill="none" d="M1 1h22v22H1z" />
          </svg>
          <span className="text-sm font-medium">Continue with Google</span>
        </button>

        <div className="relative flex items-center justify-center mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-champagne"></div>
          </div>
          <span className="relative bg-white px-4 text-xs text-ink-black/40 uppercase tracking-widest">Or</span>
        </div>

        {/* Email Form */}
        <form className="space-y-5">
          <div>
            <label className="block text-xs font-semibold tracking-wider text-muted-taupe uppercase mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full border border-champagne/60 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-dusty-rose transition-colors"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-semibold tracking-wider text-muted-taupe uppercase">Password</label>
              <a href="#" className="text-xs text-dusty-rose hover:text-ink-black transition-colors">Forgot?</a>
            </div>
            <input 
              type="password" 
              className="w-full border border-champagne/60 bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-dusty-rose transition-colors"
              placeholder="Enter your password"
            />
          </div>

          <button 
            type="button" 
            className="w-full bg-ink-black text-ivory py-3 text-sm font-medium tracking-widest uppercase hover:bg-ink-black/90 transition-colors mt-4"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-ink-black/60 mt-8">
          Don't have an account? <Link to="/register" className="text-ink-black font-medium hover:text-dusty-rose transition-colors">Register here</Link>
        </p>
      </div>
    </div>
  );
}
