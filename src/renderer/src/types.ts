export interface ImageInfo {
  name: string;
  path: string;
  base64?: string; // Adicione esta linha
}

export interface ElectronAPI {
  getImages: () => Promise<ImageInfo[]>;
  addImages: (filePaths: string[]) => Promise<{ success: boolean; images?: ImageInfo[]; error?: string }>;
  deleteImage: (imageName: string) => Promise<{ success: boolean; error?: string }>;
  openCarousel: () => Promise<void>;
  closeCarousel: () => Promise<void>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export type MessageType = 'success' | 'error' | 'warning' | 'info';