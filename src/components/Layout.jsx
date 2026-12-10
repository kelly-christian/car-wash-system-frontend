import React from 'react'
import { NavLink, Outlet } from 'react-router'

function Layout() {
  return (
    <div>
        <h1>Car wash system</h1>
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="customers">Customers</NavLink>
            <NavLink to="washers">Washers</NavLink>
            <NavLink to="wash-packages">Wash Packages</NavLink>
            <NavLink to="wash-bays">Wash Bays</NavLink>
            <NavLink to="wash-jobs">Wash Jobs</NavLink>
            <NavLink to="job-charges">Job Charges</NavLink>
            


        </nav>
        <main>
            <Outlet/>
        </main>
    </div>
  )
}

export default Layout