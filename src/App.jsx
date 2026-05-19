import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; // Import it here
import Footer from './components/Footer'; // Import it here
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import SignUp from './pages/SignUp';


export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar /> {/* Place it here */}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/productdetail" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      
      <Footer />
    </div>
  );
}