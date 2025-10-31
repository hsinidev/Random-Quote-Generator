
import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Spinner from './components/Spinner';

const QuotePage = lazy(() => import('./pages/QuotePage'));

const HomePage = () => (
    <div className="flex flex-col items-center justify-center text-center text-white p-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to the App Suite</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
            Navigate to the "Quote Generator" to see some inspiration.
        </p>
        <Link 
            to="/quote-generator"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-6 rounded-full transition duration-300 ease-in-out transform hover:scale-105"
        >
            Go to Quote Generator
        </Link>
    </div>
);


const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-900 font-sans">
        <Header />
        <main className="pt-20">
            <Suspense fallback={
                <div className="flex items-center justify-center h-[calc(100vh-80px)]">
                    <Spinner />
                </div>
            }>
                <Routes>
                    <Route path="/quote-generator" element={<QuotePage />} />
                    <Route path="/" element={<HomePage />} />
                </Routes>
            </Suspense>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
