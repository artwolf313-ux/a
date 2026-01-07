
export enum StreamStatus {
  OFFLINE = 'OFFLINE',
  MONITORING = 'MONITORING',
  LIVE = 'LIVE',
  RECORDING = 'RECORDING',
  COMPLETED = 'COMPLETED'
}

export interface Channel {
  id: string;
  name: string;
  thumbnail: string;
  status: StreamStatus;
  lastLiveAt?: string;
  isMembershipOnly: boolean;
}

export interface Recording {
  id: string;
  channelId: string;
  channelName: string;
  startTime: string;
  duration: string;
  fileSize: string;
  status: 'active' | 'archived';
}

export interface AppState {
  channels: Channel[];
  recordings: Recording[];
  cookies: string;
  isAutoRecordingEnabled: boolean;
}
