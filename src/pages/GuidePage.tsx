import React from 'react';

const GuidePage: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
      <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-300 mb-6">How to Use the Quote Generator</h1>
        <div className="space-y-6 text-gray-300 leading-relaxed">
          <div>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">Getting a Random Quote</h2>
            <p>
              The simplest way to use the generator is to just click the "Get New Quote" button. This will fetch a completely random quote from our extensive database and display it on the screen.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">Filtering by Mood (Tag)</h2>
            <p>
              If you're in a specific state of mind, you can filter quotes by mood. Simply click the "Choose a Mood" dropdown menu and select a category like "love," "wisdom," or "humor." After selecting a mood, click "Get New Quote" to see a quote that matches your selection.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-yellow-400 mb-2">Filtering by Author</h2>
            <p>
              Know a specific author you'd like to hear from? Type their name into the "Or Enter an Author" input field. For best results, use the full name (e.g., "Albert Einstein"). Then, click "Get New Quote" to fetch a quote from that author.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white mb-2">Important Note</h2>
            <p>
              Please note that you can only filter by one criterion at a time. If you select a mood, the author field will be cleared, and if you type in an author, the mood selection will be reset. This ensures the best chance of finding a matching quote.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidePage;
