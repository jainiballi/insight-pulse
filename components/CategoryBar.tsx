
import React from 'react';
import { CATEGORIES } from '../data/mockData';

interface CategoryBarProps {
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

const CategoryBar: React.FC<CategoryBarProps> = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-4 pt-1 px-4 no-scrollbar bg-[#0f0f0f] sticky top-0 z-40">
      {CATEGORIES.map(category => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
            selectedCategory === category 
              ? 'bg-white text-black' 
              : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryBar;
