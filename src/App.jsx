
import { Route, Routes } from 'react-router'
import './App.css'
import HomePage from './pages/HomePage'
import Layout from './components/Layout'
import JobCharge from './pages/JobCharge'
import WashBay from './pages/WashBay'
import Washer from './pages/WasherPage'
import WashJob from './pages/WashJobPage'
import WashPackage from './pages/WashPackage'
import NotFoundPage from './pages/NotFoundPage'
import CustomerPage from './pages/CustomerPage'
import WasherPage from './pages/WasherPage'
import WasherDetailPage from './pages/WasherDetailPage'
import { Toaster } from 'sonner'
import WashJobPage from './pages/WashJobPage'
import WashJobFormPage from './pages/WashJobFormPage'

function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<Layout/>}>
        <Route index element={<HomePage/>}/>
        <Route path='customers' element={<CustomerPage/>}/>
        <Route path='job-charges' element={<JobCharge/>}/>
        <Route path='wash-bays' element={<WashBay/>}/>
        <Route path='washers' element={<WasherPage/>}/>
        <Route path='wash-jobs' element={<WashJobPage/>}/>
        <Route path='wash-packages' element={<WashPackage/>}/>
        <Route path='*' element={<NotFoundPage/>}/>
        <Route path='washers/:id' element={<WasherDetailPage/>}/>
        <Route path='wash-jobs/new' element={<WashJobFormPage/>}/>
        

      </Route> 
      
    </Routes>
      <Toaster position="top-right" richColors />
    </>
  )
}

export default App
