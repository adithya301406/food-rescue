
import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (name: string, phone: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'DETAILS' | 'OTP'>('DETAILS');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validatePhone = (p: string) => {
    return /^[789]\d{9}$/.test(p);
  };

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter a valid name');
      return;
    }

    if (!validatePhone(phone)) {
      setError('Phone number must be 10 digits and start with 7, 8, or 9');
      return;
    }

    setIsLoading(true);
    // Simulate API call to send OTP
    setTimeout(() => {
      setIsLoading(false);
      setStep('OTP');
    }, 1000);
  };

  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const fullOtp = otp.join('');

    if (fullOtp.length < 4) {
      setError('Please enter the 4-digit OTP');
      return;
    }

    setIsLoading(true);
    // Simulate verification (Accepting any 4-digit OTP for demo purposes)
    setTimeout(() => {
      setIsLoading(false);
      onLogin(name, phone);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8 pb-0 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg mb-4">
            <i className="fa-solid fa-hand-holding-heart text-3xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome to FoodShare</h1>
          <p className="text-slate-500 mt-2">
            {step === 'DETAILS' ? 'Enter your details to get started' : 'Enter the 4-digit code sent to your phone'}
          </p>
        </div>

        <div className="p-8 pt-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm font-medium rounded-xl flex items-center gap-2">
              <i className="fa-solid fa-circle-exclamation"></i>
              {error}
            </div>
          )}

          {step === 'DETAILS' ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i className="fa-solid fa-user"></i>
                  </div>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all font-medium"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5 ml-1">Phone Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <input
                    type="tel"
                    placeholder="e.g. 7890123456"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all font-medium"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength={10}
                    required
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-2 ml-1">Must be 10 digits starting with 7, 8, or 9.</p>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : 'Send OTP'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="flex justify-between gap-3">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    className="w-full h-14 bg-slate-50 border border-slate-200 rounded-2xl text-center text-xl font-bold focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all"
                    value={digit}
                    onChange={(e) => handleOtpChange(e.target.value, idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
                        document.getElementById(`otp-${idx - 1}`)?.focus();
                      }
                    }}
                    required
                  />
                ))}
              </div>
              <div className="text-center">
                <button 
                  type="button" 
                  onClick={() => setStep('DETAILS')}
                  className="text-emerald-600 text-sm font-bold hover:underline"
                >
                  Change details?
                </button>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50"
              >
                {isLoading ? <i className="fa-solid fa-spinner fa-spin"></i> : 'Verify & Login'}
              </button>
            </form>
          )}
        </div>
      </div>
      
      <p className="mt-8 text-slate-400 text-xs font-medium">
        By continuing, you agree to our Terms and Privacy Policy.
      </p>
    </div>
  );
};

export default LoginPage;
