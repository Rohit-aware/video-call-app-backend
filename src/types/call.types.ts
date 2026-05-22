export type CallType = "audio" | "video";

export type CallEventType =
  | "incoming_call"
  | "cancel_call"
  | "call_accepted"
  | "call_rejected";

export interface CallPayload {
  callId: string;
  callerId: string;
  callerName: string;
  receiverId: string;
  meetingId: string;
  callType: CallType;
  timestamp: number;
}

export interface CallNotificationData {
  type: CallEventType;
  uuid: string;
  callerId: string;
  callerName: string;
  meetingId: string;
  callType: CallType;
  timestamp: string;
  token: string;
  callerAvatarUrl: string;
}

export interface InitiateCallBody {
  callId: string;
  callerId: string;
  callerName: string;
  receiverId: string;
  meetingId: string;
  callType: CallType;
}

export interface CallActionBody {
  callId: string;
  callerId: string;
  receiverId: string;
}

export interface ApiResponse<T = null> {
  success: boolean;
  message: string;
  data: T;
}
