import { Outlet } from 'react-router-dom'
import style from './Layout.module.css'

import React from 'react'

export default function Layout() {
    return <>
        <div className='container'>
            <Outlet></Outlet>
        </div>
    </>
}
