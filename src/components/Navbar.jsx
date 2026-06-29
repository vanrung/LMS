import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useTheme from '../hooks/useTheme';
import lightIcon from '../assets/light.svg';
import darkIcon from '../assets/dark.svg';
import useSignout from '../hooks/useSignout';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Search, Plus, LogOut } from 'lucide-react';

// Gradient border wrapper — soft gradient outline that strengthens on hover
function GradientBorder({
  children,
  pill = false,
  circle = false,
  className = '',
}) {
  const radius = circle
    ? 'rounded-full'
    : pill
      ? 'rounded-full'
      : 'rounded-[14px]';
  const innerRadius = circle
    ? 'rounded-full'
    : pill
      ? 'rounded-full'
      : 'rounded-[12.5px]';
  const padding = circle ? 'p-[2px]' : 'p-[1.5px]';

  return (
    <div
      className={`${radius} ${padding} ${className} transition-all duration-200 group`}
      style={{
        background:
          'linear-gradient(135deg,rgba(59,91,219,.35) 0%,rgba(139,92,246,.35) 50%,rgba(6,182,212,.35) 100%)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background =
          'linear-gradient(135deg,#3B5BDB 0%,#8B5CF6 50%,#06B6D4 100%)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background =
          'linear-gradient(135deg,rgba(59,91,219,.35) 0%,rgba(139,92,246,.35) 50%,rgba(6,182,212,.35) 100%)';
      }}>
      <div
        className={`${innerRadius} h-full`}
        style={{ background: 'var(--surface)' }}>
        {children}
      </div>
    </div>
  );
}

export default function Navbar() {
  let params = new URLSearchParams(location.search);
  let searchValue = params.get('search');
  let [search, setSearch] = useState(searchValue);
  let navigate = useNavigate();
  let { user } = useContext(AuthContext);

  let handleSearch = (e) => {
    navigate('/?search=' + search);
  };
  let { logout } = useSignout();

  let signOutUser = async () => {
    await logout();
    navigate('/login');
  };

  let { changeTheme, isDark } = useTheme();

  const cssVars = isDark
    ? {
        '--bg': '#121214',
        '--surface': '#1A1A1D',
        '--ink': '#F4F4F5',
        '--ink-soft': '#8A8A92',
        '--border': '#2A2A2E',
        '--accent': '#3B5BDB',
      }
    : {
        '--bg': '#FAFAFA',
        '--surface': '#FFFFFF',
        '--ink': '#18181B',
        '--ink-soft': '#8A8A8E',
        '--border': '#E5E5E7',
        '--accent': '#3B5BDB',
      };

  return (
    <nav
      className='transition-colors duration-300'
      style={{
        ...cssVars,
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg)',
        fontFamily: "'Inter', sans-serif",
      }}>
      <ul className='flex justify-between items-center px-10 py-5 max-w-6xl mx-auto gap-4 flex-wrap list-none'>
        {/* Left — search */}
        <li className='flex items-center gap-3'>
          <GradientBorder pill>
            <div className='flex items-center gap-2 px-3 py-2'>
              <Search
                size={15}
                style={{ color: 'var(--ink-soft)', flexShrink: 0 }}
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type='text'
                placeholder='Search...'
                className='outline-none bg-transparent text-[13px] w-36 md:w-48'
                style={{
                  color: 'var(--ink)',
                  fontFamily: "'Inter', sans-serif",
                }}
              />
            </div>
          </GradientBorder>
          <GradientBorder pill>
            <button
              onClick={handleSearch}
              className='flex items-center gap-1.5 border-none px-4 py-2 text-[13px] font-medium cursor-pointer transition-colors duration-150'
              style={{
                background: 'transparent',
                color: 'var(--ink)',
                fontFamily: "'Inter', sans-serif",
              }}>
              <span className='hidden md:block'>Search</span>
            </button>
          </GradientBorder>
        </li>

        {/* Center — brand */}
        <Link
          to='/'
          className='flex items-center gap-3 md:-ml-20 cursor-pointer no-underline'
          style={{ color: 'var(--ink)' }}>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            strokeWidth={1.5}
            stroke='currentColor'
            className='size-6'
            style={{ color: 'var(--accent)' }}>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z'
            />
          </svg>
          <span
            className='text-[20px] font-semibold hidden md:block'
            style={{
              fontFamily: "'Source Serif 4', serif",
              color: 'var(--accent)',
            }}>
            Book Store
          </span>
        </Link>

        {/* Right — actions */}
        <li className='flex items-center gap-3'>
          {/* Create Book */}
          <GradientBorder pill>
            <Link
              to='/create'
              className='flex items-center gap-1.5 no-underline border-none px-4 py-2 text-[13px] font-medium cursor-pointer transition-colors duration-150'
              style={{
                background: 'transparent',
                color: 'var(--ink)',
                fontFamily: "'Inter', sans-serif",
              }}>
              <Plus size={15} strokeWidth={2} />
              <span className='hidden md:block'>Create Book</span>
            </Link>
          </GradientBorder>

          {/* Avatar */}
          <GradientBorder circle>
            <img
              src='https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
              alt='profile'
              className='size-8 rounded-full block object-cover'
            />
          </GradientBorder>

          {/* Theme toggle */}
          <GradientBorder circle>
            <div
              className='size-8 flex items-center justify-center cursor-pointer rounded-full'
              style={{ background: 'var(--surface)' }}>
              {isDark ? (
                <img
                  src={lightIcon}
                  alt='light mode'
                  className='size-4'
                  onClick={() => changeTheme('light')}
                />
              ) : (
                <img
                  src={darkIcon}
                  alt='dark mode'
                  className='size-4'
                  onClick={() => changeTheme('dark')}
                />
              )}
            </div>
          </GradientBorder>

          {/* Auth buttons */}
          {!user && (
            <div className='flex items-center gap-2'>
              <GradientBorder pill>
                <Link
                  to='/login'
                  className='no-underline px-4 py-2 text-[13px] font-medium block'
                  style={{
                    color: 'var(--ink)',
                    fontFamily: "'Inter', sans-serif",
                  }}>
                  Login
                </Link>
              </GradientBorder>
              <GradientBorder pill>
                <Link
                  to='/register'
                  className='no-underline px-4 py-2 text-[13px] font-medium block'
                  style={{
                    color: 'var(--ink)',
                    fontFamily: "'Inter', sans-serif",
                  }}>
                  Register
                </Link>
              </GradientBorder>
            </div>
          )}

          {!!user && (
            <GradientBorder pill>
              <button
                onClick={signOutUser}
                className='flex items-center gap-1.5 border-none px-4 py-2 text-[13px] font-medium cursor-pointer transition-colors duration-150'
                style={{
                  background: 'transparent',
                  color: 'var(--ink-soft)',
                  fontFamily: "'Inter', sans-serif",
                }}>
                <LogOut size={15} strokeWidth={2} />
                <span className='hidden md:block'>Logout</span>
              </button>
            </GradientBorder>
          )}
        </li>
      </ul>
    </nav>
  );
}
