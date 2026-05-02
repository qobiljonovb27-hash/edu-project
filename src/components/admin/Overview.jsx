import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  Users,
  BookOpen,
  School,
  ClipboardList,
  UserCheck,
  Bell,
  TrendingUp,
  Star,
  Award,
  FileText,
} from "lucide-react";

const Overview = () => {
  const [rating, setRating] = useState(4);

  const stats = [
    {
      title: "O'qituvchilar",
      value: "60",
      icon: Users,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      title: "O'quvchilar",
      value: "1,247",
      icon: School,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
    },
    {
      title: "Sinflar",
      value: "42",
      icon: BookOpen,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      title: "Baholar qo'yildi",
      value: "3,892",
      icon: Award,
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Xush kelibsiz, Admin!</h1>
            <p className="text-indigo-100 mb-4">
              Maktab #320 ta'lim boshqaruv tizimiga xush kelibsiz
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle size={16} />
                <span>60 ta o'qituvchi faol</span>
              </div>
              <div className="flex items-center space-x-2">
                <UserCheck size={16} />
                <span>1,247 ta o'quvchi</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/20 p-4 rounded-xl">
              <School size={48} />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 ${stat.bgColor}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${stat.textColor} mb-1`}>
                  {stat.title}
                </p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`bg-gradient-to-r ${stat.color} p-3 rounded-lg`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Bugungi kelish
            </h3>
            <UserCheck size={20} className="text-green-600" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Keldilar</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full w-4/5"></div>
                </div>
                <span className="text-sm font-medium text-green-600">48</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Kechikdilar</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full w-1/5"></div>
                </div>
                <span className="text-sm font-medium text-yellow-600">12</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Kelmaganlar</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full w-1/10"></div>
                </div>
                <span className="text-sm font-medium text-red-600">0</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Rating Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Tizim bahosi
            </h3>
            <Star size={20} className="text-yellow-500" />
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className={`text-2xl ${
                    star <= rating ? "text-yellow-400" : "text-gray-300"
                  } hover:text-yellow-400 transition-colors`}
                >
                  ★
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-600 mb-4">
              O'qituvchilarning tizimga bergan bahosi
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <TrendingUp size={16} className="text-green-600" />
                <span className="text-green-600 font-medium">+12%</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-600">4.2/5.0</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Oxirgi faoliyat
          </h3>
          <Bell size={20} className="text-gray-400" />
        </div>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <Award size={20} className="text-blue-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                Yangi baholar qo'yildi
              </p>
              <p className="text-xs text-gray-600">
                Matematika fani - 9A sinf • 2 daqiqa oldin
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
            <UserCheck size={20} className="text-green-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                O'qituvchi keldi
              </p>
              <p className="text-xs text-gray-600">
                Aziz Karimov • 15 daqiqa oldin
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
            <FileText size={20} className="text-purple-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                Kundalik yozuvi qo'shildi
              </p>
              <p className="text-xs text-gray-600">
                Fizika fani - 10B sinf • 1 soat oldin
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Overview;
