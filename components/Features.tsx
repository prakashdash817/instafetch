
import React, { useState } from 'react';
import { FEATURES, FAQ_DATA } from '../constants';
import GlassCard from './GlassCard';
import { AiTone, AiLength } from '../types';
import { generateCaption } from '../services/geminiService';

const AiCaptionGenerator: React.FC = () => {
    const [tone, setTone] = useState<AiTone>(AiTone.CASUAL);
    const [length, setLength] = useState<AiLength>(AiLength.SHORT);
    const [language, setLanguage] = useState('English');
    const [topic, setTopic] = useState('');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async () => {
        if (!topic) {
            setResult('Please enter a topic for the caption.');
            return;
        }
        setIsLoading(true);
        const caption = await generateCaption(tone, length, language, topic);
        setResult(caption);
        setIsLoading(false);
    };

    return (
        <GlassCard className="col-span-1 md:col-span-2 lg:col-span-3" glowColor="purple">
            <div className="flex items-center space-x-4 mb-4 text-neon-purple">
                {FEATURES.find(f => f.isAI)?.icon}
                <h3 className="text-2xl font-bold">{FEATURES.find(f => f.isAI)?.title}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <div className="space-y-4">
                        <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="What's your post about?" className="w-full bg-black/20 border border-white/20 rounded-lg p-2 focus:ring-neon-purple focus:outline-none"/>
                        <select value={tone} onChange={(e) => setTone(e.target.value as AiTone)} className="w-full bg-black/20 border border-white/20 rounded-lg p-2 focus:ring-neon-purple focus:outline-none">
                            {Object.values(AiTone).map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                        <select value={length} onChange={(e) => setLength(e.target.value as AiLength)} className="w-full bg-black/20 border border-white/20 rounded-lg p-2 focus:ring-neon-purple focus:outline-none">
                             {Object.values(AiLength).map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                         <input type="text" value={language} onChange={(e) => setLanguage(e.target.value)} placeholder="Language" className="w-full bg-black/20 border border-white/20 rounded-lg p-2 focus:ring-neon-purple focus:outline-none"/>
                        <button onClick={handleGenerate} disabled={isLoading} className="w-full font-bold text-white bg-gradient-to-r from-neon-purple to-pink-500 rounded-full py-2 transition-transform hover:scale-105 disabled:opacity-50">
                            {isLoading ? 'Generating...' : 'Generate Caption & Hashtags'}
                        </button>
                    </div>
                </div>
                <div className="bg-black/20 p-4 rounded-lg min-h-[200px] whitespace-pre-wrap font-mono text-sm">
                    {result || "Your generated caption will appear here..."}
                </div>
            </div>
        </GlassCard>
    );
};

const FaqSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="col-span-1 md:col-span-2 lg:col-span-3 mt-8">
            <h3 className="text-3xl font-bold text-center mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
                {FAQ_DATA.map((item, index) => (
                    <GlassCard key={index} className="cursor-pointer" glowColor="blue" >
                        <div onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                            <h4 className="text-lg font-semibold flex justify-between items-center">
                                {item.question}
                                <span>{openIndex === index ? '-' : '+'}</span>
                            </h4>
                             {openIndex === index && (
                                <p className="mt-2 text-white/80">{item.answer}</p>
                            )}
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    )
}

const Features: React.FC = () => {
  return (
    <section className="py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES.filter(f => !f.isAI && f.title !== 'FAQ Section').map(feature => (
          <GlassCard key={feature.id} glowColor={feature.id % 2 === 0 ? 'purple' : 'blue'}>
            <div className="flex flex-col items-center text-center">
                <div className={feature.id % 2 === 0 ? 'text-neon-purple' : 'text-neon-blue'}>
                    {feature.icon}
                </div>
              <h3 className="mt-4 text-xl font-bold">{feature.title}</h3>
            </div>
          </GlassCard>
        ))}
         <AiCaptionGenerator />
         <FaqSection />
      </div>
    </section>
  );
};

export default Features;
