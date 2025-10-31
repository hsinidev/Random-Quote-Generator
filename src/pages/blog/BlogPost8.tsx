import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost8: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">The Importance of Perseverance</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    Success rarely comes overnight. The path to achieving any meaningful goal is often filled with obstacles, setbacks, and moments of doubt. This is where perseverance—the quality of continuing in a course of action despite difficulty—becomes essential.
                </p>
                <p>
                    Quotes about perseverance remind us that failure is not the end, but rather a stepping stone on the journey to success.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "It's not that I'm so smart, it's just that I stay with problems longer." - Albert Einstein
                </blockquote>
                <p>
                    Einstein's humble words reveal a profound truth: persistence is often more important than innate talent. When you feel like giving up, remember that the most successful people are often the ones who simply refused to quit.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost8;
