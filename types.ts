export interface Word {
  name: string;
  emoji: string;
  color: string;
}

export interface Category {
  name: string;
  words: Word[];
  modifiers: {
    title: string;
    items: Word[];
  }[];
  color: string;
  emoji: string;
}

export enum View {
    Home = 'HOME',
    Lesson = 'LESSON',
    Progress = 'PROGRESS'
}
