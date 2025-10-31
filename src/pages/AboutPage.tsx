import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
      <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-300 mb-6">About Us</h1>
        <div className="space-y-4 text-gray-300 leading-relaxed">
          <p>
            Welcome to the Random Quote Generator, your daily source of inspiration, wisdom, and thought-provoking words. Our mission is to provide a simple, elegant, and user-friendly platform where you can discover quotes from famous authors, thinkers, and visionaries throughout history.
          </p>
          <p>
            At quote.doodax.com, we believe in the power of words to motivate, comfort, and enlighten. Whether you're looking for a specific quote by author, a particular mood like "happiness" or "wisdom," or just a random spark of insight to brighten your day, our tool is designed to deliver.
          </p>
          <p>
            This application is built with modern web technologies to ensure a fast, responsive, and enjoyable experience on any device. We use the open-source Quotable API to fetch our vast collection of quotes.
          </p>
          <p>
            Thank you for visiting. We hope you find the inspiration you're looking for!
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
