import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="text-white container mx-auto px-4 py-12">
      <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/10 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-300 mb-6">Contact Us</h1>
        <div className="space-y-4 text-gray-300 leading-relaxed">
          <p>
            We'd love to hear from you! Whether you have a question, feedback, or a suggestion, please don't hesitate to get in touch.
          </p>
          <p>
            For any inquiries, please reach out to us via email. We do our best to respond to all messages as quickly as possible.
          </p>
          <p className="text-lg">
            <strong>Email:</strong> <a href="mailto:hsini.moahmed@gmail.com" className="text-yellow-400 hover:underline">hsini.moahmed@gmail.com</a>
          </p>
          <p>
            Our website is quote.doodax.com. We are always looking to improve your experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
