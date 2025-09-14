/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useMemo } from 'react';
import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';
import StatsSection from './StatsSection';
import SchoolList from './SchoolList';
import Filters from './Filters';
import { motion } from 'framer-motion';
import { schoolsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal'; // IMPORT MODIFIÉ

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    city: '',
    programType: '',
    minRating: 0
  });
  const [allSchools, setAllSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();

  const fetchAllSchools = async () => {
    try {
      setLoading(true);
      const response = await schoolsAPI.getAll();
      setAllSchools(response.data);
    } catch (err) {
      console.error('❌ Erreur chargement:', err);
      setError('Erreur lors du chargement des écoles');
      setAllSchools(getDemoSchools());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllSchools();
  }, []);

  // Extraire les villes UNIQUES des écoles
  const cities = useMemo(() => {
    if (!allSchools.length) return [];
    const uniqueCities = [...new Set(allSchools
      .map(school => {
        if (!school.address) return null;
        const cityPart = school.address.split(',').pop()?.trim();
        return cityPart || school.address;
      })
      .filter(Boolean)
    )].sort();
    
    return uniqueCities;
  }, [allSchools]);

  // Extraire les types de programmes UNIQUES
  const programTypes = useMemo(() => {
    if (!allSchools.length) return [];
    const allPrograms = allSchools.flatMap(school => 
      school.programs ? school.programs.map(p => p.name) : []
    );
    const uniquePrograms = [...new Set(allPrograms)].filter(Boolean).sort();
    
    return uniquePrograms;
  }, [allSchools]);

  // Filtrage COTÉ CLIENT en temps réel
  const filteredSchools = useMemo(() => {
    if (!allSchools || allSchools.length === 0) {
      return [];
    }

    const filtered = allSchools.filter(school => {
      if (!school) return false;

      const matchesSearch = searchQuery === '' || 
        (school.name && school.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (school.description && school.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (school.programs && school.programs.some(program => 
          program && program.name && program.name.toLowerCase().includes(searchQuery.toLowerCase())
        ));

      const matchesCity = filters.city === '' || 
        (school.address && school.address.toLowerCase().includes(filters.city.toLowerCase()));

      const matchesProgram = filters.programType === '' || 
        (school.programs && school.programs.some(program => 
          program && program.name && program.name.toLowerCase().includes(filters.programType.toLowerCase())
        ));

      return matchesSearch && matchesCity && matchesProgram;
    });

    return filtered;
  }, [allSchools, searchQuery, filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    // Recharger les données si nécessaire
    fetchAllSchools();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Chargement des écoles...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500 text-lg">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec authentification */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-blue-600">
            Projet Orientation
          </div>
          
          <div className="auth-section">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-gray-700">Bonjour, {user.name}</span>
                <button 
                  onClick={logout}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowAuthModal(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Connexion
              </button>
            )}
          </div>
        </div>
      </header>

      <HeroSection onSearch={setSearchQuery} />
      <FeaturesSection />
      <StatsSection />
      
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {filteredSchools.length} Établissements Trouvés
            </h2>
            <p className="text-gray-600">
              {searchQuery && `Recherche: "${searchQuery}"`}
              {filters.city && ` | Ville: ${filters.city}`}
              {filters.programType && ` | Formation: ${filters.programType}`}
            </p>
          </motion.div>

          {/* Filtres */}
          <div className="mb-8">
            <Filters 
              onFilterChange={handleFilterChange}
              cities={cities}
              programTypes={programTypes}
              currentFilters={filters}
            />
          </div>

          {/* Liste des écoles */}
          <SchoolList 
            schools={filteredSchools}
            searchQuery={searchQuery}
          />

          {/* Message si aucun résultat */}
          {filteredSchools.length === 0 && !loading && (
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">🏫</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Aucun établissement trouvé
              </h3>
              <p className="text-gray-500 mb-4">
                Essayez de modifier vos critères de recherche ou de filtres
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilters({ city: '', programType: '', minRating: 0 });
                }}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </section>

      {/* MODAL D'AUTHENTIFICATION */}
    <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={() => console.log('Connexion réussie!')}
      />
    </div>
  );
};

// Données de démo pour tester
const getDemoSchools = () => [
  {
    id: '1',
    name: 'École d\'Informatique de Paris',
    description: 'École spécialisée en informatique et technologies digitales',
    address: '123 Rue de la République, Paris',
    logoUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
    programs: [
      { id: '1', name: 'Informatique' },
      { id: '2', name: 'Développement Web' },
      { id: '3', name: 'Data Science' }
    ],
    user: { email: 'contact@ecole-informatique.fr' }
  },
  {
    id: '2',
    name: 'École de Commerce de Lyon',
    description: 'École de commerce et management international',
    address: '456 Avenue des Arts, Lyon',
    logoUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400',
    programs: [
      { id: '4', name: 'Commerce' },
      { id: '5', name: 'Marketing Digital' },
      { id: '6', name: 'Management' }
    ],
    user: { email: 'contact@ecole-commerce.fr' }
  },
  {
    id: '3',
    name: 'Institut d\'Ingénierie de Marseille',
    description: 'Formation en ingénierie et technologies avancées',
    address: '789 Boulevard de la Mer, Marseille',
    logoUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
    programs: [
      { id: '7', name: 'Ingénierie' },
      { id: '8', name: 'Génie Civil' },
      { id: '9', name: 'Robotique' }
    ],
    user: { email: 'contact@institut-ingenierie.fr' }
  }
];

export default HomePage;