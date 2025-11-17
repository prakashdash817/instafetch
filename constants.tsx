import React from 'react';
import type { Feature, FaqItem } from './types';
import {
    ArrowDownTrayIcon as DownloadIcon,
    PhotoIcon as ImageIcon,
    FilmIcon,
    UserCircleIcon,
    SparklesIcon,
    RectangleStackIcon as CollectionIcon,
    DocumentTextIcon,
    ArrowsRightLeftIcon as SwitchHorizontalIcon,
    QuestionMarkCircleIcon,
    BeakerIcon
} from '@heroicons/react/24/outline';


export const FEATURES: Feature[] = [
  { id: 1, title: 'Instagram Story Downloader', icon: <CollectionIcon className="w-8 h-8" /> },
  { id: 2, title: 'Reels Downloader', icon: <FilmIcon className="w-8 h-8" /> },
  { id: 3, title: 'Post Downloader', icon: <ImageIcon className="w-8 h-8" /> },
  { id: 4, title: 'Profile Picture Full HD', icon: <UserCircleIcon className="w-8 h-8" /> },
  { id: 5, title: 'Highlights Downloader', icon: <SparklesIcon className="w-8 h-8" /> },
  { id: 6, title: 'AI Caption Generator', icon: <BeakerIcon className="w-8 h-8" />, isAI: true },
  { id: 7, title: 'AI Tags & Description Generator', icon: <DocumentTextIcon className="w-8 h-8" /> },
  { id: 8, title: 'Bulk Download (Multi URL)', icon: <DownloadIcon className="w-8 h-8" /> },
  { id: 9, title: 'Auto-Preview System', icon: <ImageIcon className="w-8 h-8" /> },
  { id: 10, title: 'Dark/Neon Mode Switcher', icon: <SwitchHorizontalIcon className="w-8 h-8" /> },
  { id: 11, title: 'FAQ Section', icon: <QuestionMarkCircleIcon className="w-8 h-8" /> },
];

export const PREMIUM_FEATURES: string[] = [
    'Ultra-fast servers',
    'Unlimited downloads',
    'Auto AI captions Pro',
    'Reel HD downloader',
    '4K image output',
    '24/7 priority support',
    'Private Account Access',
];

export const FAQ_DATA: FaqItem[] = [
    { question: "Is InstaFetch free to use?", answer: "Yes, all basic features of InstaFetch are completely free. For advanced features like unlimited bulk downloads and 4K output, we offer a premium Pro+ plan." },
    { question: "How do I download a story or reel?", answer: "Simply paste the URL of the Instagram story, reel, or post into the liquid glass search bar on the homepage and click the search icon. A preview will appear with a download button." },
    { question: "Is it legal to download Instagram content?", answer: "You should only download content for personal use and always respect the copyright of the original creator. Downloading copyrighted material without permission may be illegal in your country." },
    { question: "Does the AI Caption Generator support multiple languages?", answer: "Yes! Our AI-powered generator can create captions and hashtags in numerous languages. You can select your desired language in the generator's options." },
];