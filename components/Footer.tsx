
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="text-center py-8 border-t border-white/10 mt-12">
      <p className="text-white/60">
        For paid features contact us on WhatsApp.
      </p>
       <p className="text-sm text-white/50 mt-4 max-w-2xl mx-auto">
        Disclaimer: This tool is for personal use only. Please respect Instagram's Terms of Service and the privacy of content creators. Do not download content you do not have the right to.
      </p>
      <p className="text-sm text-white/40 mt-2">
        © {new Date().getFullYear()} InstaFetch. All rights reserved. Not affiliated with Instagram.
      </p>
    </footer>
  );
};

export default Footer;