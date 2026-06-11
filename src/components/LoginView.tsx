import React, { useState } from 'react';
import { User } from '../types';
import { Lock, Mail, User as UserIcon, Phone, MapPin, Sparkles, CheckCircle, AlertOctagon } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (user: User) => void;
  setCurrentTab: (tab: string) => void;
}

export default function LoginView({ onLoginSuccess, setCurrentTab }: LoginViewProps) {
  const [formMode, setFormMode] = useState<'signin' | 'signup'>('signin');
  
  // Sign In inputs
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Sign Up inputs
  const [fullName, setFullName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [phone, setPhone] = useState('03370338321');
  const [address, setAddress] = useState('North Karachi, Karachi, Pakistan');

  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [successText, setSuccessText] = useState('');

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInEmail || !signInPassword) return;

    setLoading(true);
    setErrorText('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: signInEmail, password: signInPassword })
      });

      const result = await response.json();
      if (result.success) {
        onLoginSuccess(result.user);
        setCurrentTab('home');
      } else {
        setErrorText(result.error || 'Invalid credentials.');
      }
    } catch (err) {
      console.error(err);
      setErrorText('Database communication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpEmail || !signUpPassword || !fullName) return;

    setLoading(true);
    setErrorText('');
    setSuccessText('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email: signUpEmail,
          password: signUpPassword,
          phone,
          address
        })
      });

      const result = await response.json();
      if (result.success) {
        setSuccessText('Account registered! Please sign in with your password.');
        setFormMode('signin');
        setSignInEmail(signUpEmail);
        setSignUpPassword('');
      } else {
        setErrorText(result.error || 'Registration failed.');
      }
    } catch (err) {
      console.error(err);
      setErrorText('Registration system error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-transparent py-16 flex items-center justify-center min-h-[80vh]">
      <div className="mx-auto max-w-md w-full px-4 sm:px-6">
        
        {/* Auth selector panel using glass design */}
        <div className="glass-card rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Header branding with dark glass effect */}
          <div className="bg-[#2a2a2a] text-center p-8 space-y-2 relative border-b border-white/10 text-white">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white font-serif font-bold text-lg">
              R
            </div>
            <h3 className="font-serif text-lg font-bold">Royal Flavors Club</h3>
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest font-mono">Unlock Luxury Dining Keys</p>
          </div>

          {/* Selector keys */}
          <div className="flex border-b border-white/10">
            <button
              onClick={() => {
                setFormMode('signin');
                setErrorText('');
              }}
              className={`flex-1 py-3.5 text-xs font-bold tracking-widest uppercase border-b-2 transition ${
                formMode === 'signin' 
                  ? 'border-brand text-[#2a2a2a] bg-white/30' 
                  : 'border-transparent text-gray-400 hover:text-[#2a2a2a]'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setFormMode('signup');
                setErrorText('');
              }}
              className={`flex-1 py-3.5 text-xs font-bold tracking-widest uppercase border-b-2 transition ${
                formMode === 'signup' 
                  ? 'border-brand text-[#2a2a2a] bg-white/30' 
                  : 'border-transparent text-gray-400 hover:text-[#2a2a2a]'
              }`}
            >
              Create Account
            </button>
          </div>

          <div className="p-8">
            
            {successText && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 text-[11px] text-emerald-800 font-bold flex items-center gap-1.5 animate-scale-up">
                <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{successText}</span>
              </div>
            )}

            {errorText && (
              <div className="mb-4 p-3 rounded-xl bg-red-500/10 text-[11px] text-red-700 font-bold flex items-center gap-1.5 animate-scale-up">
                <AlertOctagon className="h-4 w-4 text-red-600 shrink-0" />
                <span>{errorText}</span>
              </div>
            )}

            {formMode === 'signin' ? (
              /* Sign In Form */
              <form onSubmit={handleSignInSubmit} className="space-y-4">
                
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. muhammad@gmail.com"
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      className="w-full bg-white/40 border border-stone-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Secure Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      className="w-full bg-white/40 border border-stone-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-[#2a2a2a] border border-white/10 py-3.5 text-xs font-bold tracking-widest uppercase text-brand hover:bg-brand hover:text-white transition-all shadow-md"
                >
                  {loading ? 'Validating entry...' : 'Sign In To Palace'}
                </button>

              </form>
            ) : (
              /* Sign Up Form */
              <form onSubmit={handleSignUpSubmit} className="space-y-4">

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Faisal Qazi"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-white/40 border border-stone-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand" />
                    <input
                      type="email"
                      required
                      placeholder="faisal@example.com"
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      className="w-full bg-white/40 border border-stone-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Choose Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand" />
                    <input
                      type="password"
                      required
                      placeholder="Create security password"
                      value={signUpPassword}
                      onChange={(e) => setSignUpPassword(e.target.value)}
                      className="w-full bg-white/40 border border-stone-200 rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#2a2a2a] outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Mobile Phone</label>
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/40 border border-stone-200 rounded-xl p-2.5 text-xs text-[#2a2a2a]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Dispatch Location</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-white/40 border border-stone-200 rounded-xl p-2.5 text-xs text-[#2a2a2a]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-[#2a2a2a] border border-white/10 py-3.5 text-xs font-bold tracking-widest uppercase text-brand hover:bg-brand hover:text-white transition-all shadow-md"
                >
                  {loading ? 'Creating account...' : 'Create Palace Account'}
                </button>

              </form>
            )}

            <div className="mt-6 flex justify-between items-center text-[9px] font-bold text-stone-400">
              <span className="flex items-center gap-1"><Sparkles className="h-3 w-3 text-brand" /> +100 Loyalty Points Seed</span>
              <span>Karachi Fine Dining</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
