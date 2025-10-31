
import React, { useState, useEffect, useCallback } from 'react';
import { fetchRandomQuote } from '../services/quoteService';
import { Quote } from '../types';
import Spinner from '../components/Spinner';

const QuotePage: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const getQuote = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newQuote = await fetchRandomQuote();
      setQuote(newQuote);
    } catch (err) {
      setError('Failed to fetch a quote. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getQuote]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-48">
          <Spinner />
        </div>
      );
    }
    if (error) {
      return (
        <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">
          <p>{error}</p>
        </div>
      );
    }
    if (quote) {
      return (
        <>
          <blockquote className="text-2xl md:text-3xl italic font-serif text-white/90">
            <p>"{quote.content}"</p>
          </blockquote>
          <figcaption className="text-right mt-6 text-yellow-400 font-medium text-lg">
            — {quote.author}
          </figcaption>
        </>
      );
    }
    return null;
  };

  return (
    <div 
        className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('https://picsum.photos/1920/1080?grayscale&blur=2')` }}
    >
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 text-white">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-yellow-300">Random Quote Generator</h1>
          <div className="min-h-[200px] flex flex-col justify-center">
            {renderContent()}
          </div>
          <div className="mt-10 text-center">
            <button
              id="new-quote-button"
              onClick={getQuote}
              disabled={isLoading}
              className="bg-yellow-400 hover:bg-yellow-500 disabled:bg-yellow-400/50 disabled:cursor-not-allowed text-gray-900 font-bold py-3 px-8 rounded-full transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75"
            >
              {isLoading ? 'Loading...' : 'Get New Quote'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuotePage;
