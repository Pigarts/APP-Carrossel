import { ElectronAPI } from '@electron-toolkit/preload'

interface ImageInfo {
  name: string;
  path: string;
  base64?: string;
}

interface CustomAPI {
  getImages: () => Promise<ImageInfo[]>;
  addImages: (filePaths: string[]) => Promise<{ success: boolean; images?: Array<{ originalName: string; savedName: string; path: string }>; error?: any }>;
  deleteImage: (imageName: string) => Promise<{ success: boolean; error?: any }>;
  openCarousel: () => Promise<void>;
  closeCarousel: () => Promise<void>;
  selectImages: () => Promise<string[]>;
  getImageURL: (path: string) => string;
  pause: () => Promise<boolean>;
  next: () => Promise<boolean>;
  previous: () => Promise<boolean>;
  setInterval: (interval: number) => Promise<number>;
  getTimeInterval: () => Promise<number>;
  on: (channel: string, listener: (...args: any[]) => void) => void;
  off: (channel: string, listener: (...args: any[]) => void) => void;
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: CustomAPI
  }
}
