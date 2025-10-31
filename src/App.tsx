import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Spinner from './components/Spinner';

const HomePage = lazy(() => import('./pages/HomePage'));
const QuotePage = lazy(() => import('./pages/QuotePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const GuidePage = lazy(() => import('./pages/GuidePage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsOfServicePage = lazy(() => import('./pages/TermsOfServicePage'));
const DMCAPage = lazy(() => import('./pages/DMCAPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPost1 = lazy(() => import('./pages/blog/BlogPost1'));
const BlogPost2 = lazy(() => import('./pages/blog/BlogPost2'));
const BlogPost3 = lazy(() => import('./pages/blog/BlogPost3'));
const BlogPost4 = lazy(() => import('./pages/blog/BlogPost4'));
const BlogPost5 = lazy(() => import('./pages/blog/BlogPost5'));
const BlogPost6 = lazy(() => import('./pages/blog/BlogPost6'));
const BlogPost7 = lazy(() => import('./pages/blog/BlogPost7'));
const BlogPost8 = lazy(() => import('./pages/blog/BlogPost8'));
const BlogPost9 = lazy(() => import('./pages/blog/BlogPost9'));
const BlogPost10 = lazy(() => import('./pages/blog/BlogPost10'));

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-gray-900 font-sans">
        <Header />
        <main className="flex-grow pt-20">
          <Suspense
            fallback={
              <div className="flex items-center justify-center h-[calc(100vh-144px)]">
                <Spinner />
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/quote-generator" element={<QuotePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/guide" element={<GuidePage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsOfServicePage />} />
              <Route path="/dmca" element={<DMCAPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/post-1" element={<BlogPost1 />} />
              <Route path="/blog/post-2" element={<BlogPost2 />} />
              <Route path="/blog/post-3" element={<BlogPost3 />} />
              <Route path="/blog/post-4" element={<BlogPost4 />} />
              <Route path="/blog/post-5" element={<BlogPost5 />} />
              <Route path="/blog/post-6" element={<BlogPost6 />} />
              <Route path="/blog/post-7" element={<BlogPost7 />} />
              <Route path="/blog/post-8" element={<BlogPost8 />} />
              <Route path="/blog/post-9" element={<BlogPost9 />} />
              <Route path="/blog/post-10" element={<BlogPost10 />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
