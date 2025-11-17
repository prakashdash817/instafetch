import React from 'react';
import { MediaData, MediaFile } from '../types';
import { downloadFile } from '../services/instagramService';
import { ArrowDownTrayIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const MediaPreview: React.FC<{ files: MediaFile[] }> = ({ files }) => {
    if (files.length === 1) {
        const file = files[0];
        if (file.type === 'mp4') {
            return <video src={file.url} className="w-full h-auto object-cover rounded-lg" controls autoPlay loop muted />;
        }
        return <img src={file.url} alt="Content Preview" className="w-full h-auto object-cover rounded-lg" />;
    }

    // Carousel for multiple files
    return (
        <div className="flex space-x-2 overflow-x-auto p-1 bg-black/20 rounded-lg snap-x snap-mandatory scrollbar-thin scrollbar-thumb-neon-blue/50 scrollbar-track-transparent">
            {files.map((file, index) => (
                <div key={index} className="flex-shrink-0 w-4/5 md:w-3/5 snap-center">
                    {file.type === 'mp4' 
                        ? <video src={file.url} className="w-full h-auto object-cover rounded-md" controls autoPlay loop muted />
                        : <img src={file.thumbnail} alt={`Carousel item ${index + 1}`} className="w-full h-auto object-cover rounded-md" />
                    }
                </div>
            ))}
        </div>
    );
};

const DownloadButton: React.FC<{ file: MediaFile, index: number, total: number, username: string }> = ({ file, index, total, username }) => (
    <button 
        onClick={() => downloadFile(file.url, file.type, username)}
        className="flex-1 font-heading font-bold text-white bg-gradient-to-r from-neon-blue to-cyan-500 rounded-full px-4 py-3 transition-all duration-300 hover:scale-105 hover:shadow-glow-blue flex items-center justify-center gap-2"
    >
        <ArrowDownTrayIcon className="w-5 h-5" />
        <span>Download {total > 1 ? `(${index + 1}/${total})` : ''} .{file.type}</span>
    </button>
);


const PreviewCard: React.FC<{ mediaData: MediaData }> = ({ mediaData }) => {
    return (
        <div className="w-full max-w-lg animate-fade-in-up bg-white/5 backdrop-blur-md border border-neon-blue/60 rounded-4xl p-4 md:p-6 shadow-glow-blue">
            <div className="flex items-center gap-3 mb-4">
                <UserCircleIcon className="w-10 h-10 text-white/80" />
                <div>
                    <p className="font-bold text-lg">{mediaData.username}</p>
                    <p className="text-xs text-white/60">{new Date(mediaData.timestamp).toLocaleString()}</p>
                </div>
            </div>
            
            <div className="rounded-lg overflow-hidden mb-4">
                <MediaPreview files={mediaData.files} />
            </div>

            {mediaData.caption && (
                <p className="text-white/80 mb-4 text-sm whitespace-pre-wrap">{mediaData.caption}</p>
            )}

            <div className="flex flex-col md:flex-row gap-3">
                {mediaData.files.map((file, index) => (
                    <DownloadButton key={index} file={file} index={index} total={mediaData.files.length} username={mediaData.username} />
                ))}
            </div>
        </div>
    );
};

export default PreviewCard;