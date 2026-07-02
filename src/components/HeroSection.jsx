import React from 'react';
import useTheme from '../hooks/useTheme';
import GradientBorder from './GradientBorder';

export default function HeroSection() {
  let { changeTheme, isDark } = useTheme();
  return (
    <div className='px-10 pt-10 max-w-180 sm:px-5 sm:pt-6 mx-auto'>
      {/* Gradient border panel */}
      <div className='rounded-[18px] p-[1.5px] bg-linear-to-br from-indigo-500 via-purple-500 to-cyan-400 text-center'>
        <div
          className={`rounded-2xl ${isDark ? 'dark:bg-[#1A1A1D]' : 'bg-white'} px-10 py-10 sm:px-7 sm:py-7`}>
          <p className='text-[11px] font-medium tracking-[0.14em] uppercase text-indigo-500 mb-3'>
            Your library
          </p>

          <h1
            className={`font-semibold leading-tight mb-3 ${isDark ? 'text-white' : 'text-black'}`}
            style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
            Welcome from Library
          </h1>

          <p className='text-[15px] leading-relaxed text-zinc-400 max-auto m-0 '>
            Discover your next great read
          </p>
        </div>
      </div>
    </div>
  );
}
