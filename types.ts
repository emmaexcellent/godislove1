export enum ScreenState {
  ENTRY = 1,
  GRATITUDE_COMPOSE = 2,
  MESSAGE_SENT = 3,
  INVITATION = 4,
  REPENTANCE = 5,
  CONFESSION = 6,
  CELEBRATION = 7,
  EXPRESSION = 8,
  TESTIMONY_SHARE = 9,
}

export interface UserJourneyData {
  gratitudeMessage: string;
  conversionTimestamp?: string;
  testimony?: string;
}

export interface ScriptureSlide {
  reference: string;
  text: string;
  explanation: string;
}