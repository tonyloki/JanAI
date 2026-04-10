import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ProfileProvider } from './context/ProfileContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WelcomePage from './pages/WelcomePage';
import ProfilePage from './pages/ProfilePage';
import EligibilityDashboard from './pages/EligibilityDashboard';
import FamilyCalculatorPage from './pages/FamilyCalculatorPage';
import SchemeDetailPage from './pages/SchemeDetailPage';
import DocumentCheckerPage from './pages/DocumentCheckerPage';
import DeadlineAlertsPage from './pages/DeadlineAlertsPage';
import ChatAssistantPage from './pages/ChatAssistantPage';
import VillageDashboardPage from './pages/VillageDashboardPage';

export default function App() {
  return (
    <LanguageProvider>
      <ProfileProvider>
        <BrowserRouter>
          <div className="bg-mesh" />
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<WelcomePage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/dashboard" element={<EligibilityDashboard />} />
              <Route path="/family" element={<FamilyCalculatorPage />} />
              <Route path="/scheme/:id" element={<SchemeDetailPage />} />
              <Route path="/documents" element={<DocumentCheckerPage />} />
              <Route path="/deadlines" element={<DeadlineAlertsPage />} />
              <Route path="/chat" element={<ChatAssistantPage />} />
              <Route path="/village" element={<VillageDashboardPage />} />
            </Routes>
          </AnimatePresence>
          <Footer />
        </BrowserRouter>
      </ProfileProvider>
    </LanguageProvider>
  );
}
