import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Plus,
  Search,
  Phone,
  Mail,
  Copy,
  Eye,
  EyeOff,
} from "lucide-react";
import { getAllTeachers } from "../../data/teachersData";

const Teachers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showPassword, setShowPassword] = useState({});
  const [copiedUsername, setCopiedUsername] = useState(null);
  const allTeachers = getAllTeachers();

  const filteredTeachers = allTeachers.filter(
    (teacher) =>
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.surname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.subject.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const togglePasswordVisibility = (id) => {
    setShowPassword((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedUsername(id);
    setTimeout(() => setCopiedUsername(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
            <Users size={24} className="text-indigo-600" />
            <span>61 ta O'qituvchilar</span>
          </h1>
          <p className="text-gray-600">
            Barcha o'qituvchilarning foydalanuvchi nomini va parolini ko'ring
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600 mb-1">
                Jami o'qituvchilar
              </p>
              <p className="text-3xl font-bold text-blue-800">
                {allTeachers.length}
              </p>
            </div>
            <div className="bg-blue-500 p-3 rounded-lg">
              <Users size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600 mb-1">
                Faol o'qituvchilar
              </p>
              <p className="text-3xl font-bold text-green-800">
                {allTeachers.filter((t) => t.active).length}
              </p>
            </div>
            <div className="bg-green-500 p-3 rounded-lg">
              <Users size={24} className="text-white" />
            </div>
          </div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-purple-600 mb-1">
                Ko'rsatilgan
              </p>
              <p className="text-3xl font-bold text-purple-800">
                {filteredTeachers.length}
              </p>
            </div>
            <div className="bg-purple-500 p-3 rounded-lg">
              <Users size={24} className="text-white" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Teachers Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900">
            O'qituvchilar ro'yxati
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  #
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ism Familya
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Foydalanuvchi nomi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Parol
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Telefon
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTeachers.map((teacher, index) => (
                <motion.tr
                  key={teacher.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.02 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-800 font-bold">
                      {teacher.id}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {teacher.name[0]}
                            {teacher.surname[0]}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {teacher.name} {teacher.surname}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">
                      {teacher.subject}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <code className="text-sm bg-gray-100 px-3 py-1 rounded text-gray-900 font-mono">
                        {teacher.username}
                      </code>
                      <button
                        onClick={() =>
                          copyToClipboard(
                            teacher.username,
                            `user-${teacher.id}`,
                          )
                        }
                        className={`p-1 rounded transition-colors ${
                          copiedUsername === `user-${teacher.id}`
                            ? "bg-green-100 text-green-600"
                            : "text-gray-400 hover:text-gray-600"
                        }`}
                        title="Nusxalash"
                      >
                        <Copy size={16} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <code
                        className={`text-sm px-3 py-1 rounded font-mono ${
                          showPassword[teacher.id]
                            ? "bg-blue-100 text-blue-900"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        {showPassword[teacher.id]
                          ? teacher.password
                          : "••••••••"}
                      </code>
                      <button
                        onClick={() => togglePasswordVisibility(teacher.id)}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                        title="Parolni ko'rsatish/yashirish"
                      >
                        {showPassword[teacher.id] ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>
                      <button
                        onClick={() =>
                          copyToClipboard(
                            teacher.password,
                            `pass-${teacher.id}`,
                          )
                        }
                        className={`p-1 rounded transition-colors ${
                          copiedUsername === `pass-${teacher.id}`
                            ? "bg-green-100 text-green-600"
                            : "text-gray-400 hover:text-gray-600"
                        }`}
                        title="Nusxalash"
                      >
                        <Copy size={16} />
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">
                      {teacher.phone}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-blue-50 border border-blue-200 rounded-xl p-6"
      >
        <h3 className="font-semibold text-blue-900 mb-3">
          ℹ️ Tezkor foydalanish
        </h3>
        <ul className="text-sm text-blue-800 space-y-2">
          <li>
            ✓ Foydalanuvchi nomining ustiga o'tib nusxalash tugmasini bosing
          </li>
          <li>
            ✓ Parolning ustiga o'tib ko'rsatish yoki yashirish tugmasini bosing
          </li>
          <li>
            ✓ Parol asosida:{" "}
            <code className="bg-blue-100 px-2 py-1 rounded">username2024</code>
          </li>
          <li>✓ Barchasini qidirish va filtrlash imkoniyati bor</li>
        </ul>
      </motion.div>
    </div>
  );
};

export default Teachers;
