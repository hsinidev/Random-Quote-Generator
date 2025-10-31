import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost9: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">Creativity and Innovation: Quotes to Spark Ideas</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    Creativity is the engine of progress. It's the ability to see the world in new ways, to find hidden patterns, and to connect seemingly unrelated phenomena. Whether you're an artist, an entrepreneur, or a scientist, nurturing your creativity is key to innovation.
                </p>
                <p>
                    Sometimes, all it takes is a single thought-provoking quote to unlock a new idea or perspective.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "Creativity is intelligence having fun." - Albert Einstein
                </blockquote>
                <p>
                    This playful quote reminds us that creativity should be a joyful process of exploration and discovery. Don't be afraid to experiment, to make mistakes, and to think outside the box. Surround yourself with inspiration, and let your imagination run wild.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost9;
