
import React, { useState, useEffect } from 'react';
import { Video, Comment } from '../types';
import { MOCK_COMMENTS, MOCK_VIDEOS } from '../data/mockData';
import { getAIVideoSummary, chatWithVideoExpert } from '../services/geminiService';

interface VideoPlayerProps {
  video: Video;
  onRelatedClick: (video: Video) => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onRelatedClick }) => {
  const [aiAnalysis, setAiAnalysis] = useState<{summary: string; keyPoints: string[]; truthRating: string} | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [isChatting, setIsChatting] = useState(false);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setIsLoading(true);
      const data = await getAIVideoSummary(video.title, video.description);
      setAiAnalysis(data);
      setIsLoading(false);
    };
    fetchAnalysis();
  }, [video]);

  const handleSendChat = async () => {
    if (!chatMessage.trim()) return;
    const msg = chatMessage;
    setChatHistory(prev => [...prev, { role: 'user', text: msg }]);
    setChatMessage("");
    setIsChatting(true);
    
    const context = `Video: ${video.title}. Description: ${video.description}. AI Summary: ${aiAnalysis?.summary}`;
    const response = await chatWithVideoExpert(msg, context);
    
    setChatHistory(prev => [...prev, { role: 'ai', text: response }]);
    setIsChatting(false);
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'Verified': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'Speculative': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      default: return 'text-red-400 bg-red-400/10 border-red-400/20';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-4 md:p-6 animate-fadeIn">
      <div className="lg:col-span-2 space-y-6">
        {/* Main Player Area */}
        <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl relative group">
          <img src={video.thumbnail} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="bg-red-700/90 backdrop-blur-sm hover:bg-red-600 p-6 rounded-full transition-all hover:scale-110 shadow-2xl border border-red-500/30">
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm tracking-widest uppercase">Investigation Live</div>
        </div>

        <h1 className="text-2xl font-bold tracking-tight leading-tight">{video.title}</h1>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-white/5 pb-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={video.channelAvatar} className="w-12 h-12 rounded-full border-2 border-red-600/30" />
              <div className="absolute -bottom-1 -right-1 bg-red-600 rounded-full p-0.5">
                 <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812z" /></svg>
              </div>
            </div>
            <div>
              <p className="font-bold text-lg leading-none">{video.channelName}</p>
              <p className="text-xs text-gray-400 mt-1">5.19M Investigative Analysts</p>
            </div>
            <button className="ml-4 px-6 py-2.5 bg-red-700 hover:bg-red-600 text-white font-bold rounded-lg transition-all text-sm uppercase tracking-wider">
              Follow Story
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white/5 rounded-lg overflow-hidden border border-white/10">
              <button className="flex items-center gap-2 px-4 py-2 hover:bg-white/10 border-r border-white/10">
                <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24"><path d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" /></svg>
                <span className="text-sm font-bold">128K</span>
              </button>
              <button className="px-4 py-2 hover:bg-white/10">
                <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.737 3h4.018c.163 0 .326.02.485.06L17 4m-7 10v5a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2" /></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Intelligence Brief Section */}
        <div className="bg-[#121212] rounded-xl overflow-hidden border border-white/10 shadow-xl">
          <div className="bg-[#1a1a1a] p-4 flex items-center justify-between border-b border-white/5">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
                <h2 className="font-black text-xs uppercase tracking-[0.2em] text-gray-400">Intelligence Briefing</h2>
             </div>
             {aiAnalysis && (
               <div className={`text-[10px] px-3 py-1 rounded border font-black uppercase tracking-widest ${getRatingColor(aiAnalysis.truthRating)}`}>
                 Status: {aiAnalysis.truthRating}
               </div>
             )}
          </div>
          
          <div className="p-5">
            {isLoading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-4 bg-white/5 rounded w-full"></div>
                <div className="h-4 bg-white/5 rounded w-3/4"></div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="h-20 bg-white/5 rounded"></div>
                  <div className="h-20 bg-white/5 rounded"></div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-[10px] font-bold text-red-500 uppercase mb-2 tracking-widest">Executive Summary</h3>
                  <p className="text-base text-gray-300 leading-relaxed font-light">{aiAnalysis?.summary}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiAnalysis?.keyPoints.map((point, i) => (
                    <div key={i} className="flex flex-col gap-1 p-3 bg-white/5 rounded-lg border border-white/5 hover:border-red-900/50 transition-colors">
                      <span className="text-[10px] font-bold text-gray-500">POINT_0{i+1}</span>
                      <p className="text-sm text-gray-200 leading-snug">{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Integrated Investigative Chat */}
          <div className="bg-black/40 border-t border-white/10">
            <div className="p-4 h-48 overflow-y-auto space-y-4 scrollbar-thin">
              {chatHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full opacity-30">
                   <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                   <p className="text-xs uppercase font-bold tracking-widest">Awaiting Queries</p>
                </div>
              ) : (
                chatHistory.map((chat, i) => (
                  <div key={i} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-xl text-sm ${
                      chat.role === 'user' ? 'bg-red-700/80 text-white' : 'bg-white/10 text-gray-300 border border-white/5'
                    }`}>
                      <span className="text-[10px] font-black uppercase opacity-50 block mb-1">{chat.role === 'user' ? 'VIEWER' : 'ANALYST'}</span>
                      {chat.text}
                    </div>
                  </div>
                ))
              )}
              {isChatting && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-3 rounded-xl text-[10px] font-bold tracking-widest text-red-400 animate-pulse">DECRYPTING...</div>
                </div>
              )}
            </div>
            <div className="p-4 bg-white/5 flex gap-2">
              <input 
                type="text" 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                placeholder="Request clarification on this evidence..." 
                className="flex-1 bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-red-600/50 transition-colors"
              />
              <button 
                onClick={handleSendChat}
                disabled={isChatting}
                className="bg-red-700 hover:bg-red-600 px-4 rounded-lg disabled:opacity-50 transition-colors"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Narrative Details */}
        <div className="bg-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors cursor-pointer border border-white/5">
          <div className="flex gap-4 text-sm font-black mb-3 text-red-500/80 tracking-wide uppercase">
            <span>{video.views}</span>
            <span>LOGGED: {video.timestamp}</span>
          </div>
          <p className="text-sm whitespace-pre-wrap leading-relaxed text-gray-400">{video.description}</p>
        </div>

        {/* Citizen Reporting Section */}
        <div className="pt-8">
          <h3 className="text-xl font-black uppercase tracking-tighter mb-8 flex items-center gap-3">
             <span className="w-8 h-px bg-red-600"></span>
             Discussion Vault ({MOCK_COMMENTS.length})
          </h3>
          <div className="space-y-8">
            {MOCK_COMMENTS.map(comment => (
              <div key={comment.id} className="flex gap-4 group">
                <img src={comment.avatar} className="w-12 h-12 rounded-full flex-shrink-0 grayscale group-hover:grayscale-0 transition-all border border-white/10" />
                <div className="flex flex-col gap-1 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black text-white">@{comment.author}</span>
                    <span className="text-[10px] text-gray-500 font-bold uppercase">{comment.time}</span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mt-1">{comment.text}</p>
                  <div className="flex items-center gap-6 mt-3">
                    <button className="flex items-center gap-2 group/btn">
                      <svg className="w-4 h-4 text-gray-500 group-hover/btn:text-red-500 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M14 10h4.764l-3.5 7H11.246l3.5-7zM7 20h2.5l3.5-7h-2.5l-3.5 7z" /></svg>
                      <span className="text-[10px] font-bold text-gray-500">{comment.likes}</span>
                    </button>
                    <button className="text-[10px] font-black uppercase text-gray-500 hover:text-white tracking-widest">Counter-point</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Intelligence Feed */}
      <div className="space-y-6">
        <h3 className="font-black text-xs uppercase tracking-[0.2em] text-gray-500 border-l-2 border-red-600 pl-3">Correlated Files</h3>
        <div className="space-y-4">
          {MOCK_VIDEOS.filter(v => v.id !== video.id).map(v => (
            <div 
              key={v.id} 
              className="flex gap-3 cursor-pointer group"
              onClick={() => onRelatedClick(v)}
            >
              <div className="relative w-32 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-black">
                <img src={v.thumbnail} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                <span className="absolute bottom-1 right-1 bg-red-700 text-white text-[8px] px-1 font-black rounded-sm">{v.duration}</span>
              </div>
              <div className="flex flex-col gap-1 min-w-0">
                <h4 className="text-xs font-bold line-clamp-2 leading-tight group-hover:text-red-400 transition-colors">{v.title}</h4>
                <p className="text-[10px] text-gray-500 font-bold">{v.channelName}</p>
                <div className="flex text-[9px] text-gray-600 font-black uppercase tracking-tighter">
                  <span>{v.views}</span>
                  <span className="mx-1">•</span>
                  <span>{v.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Support the Investigation */}
        <div className="bg-red-900/10 border border-red-900/30 rounded-xl p-4 mt-8">
           <h4 className="text-xs font-black text-red-500 uppercase tracking-widest mb-2">Support Independent Analysis</h4>
           <p className="text-[11px] text-gray-400 leading-relaxed mb-4">Our investigative team relies on community support to remain uncensored.</p>
           <button className="w-full bg-red-700/20 hover:bg-red-700/40 border border-red-700/50 text-red-400 text-xs font-black py-2 rounded uppercase tracking-widest transition-all">Join the Inner Circle</button>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
