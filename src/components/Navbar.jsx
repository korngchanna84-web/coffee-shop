import { NavLink } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 w-full bg-white px-6 md:px-12 py-4 shadow-sm z-50">
      
      <div className="flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-300">
            <img
              src="https://i.pinimg.com/736x/5e/94/09/5e9409defee3292f28950a9dca38932a.jpg"
              alt="logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-sm tracking-widest text-amber-600 font-semibold">
            COFFEE
          </span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `text-sm transition ${
                  isActive
                    ? 'text-amber-500 font-semibold'
                    : 'text-gray-700 hover:text-amber-500'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <NavLink
            to="/login"
            className="px-4 py-2 text-sm rounded-full border border-gray-300 hover:bg-gray-100"
          >
            Login
          </NavLink>

          <NavLink
            to="/signup"
            className="px-4 py-2 text-sm rounded-full bg-gray-200 hover:bg-gray-300"
          >
            Sign Up
          </NavLink>

          <NavLink
            to="/menu"
            className="px-5 py-2 text-sm rounded-full bg-amber-500 text-black font-semibold hover:bg-amber-400"
          >
            Order
          </NavLink>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 bg-white border-t pt-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="text-gray-700 hover:text-amber-500"
            >
              {item.name}
            </NavLink>
          ))}

          <NavLink to="/login" className="text-gray-700">
            Login
          </NavLink>

          <NavLink to="/signup" className="text-gray-700">
            Sign Up
          </NavLink>

          <NavLink
            to="/menu"
            className="bg-amber-500 text-black px-4 py-2 rounded-full text-center"
          >
            Order Now
          </NavLink>
        </div>
      )}
    </nav>
  );
}