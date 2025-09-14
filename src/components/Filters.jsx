/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { Filter, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Filters = ({ onFilterChange, cities, programTypes, currentFilters }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(currentFilters);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const resetFilters = { city: '', programType: '', minRating: 0 };
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const hasActiveFilters = localFilters.city || localFilters.programType || localFilters.minRating > 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left"
        type="button"
      >
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-blue-600" />
          <span className="font-semibold text-gray-800">Filtres</span>
          {hasActiveFilters && (
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
              Actifs
            </span>
          )}
        </div>
        <ChevronDown
          size={20}
          className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 space-y-4"
          >
            {/* Filtre par ville */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ville
              </label>
              <select
                value={localFilters.city}
                onChange={(e) => handleFilterChange('city', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Toutes les villes</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Filtre par type de programme */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type de formation
              </label>
              <select
                value={localFilters.programType}
                onChange={(e) => handleFilterChange('programType', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Tous les types</option>
                {programTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Filtre par note minimum */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Note minimum ({localFilters.minRating}⭐)
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="1"
                value={localFilters.minRating}
                onChange={(e) => handleFilterChange('minRating', parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>0⭐</span>
                <span>5⭐</span>
              </div>
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                type="button"
                className="flex items-center space-x-1 text-red-600 hover:text-red-700 text-sm"
              >
                <X size={16} />
                <span>Effacer tous les filtres</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Filters;