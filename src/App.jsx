import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import MainLayout from './components/MainLayout'
import AdminLayout from './components/admin/AdminLayout'
import HomePage from './pages/HomePage'
import LosAngelesPage from './pages/LosAngelesPage'
import LoginPage from './pages/LoginPage'
import LandingPage from './pages/LandingPage'
import LandingBuilderPage from './pages/admin/LandingBuilderPage'
import LandingPagesListPage from './pages/admin/LandingPagesListPage'
import UsersPage from './pages/admin/UsersPage'
import OrdersPage from './pages/admin/OrdersPage'
import QuotesPage from './pages/admin/QuotesPage'
import SettingsPage from './pages/admin/SettingsPage'
import OrderPage from './pages/OrderPage'
import QuotePage from './pages/QuotePage'
import PageBuilderPage from './pages/PageBuilderPage'
import './App.css'

// Keys the builder by route id so switching between pages (or to a new page)
// mounts a fresh instance with the right initial state.
function BuilderRoute() {
  const { id } = useParams()
  return <LandingBuilderPage key={id ?? 'new'} pageId={id ?? null} />
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
        <Routes>
          {/* Standalone pages — no Header/Footer */}
          <Route path="/login" element={<LoginPage />} />

          {/* Admin console — shared layout (sidebar + topbar) via <Outlet/> */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="users" replace />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="pages" element={<LandingPagesListPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="quotes" element={<QuotesPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Landing builder — full-screen editor, outside the admin layout */}
          <Route
            path="/admin/builder"
            element={
              <ProtectedRoute>
                <BuilderRoute />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/builder/:id"
            element={
              <ProtectedRoute>
                <BuilderRoute />
              </ProtectedRoute>
            }
          />
          <Route path="/page-builder" element={<PageBuilderPage />} />

          {/* Public landing pages built in /admin/builder, served by slug */}
          <Route path="/p/:slug" element={<LandingPage />} />

          {/* Main layout pages */}
          <Route
            path="/*"
            element={
              <MainLayout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/los-angeles" element={<LosAngelesPage />} />
                  <Route path="/order" element={<OrderPage />} />
                  <Route path="/quote" element={<QuotePage />} />
                </Routes>
              </MainLayout>
            }
          />
        </Routes>
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
