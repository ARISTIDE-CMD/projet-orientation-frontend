// components/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import SchoolList from './SchoolList';
import Filters from './Filters';
import { schoolsAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [userSchools, setUserSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    programType: '',
    minRating: 0
  });
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Rediriger vers la page d'accueil si non authentifié
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const fetchUserSchools = async () => {
      try {
        setLoading(true);
        // Pour l'instant, on utilise les mêmes données que la page d'accueil
        const response = await schoolsAPI.getAll();
        setUserSchools(response.data);
      } catch (error) {
        console.error('Erreur lors du chargement des écoles:', error);
        // En cas d'erreur, utiliser les données de démo
        setUserSchools(getDemoSchools());
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchUserSchools();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null; // Ou un loader pendant la redirection
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Chargement de votre tableau de bord...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec déconnexion */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-blue-600">
            Tableau de Bord
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Bonjour, {user.name}</span>
            <button 
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      {/* Section de bienvenue */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-sm py-8 mt-4"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bienvenue dans votre espace personnel, {user.name} !
          </h1>
          <p className="text-gray-600">
            Gérez vos établissements favoris et découvrez des recommandations personnalisées.
          </p>
        </div>
      </motion.section>

      {/* Statistiques personnelles */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Établissements favoris
              </h3>
              <p className="text-3xl font-bold text-blue-600">5</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Demandes envoyées
              </h3>
              <p className="text-3xl font-bold text-green-600">3</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Établissements consultés
              </h3>
              <p className="text-3xl font-bold text-purple-600">12</p>
            </div>
          </div>
        </div>
      </section>

      {/* Établissements recommandés */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Établissements recommandés pour vous
          </h2>
          <SchoolList 
            schools={userSchools.slice(0, 3)}
            searchQuery=""
          />
        </div>
      </section>

      {/* Tous les établissements avec filtres */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Tous les établissements
          </h2>
          
          <div className="mb-8">
            <Filters 
              onFilterChange={setFilters}
              cities={[]}
              programTypes={[]}
              currentFilters={filters}
            />
          </div>

          <SchoolList 
            schools={userSchools}
            searchQuery=""
          />
        </div>
      </section>
    </div>
  );
};

// Données de démo pour le dashboard aussi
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

export default Dashboard;