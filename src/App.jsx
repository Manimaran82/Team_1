import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ProtectedRoute from './components/ProtectedRoute'
import Register from './pages/Register'
import VerifyOTP from './pages/VerifyOTP'
import Home from './pages/Home'
import Topics from './pages/Topics'
import TopicDetails from './pages/TopicDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(247,223,30,0.16),_transparent_35%)] text-slate-100">
      <ScrollToTop />
      <Navbar />
      <main className="mx-auto max-w-7xl py-6">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/verify" element={<VerifyOTP />} />
          <Route path="/" element={<Home />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/topics/:id" element={<TopicDetails />} />
          <Route path="/dashboard" element={<ProtectedRoute redirectTo="/verify"><Dashboard /></ProtectedRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
