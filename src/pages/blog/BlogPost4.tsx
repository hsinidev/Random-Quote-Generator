import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost4: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">Motivation for a Productive Week</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    Monday morning can be tough. The weekend is over, and a full week of work and responsibilities lies ahead. This is when a dose of motivation can make all the difference, setting a positive tone for the days to come.
                </p>
                <p>
                    Motivational quotes act as a catalyst, sparking the drive needed to tackle your to-do list with energy and focus. They remind you of your capabilities and the rewards of hard work.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "The future depends on what you do today." - Mahatma Gandhi
                </blockquote>
                <p>
                    This simple yet profound statement highlights the importance of the present moment. Each task you complete today is a building block for the future you desire. So, find a quote that resonates with you, write it down, and let it be your guide for a successful and productive week.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost4;
