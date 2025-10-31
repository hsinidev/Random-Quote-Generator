import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost6: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">The Art of Leadership: Insights from Greats</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    Leadership is not about a title or a position; it's about influence, inspiration, and impact. The words of great leaders throughout history offer timeless lessons on how to guide teams, inspire change, and build a lasting legacy.
                </p>
                <p>
                    From the battlefield to the boardroom, the principles of effective leadership remain consistent: integrity, vision, communication, and empathy.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "A leader is one who knows the way, goes the way, and shows the way." - John C. Maxwell
                </blockquote>
                <p>
                    This quote emphasizes that true leadership is about action and example, not just words. By studying the insights of successful leaders, we can develop our own leadership skills and make a positive impact in our own spheres of influence.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost6;
