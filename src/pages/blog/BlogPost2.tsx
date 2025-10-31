import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost2: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">Wisdom from Ancient Philosophers</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    The teachings of ancient philosophers like Seneca, Epictetus, and Marcus Aurelius offer a treasure trove of wisdom that is remarkably relevant today. Stoicism, in particular, provides a practical framework for navigating the challenges of modern life with resilience and tranquility.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "We cannot choose our external circumstances, but we can always choose how we respond to them." - Epictetus
                </blockquote>
                <p>
                    This core tenet of Stoicism empowers us to focus on what we can control: our thoughts, judgments, and actions. By internalizing this idea, we can cultivate an inner calm that is unshaken by external events.
                </p>
                <p>
                    Exploring the quotes of these great thinkers is not just an academic exercise; it's a guide to living a more meaningful and virtuous life.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost2;
