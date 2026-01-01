
export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  timestamp: string;
  duration: string;
  description: string;
  category: string;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  likes: number;
  time: string;
}

export enum NavigationTab {
  Home = 'Home',
  Shorts = 'Shorts',
  Subscriptions = 'Subscriptions',
  Library = 'Library',
  Trending = 'Trending'
}
