export interface HeadshotStyle {
  id: string;
  name: string;
  description: string;
  promptFragment: string;
  icon: string;
}

export interface GenerationResult {
  imageUrl: string;
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
