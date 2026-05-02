// ========================================
// Edu Pro - Application JavaScript
// ========================================

// ========================================
// Data Management
// ========================================

const defaultData = {
  teachers: [
    {
      id: 1,
      name: "Aziz",
      surname: "Karimov",
      subject: "Matematika",
      phone: "+998901234567",
      status: "active",
    },
    {
      id: 2,
      name: "Malika",
      surname: "Usmonova",
      subject: "Fizika",
      phone: "+998901234568",
      status: "active",
    },
    {
      id: 3,
      name: "Bobur",
      surname: "Abdullayev",
      subject: "Kimyo",
      phone: "+998901234569",
      status: "active",
    },
    {
      id: 4,
      name: "Dilshod",
      surname: "Eshonqulov",
      subject: "Tarix",
      phone: "+998901234570",
      status: "active",
    },
    {
      id: 5,
      name: "Gulshan",
      surname: "Nazarova",
      subject: "Biologiya",
      phone: "+998901234571",
      status: "active",
    },
  ],
  students: [
    {
      id: 1,
      name: "Ali",
      surname: "Valiyev",
      classId: 1,
      phone: "+998901234572",
      status: "active",
    },
    {
      id: 2,
      name: "Oybek",
      surname: "Samadov",
      classId: 1,
      phone: "+998901234573",
      status: "active",
    },
    {
      id: 3,
      name: "Zebo",
      surname: "Hamrayeva",
      classId: 2,
      phone: "+998901234574",
      status: "active",
    },
    {
      id: 4,
      name: "Jasur",
      surname: "Rahmonov",
      classId: 2,
      phone: "+998901234575",
      status: "active",
    },
    {
      id: 5,
      name: "Madina",
      surname: "Qodirova",
      classId: 3,
      phone: "+998901234576",
      status: "active",
    },
    {
      id: 6,
      name: "Sardor",
      surname: "Nematov",
      classId: 3,
      phone: "+998901234577",
      status: "active",
    },
    {
      id: 7,
      name: "Nodira",
      surname: "Azizova",
      classId: 4,
      phone: "+998901234578",
      status: "active",
    },
    {
      id: 8,
      name: "Temur",
      surname: "Karimov",
      classId: 4,
      phone: "+998901234579",
      status: "active",
    },
  ],
  classes: [
    { id: 1, name: "8-v", studentCount: 25 },
    { id: 2, name: "8-B", studentCount: 28 },
    { id: 3, name: "8-A", studentCount: 22 },
    { id: 4, name: "8-G", studentCount: 24 },
  ],
  attendance: {},
  diaryEntries: [],
  activities: [],
};

// Initialize data from localStorage or use defaults
function getData() {
  const stored = localStorage.getItem("eduProData");
  if (stored) {
    return JSON.parse(stored);
  }
  return JSON.parse(JSON.stringify(defaultData));
}

function saveData(data) {
  localStorage.setItem("eduProData", JSON.stringify(data));
}

// ========================================
// Authentication
// ========================================

const users = {
  admin: {
    username: "admin",
    password: "admin123",
    role: "admin",
    name: "Administrator",
  },
  teacher: {
    username: "teacher",
    password: "teacher123",
    role: "teacher",
    name: "O'qituvchi",
  },
};

let currentUser = null;

function login(username, password, role) {
  const key = role === "admin" ? "admin" : "teacher";
  const user = users[key];

  if (user && user.username === username && user.password === password) {
    currentUser = { ...user };
    return true;
  }
  return false;
}

function logout() {
  currentUser = null;
  showScreen("login-screen");
  document.getElementById("login-form").reset();
}

function togglePassword() {
  const passwordInput = document.getElementById("password");
  const toggleBtn = document.querySelector(".toggle-password i");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.classList.remove("fa-eye");
    toggleBtn.classList.add("fa-eye-slash");
  } else {
    passwordInput.type = "password";
    toggleBtn.classList.remove("fa-eye-slash");
    toggleBtn.classList.add("fa-eye");
  }
}

// ========================================
// Screen Management
// ========================================

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}

function showTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach((tab) => {
    tab.classList.remove("active");
  });
  document.getElementById(tabId).classList.add("active");

  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active");
  });
  const activeItem = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
  if (activeItem) {
    activeItem.classList.add("active");
  }
}

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("collapsed");
}

// ========================================
// Navigation
// ========================================

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    const tabId = this.getAttribute("data-tab");
    if (tabId) {
      showTab(tabId);
    }
  });
});

// ========================================
// Date and Time
// ========================================

function updateTime() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const dateStr = now.toLocaleDateString("uz-UZ", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const adminTime = document.getElementById("admin-live-time");
  const teacherTime = document.getElementById("teacher-live-time");
  const adminDate = document.getElementById("admin-current-date");
  const teacherDate = document.getElementById("teacher-current-date");

  if (adminTime) adminTime.textContent = timeStr;
  if (teacherTime) teacherTime.textContent = timeStr;
  if (adminDate) adminDate.textContent = dateStr;
  if (teacherDate) teacherDate.textContent = dateStr;
}

setInterval(updateTime, 1000);
updateTime();

// ========================================
// Login Form Handler
// ========================================

document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if (!role) {
    showToast("Iltimos, rolni tanlang!", "error");
    return;
  }

  if (login(username, password, role)) {
    showToast("Muvaffaqiyatli kirdingiz!", "success");

    setTimeout(() => {
      if (role === "admin") {
        showScreen("admin-dashboard");
        loadAdminDashboard();
      } else {
        showScreen("teacher-dashboard");
        loadTeacherDashboard();
      }
    }, 500);
  } else {
    showToast("Noto'g'ri ma'lumotlar!", "error");
  }
});

// ========================================
// Admin Dashboard
// ========================================

function loadAdminDashboard() {
  const data = getData();

  // Update stats
  document.getElementById("admin-stat-teachers").textContent =
    data.teachers.length;
  document.getElementById("admin-stat-students").textContent =
    data.students.length;
  document.getElementById("admin-stat-classes").textContent =
    data.classes.length;
  document.getElementById("admin-stat-entries").textContent =
    data.diaryEntries.length;

  // Load today's attendance
  loadAdminTodayAttendance();
  loadAdminRecentActivities();
  loadAdminAttendanceTable();
  loadAdminTeachersList();
  loadAdminStudentsList();
  loadAdminClassesList();
  loadAdminClassFilter();

  // Initialize rating system
  initRating();
}

function loadAdminTodayAttendance() {
  const data = getData();
  const today = new Date().toISOString().split("T")[0];
  const attendance = data.attendance[today] || {};

  let arrived = 0;
  let notArrived = 0;

  data.teachers.forEach((teacher) => {
    if (attendance[teacher.id]) {
      arrived++;
    } else {
      notArrived++;
    }
  });

  document.getElementById("admin-arrived-today").textContent = arrived;
  document.getElementById("admin-not-arrived-today").textContent = notArrived;
  document.getElementById("admin-missing-badge").textContent = notArrived;

  const percent =
    data.teachers.length > 0
      ? Math.round((arrived / data.teachers.length) * 100)
      : 0;
  document.getElementById("admin-attendance-percent").textContent =
    percent + "%";
}

function loadAdminTodayAttendanceList() {
  const data = getData();
  const today = new Date().toISOString().split("T")[0];
  const attendance = data.attendance[today] || {};

  const container = document.getElementById("admin-today-attendance");
  container.innerHTML = "";

  data.teachers.forEach((teacher) => {
    const record = attendance[teacher.id];
    const item = document.createElement("div");
    item.className = `attendance-item ${record ? "arrived" : "not-arrived"}`;

    item.innerHTML = `
            <div class="attendance-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="attendance-info">
                <span class="name">${teacher.name} ${teacher.surname}</span>
                <span class="subject">${teacher.subject}</span>
            </div>
            <span class="attendance-time">${record ? record.arrivalTime : "Kelmagan"}</span>
        `;

    container.appendChild(item);
  });
}

