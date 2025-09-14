/* eslint-disable no-unused-vars */
import React from 'react';
import { Target, Heart, TrendingUp, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturesSection = () => {
  const features = [
    {
      icon: <Target size={48} className="text-blue-600" />,
      title: "Orientation Personnalisée",
      description: "Des recommandations adaptées à votre profil et vos aspirations"
    },
    {
      icon: <Heart size={48} className="text-red-500" />,
      title: "Avis Authentiques",
      description: "Découvrez les retours d'étudiants qui sont passés par là"
    },
    {
      icon: <TrendingUp size={48} className="text-green-500" />,
      title: "Suivi de Parcours",
      description: "Visualisez les débouchés et réussites des anciens élèves"
    },
    {
      icon: <Shield size={48} className="text-purple-500" />,
      title: "Confiance & Sécurité",
      description: "Toutes les écoles sont vérifiées et certifiées"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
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

  return (
    <motion.section 
      className="py-20 bg-gradient-to-b from-white to-gray-50"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2 
          className="text-4xl font-bold text-center mb-4 text-gray-900"
          variants={itemVariants}
        >
          Pourquoi choisir{' '}
          <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
            Projet Orientation
          </span>
          ?
        </motion.h2>
        
        <motion.p 
          className="text-gray-600 text-center mb-16 max-w-2xl mx-auto text-lg"
          variants={itemVariants}
        >
          Une plateforme complète pour votre réussite académique et professionnelle
        </motion.p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <motion.div 
                className="flex justify-center mb-6"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
export default FeaturesSection;