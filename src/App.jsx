
import { Route, Routes } from 'react-router'
import './App.css'
import HomePage from './pages/HomePage'
import Layout from './components/Layout'
import Customer from './pages/Customer'
import JobCharge from './pages/JobCharge'
import WashBay from './pages/WashBay'
import Washer from './pages/Washer'
import WashJob from './pages/WashJob'
import WashPackage from './pages/WashPackage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<Layout/>}>
        <Route index element={<HomePage/>}/>
        <Route path='customers' element={<Customer/>}/>
        <Route path='job-charges' element={<JobCharge/>}/>
        <Route path='wash-bays' element={<WashBay/>}/>
        <Route path='washers' element={<Washer/>}/>
        <Route path='wash-jobs' element={<WashJob/>}/>
        <Route path='wash-packages' element={<WashPackage/>}/>
        <Route path='*' element={<NotFoundPage/>}/>
      </Route> 
      
    </Routes>
      
    </>
  )
}

export default App
