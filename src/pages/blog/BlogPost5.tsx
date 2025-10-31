import React from 'react';
import { Link } from 'react-router-dom';

const BlogPost5: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
        <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
            <Link to="/blog" className="text-yellow-400 hover:text-yellow-300 transition-colors mb-6 inline-block">&larr; Back to Blog</Link>
            <h1 className="text-4xl font-bold text-yellow-300 mb-6">Quotes on Love and Relationships</h1>
            <div className="prose prose-invert prose-lg text-gray-300 leading-relaxed space-y-4">
                <p>
                    Love, in all its forms, is one of the most profound human experiences. It has been the subject of poetry, song, and art for centuries. Quotes about love and relationships can help us articulate feelings that are often hard to put into words.
                </p>
                <p>
                    They can offer comfort during heartbreak, celebrate the joy of a new romance, or provide wisdom for nurturing a long-term partnership.
                </p>
                <blockquote className="border-l-4 border-yellow-400 pl-4 italic">
                    "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage." - Lao Tzu
                </blockquote>
                <p>
                    This quote beautifully captures the dual nature of love—it is both a source of security and a catalyst for bravery. Whether you are celebrating love or seeking to understand it better, the words of poets and thinkers can be a valuable guide.
                </p>
            </div>
        </div>
    </div>
  );
};

export default BlogPost5;
