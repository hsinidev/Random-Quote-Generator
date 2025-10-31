import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center text-white p-8 h-full">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to AppSuite</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
            Discover inspiration and wisdom.
        </p>
        <Link 
            to="/quote-generator"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out transform hover:scale-105"
        >
            Go to Quote Generator
        </Link>
    </div>
);

export default HomePage;
