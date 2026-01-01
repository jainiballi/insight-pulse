
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import VideoPlayer from './components/VideoPlayer';
import CategoryBar from './components/CategoryBar';
import { Video, NavigationTab } from './types';
import { MOCK_VIDEOS } from './data/mockData';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(NavigationTab.Home);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [filteredVideos, setFilteredVideos] = useState<Video[]>(MOCK_VIDEOS);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredVideos(MOCK_VIDEOS);
    } else {
      setFilteredVideos(MOCK_VIDEOS.filter(v => v.category === selectedCategory));
    }
  }, [selectedCategory]);

  const handleVideoSelect = (video: Video) => {
    setSelectedVideo(video);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar only on Home or when no video is selected */}
        {!selectedVideo && (
           <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        )}
        
        <main className={`flex-1 overflow-y-auto ${selectedVideo ? 'w-full' : ''}`}>
          {selectedVideo ? (
            <div className="max-w-[1700px] mx-auto">
               <button 
                  onClick={handleBackToHome}
                  className="m-4 flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-white"
               >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  Back to feed
               </button>
               <VideoPlayer 
                  video={selectedVideo} 
                  onRelatedClick={handleVideoSelect} 
               />
            </div>
          ) : (
            <>
              <CategoryBar 
                selectedCategory={selectedCategory} 
                setSelectedCategory={setSelectedCategory} 
              />
              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-8 max-w-[2400px] mx-auto">
                {filteredVideos.length > 0 ? (
                  filteredVideos.map((video) => (
                    <VideoCard 
                      key={video.id} 
                      video={video} 
                      onClick={handleVideoSelect}
                    />
                  ))
                ) : (
                  <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-500">
                    <svg className="w-20 h-20 mb-4 opacity-20" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                    <p className="text-xl font-bold">No videos found in this category</p>
                    <p className="text-sm">Try exploring a different pulse.</p>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#0f0f0f] border-t border-[#303030] flex justify-around items-center py-2 z-50">
        <button className="flex flex-col items-center gap-1 text-[10px] text-white">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
          Home
        </button>
        <button className="flex flex-col items-center gap-1 text-[10px] text-gray-400">
           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
          Shorts
        </button>
        <button className="flex flex-col items-center gap-1 text-[10px] text-gray-400">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" /></svg>
          Subs
        </button>
        <button className="flex flex-col items-center gap-1 text-[10px] text-gray-400">
          <img src="https://i.pravatar.cc/150?u=me" className="w-6 h-6 rounded-full" />
          You
        </button>
      </div>
    </div>
  );
};

export default App;
