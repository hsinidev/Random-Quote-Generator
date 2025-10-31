import React from 'react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
      <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-300 mb-6">Privacy Policy</h1>
        <div className="space-y-4 text-gray-300 leading-relaxed">
          <p>
            Your privacy is important to us. It is quote.doodax.com's policy to respect your privacy regarding any information we may collect from you across our website.
          </p>
          <p>
            We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.
          </p>
          <p>
            We do not collect any personal data as this is a simple quote generation tool. We do not use cookies for tracking purposes. The only external service we interact with is the Quotable API (https://api.quotable.io) to fetch quotes, which does not require any user data.
          </p>
          <p>
            We don’t share any personally identifying information publicly or with third-parties, except when required to by law.
          </p>
          <p>
            Our website may link to external sites that are not operated by us. Please be aware that we have no control over the content and practices of these sites, and cannot accept responsibility or liability for their respective privacy policies.
          </p>
          <p>
            Your continued use of our website will be regarded as acceptance of our practices around privacy and personal information. If you have any questions about how we handle user data and personal information, feel free to contact us at hsini.moahmed@gmail.com.
          </p>
          <p>This policy is effective as of 1 August 2024.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