function loadAdminRecentActivities() {
  const data = getData();
  const container = document.getElementById("admin-recent-activities");
  container.innerHTML = "";

  const activities = data.activities.slice(-5).reverse();

  if (activities.length === 0) {
    container.innerHTML =
      '<p style="color: var(--gray); text-align: center;">Hozircha faoliyat yo\'q</p>';
    return;
  }

  activities.forEach((activity) => {
    const item = document.createElement("div");
    item.className = "activity-item";

    const iconClass =
      activity.type === "arrival"
        ? "green"
        : activity.type === "departure"
          ? "blue"
          : "orange";

    item.innerHTML = `
            <div class="activity-icon ${iconClass}">
                <i class="fas fa-${activity.type === "arrival" ? "sign-in-alt" : activity.type === "departure" ? "sign-out-alt" : "plus"}"></i>
            </div>
            <div class="activity-content">
                <p>${activity.message}</p>
                <span>${activity.time}</span>
            </div>
        `;

    container.appendChild(item);
  });
}

function loadAdminAttendanceTable() {
  const data = getData();
  const dateInput = document.getElementById("admin-attendance-date");
  const selectedDate =
    dateInput.value || new Date().toISOString().split("T")[0];
  dateInput.value = selectedDate;

  const attendance = data.attendance[selectedDate] || {};

  let arrived = 0;
  let notArrived = 0;

  const tbody = document.getElementById("admin-attendance-table");
  tbody.innerHTML = "";

  data.teachers.forEach((teacher, index) => {
    const record = attendance[teacher.id];
    const tr = document.createElement("tr");

    if (record) arrived++;
    else notArrived++;

    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${teacher.name}</td>
            <td>${teacher.surname}</td>
            <td>${teacher.subject}</td>
            <td>${record ? record.arrivalTime : "-"}</td>
            <td>${record && record.departureTime ? record.departureTime : "-"}</td>
            <td><span class="status ${record ? "active" : "inactive"}">${record ? "Kelgan" : "Kelmagan"}</span></td>
        `;

    tbody.appendChild(tr);
  });

  document.getElementById("admin-arrived-count").textContent = arrived;
  document.getElementById("admin-not-arrived-count").textContent = notArrived;
}

function loadAdminTeachersList() {
  const data = getData();
  const tbody = document.getElementById("admin-teachers-list");
  tbody.innerHTML = "";

  data.teachers.forEach((teacher, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${teacher.name}</td>
            <td>${teacher.surname}</td>
            <td>${teacher.subject}</td>
            <td>${teacher.phone}</td>
            <td><span class="status ${teacher.status}">${teacher.status === "active" ? "Faol" : "Faol emas"}</span></td>
            <td>
                <button class="btn-action view" onclick="viewTeacher(${teacher.id})"><i class="fas fa-eye"></i></button>
                <button class="btn-action edit" onclick="editTeacher(${teacher.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-action delete" onclick="deleteTeacher(${teacher.id})"><i class="fas fa-trash"></i></button>
            </td>
        `;

    tbody.appendChild(tr);
  });
}

