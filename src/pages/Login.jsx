import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useSignin from '../hooks/useSignin.js';
import GradientBorder from '../components/GradientBorder.jsx';
import useTheme from '../hooks/useTheme';

export default function Login() {
  const { isDark, cssVars } = useTheme();
  let [email, setEmail] = useState('');
  let [password, setPassword] = useState('');
  let navigate = useNavigate();
  let { error, loading, signIn } = useSignin();

  let login = async (e) => {
    e.preventDefault();
    let user = await signIn(email, password);
    if (user) navigate('/');
  };

  return (
    <div
      className='min-h-screen flex flex-col items-center justify-center px-4'
      style={{
        ...cssVars,
        background: 'var(--bg)',
        fontFamily: "'Inter', sans-serif",
      }}>
      <div className='w-full max-w-sm'>
        {/* Card */}
        <GradientBorder className='w-full block'>
          <div
            className='px-8 pt-8 pb-8 rounded-[12.5px]'
            style={{ background: 'var(--surface)' }}>
            {/* Eyebrow */}
            <div className='flex items-center gap-3 mb-6'>
              <div
                className='flex-1 h-[1px]'
                style={{ background: 'var(--border)' }}
              />
              <p
                className='text-[11px] font-semibold tracking-widest uppercase m-0'
                style={{ color: 'var(--accent)' }}>
                Welcome back
              </p>
              <div
                className='flex-1 h-[1px]'
                style={{ background: 'var(--border)' }}
              />
            </div>

            <h1
              className='text-[28px] font-semibold mb-6 m-0'
              style={{
                fontFamily: "'Source Serif 4', serif",
                color: 'var(--ink)',
              }}>
              Login
            </h1>

            <form onSubmit={login} className='space-y-4'>
              {/* Email */}
              <div>
                <label
                  className='block text-[11px] font-semibold tracking-widest uppercase mb-2'
                  style={{ color: 'var(--ink-soft)' }}>
                  Email
                </label>
                <GradientBorder className='w-full block'>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    id='email'
                    type='email'
                    placeholder='you@example.com'
                    className='w-full px-4 py-3 outline-none bg-transparent text-[13px]'
                    style={{
                      color: 'var(--ink)',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  />
                </GradientBorder>
              </div>

              {/* Password */}
              <div>
                <label
                  className='block text-[11px] font-semibold tracking-widest uppercase mb-2'
                  style={{ color: 'var(--ink-soft)' }}>
                  Password
                </label>
                <GradientBorder className='w-full block'>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    id='password'
                    type='password'
                    placeholder='••••••••••••'
                    className='w-full px-4 py-3 outline-none bg-transparent text-[13px]'
                    style={{
                      color: 'var(--ink)',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  />
                </GradientBorder>
                {error && (
                  <p className='text-[12px] mt-1.5 text-red-500'>{error}</p>
                )}
              </div>

              {/* Submit */}
              <GradientBorder pill className='w-full block mt-2'>
                <button
                  type='submit'
                  className='w-full flex items-center justify-center gap-2 border-none py-3 text-[13px] font-medium cursor-pointer transition-colors duration-150'
                  style={{
                    background: 'transparent',
                    color: 'var(--ink)',
                    fontFamily: "'Inter', sans-serif",
                  }}>
                  {loading && (
                    <svg
                      className='animate-spin h-4 w-4'
                      xmlns='http://www.w3.org/2000/svg'
                      fill='none'
                      viewBox='0 0 24 24'>
                      <circle
                        className='opacity-25'
                        cx='12'
                        cy='12'
                        r='10'
                        stroke='currentColor'
                        strokeWidth='4'
                      />
                      <path
                        className='opacity-75'
                        fill='currentColor'
                        d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                      />
                    </svg>
                  )}
                  Login
                </button>
              </GradientBorder>
            </form>
          </div>
        </GradientBorder>

        <p
          className='text-center text-[12px] mt-6'
          style={{ color: 'var(--ink-soft)' }}>
          &copy;2020 Acme Corp. All rights reserved.
        </p>
      </div>
    </div>
  );
}
