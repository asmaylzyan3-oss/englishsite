import React from 'react';
import Button from './common/Button';

interface ProgressScreenProps {
  progress: string[];
  onBack: () => void;
}

const ProgressScreen: React.FC<ProgressScreenProps> = ({ progress, onBack }) => {
  return (
    <div className="flex flex-col h-full p-6 bg-yellow-50 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <Button onClick={onBack} size="sm" variant="secondary">← Back</Button>
        <h1 className="text-3xl font-bold text-yellow-800">My Progress 🏆</h1>
        <div></div>
      </div>
      
      {progress.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center text-center text-gray-500">
            <span className="text-6xl mb-4">🧐</span>
            <p className="text-xl">You haven't learned any words yet.</p>
            <p>Start a lesson to begin your journey!</p>
        </div>
      ) : (
        <div className="flex-grow bg-white/70 rounded-xl p-4 overflow-y-auto shadow-inner">
            <p className="text-center font-semibold text-gray-600 mb-4">You've learned {progress.length} words/phrases!</p>
            <ul className="space-y-2">
            {progress.map((word, index) => (
                <li key={index} className="p-3 bg-green-100 rounded-lg text-green-800 font-semibold capitalize shadow-sm">
                ✨ {word}
                </li>
            ))}
            </ul>
        </div>
      )}
    </div>
  );
};

export default ProgressScreen;