function loadAdminStudentsList() {
  const data = getData();
  const filterClass = document.getElementById("admin-filter-class").value;
  const search = document
    .getElementById("admin-search-student")
    .value.toLowerCase();

  let students = data.students;

  if (filterClass) {
    students = students.filter((s) => s.classId === parseInt(filterClass));
  }

  if (search) {
    students = students.filter(
      (s) =>
        s.name.toLowerCase().includes(search) ||
        s.surname.toLowerCase().includes(search),
    );
  }

  const tbody = document.getElementById("admin-students-list");
  tbody.innerHTML = "";

  students.forEach((student, index) => {
    const classInfo = data.classes.find((c) => c.id === student.classId);
    const tr = document.createElement("tr");

    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.surname}</td>
            <td>${classInfo ? classInfo.name : "-"}</td>
            <td>${student.phone}</td>
            <td><span class="status ${student.status}">${student.status === "active" ? "Faol" : "Faol emas"}</span></td>
            <td>
                <button class="btn-action view" onclick="viewStudent(${student.id})"><i class="fas fa-eye"></i></button>
                <button class="btn-action edit" onclick="editStudent(${student.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-action delete" onclick="deleteStudent(${student.id})"><i class="fas fa-trash"></i></button>
            </td>
        `;

    tbody.appendChild(tr);
  });
}

function loadAdminClassesList() {
  const data = getData();
  const container = document.getElementById("admin-classes-list");
  container.innerHTML = "";

  data.classes.forEach((classInfo) => {
    const card = document.createElement("div");
    card.className = "class-card";

    card.innerHTML = `
            <div class="class-icon">
                <i class="fas fa-school"></i>
            </div>
            <div class="class-info">
                <h4>${classInfo.name}</h4>
                <p>${classInfo.studentCount} o'quvchi</p>
            </div>
            <div class="class-actions">
                <button class="btn-action edit" onclick="editClass(${classInfo.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-action delete" onclick="deleteClass(${classInfo.id})"><i class="fas fa-trash"></i></button>
            </div>
        `;

    container.appendChild(card);
  });
}

function loadAdminClassFilter() {
  const data = getData();
  const select = document.getElementById("admin-filter-class");

  select.innerHTML = '<option value="">Barcha sinflar</option>';

  data.classes.forEach((classInfo) => {
    const option = document.createElement("option");
    option.value = classInfo.id;
    option.textContent = classInfo.name;
    select.appendChild(option);
  });
}

function filterAdminStudents() {
  loadAdminStudentsList();
}

// ========================================
// Teacher Dashboard
// ========================================

function loadTeacherDashboard() {
  const data = getData();

  // Get current teacher (first teacher for demo)
  const teacher = data.teachers[0];

  document.getElementById("teacher-name").textContent =
    `${teacher.name} ${teacher.surname}`;
  document.getElementById("teacher-subject").textContent = teacher.subject;

  // Get students for this teacher
  const myStudents = data.students.filter((s) => s.classId === 1); // Demo: first class
  document.getElementById("my-students-count").textContent = myStudents.length;

  // Today's entries
  const today = new Date().toISOString().split("T")[0];
  const todayEntries = data.diaryEntries.filter((e) => e.date === today);
  document.getElementById("today-entries-count").textContent =
    todayEntries.length;

  // Load arrival status
  loadTeacherArrivalStatus();
  loadTeacherStudentsList();
  loadTeacherDiaryEntries();
}

function loadTeacherArrivalStatus() {
  const data = getData();
  const teacher = data.teachers[0];
  const today = new Date().toISOString().split("T")[0];
  const attendance = data.attendance[today] || {};
  const record = attendance[teacher.id];

  const statusDiv = document.getElementById("arrival-status");
  const arrivalBtn = document.getElementById("arrival-btn");
  const arrivalInfo = document.getElementById("arrival-info");
  const departureSection = document.getElementById("departure-section");
  const departureInfo = document.getElementById("departure-info");

  if (record) {
    statusDiv.innerHTML = `
            <div class="status-icon arrived">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2>Siz keldiz!</h2>
            <p>Bugun soat ${record.arrivalTime} da keldiz</p>
        `;

    arrivalBtn.style.display = "none";
    arrivalInfo.style.display = "block";
    document.getElementById("arrival-time").textContent = record.arrivalTime;

    if (record.departureTime) {
      departureSection.style.display = "none";
      departureInfo.style.display = "block";
      document.getElementById("departure-time").textContent =
        record.departureTime;
    } else {
      departureSection.style.display = "block";
      departureInfo.style.display = "none";
    }
  } else {
    statusDiv.innerHTML = `
            <div class="status-icon">
                <i class="fas fa-door-closed"></i>
            </div>
            <h2>Hali kelmadingiz</h2>
            <p>"Men keldim" tugmasini bosing</p>
        `;

    arrivalBtn.style.display = "flex";
    arrivalInfo.style.display = "none";
    departureSection.style.display = "none";
  }
}

function markArrival() {
  const data = getData();
  const teacher = data.teachers[0];
  const today = new Date().toISOString().split("T")[0];
  const time = new Date().toLocaleTimeString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (!data.attendance[today]) {
    data.attendance[today] = {};
  }

  data.attendance[today][teacher.id] = {
    arrivalTime: time,
    departureTime: null,
  };

  // Add activity
  data.activities.push({
    type: "arrival",
    message: `${teacher.name} ${teacher.surname} keldi`,
    time: new Date().toLocaleString("uz-UZ"),
  });

  saveData(data);
  showToast("Kelish vaqti qayd etildi!", "success");
  loadTeacherArrivalStatus();
  loadAdminTodayAttendance();
  loadAdminRecentActivities();
}

function markDeparture() {
  const data = getData();
  const teacher = data.teachers[0];
  const today = new Date().toISOString().split("T")[0];
  const time = new Date().toLocaleTimeString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (data.attendance[today] && data.attendance[today][teacher.id]) {
    data.attendance[today][teacher.id].departureTime = time;

    // Add activity
    data.activities.push({
      type: "departure",
      message: `${teacher.name} ${teacher.surname} ketdi`,
      time: new Date().toLocaleString("uz-UZ"),
    });

    saveData(data);
    showToast("Ketish vaqti qayd etildi!", "success");
    loadTeacherArrivalStatus();
  }
}

function loadTeacherStudentsList() {
  const data = getData();
  const tbody = document.getElementById("teacher-students-list");
  tbody.innerHTML = "";

  // Demo: first class students
  const myStudents = data.students.filter((s) => s.classId === 1);

  myStudents.forEach((student, index) => {
    const classInfo = data.classes.find((c) => c.id === student.classId);
    const tr = document.createElement("tr");

    tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.surname}</td>
            <td>${classInfo ? classInfo.name : "-"}</td>
            <td>${student.phone}</td>
            <td>
                <button class="btn-action view" onclick="viewStudentDiary(${student.id})"><i class="fas fa-book"></i></button>
            </td>
        `;

    tbody.appendChild(tr);
  });
}

