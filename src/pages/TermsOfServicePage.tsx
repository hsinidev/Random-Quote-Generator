import React from 'react';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
      <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-300 mb-6">Terms of Service</h1>
        <div className="space-y-4 text-gray-300 leading-relaxed">
          <h2 className="text-2xl font-semibold text-white">1. Terms</h2>
          <p>By accessing the website at quote.doodax.com, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
          
          <h2 className="text-2xl font-semibold text-white">2. Use License</h2>
          <p>Permission is granted to temporarily download one copy of the materials (information or software) on quote.doodax.com's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>
          
          <h2 className="text-2xl font-semibold text-white">3. Disclaimer</h2>
          <p>The materials on quote.doodax.com's website are provided on an 'as is' basis. quote.doodax.com makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
          
          <h2 className="text-2xl font-semibold text-white">4. Limitations</h2>
          <p>In no event shall quote.doodax.com or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on quote.doodax.com's website.</p>
          
          <h2 className="text-2xl font-semibold text-white">5. Governing Law</h2>
          <p>These terms and conditions are governed by and construed in accordance with the laws of the world and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
