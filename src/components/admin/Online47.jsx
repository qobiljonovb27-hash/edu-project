import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  BookOpen,
  School,
  Calendar,
  Users,
  MapPin,
  Zap,
  ChevronRight,
} from "lucide-react";

const TeacherSchedule = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Teachers data
  const teachers = {
    aziz: {
      id: 1,
      name: "Aziz",
      surname: "Karimov",
      subject: "Matematika",
      phone: "+998901234567",
      schedule: [
        {
          day: 1,
          dayName: "Dushanba",
          lessons: [
            {
              id: 1,
              time: "08:00-08:45",
              class: "8-A",
              students: 25,
              room: "101",
              status: "completed",
            },
            {
              id: 2,
              time: "08:50-09:35",
              class: "8-B",
              students: 28,
              room: "102",
              status: "completed",
            },
            {
              id: 3,
              time: "10:00-10:45",
              class: "8-V",
              students: 22,
              room: "103",
              status: "current",
            },
            {
              id: 4,
              time: "10:50-11:35",
              class: "8-G",
              students: 24,
              room: "104",
              status: "upcoming",
            },
          ],
        },
        {
          day: 2,
          dayName: "Seshanba",
          lessons: [
            {
              id: 5,
              time: "08:00-08:45",
              class: "8-V",
              students: 22,
              room: "103",
              status: "upcoming",
            },
            {
              id: 6,
              time: "08:50-09:35",
              class: "8-A",
              students: 25,
              room: "101",
              status: "upcoming",
            },
            {
              id: 7,
              time: "10:00-10:45",
              class: "8-G",
              students: 24,
              room: "104",
              status: "upcoming",
            },
          ],
        },
        {
          day: 3,
          dayName: "Chorshanba",
          lessons: [
            {
              id: 8,
              time: "08:00-08:45",
              class: "8-B",
              students: 28,
              room: "102",
              status: "upcoming",
            },
            {
              id: 9,
              time: "08:50-09:35",
              class: "8-G",
              students: 24,
              room: "104",
              status: "upcoming",
            },
            {
              id: 10,
              time: "10:00-10:45",
              class: "8-V",
              students: 22,
              room: "103",
              status: "upcoming",
            },
            {
              id: 11,
              time: "10:50-11:35",
              class: "8-A",
              students: 25,
              room: "101",
              status: "upcoming",
            },
          ],
        },
        {
          day: 4,
          dayName: "Payshanba",
          lessons: [
            {
              id: 12,
              time: "08:00-08:45",
              class: "8-A",
              students: 25,
              room: "101",
              status: "upcoming",
            },
            {
              id: 13,
              time: "08:50-09:35",
              class: "8-B",
              students: 28,
              room: "102",
              status: "upcoming",
            },
            {
              id: 14,
              time: "10:00-10:45",
              class: "8-V",
              students: 22,
              room: "103",
              status: "upcoming",
            },
          ],
        },
        {
          day: 5,
          dayName: "Juma",
          lessons: [
            {
              id: 15,
              time: "08:00-08:45",
              class: "8-G",
              students: 24,
              room: "104",
              status: "upcoming",
            },
            {
              id: 16,
              time: "08:50-09:35",
              class: "8-A",
              students: 25,
              room: "101",
              status: "upcoming",
            },
          ],
        },
      ],
    },
  };

  const currentTeacher = teachers.aziz;
  const today = new Date();
  const dayOfWeek = today.getDay() === 0 ? 5 : today.getDay() - 1; // Adjust for week start
  const todaySchedule = currentTeacher.schedule[dayOfWeek];
  const currentHour = currentTime.getHours();
  const currentMinutes = currentTime.getMinutes();
  const timeInMinutes = currentHour * 60 + currentMinutes;

  const getCurrentLesson = () => {
    if (!todaySchedule) return null;
    return todaySchedule.lessons.find((lesson) => {
      const [startHour, startMin] = lesson.time.split("-")[0].split(":").map(Number);
      const [endHour, endMin] = lesson.time.split("-")[1].split(":").map(Number);
      const lessonStartMin = startHour * 60 + startMin;
      const lessonEndMin = endHour * 60 + endMin;
      return timeInMinutes >= lessonStartMin && timeInMinutes < lessonEndMin;
    });
  };

  const currentLesson = getCurrentLesson();

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "from-green-500 to-green-600";
      case "current":
        return "from-blue-500 to-blue-600";
      case "upcoming":
        return "from-gray-500 to-gray-600";
      default:
        return "from-gray-400 to-gray-500";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "completed":
        return "Tugallandi";
      case "current":
        return "Hozir olib borilmoqda";
      case "upcoming":
        return "Kutilmoqda";
      default:
        return "Noma'lum";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-2xl p-8 text-white"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-1">
              {currentTeacher.name} {currentTeacher.surname}
            </h1>
            <p className="text-indigo-100 flex items-center space-x-2">
              <BookOpen size={18} />
              <span>{currentTeacher.subject} o'qituvchisi</span>
            </p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold mb-1">
              {currentTime.toLocaleTimeString("uz-UZ", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
            <p className="text-indigo-100">
              {today.toLocaleDateString("uz-UZ", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Current Lesson */}
      {currentLesson && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-lg border-2 border-blue-500 p-8"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Zap size={24} className="text-blue-600 animate-pulse" />
            <h2 className="text-2xl font-bold text-gray-900">Hozir olib borilayotgan dars</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-blue-600 font-medium mb-1">Sinf</p>
              <p className="text-3xl font-bold text-blue-900">{currentLesson.class}</p>
              <p className="text-xs text-blue-600 mt-2">Xona: {currentLesson.room}</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-purple-600 font-medium mb-1">O'quvchilar soni</p>
              <p className="text-3xl font-bold text-purple-900">{currentLesson.students}</p>
            </div>
            <div className="bg-pink-50 rounded-xl p-4">
              <p className="text-sm text-pink-600 font-medium mb-1">Dars vaqti</p>
              <p className="text-2xl font-bold text-pink-900">{currentLesson.time}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-sm text-green-600 font-medium mb-1">Status</p>
              <p className="text-lg font-bold text-green-900">Davom etmoqda ▶</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Today's Schedule */}
      {todaySchedule && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <div className="flex items-center space-x-2 mb-6">
            <Calendar size={24} className="text-indigo-600" />
            <h2 className="text-2xl font-bold text-gray-900">
              {todaySchedule.dayName}ning dars jadvali
            </h2>
          </div>

          <div className="space-y-3">
            {todaySchedule.lessons.map((lesson, index) => (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-r ${getStatusColor(
                  lesson.status
                )} rounded-xl p-5 text-white border-2 border-white/30 hover:shadow-lg transition-all ${
                  lesson.status === "current" ? "ring-2 ring-offset-2 ring-blue-400" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Clock size={20} />
                      <p className="text-xl font-bold">{lesson.time}</p>
                      <span className="bg-white/30 px-3 py-1 rounded-full text-sm font-semibold">
                        {getStatusLabel(lesson.status)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-6 mt-3 ml-8">
                      <div className="flex items-center space-x-1">
                        <School size={16} />
                        <span className="font-semibold">{lesson.class}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users size={16} />
                        <span className="font-semibold">{lesson.students} o'quvchi</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={16} />
                        <span className="font-semibold">Xona {lesson.room}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight size={24} className="opacity-50" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Weekly Schedule */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <div className="flex items-center space-x-2 mb-6">
          <BookOpen size={24} className="text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">Haftalik dars jadvali</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {currentTeacher.schedule.map((day) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">{day.dayName}</h3>
              <div className="space-y-2">
                {day.lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-indigo-300 hover:shadow-md transition-all"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{lesson.time}</p>
                      <p className="text-sm text-gray-600">
                        {lesson.class} ({lesson.students} o'quvchi, xona {lesson.room})
                      </p>
                    </div>
                    <div
                      className={`w-3 h-3 rounded-full ${
                        lesson.status === "completed"
                          ? "bg-green-500"
                          : lesson.status === "current"
                            ? "bg-blue-500"
                            : "bg-gray-300"
                      }`}
                    ></div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <p className="text-blue-100 mb-2">Haftalik darslar</p>
          <p className="text-4xl font-bold">
            {currentTeacher.schedule.reduce((acc, day) => acc + day.lessons.length, 0)}
          </p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <p className="text-purple-100 mb-2">Jami o'quvchilar</p>
          <p className="text-4xl font-bold">
            {currentTeacher.schedule.reduce(
              (acc, day) =>
                acc +
                [...new Set(day.lessons.map((l) => l.class))].reduce(
                  (s, cls) =>
                    s +
                    (day.lessons.find((l) => l.class === cls)?.students || 0),
                  0
                ),
              0
            )}
          </p>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white">
          <p className="text-pink-100 mb-2">Sinflar soni</p>
          <p className="text-4xl font-bold">
            {[...new Set(currentTeacher.schedule.flatMap((day) => day.lessons.map((l) => l.class)))].length}
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default TeacherSchedule;

  const students_database = [
    {
      id: 1,
      name: "Ali",
      surname: "Valiyev",
      classId: 1,
      guardianPhone: "+998901111111",
      guardianEmail: "ali.parent@example.com",
    },
    {
      id: 2,
      name: "Oybek",
      surname: "Samadov",
      classId: 1,
      guardianPhone: "+998901111112",
      guardianEmail: "oybek.parent@example.com",
    },
    {
      id: 3,
      name: "Zebo",
      surname: "Hamrayeva",
      classId: 2,
      guardianPhone: "+998901111113",
      guardianEmail: "zebo.parent@example.com",
    },
    {
      id: 4,
      name: "Jasur",
      surname: "Rahmonov",
      classId: 2,
      guardianPhone: "+998901111114",
      guardianEmail: "jasur.parent@example.com",
    },
    {
      id: 5,
      name: "Madina",
      surname: "Qodirova",
      classId: 3,
      guardianPhone: "+998901111115",
      guardianEmail: "madina.parent@example.com",
    },
    {
      id: 6,
      name: "Sardor",
      surname: "Nematov",
      classId: 3,
      guardianPhone: "+998901111116",
      guardianEmail: "sardor.parent@example.com",
    },
    {
      id: 7,
      name: "Nodira",
      surname: "Azizova",
      classId: 4,
      guardianPhone: "+998901111117",
      guardianEmail: "nodira.parent@example.com",
    },
    {
      id: 8,
      name: "Temur",
      surname: "Karimov",
      classId: 4,
      guardianPhone: "+998901111118",
      guardianEmail: "temur.parent@example.com",
    },
  ];

  const reasonOptions = [
    "Darsga qatnashmadi",
    "Vazifani bajarlamadi",
    "Sinf tartibini buzdi",
    "Sinfga dars kitobini olib kelmadi",
    "Boshqa muammo",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Find student
    const student = students_database.find(
      (s) =>
        s.name.toLowerCase() === formData.studentName.toLowerCase() &&
        s.surname.toLowerCase() === formData.studentSurname.toLowerCase(),
    );

    if (!student) {
      alert("Bunday oquvchi topilmadi!");
      return;
    }

    // Create report
    const report = {
      id: Date.now(),
      studentId: student.id,
      studentName: formData.studentName,
      studentSurname: formData.studentSurname,
      reason: formData.reason,
      guardianPhone: student.guardianPhone,
      guardianEmail: student.guardianEmail,
      severity: formData.severity,
      timestamp: new Date().toLocaleString("uz-UZ"),
      notificationSent: false,
    };

    setStudents((prev) => [report, ...prev]);

    // Reset form
    setFormData({
      studentName: "",
      studentSurname: "",
      reason: "",
      guardianPhone: "",
      guardianEmail: "",
      severity: "medium",
    });

    setIsFormOpen(false);
    setSuccessMessage("✓ Hisobot qo'shildi!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const sendNotificationToGuardian = (reportId) => {
    const report = students.find((s) => s.id === reportId);
    if (!report) return;

    // Simulate sending notification
    setNotificationsSent((prev) => ({
      ...prev,
      [reportId]: true,
    }));

    setSuccessMessage(
      `📱 Ota-onaga bildirishnoma yuborildi!\nTelefon: ${report.guardianPhone}\nEmail: ${report.guardianEmail}`,
    );
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const deleteReport = (reportId) => {
    setStudents((prev) => prev.filter((s) => s.id !== reportId));
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-300";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getSeverityLabel = (severity) => {
    switch (severity) {
      case "high":
        return "Jiddiy";
      case "medium":
        return "O'rtacha";
      case "low":
        return "Yengil";
      default:
        return "Noma'lum";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
            <AlertCircle size={24} className="text-red-600" />
            <span>Online 47 - Oquvchi Muammolari</span>
          </h1>
          <p className="text-gray-600">
            Ustozlar belgilamagan oquvchilarni qayd qiling va ota-onalariga
            habar bering
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsFormOpen(true)}
          className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:from-red-700 hover:to-pink-700 transition-all flex items-center space-x-2 font-semibold"
        >
          <Plus size={20} />
          <span>Yangi hisobot</span>
        </motion.button>
      </div>

      {/* Success Message */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg flex items-center space-x-2"
          >
            <Check size={20} />
            <span className="whitespace-pre-line">{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-xl p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-red-600 mb-1">
                Jami hisobotlar
              </p>
              <p className="text-3xl font-bold text-red-800">
                {students.length}
              </p>
            </div>
            <div className="bg-red-500 p-3 rounded-lg">
              <AlertCircle size={24} className="text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-green-50 border border-green-200 rounded-xl p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-green-600 mb-1">
                Ota-onalariga yuborilgan
              </p>
              <p className="text-3xl font-bold text-green-800">
                {Object.values(notificationsSent).filter(Boolean).length}
              </p>
            </div>
            <div className="bg-green-500 p-3 rounded-lg">
              <Send size={24} className="text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600 mb-1">
                Javob kutilmoqda
              </p>
              <p className="text-3xl font-bold text-blue-800">
                {students.length -
                  Object.values(notificationsSent).filter(Boolean).length}
              </p>
            </div>
            <div className="bg-blue-500 p-3 rounded-lg">
              <Bell size={24} className="text-white" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {isFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsFormOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  Oquvchi Muammosini Qayd Qiling
                </h2>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Oquvchi ismi *
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleInputChange}
                    placeholder="Masalan: Ali"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                    list="student-names"
                  />
                  <datalist id="student-names">
                    {students_database.map((s) => (
                      <option key={s.id} value={s.name} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Oquvchi familyasi *
                  </label>
                  <input
                    type="text"
                    name="studentSurname"
                    value={formData.studentSurname}
                    onChange={handleInputChange}
                    placeholder="Masalan: Valiyev"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                    list="student-surnames"
                  />
                  <datalist id="student-surnames">
                    {students_database.map((s) => (
                      <option key={s.id} value={s.surname} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Muammo sababi *
                  </label>
                  <select
                    name="reason"
                    value={formData.reason}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    required
                  >
                    <option value="">Tanlang...</option>
                    {reasonOptions.map((option, idx) => (
                      <option key={idx} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Jiddiylik darajasi
                  </label>
                  <select
                    name="severity"
                    value={formData.severity}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="low">Yengil</option>
                    <option value="medium">O'rtacha</option>
                    <option value="high">Jiddiy</option>
                  </select>
                </div>

                <div className="pt-4 flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Bekor qilish
                  </button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:from-red-700 hover:to-pink-700 transition-all font-medium"
                  >
                    Hisobot qo'shish
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reports List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Hisobotlar ({students.length})
        </h3>
        {students.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center"
          >
            <AlertCircle size={32} className="mx-auto text-gray-400 mb-2" />
            <p className="text-gray-600">Hozircha hisobotlar yo'q</p>
          </motion.div>
        ) : (
          <AnimatePresence>
            {students.map((report, index) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className={`${getSeverityColor(report.severity)} border rounded-xl p-4`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="text-lg font-bold">
                        {report.studentName} {report.studentSurname}
                      </h4>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                          report.severity === "high"
                            ? "bg-red-500 text-white"
                            : report.severity === "medium"
                              ? "bg-yellow-500 text-white"
                              : "bg-blue-500 text-white"
                        }`}
                      >
                        {getSeverityLabel(report.severity)}
                      </span>
                    </div>
                    <p className="text-sm font-medium opacity-75">
                      {report.reason}
                    </p>
                    <p className="text-xs opacity-60 mt-1">
                      {report.timestamp}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteReport(report.id)}
                    className="ml-2 p-2 hover:bg-white/30 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="space-y-2 mb-4 pt-3 border-t border-current/20">
                  <div className="flex items-center space-x-2 text-sm opacity-75">
                    <Phone size={16} />
                    <span>{report.guardianPhone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm opacity-75">
                    <Mail size={16} />
                    <span>{report.guardianEmail}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => sendNotificationToGuardian(report.id)}
                  disabled={notificationsSent[report.id]}
                  className={`w-full py-2 px-3 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
                    notificationsSent[report.id]
                      ? "bg-green-500/20 text-green-700 cursor-not-allowed"
                      : "bg-white/40 hover:bg-white/60 text-gray-900"
                  }`}
                >
                  {notificationsSent[report.id] ? (
                    <>
                      <Check size={18} />
                      <span>Yuborildi ✓</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Ota-onalariga habar bering</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default Online47;
