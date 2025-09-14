import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const LoadMoreButton = ({ onClick, count, total, isLoading }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mt-12"
    >
      <div className="text-sm text-gray-500 mb-4">
        Affichage de {count} sur {total} établissements
      </div>
      
      <motion.button
        onClick={onClick}
        disabled={isLoading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-semibold flex items-center justify-center space-x-2 mx-auto shadow-lg hover:shadow-xl"
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            <span>Chargement...</span>
          </>
        ) : (
          <>
            <span>Voir plus d'établissements</span>
            <ChevronDown size={20} />
          </>
        )}
      </motion.button>
    </motion.div>
  );
};

export default LoadMoreButton;