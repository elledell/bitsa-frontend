import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';

// Route Protection
import AdminRoute from './AdminRoute';
import ProtectedRoute from './ProtectedRoute';

// Public Pages
import HomePage from '../pages/public/HomePage';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import BlogPage from '../pages/public/BlogPage';
import BlogPostPage from '../pages/public/BlogPostPage';
import EventsPage from '../pages/public/EventsPage';
import EventDetailPage from '../pages/public/EventDetailPage';
import ContactPage from '../pages/public/ContactPage';
import GalleryPage from '../pages/public/GalleryPage';
import NotFoundPage from '../pages/public/NotFoundPage';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminBlog from '../pages/admin/AdminBlog';
import PostEditor from '../pages/admin/PostEditor';
import AdminEvents from '../pages/admin/AdminEvents';
import EventEditor from '../pages/admin/EventEditor'; // Ensure this is imported
import AdminUsers from '../pages/admin/AdminUsers';
import AdminContacts from '../pages/admin/AdminContacts';
import AdminGallery from '../pages/admin/AdminGallery';
import AdminComments from '../pages/admin/AdminComments';

// User (Student) Pages
import ProfilePage from '../pages/user/ProfilePage';
import MyRegistrations from '../pages/user/MyRegistrations';


const AppRoutes = () => {
  return (
    <Routes>
      {/* === Public Routes === */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:slug" element={<EventDetailPage />} />
        
        <Route path="/gallery" element={<GalleryPage />} />
      </Route>

      {/* === Authenticated Student Routes === */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/my-registrations" element={<MyRegistrations />} />
        </Route>
      </Route>

      {/* === Admin Routes === */}
      <Route element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          
          {/* Blog Management */}
          <Route path="/admin/blog" element={<AdminBlog />} />
          <Route path="/admin/blog/new" element={<PostEditor />} />
          <Route path="/admin/blog/edit/:postId" element={<PostEditor />} />
          
          {/* Comment Management */}
          <Route path="/admin/comments" element={<AdminComments />} />

          {/* Event Management */}
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/events/new" element={<EventEditor />} />
          <Route path="/admin/events/edit/:eventId" element={<EventEditor />} />
          
          {/* Other Management */}
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/contacts" element={<AdminContacts />} />
          <Route path="/admin/gallery" element={<AdminGallery />} />
        </Route>
      </Route>

      {/* 404 Not Found Page */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;