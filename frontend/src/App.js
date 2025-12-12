import React, { useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';

import Header from './components/HeaderItems/header';
import Footer from './components/Footer/Footer';
import './App.css';

import { CartProvider } from './context/CartContext';

// Lazy load all routes for better performance
const Home = lazy(() => import('./components/Home'));
const Help = lazy(() => import('./components/HeaderItems/Help'));
const Menu = lazy(() => import('./pages/menu/menu'));
const LoginRegister = lazy(() => import('./pages/Login/Login'));
const Buy = lazy(() => import('./pages/checkout/buy'));
const PartnerUi = lazy(() => import('./pages/partner/PartnerUi'));
const RestaurantRegister = lazy(() => import('./pages/partner/register/RestaurantRegister'));
const Register = lazy(() => import('./pages/Register/Register'));
const SuperAdminLayout = lazy(() => import('./SuperAdmin/SuperAdminLayout'));
const SuperAdminLoginRegister = lazy(() => import('./SuperAdmin/pages/SuperAdminLogin/SuperAdminAuth'));
const AdminLoginRegister = lazy(() => import('./Admin/pages/AdminLogin/Adminlogin'));
const RadminPage = lazy(() => import('./Admin/pages/Radmin/RadminPage'));
const RestaurantDetail = lazy(() => import('./pages/RestaurantDetail/RestaurantDetail'));
const CartPage = lazy(() => import('./pages/CartPage/CartPage'));
const PaymentPage = lazy(() => import('./pages/Payment/Payment'));
const OfferList = lazy(() => import('./pages/offer/OfferList'));
const OrderHistory = lazy(() => import('./pages/OrderHistory/OrderHistory'));
const TrackingPage = lazy(() => import('./pages/TrackingPage/TrackingPage'));
const FoodDeliveredAlert = lazy(() => import('./pages/TrackingPage/FoodDeliveredAlert'));
const InvoicePage = lazy(() => import('./invoice/InvoicePage'));
const SearchBar = lazy(() => import('./components/HeaderItems/SearchBar'));

// Loading fallback component
const LoadingFallback = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
    <div>Loading...</div>
  </div>
);

const AppWrapper = () => {
  const location = useLocation();
  const [userLocation, setUserLocation] = useState({
    lat: null,
    lng: null,
    area: '',
    city: '',
    state: '',
  });

  const isAdminPath = location.pathname.startsWith('/admin');
  const isSuperAdminPath = location.pathname.startsWith('/super-admin');

  return (
    <div className="App">
      {/* Show Header only for main app pages, not for admin/super-admin */}
      {!isAdminPath && !isSuperAdminPath && (
        <Header setUserLocation={setUserLocation} />
      )}

      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* ===== MAIN APPLICATION ROUTES ===== */}
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu userLocation={userLocation} />} />
          <Route path="/help" element={<Help />} />
          <Route path="/login" element={<LoginRegister />} />
          <Route path="/register" element={<Register />} />
          <Route path="/loginregister" element={<LoginRegister />} />
          <Route path="/buy" element={<Buy />} />
          <Route path="/partnership" element={<PartnerUi />} />
          <Route path="/restaurantregister" element={<RestaurantRegister />} />
          <Route path="/restaurant/:restaurantId" element={<RestaurantDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/OfferList" element={<OfferList />} />
          <Route path="/OrderHistory" element={<OrderHistory />} />
          <Route path="/tracking/:orderId" element={<TrackingPage />} />
          <Route path="/InvoicePage" element={<InvoicePage />} />
          <Route path="/FoodDeliveredAlert" element={<FoodDeliveredAlert />} />
          <Route path="/search" element={<SearchBar userLocation={userLocation} />} />


          {/* ===== ADMIN ROUTES ===== */}
          <Route path="/admin/login" element={<AdminLoginRegister />} />
          <Route path="/adminauth" element={<AdminLoginRegister />} />
          <Route path="/admin" element={<Navigate to="/admin/overview" replace />} />
          <Route path="/admin/:section" element={<RadminPage />} />
          
          {/* ===== SUPER ADMIN ROUTES ===== */}
          <Route path="/super-admin/login" element={<SuperAdminLoginRegister />} />
          <Route path="/superadminlogin" element={<SuperAdminLoginRegister />} />
          <Route path="/super-admin" element={<Navigate to="/super-admin/dashboard" replace />} />
          <Route path="/super-admin/*" element={<SuperAdminLayout />} />
        </Routes>
      </Suspense>

      {/* Show Footer only for main app pages, not for admin/super-admin */}
      {!isAdminPath && !isSuperAdminPath && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <CartProvider>
        <AppWrapper />
      </CartProvider>
    </Router>
  );
}

export default App;


