import React, { useState, useEffect, useCallback } from 'react';
import Button from './common/Button';
import LoadingSpinner from './common/LoadingSpinner';
import { generateBaseImage, editImage } from '../services/geminiService';
import type { Category, Word } from '../types';

interface LessonScreenProps {
  category: Category;
  onBack: () => void;
  onWordLearned: (word: string) => void;
}

const LessonScreen: React.FC<LessonScreenProps> = ({ category, onBack, onWordLearned }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImage, setCurrentImage] = useState<{ base64: string; mimeType: string } | null>(null);
  const [baseImage, setBaseImage] = useState<{ base64: string; mimeType: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentWord = category.words[currentIndex];

  const fetchBaseImage = useCallback(async (subjectName: string) => {
    setLoading(true);
    setError(null);
    try {
      const image = await generateBaseImage(subjectName);
      setCurrentImage(image);
      setBaseImage(image);
      onWordLearned(subjectName);
    } catch (err) {
      setError('Could not create an image. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [onWordLearned]);

  useEffect(() => {
    fetchBaseImage(currentWord.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const handleModifierClick = async (modifier: Word) => {
    if (!baseImage) return;
    setLoading(true);
    setError(null);
    try {
      const newImage = await editImage(baseImage, currentWord.name, modifier.name);
      setCurrentImage(newImage);
      onWordLearned(`${currentWord.name} is ${modifier.name}`);
    } catch (err) {
      setError('Could not change the image. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % category.words.length);
  };

  return (
    <div className="flex flex-col h-full p-4 bg-white rounded-2xl">
      <div className="flex justify-between items-center mb-4">
        <Button onClick={onBack} size="sm" variant="secondary">← Back</Button>
        <h2 className="text-2xl font-bold text-gray-700 capitalize">{currentWord.name}</h2>
        <Button onClick={handleNext} size="sm" variant="primary">Next →</Button>
      </div>

      <div className="relative w-full aspect-square bg-gray-200 rounded-2xl mb-4 overflow-hidden shadow-inner">
        {loading && <LoadingSpinner />}
        {error && <div className="absolute inset-0 flex items-center justify-center text-red-500 font-bold p-4 text-center">{error}</div>}
        {currentImage && (
          <img
            src={`data:${currentImage.mimeType};base64,${currentImage.base64}`}
            alt={`A cartoon ${currentWord.name}`}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="flex-grow overflow-y-auto space-y-4">
        {category.modifiers.map((modifierGroup) => (
          <div key={modifierGroup.title}>
            <h3 className="text-lg font-semibold text-gray-600 mb-2">{modifierGroup.title}</h3>
            <div className="grid grid-cols-2 gap-2">
              {modifierGroup.items.map((modifier) => (
                <Button key={modifier.name} onClick={() => handleModifierClick(modifier)} variant="modifier" size="md">
                  <span className="mr-2 text-xl">{modifier.emoji}</span>
                  <span className="capitalize">{modifier.name}</span>
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonScreen;
