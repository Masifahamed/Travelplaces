// import React from 'react'
// import { BrowserRouter, Routes,Route} from 'react-router-dom'
// import Navbar from './Components/Navbar'
// import Homepage from './Pages/Homepage'
// import Aboutpage from './Pages/Aboutpage'
// import Tourpage from './Pages/Tourpage'
// import Footer from './Components/Footer'
// import Contactpage from './Pages/Contactpage'
// import Registerpage from './Pages/Registerpage'
// import Loginpage from './Pages/Loginpage'
// import TourDetails from './Pages/TourDetails'

// const App = () => {
//   return (
//    <BrowserRouter>
//    <Navbar/>
//    <Routes>
//     <Route path='/' element={<Homepage/>}/>
//     <Route path='/about' element={<Aboutpage/>}/>
//     <Route path='/tour' element={<Tourpage/>}/>
//     <Route path='/tourdetails' element={<TourDetails/>}/>
//     <Route path='/contact'element={<Contactpage/>}/>
//     <Route path='/login'element={<Loginpage/>}/>
//     <Route path='/register'element={<Registerpage/>}/>
//    </Routes>
//    <Footer/>
//   </BrowserRouter>
// )
// }

// export default App;

// App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './Components/Navbar';
import Login from './pages/Loginpage';
import Register from './pages/Registerpage';
import Home from './pages/Homepage';
import About from './pages/Aboutpage';
import Tour from './pages/Tourpage';
import Contact from './pages/Contactpage';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Public Route Component (only for login/register when not authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return !isAuthenticated ? children : <Navigate to="/" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes - ONLY accessible when NOT logged in */}
      <Route path="/login" element={
        <PublicRoute>
          <Login />
        </PublicRoute>
      } />
      <Route path="/register" element={
        <PublicRoute>
          <Register />
        </PublicRoute>
      } />

      {/* Protected routes - ONLY accessible when logged in */}
      <Route path="/" element={
        <ProtectedRoute>
          <Navbar />
          <Home />
        </ProtectedRoute>
      } />
      <Route path="/about" element={
        <ProtectedRoute>
          <Navbar />
          <About />
        </ProtectedRoute>
      } />
      <Route path="/tour" element={
        <ProtectedRoute>
          <Navbar />
          <Tour />
        </ProtectedRoute>
      } />
      <Route path="/contact" element={
        <ProtectedRoute>
          <Navbar />
          <Contact />
        </ProtectedRoute>
      } />

      {/* Redirect all unknown routes to login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;