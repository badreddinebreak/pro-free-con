import React from 'react';

interface HeroSectionProps {
  onUploadClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onUploadClick }) => {
  return (
    <section className="relative bg-white py-20 md:py-32 overflow-hidden">
        <div className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Simple File Conversion, Instantly & Free
        </h2>
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
          Convert your files with unparalleled speed and accuracy. Secure, simple, and absolutely free.
        </p>
        <div className="mt-10">
          <button
            onClick={onUploadClick}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg py-4 px-10 rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 duration-300 shadow-lg hover:shadow-xl"
          >
            Upload File
          </button>
        </div>
        <div className="mt-8 flex justify-center space-x-6 text-sm text-gray-500">
          <p>✓ No registration needed</p>
          <p>✓ Fast & Secure Conversion</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;