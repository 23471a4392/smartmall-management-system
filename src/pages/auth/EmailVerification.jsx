import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, MailCheck, ArrowRight, RotateCcw } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function EmailVerification() {
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [digits, setDigits] = useState(['5', '9', '2', '', '', '']);

  const handleDigitChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    const newDigits = [...digits];
    newDigits[index] = value;
    setDigits(newDigits);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`digit-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    showToast('Your email address has been verified successfully!', 'success', 'Verification Confirmed');
    navigate('/customer');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center mx-auto shadow-md">
            <MailCheck size={28} />
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Verify Your Email
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            We've sent a 6-digit confirmation code to your email address.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 shadow-xl space-y-6">
          <form onSubmit={handleVerify} className="space-y-6">
            <div className="flex items-center justify-center gap-2">
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  id={`digit-${idx}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  className="w-11 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center font-black text-lg text-slate-900 dark:text-white outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition shadow-lg flex items-center justify-center gap-2 text-xs"
            >
              <span>Confirm Verification Code</span>
              <ArrowRight size={15} />
            </button>
          </form>

          <div className="text-center text-xs text-slate-500 flex items-center justify-center gap-1">
            <span>Didn't receive code?</span>
            <button
              type="button"
              onClick={() => showToast('A new 6-digit code has been dispatched.', 'info')}
              className="font-bold text-primary-600 dark:text-primary-400 hover:underline inline-flex items-center gap-1"
            >
              <RotateCcw size={11} />
              <span>Resend Code</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
