import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { School, Plus, Search, Users } from 'lucide-react';

const Classes = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const classes = [
    { id: 1, name: '8-A', studentCount: 25, teacher: 'Aziz Karimov' },
    { id: 2, name: '8-B', studentCount: 28, teacher: 'Malika Usmonova' },
    { id: 3, name: '8-V', studentCount: 22, teacher: 'Bobur Abdullayev' },
    { id: 4, name: '8-G', studentCount: 24, teacher: 'Dilshod Eshonqulov' },
  ];

  const filteredClasses = classes.filter(cls =>
    cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
            <School size={24} className="text-indigo-600" />
            <span>Sinflar</span>
          </h1>
          <p className="text-gray-600">Sinflarni boshqaring</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2">
            <Plus size={20} />
            <span>Yangi sinf</span>
          </button>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClasses.map((cls, index) => (
          <motion.div
            key={cls.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
                <School size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{cls.name}</h3>
                <p className="text-sm text-gray-600">{cls.teacher}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-gray-600">
                <Users size={16} />
                <span className="text-sm">{cls.studentCount} o'quvchi</span>
              </div>
              <div className="flex space-x-2">
                <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                  Tahrirlash
                </button>
                <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                  O'chirish
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Classes;