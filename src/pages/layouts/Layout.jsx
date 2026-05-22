import React, { use } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import { SwitchTransition,CSSTransition } from 'react-transition-group'
import './style.css'

export default function Layout() {

  return (
    <div>
        <Navbar />
        <SwitchTransition>
          <CSSTransition timeout={500} classNames="fade" key={location.pathname}>
            <div className='max-w-6xl mx-auto p-5'>
              <Outlet />
            </div>
          </CSSTransition>
        </SwitchTransition>



    </div>
  )
}
