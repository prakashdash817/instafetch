
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 flex justify-between items-center">
      <h1 className="text-3xl font-logo font-bold text-white tracking-wider">
        InstaFetch
      </h1>
      <button className="font-heading font-semibold text-white bg-white/10 backdrop-blur-md border border-neon-blue rounded-full px-6 py-2 transition-all duration-300 hover:bg-neon-blue/20 hover:shadow-glow-blue">
        Login with Instagram
      </button>
    </header>
  );
};

export default Header;
