import { motion } from 'framer-motion';
import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      onSubmit={handleSubmit}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="relative">
        <motion.input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Recherchez un produit (ex: iPhone 15, écouteurs sans fil, chaussures...)"
          className="w-full px-6 py-5 pl-16 pr-32 text-lg rounded-full border-2 border-gray-200 focus:border-[#E60023] focus:outline-none transition-all shadow-lg hover:shadow-xl"
          whileFocus={{ scale: 1.02 }}
        />
        <motion.div
          className="absolute left-6 top-1/2 -translate-y-1/2"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <svg
            className="w-6 h-6 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </motion.div>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-8 py-3 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
        >
          Comparer
        </motion.button>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 flex flex-wrap justify-center gap-2"
      >
        {['iPhone 15', 'Écouteurs AirPods', 'Nike Air Max', 'MacBook Pro'].map((suggestion, index) => (
          <motion.button
            key={suggestion}
            type="button"
            onClick={() => {
              setSearchQuery(suggestion);
              onSearch(suggestion);
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-gray-100 hover:bg-[#E60023] hover:text-white rounded-full text-sm font-medium transition-colors"
          >
            {suggestion}
          </motion.button>
        ))}
      </motion.div>
    </motion.form>
  );
};

export default SearchBar;
