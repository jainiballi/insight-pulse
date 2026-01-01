
import { Video, Comment } from '../types';

export const CATEGORIES = [
  'All', 'Deep State', 'Geopolitics', 'Ancient Secrets', 'World Brief', 'Tech Shadows', 'Unsolved', 'Economy'
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: 'v1',
    title: 'The Silent Expansion: Why Island Bases are Appearing in the Pacific',
    thumbnail: 'https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?auto=format&fit=crop&q=80&w=640&h=360',
    channelName: 'Insight Pulse',
    channelAvatar: 'https://picsum.photos/seed/pulse/100/100',
    views: '4.2M views',
    timestamp: '12 hours ago',
    duration: '24:15',
    description: 'An investigative report into the rapid construction of artificial islands and the geopolitical chess game being played in international waters.',
    category: 'Geopolitics'
  },
  {
    id: 'v2',
    title: 'Hidden Below: The 3,000-Year-Old Tunnel System Discovered Under the Andes',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=640&h=360',
    channelName: 'Insight Pulse',
    channelAvatar: 'https://picsum.photos/seed/pulse/100/100',
    views: '1.8M views',
    timestamp: '2 days ago',
    duration: '15:40',
    description: 'Archeologists recently uncovered a massive network of tunnels. Why was this kept secret for 14 months?',
    category: 'Ancient Secrets'
  },
  {
    id: 'v3',
    title: 'Digital Gold Rush: The Unseen Controllers of Global Fiber Optics',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=640&h=360',
    channelName: 'Insight Pulse',
    channelAvatar: 'https://picsum.photos/seed/pulse/100/100',
    views: '950K views',
    timestamp: '5 hours ago',
    duration: '18:12',
    description: 'Who really owns the cables that keep the internet running? We follow the money trail through three tax havens.',
    category: 'Tech Shadows'
  },
  {
    id: 'v4',
    title: '2025 Currency Shift: The End of the Petrodollar?',
    thumbnail: 'https://images.unsplash.com/photo-1611974717483-9b439c8fd03b?auto=format&fit=crop&q=80&w=640&h=360',
    channelName: 'Insight Pulse',
    channelAvatar: 'https://picsum.photos/seed/pulse/100/100',
    views: '3.1M views',
    timestamp: '1 week ago',
    duration: '32:05',
    description: 'Analyzing the recent agreements between central banks that could fundamentally change the global financial order.',
    category: 'Economy'
  },
  {
    id: 'v5',
    title: 'The Antarctic Anomaly: Satellite Data They Can\'t Explain',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=640&h=360',
    channelName: 'Insight Pulse',
    channelAvatar: 'https://picsum.photos/seed/pulse/100/100',
    views: '6.7M views',
    timestamp: '3 weeks ago',
    duration: '45:00',
    description: 'A massive heat signature was detected in an area with no volcanic activity. Is something waking up?',
    category: 'Unsolved'
  }
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: 'c1',
    author: 'TruthSeeker_99',
    avatar: 'https://i.pravatar.cc/150?u=ts99',
    text: 'This channel is the only one asking the real questions. The mainstream media is silent on the island bases!',
    likes: 3400,
    time: '4 hours ago'
  },
  {
    id: 'c2',
    author: 'Historian_Alice',
    avatar: 'https://i.pravatar.cc/150?u=alice',
    text: 'The tunnel discovery in the Andes matches the legends of the Q\'ero people perfectly. Fascinating analysis.',
    likes: 890,
    time: '6 hours ago'
  }
];
