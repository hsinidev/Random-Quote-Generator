import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost7: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">Finding Courage in Difficult Times</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    Life is full of challenges, and there are times when we all face adversity. It is in these moments that courage becomes our most valuable asset. Courage isn't the absence of fear, but rather the determination to act in spite of it.
                </p>
                <p>
                    Quotes about courage can serve as a powerful reminder of our inner strength and resilience, providing comfort and motivation when we need it most.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "Courage is grace under pressure." - Ernest Hemingway
                </blockquote>
                <p>
                    Hemingway's definition suggests that courage is not about brute force, but about maintaining composure and integrity in the face of hardship. When you feel overwhelmed, turn to the words of those who have faced their own trials and emerged stronger. Their wisdom can be a beacon of hope.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost7;