function loadTeacherDiaryEntries() {
  const data = getData();
  const container = document.getElementById("teacher-diary-entries");
  container.innerHTML = "";

  const entries = data.diaryEntries.slice(-10).reverse();

  if (entries.length === 0) {
    container.innerHTML =
      '<p style="color: var(--gray); text-align: center; padding: 2rem;">Hozircha kundalik yozuvlari yo\'q</p>';
    return;
  }

  entries.forEach((entry) => {
    const student = data.students.find((s) => s.id === entry.studentId);
    const classInfo = data.classes.find((c) => c.id === student?.classId);

    const card = document.createElement("div");
    card.className = "diary-card";

    card.innerHTML = `
            <div class="diary-header">
                <div class="student-info">
                    <div class="student-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div>
                        <h4>${student ? student.name + " " + student.surname : "Noma'lum"}</h4>
                        <span>${classInfo ? classInfo.name : ""} | ${entry.date}</span>
                    </div>
                </div>
            </div>
            <div class="diary-body">
                <p>${entry.content}</p>
                ${entry.homework ? `<div class="diary-section"><i class="fas fa-home"></i> Uyga vazifa: ${entry.homework}</div>` : ""}
                ${entry.notes ? `<div class="diary-section"><i class="fas fa-sticky-note"></i> Eslatmalar: ${entry.notes}</div>` : ""}
            </div>
        `;

    container.appendChild(card);
  });
}

// ========================================
// Modal Functions
// ========================================

function openModal(type) {
  const modal = document.getElementById("modal");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");

  modal.classList.add("active");

  switch (type) {
    case "add-teacher":
      title.textContent = "Yangi o'qituvchi qo'shish";
      body.innerHTML = getTeacherForm();
      break;
    case "add-student":
      title.textContent = "Yangi o'quvchi qo'shish";
      body.innerHTML = getStudentForm();
      break;
    case "add-class":
      title.textContent = "Yangi sinf qo'shish";
      body.innerHTML = getClassForm();
      break;
  }
}

