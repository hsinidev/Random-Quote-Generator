import React from 'react';
import { Link } from 'react-router-dom';

const blogPosts = [
  { id: 1, title: 'The Power of a Daily Quote', excerpt: 'Discover how starting your day with a powerful quote can change your perspective and boost your motivation.' },
  { id: 2, title: 'Wisdom from Ancient Philosophers', excerpt: 'Explore timeless wisdom from Stoic philosophers and how their teachings apply to modern life.' },
  { id: 3, title: 'Finding Humor in Everyday Life', excerpt: 'A collection of humorous quotes to bring a smile to your face and lighten your mood.' },
  { id: 4, title: 'Motivation for a Productive Week', excerpt: 'Kickstart your week with these motivational quotes designed to help you tackle any challenge.' },
  { id: 5, title: 'Quotes on Love and Relationships', excerpt: 'Delve into the complexities of love and connection through these insightful and heartfelt quotes.' },
  { id: 6, title: 'The Art of Leadership: Insights from Greats', excerpt: 'Learn about leadership from the words of those who have inspired and led millions.' },
  { id: 7, title: 'Finding Courage in Difficult Times', excerpt: 'Inspirational quotes that provide strength and courage when you need it most.' },
  { id: 8, title: 'The Importance of Perseverance', excerpt: 'A look at why perseverance is key to success, through the words of those who never gave up.' },
  { id: 9, title: 'Creativity and Innovation: Quotes to Spark Ideas', excerpt: 'Fuel your creative fire with these quotes from some of the most innovative minds in history.' },
  { id: 10, title: 'Wisdom for a Balanced Life', excerpt: 'Achieve a greater sense of balance and harmony with these thoughtful quotes on life and well-being.' },
];

const BlogPage: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
      <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-300 mb-8 text-center">Our Blog</h1>
        <div className="space-y-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="border-b border-white/10 pb-8 last:border-b-0 last:pb-0">
              <h2 className="text-3xl font-semibold text-yellow-400 mb-3 hover:text-yellow-300 transition-colors">
                <Link to={`/blog/post-${post.id}`}>{post.title}</Link>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <Link
                to={`/blog/post-${post.id}`}
                className="text-yellow-500 hover:text-yellow-400 font-semibold transition-colors"
              >
                Read More &rarr;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
