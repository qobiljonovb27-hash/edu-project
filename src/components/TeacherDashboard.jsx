import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  UserCheck,
  BookOpen,
  Clock,
  Calendar,
  LogOut,
  Menu,
  X,
  CheckCircle,
  XCircle,
  Award,
  FileText,
  Book,
  Plus,
  Bell,
  Sparkles,
  MessageSquare,
} from "lucide-react";

const TeacherDashboard = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [profileFirstName, setProfileFirstName] = useState(user.name || "");
  const [profileLastName, setProfileLastName] = useState(user.surname || "");
  const [profileClass, setProfileClass] = useState("8-A");
  const [profileSaved, setProfileSaved] = useState(false);
  const [inspiration, setInspiration] = useState(
    "Bugun darslaringiz ajoyib bo‘lsin! O‘quvchilaringizga quvnoq motivatsiya bering.",
  );

  const funTips = [
    {
      title: "Bugungi fokus",
      message:
        "Darsni loyihaviy mashg‘ulot bilan boshlang — o‘quvchilar e'tiborni tez yig‘adi.",
    },
    {
      title: "Sinfni harakatlantirish",
      message: "Yaxshi savol bering: 'Nega bu mavzu hayot uchun muhim?'.",
    },
    {
      title: "Mini tanaffus",
      message:
        "2 daqiqalik kulgili viktorina bilan hamma kayfiyatni ko‘taradi.",
    },
    {
      title: "Yaratilish",
      message: "O‘quvchilarga kichik guruhda g‘oya olish vazifasini bering.",
    },
  ];

  const handleInspire = () => {
    const tip = funTips[Math.floor(Math.random() * funTips.length)];
    setInspiration(`${tip.title}: ${tip.message}`);
  };

  const profileInitials = `${(profileFirstName || user.name || "O").charAt(0).toUpperCase()}${(profileLastName || user.surname || "Q").charAt(0).toUpperCase()}`;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAttendance = () => {
    setAttendanceMarked(true);
    // Here you would typically send to backend
    setTimeout(() => setAttendanceMarked(false), 3000);
  };

  const handleSaveProfile = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        transition={{ type: "tween", duration: 0.3 }}
        className="fixed left-0 top-0 z-50 h-full w-64 bg-white shadow-lg border-r border-gray-200 lg:translate-x-0 lg:static lg:inset-0"
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
              <BookOpen size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Edu Pro</h2>
              <p className="text-xs text-gray-600">O'qituvchi Paneli</p>
            </div>
          </div>
        </div>

        {/* User info */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-full">
              <BookOpen size={16} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user.name}
              </p>
              <p className="text-xs text-gray-600">O'qituvchi</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span className="font-medium">Chiqish</span>
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3 lg:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                <Menu size={20} />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  O'qituvchi Paneli
                </h1>
                <p className="text-sm text-gray-600">
                  {currentTime.toLocaleDateString("uz-UZ", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <Clock size={16} />
                <span className="text-sm font-medium">
                  {currentTime.toLocaleTimeString("uz-UZ")}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Attendance Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center"
            >
              <div className="mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserCheck size={32} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Kelish Nazorati
                </h2>
                <p className="text-gray-600">Bugun kelish vaqtini belgilang</p>
              </div>

              <div className="flex justify-center space-x-4 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">
                    {currentTime.toLocaleTimeString("uz-UZ", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                  <div className="text-sm text-gray-600">Hozirgi vaqt</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">08:00</div>
                  <div className="text-sm text-gray-600">Boshlanish</div>
                </div>
              </div>

              <motion.button
                onClick={handleAttendance}
                disabled={attendanceMarked}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-3 rounded-lg font-semibold text-white transition-all ${
                  attendanceMarked
                    ? "bg-green-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                }`}
              >
                {attendanceMarked ? (
                  <div className="flex items-center space-x-2">
                    <CheckCircle size={20} />
                    <span>Belgilandi!</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <UserCheck size={20} />
                    <span>Keldim</span>
                  </div>
                )}
              </motion.button>
            </motion.div>

            {/* Teacher Profile Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-8"
            >
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Shaxsiy Profil
                </h2>
                <p className="text-gray-600">
                  Ism va familiyangizni kiriting. Profil kartangiz va sinf
                  ma'lumotingiz shu yerda paydo bo‘ladi.
                </p>
              </div>

              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-28 h-28 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                    {profileInitials}
                  </div>
                </div>

                <div className="flex-1 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ism
                      </label>
                      <input
                        type="text"
                        value={profileFirstName}
                        onChange={(e) => setProfileFirstName(e.target.value)}
                        placeholder="Ismingizni kiriting"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Familiya
                      </label>
                      <input
                        type="text"
                        value={profileLastName}
                        onChange={(e) => setProfileLastName(e.target.value)}
                        placeholder="Familiyangizni kiriting"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900"
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sinf
                    </label>
                    <select
                      value={profileClass}
                      onChange={(e) => setProfileClass(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900"
                    >
                      <option value="8-A">8-A</option>
                      <option value="8-B">8-B</option>
                      <option value="9-V">9-V</option>
                      <option value="10-G">10-G</option>
                      <option value="11-D">11-D</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-center">
                  <p className="text-sm text-gray-500">Ism</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {profileFirstName || user.name}
                  </p>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 text-center">
                  <p className="text-sm text-gray-500">Familiya</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {profileLastName || user.surname}
                  </p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">
                  <p className="text-sm text-gray-500">Sinf</p>
                  <p className="text-xl font-semibold text-gray-900">
                    {profileClass}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  onClick={handleSaveProfile}
                  className="w-full sm:w-auto bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Profilni saqlash
                </button>
                {profileSaved && (
                  <div className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
                    Profil ma'lumotlari saqlandi!
                  </div>
                )}
              </div>
            </motion.div>

            {/* Teacher Fun Zone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 rounded-3xl shadow-xl p-8 text-white"
            >
              <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em] text-white/85">
                    <Sparkles size={18} /> Ustozlar uchun maxsus
                  </div>
                  <h2 className="mt-4 text-3xl font-bold">
                    Bugun darsni yanada mazza qilib o‘tishing
                  </h2>
                  <p className="mt-3 text-sm text-white/80 max-w-xl">
                    Har bir ustoz uchun tezkor motivatsiya, dars g‘oyalari va
                    qiziqarli o‘quvchilar faoliyati.
                  </p>
                </div>
                <button
                  onClick={handleInspire}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-indigo-700 font-semibold px-5 py-3 shadow-lg shadow-black/10 hover:bg-white/90 transition-colors"
                >
                  <MessageSquare size={18} /> Yangi g‘oya
                </button>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl bg-white/10 p-6 border border-white/15">
                  <p className="text-sm uppercase tracking-[0.18em] text-white/70 mb-4">
                    Hozirgi motivatsiya
                  </p>
                  <p className="text-lg leading-8 font-medium text-white">
                    {inspiration}
                  </p>
                </div>
                <div className="grid gap-4">
                  <div className="rounded-3xl bg-white/10 p-5 border border-white/15">
                    <p className="text-sm text-white/70 mb-3">
                      Sinfni rang-barang qiling
                    </p>
                    <p className="text-white text-sm leading-6">
                      O‘quvchilarning kichik guruh ishlari uchun uchta yangi
                      g‘oya toping va sinfni jonlantiring.
                    </p>
                  </div>
                  <div className="rounded-3xl bg-white/10 p-5 border border-white/15">
                    <p className="text-sm text-white/70 mb-3">
                      Hozirgi kayfiyat
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {["Energetik", "Ijodiy", "Sokin", "Ko‘tarinki"].map(
                        (mood) => (
                          <span
                            key={mood}
                            className="inline-flex items-center rounded-full bg-white/15 px-3 py-2 text-xs font-semibold text-white/90"
                          >
                            {mood}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <BookOpen size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Kundalik
                    </h3>
                    <p className="text-sm text-gray-600">
                      O'quvchilar kundaligini yuriting
                    </p>
                  </div>
                </div>
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  Kundalikni ochish
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Award size={24} className="text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Baholash
                    </h3>
                    <p className="text-sm text-gray-600">
                      O'quvchilarga baho qo'ying
                    </p>
                  </div>
                </div>
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                  Baholashni boshlash
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Calendar size={24} className="text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Dars jadvali
                    </h3>
                    <p className="text-sm text-gray-600">
                      Dars jadvalini ko'ring
                    </p>
                  </div>
                </div>
                <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                  Jadvalni ko'rish
                </button>
              </motion.div>
            </div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Oxirgi faoliyat
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle size={20} className="text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Kelish vaqti belgilandi
                    </p>
                    <p className="text-xs text-gray-600">Bugun, 08:30</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <BookOpen size={20} className="text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Kundalik yozuvi qo'shildi
                    </p>
                    <p className="text-xs text-gray-600">Kecha, 14:20</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <Award size={20} className="text-green-600" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Baholar qo'yildi
                    </p>
                    <p className="text-xs text-gray-600">Kecha, 16:45</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;
