import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800/50 backdrop-blur-sm text-gray-400 mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6">
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/guide" className="hover:text-white transition-colors">Guide</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link to="/dmca" className="hover:text-white transition-colors">DMCA</Link>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} quote.doodax.com. All Rights Reserved.</p>
          <div className="mt-4">
            <a 
              href="https://github.com/hsinidev" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-yellow-400 hover:text-yellow-300 transition-colors font-semibold"
            >
              Powered by HSINI MOHAMED
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;