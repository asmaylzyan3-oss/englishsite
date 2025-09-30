import type { Category } from './types';
import { View } from './types';

export { View };

const COLORS: Category['modifiers'][0] = {
    title: 'Colors',
    items: [
        { name: 'red', emoji: '🔴', color: 'bg-red-400' },
        { name: 'green', emoji: '🟢', color: 'bg-green-400' },
        { name: 'blue', emoji: '🔵', color: 'bg-blue-400' },
    ]
};

const ADJECTIVES: Category['modifiers'][0] = {
    title: 'Adjectives',
    items: [
        { name: 'big', emoji: '🐘', color: 'bg-yellow-400' },
        { name: 'small', emoji: '🐭', color: 'bg-yellow-400' },
        { name: 'happy', emoji: '😄', color: 'bg-yellow-400' },
        { name: 'sad', emoji: '😢', color: 'bg-yellow-400' },
    ]
};

const VERBS: Category['modifiers'][0] = {
    title: 'Actions',
    items: [
        { name: 'jumping', emoji: '🤸', color: 'bg-purple-400' },
        { name: 'sleeping', emoji: '😴', color: 'bg-purple-400' },
        { name: 'eating', emoji: '🍎', color: 'bg-purple-400' },
    ]
};


export const VOCAB_CATEGORIES: Category[] = [
  {
    name: 'Animals',
    words: [
      { name: 'cat', emoji: '🐱', color: 'bg-orange-400' },
      { name: 'dog', emoji: '🐶', color: 'bg-orange-400' },
      { name: 'rabbit', emoji: '🐰', color: 'bg-orange-400' },
    ],
    modifiers: [COLORS, ADJECTIVES, VERBS],
    color: 'bg-orange-400',
    emoji: '🐾'
  },
];
