
export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  progress?: number;
  pagesLeft?: number;
  trendingRank?: string;
  isTrending?: boolean;
}

export type TabType = 'home' | 'explore' | 'library' | 'profile';
