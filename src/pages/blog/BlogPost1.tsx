import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost1: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">The Power of a Daily Quote</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    Discover how starting your day with a powerful quote can change your perspective and boost your motivation. A single sentence can often encapsulate a profound truth, offering a quick yet potent dose of inspiration.
                </p>
                <p>
                    When you're faced with challenges or feeling uninspired, a relevant quote can serve as a mental reset button. It reminds you of your goals, your values, and the strength you possess. Think of it as a small, daily investment in your mindset.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "The secret of getting ahead is getting started." - Mark Twain
                </blockquote>
                <p>
                    This quote perfectly illustrates the point. Procrastination is often the biggest hurdle to success. By simply taking that first step, you build momentum. Make it a habit to read one inspirational quote each morning, and observe how it influences your day.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost1;
