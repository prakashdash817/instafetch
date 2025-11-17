import React, { useState, useCallback } from 'react';
import { fetchMediaData, downloadAllAsZip } from '../services/instagramService';
import { MediaItem, MediaData } from '../types';
import PreviewCard from './PreviewCard';
import Loader from './Loader';
import ErrorCard from './ErrorCard';
import { StarIcon } from './icons/StarIcon';

const Hero: React.FC = () => {
    const [urls, setUrls] = useState('');
    const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleFetchContent = useCallback(async () => {
        const sanitizeUrl = (url: string) => {
            try {
                if (!url.includes('instagram.com')) return null;
                let cleanUrl = url.trim();
                if (!cleanUrl.startsWith('http')) {
                    cleanUrl = 'https://' + cleanUrl;
                }
                return cleanUrl.split("?")[0].replace(/\/+$/, "");
            } catch {
                return null;
            }
        };

        const urlList = urls.split(/[\s,]+/).map(sanitizeUrl).filter((url): url is string => url !== null);
        if (urlList.length === 0) return;

        setIsLoading(true);
        setMediaItems([]);

        const results = await Promise.allSettled(
            urlList.map(url => fetchMediaData(url))
        );
        
        const newMediaItems: MediaItem[] = results.map((result, index) => {
            if (result.status === 'fulfilled') {
                return result.value;
            } else {
                return { 
                    url: urlList[index], 
                    error: (result.reason as Error).message || 'Failed to fetch content.' 
                };
            }
        });

        setMediaItems(newMediaItems);
        setIsLoading(false);
    }, [urls]);

    const successfulItems = mediaItems.filter(item => !('error' in item)) as MediaData[];

    return (
        <section className="text-center py-16 md:py-24 flex flex-col items-center">
            <div className="relative w-full max-w-3xl mx-auto">
                 <div className="relative w-full bg-black/20 backdrop-blur-xl border border-white/20 rounded-3xl flex flex-col p-2 focus-within:border-neon-blue focus-within:shadow-glow-blue transition-all duration-300">
                    <div className="flex items-center px-4 pt-2">
                       <StarIcon className="w-8 h-8 text-neon-purple drop-shadow-glow-purple flex-shrink-0" />
                       <textarea
                            value={urls}
                            onChange={(e) => setUrls(e.target.value)}
                            placeholder="Paste Instagram link(s) here (auto-detect)..."
                            className="w-full h-24 md:h-16 resize-none bg-transparent text-lg font-heading text-white/90 placeholder-white/50 focus:outline-none p-4"
                            rows={3}
                        />
                    </div>
                    <div className="px-4 pb-3 pt-1">
                        <button 
                            onClick={handleFetchContent} 
                            disabled={isLoading}
                            className="w-full font-heading font-bold text-white bg-gradient-to-r from-neon-purple to-neon-blue rounded-full px-6 py-3 transition-all duration-300 hover:scale-105 hover:shadow-glow-purple disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                        >
                            {isLoading ? 'Fetching...' : 'Get Content'}
                        </button>
                    </div>
                </div>
            </div>
            
            <div className="mt-12 w-full flex flex-col items-center gap-8">
                {isLoading && <Loader />}

                {mediaItems.map((item, index) => (
                    'error' in item 
                        ? <ErrorCard key={index} errorData={item} onRetry={handleFetchContent} /> 
                        : <PreviewCard key={item.id} mediaData={item} />
                ))}
                
                {successfulItems.length > 1 && (
                    <div className="w-full max-w-md animate-fade-in-up">
                        <button 
                            onClick={() => downloadAllAsZip(successfulItems)}
                            className="w-full font-heading font-bold text-white bg-gradient-to-r from-neon-green to-teal-500 rounded-full px-6 py-4 text-lg transition-all duration-300 hover:scale-105 hover:shadow-glow-green"
                        >
                            Download All ({successfulItems.length}) as .ZIP
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Hero;