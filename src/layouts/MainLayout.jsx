import { Outlet } from 'react-router-dom'

import Footer from '../components/Footer'

import Navbar from '../components/Navbar'

import ScrollToTop from '../components/ScrollToTop'



function MainLayout() {

  return (

    <div className="min-h-screen bg-brand-surface text-brand-foreground antialiased">

      <ScrollToTop />

      <Navbar />

      <main className="min-h-0">

        <Outlet />

      </main>

      <Footer />

    </div>

  )

}



export default MainLayout

