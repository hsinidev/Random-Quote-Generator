import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost3: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">Finding Humor in Everyday Life</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    Laughter is a powerful tool. It can diffuse tension, improve your mood, and connect you with others. In a world that can often feel heavy, seeking out humor is an act of self-care and resilience.
                </p>
                <p>
                    Humorous quotes remind us not to take ourselves too seriously. They offer a moment of levity and a fresh perspective on our problems.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "I am so clever that sometimes I don't understand a single word of what I am saying." - Oscar Wilde
                </blockquote>
                <p>
                    Whether it's the witty observations of Mark Twain or the self-deprecating charm of Oscar Wilde, a good laugh is never far away. By incorporating humor into your daily routine, you can foster a more positive and joyful outlook on life.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost3;
