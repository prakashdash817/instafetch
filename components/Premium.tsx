import React from 'react';
import GlassCard from './GlassCard';
// FIX: Corrected typo from PRENIUM_FEATURES to PREMIUM_FEATURES
import { PREMIUM_FEATURES } from '../constants';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

const Premium: React.FC = () => {
    const phoneNumber = '+917008535351';
    const message = encodeURIComponent('Hello! I want InstaFetch Pro+');
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;
  
    return (
    <section className="py-20">
        <GlassCard className="text-center" glowColor="purple">
            <h2 className="text-4xl md:text-5xl font-bold font-logo bg-clip-text text-transparent bg-gradient-to-r from-neon-purple to-neon-blue">
                Unlock Premium — InstaFetch Pro+
            </h2>
        </GlassCard>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div>
                <h3 className="text-3xl font-bold mb-6 text-center md:text-left">Pro+ Features</h3>
                <div className="grid grid-cols-2 gap-4">
                    {PREMIUM_FEATURES.map((feature, index) => (
                         <GlassCard key={index} glowColor='blue' className="p-4">
                            <p className="font-semibold text-center">{feature}</p>
                        </GlassCard>
                    ))}
                </div>
            </div>
            
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <GlassCard className="h-full flex flex-col justify-center items-center hover:shadow-glow-green border-neon-green/50">
                    <WhatsAppIcon className="w-16 h-16 text-neon-green" />
                    <h3 className="text-2xl font-bold mt-4">Tap to Chat on WhatsApp</h3>
                    <div className="mt-4 bg-black/30 p-3 rounded-xl max-w-xs text-left">
                        <p className="text-sm">"Hello! I want InstaFetch Pro+"</p>
                    </div>
                </GlassCard>
            </a>
        </div>
    </section>
  );
};

export default Premium;