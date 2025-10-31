import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const activeLinkStyle = {
    color: '#FBBF24', // text-yellow-400
    borderBottom: '2px solid #FBBF24'
  };

  return (
    <header className="bg-gray-800/80 backdrop-blur-sm shadow-md fixed top-0 left-0 right-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-xl font-bold text-white hover:text-yellow-300 transition-colors">
          AppSuite
        </NavLink>
        <div className="flex space-x-6">
          <NavLink
            to="/"
            className="text-gray-300 hover:text-yellow-300 transition-colors pb-1 border-b-2 border-transparent"
            style={({ isActive }) => (isActive ? activeLinkStyle : {})}
          >
            Home
          </NavLink>
          <NavLink
            to="/quote-generator"
            className="text-gray-300 hover:text-yellow-300 transition-colors pb-1 border-b-2 border-transparent"
            style={({ isActive }) => (isActive ? activeLinkStyle : {})}
          >
            Quote Generator
          </NavLink>
          <NavLink
            to="/blog"
            className="text-gray-300 hover:text-yellow-300 transition-colors pb-1 border-b-2 border-transparent"
            style={({ isActive }) => (isActive ? activeLinkStyle : {})}
          >
            Blog
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Header;