function closeModal() {
  document.getElementById("modal").classList.remove("active");
}

function getTeacherForm() {
  return `
        <form id="teacher-form" onsubmit="saveTeacher(event)">
            <div class="form-row">
                <div class="form-group">
                    <label>Ism</label>
                    <input type="text" name="name" required>
                </div>
                <div class="form-group">
                    <label>Familiya</label>
                    <input type="text" name="surname" required>
                </div>
            </div>
            <div class="form-group">
                <label>Fan</label>
                <input type="text" name="subject" required>
            </div>
            <div class="form-group">
                <label>Telefon</label>
                <input type="tel" name="phone" required>
            </div>
            <button type="submit" class="btn-submit">
                <i class="fas fa-save"></i> Saqlash
            </button>
        </form>
    `;
}

function getStudentForm() {
  const data = getData();
  let options = data.classes
    .map((c) => `<option value="${c.id}">${c.name}</option>`)
    .join("");

  return `
        <form id="student-form" onsubmit="saveStudent(event)">
            <div class="form-row">
                <div class="form-group">
                    <label>Ism</label>
                    <input type="text" name="name" required>
                </div>
                <div class="form-group">
                    <label>Familiya</label>
                    <input type="text" name="surname" required>
                </div>
            </div>
            <div class="form-group">
                <label>Sinf</label>
                <select name="classId" required>
                    <option value="">Sinfni tanlang</option>
                    ${options}
                </select>
            </div>
            <div class="form-group">
                <label>Telefon</label>
                <input type="tel" name="phone" required>
            </div>
            <button type="submit" class="btn-submit">
                <i class="fas fa-save"></i> Saqlash
            </button>
        </form>
    `;
}

function getClassForm() {
  return `
        <form id="class-form" onsubmit="saveClass(event)">
            <div class="form-group">
                <label>Sinf nomi</label>
                <input type="text" name="name" placeholder="Masalan: 9-A" required>
            </div>
            <div class="form-group">
                <label>O'quvchilar soni</label>
                <input type="number" name="studentCount" required>
            </div>
            <button type="submit" class="btn-submit">
                <i class="fas fa-save"></i> Saqlash
            </button>
        </form>
    `;
}

function saveTeacher(e) {
  e.preventDefault();
  const form = e.target;
  const data = getData();

  const newTeacher = {
    id: data.teachers.length + 1,
    name: form.name.value,
    surname: form.surname.value,
    subject: form.subject.value,
    phone: form.phone.value,
    status: "active",
  };

  data.teachers.push(newTeacher);
  saveData(data);

  showToast("O'qituvchi muvaffaqiyatli qo'shildi!", "success");
  closeModal();
  loadAdminTeachersList();
  loadAdminDashboard();
}

function saveStudent(e) {
  e.preventDefault();
  const form = e.target;
  const data = getData();

  const newStudent = {
    id: data.students.length + 1,
    name: form.name.value,
    surname: form.surname.value,
    classId: parseInt(form.classId.value),
    phone: form.phone.value,
    status: "active",
  };

  data.students.push(newStudent);

  // Update class student count
  const classInfo = data.classes.find((c) => c.id === newStudent.classId);
  if (classInfo) {
    classInfo.studentCount++;
  }

  saveData(data);

  showToast("O'quvchi muvaffaqiyatli qo'shildi!", "success");
  closeModal();
  loadAdminStudentsList();
  loadAdminClassesList();
  loadAdminDashboard();
}

function saveClass(e) {
  e.preventDefault();
  const form = e.target;
  const data = getData();

  const newClass = {
    id: data.classes.length + 1,
    name: form.name.value,
    studentCount: parseInt(form.studentCount.value),
  };

  data.classes.push(newClass);
  saveData(data);

  showToast("Sinf muvaffaqiyatli qo'shildi!", "success");
  closeModal();
  loadAdminClassesList();
  loadAdminClassFilter();
  loadAdminDashboard();
}

// ========================================
// CRUD Operations
// ========================================

