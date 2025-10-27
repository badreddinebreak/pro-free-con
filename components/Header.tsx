import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center space-x-3">
        <svg width="32" height="32" viewBox="0 0 24 24" className="text-blue-600">
            <path fill="currentColor" d="M16.5 15.06L12 17.5L7.5 15.06L3 17.5V10.44L7.5 8L12 10.44L16.5 8L21 10.44V17.5L16.5 15.06M12 3L22 8.5V19L12 24L2 19V8.5L12 3Z"/>
        </svg>
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
          ConvertPro Free
        </h1>
      </div>
    </header>
  );
};

export default Header;