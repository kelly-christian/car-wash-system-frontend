import React from 'react'
import { NavLink, Outlet } from 'react-router'

function Layout() {
  return (
    <div>
        <h1>Car Wash System</h1>
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="customers">Customers</NavLink>
            <NavLink to="washers">Washers</NavLink>
            <NavLink to="wash-packages">Wash packages</NavLink>
            <NavLink to="wash-bays">Wash bays</NavLink>
            <NavLink to="wash-jobs">Wash jobs</NavLink>
            {/* <NavLink to="job-charges">Job charges</NavLink> */}
            


        </nav>
        <main>
            <Outlet/>
        </main>
    </div>
  )
}

export default Layout