import React from 'react';

const DMCAPage: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
      <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-300 mb-6">DMCA Policy</h1>
        <div className="space-y-4 text-gray-300 leading-relaxed">
          <p>
            quote.doodax.com respects the intellectual property rights of others. We comply with the Digital Millennium Copyright Act of 1998, the text of which may be found on the U.S. Copyright Office website at http://www.copyright.gov/legislation/dmca.pdf.
          </p>
          <p>
            All quotes displayed on this site are sourced from the public Quotable API. We do not host or store any quote data on our servers. The content is provided for informational and inspirational purposes only.
          </p>
          <p>
            If you believe your copyright-protected work was posted on quote.doodax.com without authorization, you may submit a copyright infringement notification. These requests should only be submitted by the copyright owner or an agent authorized to act on the owner’s behalf.
          </p>
          <p>
            Please direct all DMCA notices to our designated agent via email: <a href="mailto:hsini.moahmed@gmail.com" className="text-yellow-400 hover:underline">hsini.moahmed@gmail.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DMCAPage;
