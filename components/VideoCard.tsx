
import React from 'react';
import { VideoMetadata } from '../types';
import { PlayCircle, Clock, Eye, Calendar, Youtube } from 'lucide-react';

interface VideoCardProps {
  metadata: VideoMetadata;
}

const VideoCard: React.FC<VideoCardProps> = ({ metadata }) => {
  return (
    <div className="glass rounded-[3rem] overflow-hidden animate-in fade-in zoom-in duration-700 group shadow-2xl dark:shadow-none">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Thumbnail Preview */}
        <div className="relative overflow-hidden aspect-video lg:aspect-auto">
          <img 
            src={metadata.thumbnail} 
            alt={metadata.title}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[4px]">
            <a 
              href={`https://youtube.com/watch?v=${metadata.id}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-5 bg-[#FF0000] rounded-full text-white hover:scale-110 active:scale-95 transition-all shadow-2xl shadow-red-600/40 border-4 border-white/20"
            >
              <PlayCircle size={48} className="fill-current" />
            </a>
          </div>
          <div className="absolute bottom-6 right-6 bg-black/90 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-black text-white tracking-[0.2em] border border-white/10">
            {metadata.duration}
          </div>
          <div className="absolute top-6 left-6 bg-[#FF0000] p-2 rounded-lg shadow-lg">
             <Youtube size={20} fill="white" className="text-white" />
          </div>
        </div>

        {/* Video Info */}
        <div className="p-10 md:p-14 flex flex-col justify-between dark:bg-[#18181b]/60 bg-white">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <span className="bg-[#FF0000]/10 text-[#FF0000] text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full border border-red-600/20">
                Verified
              </span>
              <span className="dark:text-zinc-700 text-slate-200 text-xs">•</span>
              <span className="dark:text-zinc-400 text-zinc-500 text-[10px] font-black uppercase tracking-widest">{metadata.author}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black dark:text-white text-[#0f0f0f] mb-8 leading-[1.1] tracking-tighter">
              {metadata.title}
            </h2>
            <p className="dark:text-zinc-400 text-zinc-600 text-base line-clamp-3 mb-10 leading-relaxed font-medium">
              {metadata.description || "No description provided for this video."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-10 pt-10 border-t dark:border-white/5 border-black/5">
            <div className="flex items-center gap-3 dark:text-zinc-300 text-zinc-700">
              <div className="w-10 h-10 rounded-2xl bg-[#FF0000]/5 flex items-center justify-center">
                <Eye size={18} className="text-[#FF0000]" />
              </div>
              <span className="text-sm font-black tracking-tight">{metadata.views}</span>
            </div>
            <div className="flex items-center gap-3 dark:text-zinc-300 text-zinc-700">
              <div className="w-10 h-10 rounded-2xl bg-indigo-500/5 flex items-center justify-center">
                <Calendar size={18} className="text-indigo-500" />
              </div>
              <span className="text-sm font-black tracking-tight">{metadata.publishedAt}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
