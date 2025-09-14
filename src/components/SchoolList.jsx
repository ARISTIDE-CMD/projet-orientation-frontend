/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { schoolsAPI } from '../services/api';
import { MapPin, GraduationCap, Star, Heart, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const SchoolList = ({ searchQuery = '', schools: propSchools = [], showInitialCount = 6 }) => {
  const [localSchools, setLocalSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(new Set());
  const [visibleCount, setVisibleCount] = useState(showInitialCount);

  // Variants d'animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const toggleFavorite = (schoolId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(schoolId)) {
      newFavorites.delete(schoolId);
    } else {
      newFavorites.add(schoolId);
    }
    setFavorites(newFavorites);
  };

  useEffect(() => {
    // Si des écoles sont passées en props, on les utilise
    if (propSchools.length > 0) {
      setLocalSchools(propSchools);
      setLoading(false);
    } else {
      // Sinon, on fetch depuis l'API
      const fetchSchools = async () => {
        try {
          const response = await schoolsAPI.getAll();
          setLocalSchools(response.data);
        } catch (err) {
          setError('Erreur lors du chargement des écoles');
          console.error('Error fetching schools:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchSchools();
    }
  }, [propSchools]);

  const filteredSchools = localSchools.filter(school =>
    school.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    school.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (school.programs && school.programs.some(program =>
      program.name.toLowerCase().includes(searchQuery.toLowerCase())
    ))
  );

  // Écoles actuellement visibles
  const visibleSchools = filteredSchools.slice(0, visibleCount);
  const hasMoreSchools = visibleCount < filteredSchools.length;

  const loadMore = () => {
    setVisibleCount(prev => prev + 6); // Charge 6 écoles supplémentaires
  };

  if (loading) return <div className="text-center py-8">Chargement des écoles...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error}</div>;

  return (
    <div className='w-full'>
      {/* Compteur de résultats */}
      {filteredSchools.length > 0 && (
        <div className="text-sm text-gray-600 mb-6 text-center">
          {visibleSchools.length} sur {filteredSchools.length} établissements affichés
        </div>
      )}

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {visibleSchools.map((school) => (
          <motion.div
            key={school.id}
            variants={itemVariants}
            whileHover={{
              y: -8,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
          >
            {/* Image et bouton favori */}
            <div className="relative">
              <img 
                src={school.logoUrl} 
                alt={school.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1562774053-701939374585?w=800';
                }}
              />
              <button
                onClick={() => toggleFavorite(school.id)}
                className={`absolute top-4 right-4 p-2 rounded-full z-10 ${
                  favorites.has(school.id) 
                    ? 'bg-red-100 text-red-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
                } transition-colors`}
              >
                <Heart 
                  size={20} 
                  fill={favorites.has(school.id) ? 'currentColor' : 'none'} 
                />
              </button>
            </div>

            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-800">{school.name}</h2>

              <p className="text-gray-600 mb-4 line-clamp-2">{school.description}</p>

              <div className="flex items-center mb-3 text-sm text-gray-500">
                <MapPin size={16} className="mr-1" />
                {school.address}
              </div>

              <div className="mb-4">
                <h3 className="font-medium mb-2 text-gray-700">Formations :</h3>
                <ul className="space-y-1">
                  {school.programs && school.programs.map((program) => (
                    <li key={program.id} className="flex items-center text-sm text-gray-600">
                      <GraduationCap size={14} className="mr-2" />
                      {program.name}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-500">
                  Contact : {school.user?.email}
                </span>
                <Link
                  to={`/school/${school.id}`}
                  className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition-colors"
                >
                  Voir détails
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bouton "Voir plus" */}
      {hasMoreSchools && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <button
            onClick={loadMore}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2 mx-auto"
          >
            <span>Voir plus d'établissements</span>
            <ChevronDown size={20} />
          </button>
        </motion.div>
      )}

      {/* Message si aucun résultat */}
      {filteredSchools.length === 0 && !loading && (
        <div className="text-center py-16">
          <div className="text-gray-400 text-6xl mb-4">🏫</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Aucun établissement trouvé
          </h3>
          <p className="text-gray-500">
            Essayez de modifier vos critères de recherche
          </p>
        </div>
      )}
    </div>
  );
};

export default SchoolList;