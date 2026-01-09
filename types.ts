
export interface VideoMetadata {
  id: string;
  title: string;
  author: string;
  thumbnail: string;
  duration: string;
  views: string;
  description: string;
  publishedAt: string;
}

export type DownloadFormat = 'MP4' | 'MP3' | 'WEBM';
export type DownloadQuality = '1080p' | '720p' | '480p' | '320kbps' | '128kbps';

export interface DownloadOption {
  format: DownloadFormat;
  quality: DownloadQuality;
  size: string;
}

export interface AIAnalysis {
  summary: string;
  keyTakeaways: string[];
  topics: string[];
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  READY = 'READY',
  DOWNLOADING = 'DOWNLOADING',
  ANALYZING = 'ANALYZING',
  ERROR = 'ERROR'
}
