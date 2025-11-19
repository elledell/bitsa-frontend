import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar'; // <-- 1. Import Navbar
import Footer from '../components/layout/Footer'; // <-- 2. Import Footer
import '../App.css'; // <-- 3. Import global layout styles

const MainLayout = () => {
  return (
    // Use a React Fragment (empty tags)
    <> 
      {/* 4. Use the Navbar component */}
      <Navbar /> 

      {/* Main content: Renders the active page */}
      {/* This class helps push the footer down */}
      <main className="main-content-area">
        <Outlet />
      </main>

      {/* 5. Use the Footer component */}
      <Footer />
    </>
  );
};

export default MainLayout;