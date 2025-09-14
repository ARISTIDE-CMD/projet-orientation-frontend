/* eslint-disable no-unused-vars */
import React from 'react';
import { School, Users, Book, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const StatItem = ({ icon, number, label, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="text-center group"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex justify-center mb-4 text-blue-600 group-hover:text-blue-700 transition-colors">
        {icon}
      </div>
      <div className="text-4xl font-bold text-gray-900 mb-2">
        {isInView && <CountUp end={number} duration={2} suffix={suffix} />}
      </div>
      <div className="text-gray-600 font-medium">
        {label}
      </div>
    </motion.div>
  );
};

const StatsSection = () => {
  const stats = [
    { icon: <School size={40} />, number: 500, label: "Écoles Partenaires", suffix: "+" },
    { icon: <Users size={40} />, number: 3000, label: "Étudiants Actifs", suffix: "+" },
    { icon: <Book size={40} />, number: 2000, label: "Formations", suffix: "+" },
    { icon: <Award size={40} />, number: 95, label: "de Satisfaction", suffix: "%" }
  ];

  return (
    <motion.section 
      className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem key={index} {...stat} />
          ))}
        </div>
      </div>
    </motion.section>
  );
};
export default StatsSection;