function viewTeacher(id) {
  const data = getData();
  const teacher = data.teachers.find((t) => t.id === id);
  if (teacher) {
    showToast(
      `${teacher.name} ${teacher.surname} - ${teacher.subject}`,
      "success",
    );
  }
}

function editTeacher(id) {
  showToast("Tahrirlash funksiyasi tez orada qo'shiladi", "success");
}

function deleteTeacher(id) {
  if (confirm("Haqiqatan ham bu o'qituvchini o'chirmoqchimisiz?")) {
    const data = getData();
    data.teachers = data.teachers.filter((t) => t.id !== id);
    saveData(data);
    showToast("O'qituvchi o'chirildi", "success");
    loadAdminTeachersList();
    loadAdminDashboard();
  }
}

function viewStudent(id) {
  const data = getData();
  const student = data.students.find((s) => s.id === id);
  if (student) {
    const classInfo = data.classes.find((c) => c.id === student.classId);
    showToast(
      `${student.name} ${student.surname} - ${classInfo ? classInfo.name : ""}`,
      "success",
    );
  }
}

function editStudent(id) {
  showToast("Tahrirlash funksiyasi tez orada qo'shiladi", "success");
}

function deleteStudent(id) {
  if (confirm("Haqiqatan ham bu o'quvchini o'chirmoqchimisiz?")) {
    const data = getData();
    const student = data.students.find((s) => s.id === id);

    data.students = data.students.filter((s) => s.id !== id);

    // Update class student count
    if (student) {
      const classInfo = data.classes.find((c) => c.id === student.classId);
      if (classInfo) {
        classInfo.studentCount--;
      }
    }

    saveData(data);
    showToast("O'quvchi o'chirildi", "success");
    loadAdminStudentsList();
    loadAdminClassesList();
    loadAdminDashboard();
  }
}

function viewStudentDiary(studentId) {
  const data = getData();
  const student = data.students.find((s) => s.id === studentId);

  if (student) {
    const modal = document.getElementById("modal");
    const title = document.getElementById("modal-title");
    const body = document.getElementById("modal-body");

    title.textContent = `${student.name} ${student.surname} - Kundalik`;

    const studentEntries = data.diaryEntries.filter(
      (e) => e.studentId === studentId,
    );

    if (studentEntries.length === 0) {
      body.innerHTML = `
                <p style="text-align: center; color: var(--gray);">Bu o'quvchi uchun kundalik yozuvlari yo'q</p>
                <form id="diary-form" onsubmit="saveDiaryEntry(event, ${studentId})">
                    <div class="form-group">
                        <label>Yozuv</label>
                        <textarea name="content" rows="4" required placeholder="Kundalik yozuvini yozing..."></textarea>
                    </div>
                    <div class="form-group">
                        <label>Uyga vazifa</label>
                        <input type="text" name="homework" placeholder="Uyga vazifa (ixtiyoriy)">
                    </div>
                    <div class="form-group">
                        <label>Eslatmalar</label>
                        <input type="text" name="notes" placeholder="Qo'shimcha eslatmalar (ixtiyoriy)">
                    </div>
                    <button type="submit" class="btn-submit">
                        <i class="fas fa-save"></i> Saqlash
                    </button>
                </form>
            `;
    } else {
      let entriesHtml = studentEntries
        .map(
          (entry) => `
                <div style="padding: 1rem; background: var(--bg-light); border-radius: 8px; margin-bottom: 1rem;">
                    <p style="margin-bottom: 0.5rem;">${entry.content}</p>
                    <small style="color: var(--gray);">${entry.date}</small>
                </div>
            `,
        )
        .join("");

      body.innerHTML = `
                ${entriesHtml}
                <hr style="margin: 1.5rem 0;">
                <h4 style="margin-bottom: 1rem;">Yangi yozuv qo'shish</h4>
                <form id="diary-form" onsubmit="saveDiaryEntry(event, ${studentId})">
                    <div class="form-group">
                        <label>Yozuv</label>
                        <textarea name="content" rows="4" required placeholder="Kundalik yozuvini yozing..."></textarea>
                    </div>
                    <div class="form-group">
                        <label>Uyga vazifa</label>
                        <input type="text" name="homework" placeholder="Uyga vazifa (ixtiyoriy)">
                    </div>
                    <div class="form-group">
                        <label>Eslatmalar</label>
                        <input type="text" name="notes" placeholder="Qo'shimcha eslatmalar (ixtiyoriy)">
                    </div>
                    <button type="submit" class="btn-submit">
                        <i class="fas fa-save"></i> Saqlash
                    </button>
                </form>
            `;
    }

    modal.classList.add("active");
  }
}

