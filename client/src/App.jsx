import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider }          from './context/ThemeContext';
import LoginPage          from './pages/LoginPage';
import RegisterPage       from './pages/RegisterPage';
import DashboardPage      from './pages/DashboardPage';
import ChatPage           from './pages/ChatPage';
import FlashcardsPage     from './pages/FlashcardsPage';
import ReviewerPage         from './pages/ReviewerPage';
import PDFSummarizerPage    from './pages/PDFSummarizerPage';
import PlaceholderPage      from './pages/PlaceholderPage';
import ProtectedRoute     from './components/ProtectedRoute';
import DashboardLayout    from './components/layout/DashboardLayout';
import LoadingSpinner     from './components/LoadingSpinner';

/**
 * Handles the root "/" redirect.
 * Must render inside AuthProvider so useAuth() is available.
 */
function RootRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSpinner fullScreen />;
  return <Navigate to={user ? '/dashboard' : '/login'} replace />;
}

export default function App() {
  return (
    <Router>
      {/*
        Provider order matters:
          ThemeProvider  — applies dark class to <html>, no auth dependency
          AuthProvider   — needs Router context for future useNavigate calls
      */}
      <ThemeProvider>
        <AuthProvider>
          <Routes>
            {/* ── Public routes ────────────────────────────────────── */}
            <Route path="/"         element={<RootRedirect />} />
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* ── Protected routes ─────────────────────────────────── */}
            {/*
              Layout route pattern (React Router v6):
              ProtectedRoute  → checks auth, renders Outlet
              DashboardLayout → renders Sidebar + Topbar + Outlet
              Individual pages → render as the innermost Outlet
            */}
            <Route element={<ProtectedRoute />}>
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard"  element={<DashboardPage />} />
                <Route path="/chat"       element={<ChatPage />} />
                <Route path="/flashcards" element={<FlashcardsPage />} />
                <Route path="/reviewer"   element={<ReviewerPage />} />
                <Route path="/summarizer" element={<PDFSummarizerPage />} />
                <Route path="/debugger"   element={<PlaceholderPage title="Code Debugger" />} />
                <Route path="/notes"      element={<PlaceholderPage title="Notes" />} />
                <Route path="/bookmarks"  element={<PlaceholderPage title="Bookmarks" />} />
                <Route path="/settings"   element={<PlaceholderPage title="Settings" />} />
              </Route>
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}
