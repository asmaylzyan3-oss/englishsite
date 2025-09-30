import React, { useState, useEffect, useCallback } from 'react';
// FIX: Import Category from './types' as it is not exported from './constants'.
import { View, VOCAB_CATEGORIES } from './constants';
import type { Category } from './types';
import HomeScreen from './components/HomeScreen';
import LessonScreen from './components/LessonScreen';
import ProgressScreen from './components/ProgressScreen';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.Home);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [progress, setProgress] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem('vocabBuilderProgress');
      if (savedProgress) {
        setProgress(JSON.parse(savedProgress));
      }
    } catch (error) {
      console.error("Failed to load progress from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('vocabBuilderProgress', JSON.stringify(progress));
    } catch (error) {
      console.error("Failed to save progress to localStorage", error);
    }
  }, [progress]);

  const handleSelectCategory = useCallback((category: Category) => {
    setSelectedCategory(category);
    setView(View.Lesson);
  }, []);

  const handleGoHome = useCallback(() => {
    setView(View.Home);
    setSelectedCategory(null);
  }, []);
  
  const handleGoToProgress = useCallback(() => {
    setView(View.Progress);
  }, []);

  const handleWordLearned = useCallback((word: string) => {
    setProgress(prev => {
      if (!prev.includes(word)) {
        return [...prev, word];
      }
      return prev;
    });
  }, []);

  const renderView = () => {
    switch (view) {
      case View.Lesson:
        if (selectedCategory) {
          return <LessonScreen category={selectedCategory} onBack={handleGoHome} onWordLearned={handleWordLearned} />;
        }
        // Fallback to home if category is not set
        return <HomeScreen onSelectCategory={handleSelectCategory} onShowProgress={handleGoToProgress} />;
      case View.Progress:
        return <ProgressScreen progress={progress} onBack={handleGoHome} />;
      case View.Home:
      default:
        return <HomeScreen onSelectCategory={handleSelectCategory} onShowProgress={handleGoToProgress} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-purple-200 to-pink-200 flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-2 bg-white/50">
          <div className="w-full h-auto min-h-[600px] md:min-h-[700px] rounded-2xl">
            {renderView()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;