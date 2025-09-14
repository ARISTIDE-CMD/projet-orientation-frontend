import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, ArrowLeft, GraduationCap } from 'lucide-react';
import { schoolsAPI } from '../services/api';

const SchoolDetail = () => {
  const { id } = useParams();
  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchool = async () => {
      try {
        const response = await schoolsAPI.getById(id);
        setSchool(response.data);
      } catch (error) {
        console.error('Error fetching school:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSchool();
  }, [id]);

  if (loading) return <div className="text-center py-12">Chargement...</div>;
  if (!school) return <div className="text-center py-12">École non trouvée</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center text-blue-600 mb-6">
        <ArrowLeft size={20} className="mr-2" />
        Retour aux écoles
      </Link>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
<img 
  src={school.logoUrl} 
  alt={school.name}
  className="w-full h-64 object-cover rounded-lg mb-6"
  onError={(e) => {
    e.target.src = 'https://images.unsplash.com/photo-1562774053-701939374585?w=800';
  }}
/>
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{school.name}</h1>

          <p className="text-gray-600 mb-6">{school.description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-center text-gray-700">
              <MapPin size={20} className="mr-3 text-blue-500" />
              <span>{school.address}</span>
            </div>

            <div className="flex items-center text-gray-700">
              <Mail size={20} className="mr-3 text-blue-500" />
              <span>{school.user.email}</span>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Formations proposées</h2>
            <div className="space-y-3">
              {school.programs.map((program) => (
                <div key={program.id} className="flex items-start p-4 bg-gray-50 rounded-lg">
                  <GraduationCap size={24} className="mr-4 text-green-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-800">{program.name}</h3>
                    <p className="text-gray-600 text-sm">{program.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Galerie</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="aspect-square bg-gray-200 rounded-lg animate-pulse">
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <span>Image {item}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Intéressé par cette école ?</h3>
            <p className="text-blue-700">Contactez-les directement à l'adresse : {school.user.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchoolDetail;