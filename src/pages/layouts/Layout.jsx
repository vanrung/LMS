import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { SwitchTransition, CSSTransition } from 'react-transition-group';
import './style.css';
import useTheme from '../../hooks/useTheme';

export default function Layout() {
  const location = useLocation();

  let { isDark } = useTheme();
  const nodeRef = useRef(null);
  useEffect(() => {
    let body = document.body;
    if (isDark) {
      body.classList.add('bg-black');
    } else {
      body.classList.remove('bg-black');
    }
  }, [isDark]);

  return (
    <div className={isDark ? 'bg-black' : 'bg-white'}>
      <Navbar />
      <SwitchTransition>
        <CSSTransition
          timeout={200}
          classNames='fade'
          nodeRef={nodeRef}
          key={location.pathname}>
          <div className=' max-w-6xl mx-auto'>
            <Outlet />
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
}