function saveDiaryEntry(e, studentId) {
  e.preventDefault();
  const form = e.target;
  const data = getData();

  const entry = {
    id: data.diaryEntries.length + 1,
    studentId: studentId,
    date: new Date().toISOString().split("T")[0],
    content: form.content.value,
    homework: form.homework.value,
    notes: form.notes.value,
  };

  data.diaryEntries.push(entry);
  saveData(data);

  showToast("Kundalik yozuvi saqlandi!", "success");
  closeModal();
  loadTeacherDiaryEntries();
  loadAdminDashboard();
}

function editClass(id) {
  showToast("Tahrirlash funksiyasi tez orada qo'shiladi", "success");
}

function deleteClass(id) {
  if (confirm("Haqiqatan ham bu sinfni o'chirmoqchimisiz?")) {
    const data = getData();
    data.classes = data.classes.filter((c) => c.id !== id);
    saveData(data);
    showToast("Sinf o'chirildi", "success");
    loadAdminClassesList();
    loadAdminClassFilter();
    loadAdminDashboard();
  }
}

// ========================================
// Toast Notifications
// ========================================

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");

  toast.className = `toast ${type}`;
  toastMessage.textContent = message;

  const icon = toast.querySelector("i");
  icon.className =
    type === "success" ? "fas fa-check-circle" : "fas fa-exclamation-circle";

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ========================================
// Rating System
// ========================================

let currentRating = 0;

function initRating() {
  const stars = document.querySelectorAll("#rating-stars i");
  const ratingText = document.getElementById("rating-text");

  // Load saved rating
  const savedRating = localStorage.getItem("appRating");
  if (savedRating) {
    currentRating = parseInt(savedRating);
    updateStars(currentRating);
    updateRatingText(currentRating);
  }

  stars.forEach((star) => {
    star.addEventListener("click", function () {
      const rating = parseInt(this.getAttribute("data-rating"));
      currentRating = rating;
      updateStars(rating);
      updateRatingText(rating);
      localStorage.setItem("appRating", rating);
      showToast("Reyting saqlandi!", "success");
    });

    star.addEventListener("mouseover", function () {
      const rating = parseInt(this.getAttribute("data-rating"));
      highlightStars(rating);
    });

    star.addEventListener("mouseout", function () {
      highlightStars(currentRating);
    });
  });
}

function updateStars(rating) {
  const stars = document.querySelectorAll("#rating-stars i");
  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.remove("far");
      star.classList.add("fas", "active");
    } else {
      star.classList.remove("fas", "active");
      star.classList.add("far");
    }
  });
}

function highlightStars(rating) {
  const stars = document.querySelectorAll("#rating-stars i");
  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.add("active");
    } else {
      star.classList.remove("active");
    }
  });
}

function updateRatingText(rating) {
  const ratingText = document.getElementById("rating-text");
  const texts = {
    0: "Baholanmagan",
    1: "Juda yomon",
    2: "Yomon",
    3: "O'rtacha",
    4: "Yaxshi",
    5: "Ajoyib!",
  };
  ratingText.textContent = texts[rating] || "Baholanmagan";
}

// ========================================
// Initialize
// ========================================

// Set default date for attendance
document.addEventListener("DOMContentLoaded", function () {
  const dateInput = document.getElementById("admin-attendance-date");
  if (dateInput) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }
});

// Close modal on overlay click
document.querySelector(".modal-overlay").addEventListener("click", closeModal);

// Keyboard shortcuts
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
  }
});
