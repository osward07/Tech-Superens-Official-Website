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
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { Shield, Users } from 'lucide-react';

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
  const [isAdminMode, setIsAdminMode] = useState(false);
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      
      {/* Mode Switcher Button - Fixed Position */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          onClick={() => setIsAdminMode(!isAdminMode)}
          className="shadow-lg"
          variant={isAdminMode ? 'default' : 'secondary'}
        >
          {isAdminMode ? (
            <>
              <Users className="mr-2 h-5 w-5" />
              Switch to User View
            </>
          ) : (
            <>
              <Shield className="mr-2 h-5 w-5" />
              Switch to Admin View
            </>
          )}
        </Button>
      </div>

      <Routes>
        {isAdminMode ? (
          <Route
            path="*"
            element={
              <Layout isAdmin={true}>
                <AdminDashboard />
              </Layout>
            }
          />
        ) : (
          <>
            <Route
              path="/"
              element={
                <Layout isAdmin={false}>
                  <Home />
                </Layout>
              }
            />
            <Route
              path="/about"
              element={
                <Layout isAdmin={false}>
                  <About />
                </Layout>
              }
            />
            <Route
              path="/services"
              element={
                <Layout isAdmin={false}>
                  <Services />
                </Layout>
              }
            />
            <Route
              path="/portfolio"
              element={
                <Layout isAdmin={false}>
                  <Portfolio />
                </Layout>
              }
            />
            <Route
              path="/portfolio/:id"
              element={
                <Layout isAdmin={false}>
                  <ProjectDetail />
                </Layout>
              }
            />
            <Route
              path="/contact"
              element={
                <Layout isAdmin={false}>
                  <Contact />
                </Layout>
              }
            />
            <Route
              path="/privacy"
              element={
                <Layout isAdmin={false}>
                  <Privacy />
                </Layout>
              }
            />
            <Route
              path="/terms"
              element={
                <Layout isAdmin={false}>
                  <Terms />
                </Layout>
              }
            />
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </>
        )}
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
