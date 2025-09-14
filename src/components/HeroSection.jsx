import React from 'react';
import { Search, ArrowRight, Users, BookOpen, Star } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const HeroSection = ({ onSearch }) => {
    const [query, setQuery] = React.useState('');
    const [timeoutId, setTimeoutId] = React.useState(null);

    const handleInputChange = (e) => {
        const value = e.target.value;
        setQuery(value);

        // Debounce pour éviter trop de requêtes
        if (timeoutId) clearTimeout(timeoutId);

        const newTimeoutId = setTimeout(() => {
            onSearch(value);
        }, 500);

        setTimeoutId(newTimeoutId);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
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
                damping: 12
            }
        }
    };

    return (
        <motion.section
            className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 relative overflow-hidden"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>

            <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
                <motion.h1
                    className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
                    variants={itemVariants}
                >
                    Trouvez Votre
                    <span className="block text-white">École Idéale</span>
                </motion.h1>

                <motion.p
                    className="text-xl mb-8 max-w-3xl mx-auto text-blue-100"
                    variants={itemVariants}
                >
                    Découvrez les meilleurs établissements et formations qui correspondent à vos aspirations professionnelles
                </motion.p>

                <motion.div
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-2 shadow-2xl max-w-2xl mx-auto mb-12 border border-white/20"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                    <form onSubmit={handleSubmit} className="flex items-center bg-white rounded-xl p-1">
                        <Search size={24} className="text-blue-600 ml-3" />
                        <input
                            type="text"
                            value={query}
                            onChange={handleInputChange}
                            placeholder="Rechercher une école, une formation, un domaine..."
                            className="flex-1 px-4 py-3 text-gray-800 bg-transparent focus:outline-none placeholder-gray-500"
                        />
                        <motion.button
                            type="submit"
                            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center space-x-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <span>Rechercher</span>
                            <ArrowRight size={20} />
                        </motion.button>
                    </form>
                </motion.div>

                <motion.div
                    className="flex flex-wrap justify-center gap-8 text-blue-100"
                    variants={itemVariants}
                >
                    {[
                        { icon: <Users size={24} />, text: "500+ Écoles" },
                        { icon: <BookOpen size={24} />, text: "2000+ Formations" },
                        { icon: <Star size={24} />, text: "10 000+ Étudiants" }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="flex items-center group"
                            whileHover={{ scale: 1.1 }}
                        >
                            <span className="mr-2 group-hover:text-white transition-colors">{item.icon}</span>
                            <span className="group-hover:text-white transition-colors">{item.text}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.section>
    );
};

export default HeroSection;