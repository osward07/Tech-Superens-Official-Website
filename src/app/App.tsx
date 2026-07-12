import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { InquiryProvider } from './context/InquiryContext';
import { ContentProvider } from './context/ContentContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Portfolio } from './pages/Portfolio';
import { ProjectDetail } from './pages/ProjectDetail';
import { Contact } from './pages/Contact';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminLogin } from './pages/AdminLogin';
import { Toaster } from './components/ui/sonner';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Layout({ children, isAdmin }: { children: React.ReactNode; isAdmin: boolean }) {
  return (
    <div className="min-h-screen flex flex-col">
      {!isAdmin && <Navbar />}
      <main className="flex-1">{children}</main>
      {!isAdmin && <Footer />}
    </div>
  );
}

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem("admin_authenticated") === "true"
  );

  function handleLogin() {
    setIsAuthenticated(true);
  }

  function handleLogout() {
    sessionStorage.removeItem("admin_authenticated");
    setIsAuthenticated(false);
  }

  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* Admin login route — always accessible */}
        <Route
          path="/admin/login"
          element={
            isAuthenticated
              ? <Navigate to="/admin" replace />
              : <AdminLogin onLogin={handleLogin} />
          }
        />

        {/* Protected admin route */}
        <Route
          path="/admin"
          element={
            isAuthenticated
              ? (
                <Layout isAdmin={true}>
                  <AdminDashboard onLogout={handleLogout} />
                </Layout>
              )
              : <Navigate to="/admin/login" replace />
          }
        />

        {/* Public routes */}
        <Route path="/" element={<Layout isAdmin={false}><Home /></Layout>} />
        <Route path="/about" element={<Layout isAdmin={false}><About /></Layout>} />
        <Route path="/services" element={<Layout isAdmin={false}><Services /></Layout>} />
        <Route path="/portfolio" element={<Layout isAdmin={false}><Portfolio /></Layout>} />
        <Route path="/portfolio/:id" element={<Layout isAdmin={false}><ProjectDetail /></Layout>} />
        <Route path="/contact" element={<Layout isAdmin={false}><Contact /></Layout>} />
        <Route path="/privacy" element={<Layout isAdmin={false}><Privacy /></Layout>} />
        <Route path="/terms" element={<Layout isAdmin={false}><Terms /></Layout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toaster position="top-right" />
    </>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <InquiryProvider>
        <Router>
          <AppContent />
        </Router>
      </InquiryProvider>
    </ContentProvider>
  );
}
