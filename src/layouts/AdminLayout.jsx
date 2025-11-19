import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/layout/AdminSidebar';
import { useAuth } from '../hooks/useAuth';
import '../App.css'; // <-- Import App.css

const AdminLayout = () => {
  return (
    <>
      <AdminSidebar />
      {/* * This 'main' element gets the style from App.css
        * to position it correctly next to the sidebar.
        */}
      <main className="admin-content-area">
        <Outlet />
      </main>
    </>
  );
};

export default AdminLayout;