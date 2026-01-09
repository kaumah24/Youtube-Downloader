
import React, { useState } from 'react';
import { Search, Link as LinkIcon, AlertCircle } from 'lucide-react';

interface VideoInputProps {
  onSearch: (url: string) => void;
  loading: boolean;
}

const VideoInput: React.FC<VideoInputProps> = ({ onSearch, loading }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const ytRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/;
    if (!url.trim()) {
      setError("Enter a valid video URL");
      return;
    }
    if (!ytRegex.test(url)) {
      setError("This does not look like a YouTube link");
      return;
    }

    onSearch(url);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="relative group">
        <div className={`absolute inset-0 bg-[#FF0000]/10 rounded-[2.5rem] blur-3xl transition-opacity duration-300 ${loading ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`}></div>
        <div className="relative flex items-center dark:bg-[#121212] bg-white border dark:border-white/10 border-black/10 rounded-[2.5rem] overflow-hidden focus-within:border-[#FF0000] focus-within:ring-[12px] focus-within:ring-red-600/5 transition-all duration-500 shadow-2xl dark:shadow-none">
          <div className="pl-10 text-zinc-400 group-focus-within:text-[#FF0000] transition-colors">
            <LinkIcon size={24} />
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Search or paste link..."
            className="w-full bg-transparent border-none focus:ring-0 dark:text-white text-[#0f0f0f] py-9 px-6 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 text-xl font-bold tracking-tight"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className={`mr-6 px-12 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2 transition-all duration-300 active:scale-95 ${
              loading 
              ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed' 
              : 'bg-[#FF0000] hover:bg-[#CC0000] text-white shadow-xl shadow-red-600/30'
            }`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <Search size={18} className="stroke-[3]" />
                <span>Fetch</span>
              </>
            )}
          </button>
        </div>
      </form>
      
      {error && (
        <div className="flex items-center gap-2 text-[#FF0000] text-xs font-black uppercase tracking-[0.2em] pl-10 animate-in fade-in slide-in-from-top-2 duration-300">
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default VideoInput;
