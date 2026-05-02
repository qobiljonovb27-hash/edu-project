import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, User, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import { findTeacher, getAllTeachers } from "../data/teachersData";

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    role: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Admin login
      if (
        formData.role === "admin" &&
        formData.username === "direktur_maktab320" &&
        formData.password === "Maktab320@ProAdmin#2026"
      ) {
        onLogin({
          username: "direktur_maktab320",
          role: "admin",
          name: "Maktab #320 - Direktor",
          school: "Maktab #320",
          id: 0,
        });
        setIsLoading(false);
        return;
      }

      // Teacher login - search in 60 teachers
      if (formData.role === "teacher") {
        const teacher = findTeacher(formData.username, formData.password);
        if (teacher) {
          onLogin({
            username: teacher.username,
            role: "teacher",
            name: teacher.name,
            surname: teacher.surname,
            subject: teacher.subject,
            phone: teacher.phone,
            id: teacher.id,
          });
          setIsLoading(false);
          return;
        }
      }

      alert("Noto'g'ri ma'lumotlar!");
      setIsLoading(false);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2"
      >
        {/* Left Side */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-white flex flex-col justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-white/20 p-3 rounded-xl">
                <GraduationCap size={32} />
              </div>
              <h1 className="text-3xl font-bold">
                Edu <span className="text-yellow-300">Pro</span>
              </h1>
            </div>
            <p className="text-xl mb-8 opacity-90">
              Zamonaviy ta'lim boshqaruv tizimi
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="flex items-start space-x-4">
              <div className="bg-white/20 p-2 rounded-lg">
                <User size={20} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Kelish Nazorati</h3>
                <p className="text-sm opacity-80">
                  O'qituvchilarning kelish va ketish vaqtini kuzating
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-white/20 p-2 rounded-lg">
                <Lock size={20} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Kundalik Boshqaruvi</h3>
                <p className="text-sm opacity-80">
                  O'quvchilar kundaliklarini boshqaring va nazorat qiling
                </p>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-sm opacity-70"
          >
            © 2026 Edu Pro. Barcha huquqlar himoyalangan.
          </motion.p>
        </div>

        {/* Right Side */}
        <div className="p-8 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Xush kelibsiz
              </h2>
              <p className="text-gray-600">
                Tizimga kirish uchun ma'lumotlaringizni kiriting
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User size={20} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Foydalanuvchi nomi"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  list={
                    formData.role === "teacher"
                      ? "teacher-usernames"
                      : undefined
                  }
                  required
                />
                <datalist id="teacher-usernames">
                  {getAllTeachers().map((teacher) => (
                    <option key={teacher.id} value={teacher.username} />
                  ))}
                </datalist>
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock size={20} className="text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Parol"
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff size={20} className="text-gray-400" />
                  ) : (
                    <Eye size={20} className="text-gray-400" />
                  )}
                </button>
              </div>

              <div className="relative">
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none"
                  required
                >
                  <option value="">Rolni tanlang</option>
                  <option value="admin">Admin</option>
                  <option value="teacher">O'qituvchi</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                  <svg
                    className="w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <LogIn size={20} />
                  </motion.div>
                ) : (
                  <>
                    <LogIn size={20} />
                    <span>Kirish</span>
                  </>
                )}
              </motion.button>
            </form>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start space-x-2">
                <div className="text-blue-500 mt-0.5">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-800">
                    Kirish ma'lumotlari:
                  </p>
                  <p className="text-sm text-blue-600">
                    Admin: direktor_maktab320 / Maktab320@ProAdmin#2026
                  </p>
                  <p className="text-sm text-blue-600">
                    O'qituvchilar: har bir o'qituvchining o'z username va
                    passwordi bor.
                  </p>
                  <p className="text-sm text-blue-600">
                    Masalan: aziz_karimov / aziz2024
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
