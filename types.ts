export interface AudioState {
  isConnected: boolean;
  isRecording: boolean;
  isSpeaking: boolean;
  error: string | null;
}

export interface VolumeLevels {
  input: number;
  output: number;
}

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error';
