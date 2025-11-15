
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import TrackingPage from './pages/TrackingPage';
import ShippingPage from './pages/ShippingPage';
import ServicesPage from './pages/ServicesPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import { MOCK_SHIPMENTS } from './constants';
import { Shipment } from './types';

const App: React.FC = () => {
  const [shipments, setShipments] = useState<Record<string, Shipment>>(() => {
    try {
      const localData = localStorage.getItem('dhc-shipments');
      return localData ? JSON.parse(localData) : MOCK_SHIPMENTS;
    } catch (error) {
      console.error("Could not parse shipments from localStorage", error);
      return MOCK_SHIPMENTS;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('dhc-auth') === 'true';
  });

  useEffect(() => {
    try {
      localStorage.setItem('dhc-shipments', JSON.stringify(shipments));
    } catch (error) {
      console.error("Could not save shipments to localStorage", error);
    }
  }, [shipments]);

  const handleLogin = () => {
    sessionStorage.setItem('dhc-auth', 'true');
    setIsAuthenticated(true);
  };

  const addShipment = (newShipment: Shipment) => {
    setShipments(prevShipments => ({
      ...prevShipments,
      [newShipment.id.toUpperCase()]: newShipment,
    }));
  };

  const updateShipment = (updatedShipment: Shipment) => {
    setShipments(prevShipments => ({
        ...prevShipments,
        [updatedShipment.id.toUpperCase()]: updatedShipment
    }));
  };

  return (
    <HashRouter>
      <div className="bg-accent text-secondary font-sans">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/track" element={<TrackingPage shipments={shipments} />} />
            <Route path="/shipping" element={<ShippingPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <AdminPage 
                    addShipment={addShipment} 
                    updateShipment={updateShipment}
                    shipments={shipments}
                  />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;