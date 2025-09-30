import React from 'react';
import Button from './common/Button';
import { VOCAB_CATEGORIES } from '../constants';
import type { Category } from '../types';

interface HomeScreenProps {
  onSelectCategory: (category: Category) => void;
  onShowProgress: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectCategory, onShowProgress }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center bg-blue-50 rounded-2xl">
      <h1 className="text-5xl md:text-6xl font-bold text-blue-600 mb-4">Vocab Fun!</h1>
      <p className="text-gray-600 text-lg mb-8">Choose a category to start learning!</p>
      
      <div className="w-full space-y-4 mb-8">
        {VOCAB_CATEGORIES.map((category) => (
          <button
            key={category.name}
            onClick={() => onSelectCategory(category)}
            className={`w-full p-5 text-left rounded-2xl shadow-md transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 ${category.color} text-white`}
          >
            <div className="flex items-center">
              <span className="text-4xl mr-4">{category.emoji}</span>
              <div>
                <h2 className="text-2xl font-bold">{category.name}</h2>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Button onClick={onShowProgress} variant="secondary" size="md">
        <span role="img" aria-label="trophy" className="mr-2">🏆</span> My Progress
      </Button>
    </div>
  );
};

export default HomeScreen;
