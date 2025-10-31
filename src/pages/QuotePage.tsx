import React, { useState, useEffect } from 'react';
import { fetchRandomQuote, fetchAllTags } from '../services/quoteService';
import { Quote, Tag } from '../types';
import Spinner from '../components/Spinner';

const QuotePage: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [authorInput, setAuthorInput] = useState<string>('');

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const [initialQuote, allTags] = await Promise.all([
          fetchRandomQuote(),
          fetchAllTags(),
        ]);
        setQuote(initialQuote);
        setTags(allTags);
      } catch (err) {
        setError('Failed to load initial data. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    loadInitialData();
  }, []);

  const handleGetQuote = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newQuote = await fetchRandomQuote(selectedTag, authorInput);
      setQuote(newQuote);
    } catch (err) {
      setError('No quotes found for this filter. Please try a different one.');
      setQuote(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTagChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newTag = e.target.value;
    setSelectedTag(newTag);
    if (newTag) {
      setAuthorInput('');
    }
  };

  const handleAuthorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newAuthor = e.target.value;
    setAuthorInput(newAuthor);
    if (newAuthor) {
      setSelectedTag('');
    }
  };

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
    return <div className="h-48"></div>; // Placeholder for consistent height
  };

  return (
    <div 
        className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('https://picsum.photos/1920/1080?grayscale&blur=2')` }}
    >
      <div className="w-full max-w-3xl mx-auto">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 text-white">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-6 text-yellow-300">Random Quote Generator</h1>
          
          <div className="my-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <label htmlFor="mood-select" className="block text-sm font-semibold text-yellow-400 mb-2">
                Choose a Mood
              </label>
              <div className="relative">
                  <select
                      id="mood-select"
                      value={selectedTag}
                      onChange={handleTagChange}
                      className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 appearance-none"
                      aria-label="Filter by mood"
                  >
                      <option value="">Any Mood</option>
                      {tags.map(tag => (
                          <option key={tag._id} value={tag.name} className="bg-gray-800 text-white">
                              {tag.name}
                          </option>
                      ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
              </div>
            </div>

            <div>
              <label htmlFor="author-input" className="block text-sm font-semibold text-yellow-400 mb-2">
                Or Enter an Author
              </label>
              <input
                  id="author-input"
                  type="text"
                  value={authorInput}
                  onChange={handleAuthorChange}
                  placeholder="e.g., Albert Einstein"
                  className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  aria-label="Filter by author"
              />
            </div>
          </div>

          <div className="min-h-[200px] flex flex-col justify-center border-t border-b border-white/10 py-6">
            {renderContent()}
          </div>
          
          <div className="mt-10 text-center">
            <button
              id="new-quote-button"
              onClick={handleGetQuote}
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