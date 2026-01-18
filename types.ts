
export interface ActivityState {
  completed: boolean;
  score: number;
}

export enum AppTab {
  HOME = 'home',
  READ = 'read',
  WRITE = 'write',
  PLAY = 'play',
  CHAT = 'chat'
}

export interface WritingExercise {
  id: number;
  question: string;
  correctAnswer: string;
  type: 'gap' | 'scramble' | 'free';
}
