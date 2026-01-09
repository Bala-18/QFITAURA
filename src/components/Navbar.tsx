import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="flex items-center justify-between px-4 py-3 md:px-8">

        <h1 className="text-xl font-bold text-gray-800">
          QFIT AURA
        </h1>

        {/* Hamburger */}
        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* Desktop menu */}
        <nav className="hidden md:flex space-x-6 font-medium">
          <Link to="/doctor/dashboard">Home</Link>
          <Link to="/doctor/patients">Patients</Link>
          <Link to="/doctor/reports">Reports</Link>
          <Link to="/doctor/settings">Settings</Link>
        </nav>
      </div>

      {/* Mobile menu (NO OVERLAY) */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-200 ${
          menuOpen ? "max-h-96 border-t" : "max-h-0"
        }`}
      >
        <nav className="bg-white px-4 py-4 flex flex-col space-y-4 font-medium">
          <Link to="/doctor/dashboard" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/doctor/patients" onClick={() => setMenuOpen(false)}>Patients</Link>
          <Link to="/doctor/reports" onClick={() => setMenuOpen(false)}>Reports</Link>
          <Link to="/doctor/settings" onClick={() => setMenuOpen(false)}>Settings</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
