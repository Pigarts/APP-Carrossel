import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  getImages: (): Promise<any> => ipcRenderer.invoke('get-images'),
  addImages: (filePaths: string[]): Promise<any> => ipcRenderer.invoke('add-images', filePaths),
  deleteImage: (imageName: string): Promise<any> => ipcRenderer.invoke('delete-image', imageName),
  openCarousel: (): Promise<any> => ipcRenderer.invoke('open-carousel'),
  closeCarousel: (): Promise<any> => ipcRenderer.invoke('close-carousel'),
  selectImages: (): Promise<any> => ipcRenderer.invoke('select-images'),
  getImageURL: (path: string): string => `safe-file://${path}`,
  pause: (): Promise<any> => ipcRenderer.invoke('pause-carousel'),
  next: (): Promise<any> => ipcRenderer.invoke('next-carousel'),
  previous: (): Promise<any> => ipcRenderer.invoke('previous-carousel'),
  setInterval: (interval: number): Promise<any> => ipcRenderer.invoke('setinterval-carousel', interval),
  getTimeInterval: (): Promise<any> => ipcRenderer.invoke('gettime-interval'),
  on: (channel: string, listener: (...args: any[]) => void): void => {
    ipcRenderer.on(channel, (_, ...args) => listener(...args));
  },
  off: (channel: string, listener: (...args: any[]) => void): void => {
    ipcRenderer.removeListener(channel, listener);
  }
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
