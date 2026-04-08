// Storage Keys Configuration
const STORAGE_KEYS = {
    teachers: 'academy_teachers',
    students: 'academy_students',
    appointments: 'academy_appointments',
    fees: 'academy_fees',
    settings: 'academy_settings',
};

// Default Data
const defaultTeachers = [
    { id: 't1', name: 'Aisha Khan', subject: 'Mathematics', qualification: 'M.Sc Math', email: 'aisha.khan@example.com', phone: '555-0182', schedule: 'Mon-Fri 09:00-13:00' },
    { id: 't2', name: 'Ravi Patel', subject: 'Physics', qualification: 'Ph.D Physics', email: 'ravi.patel@example.com', phone: '555-0147', schedule: 'Tue-Thu 12:00-16:00' },
    { id: 't3', name: 'Leila Noor', subject: 'English', qualification: 'MA English', email: 'leila.noor@example.com', phone: '555-0199', schedule: 'Mon-Wed 10:00-14:00' },
    { id: 't4', name: 'Dr. Vikram Singh', subject: 'Chemistry', qualification: 'Ph.D Chemistry', email: 'vikram.singh@example.com', phone: '555-0156', schedule: 'Wed-Fri 14:00-18:00' },
    { id: 't5', name: 'Sarah Williams', subject: 'Biology', qualification: 'MSc Biology', email: 'sarah.williams@example.com', phone: '555-0173', schedule: 'Mon-Tue 15:00-17:00' },
    { id: 't6', name: 'Ahmad Hassan', subject: 'History', qualification: 'MA History', email: 'ahmad.hassan@example.com', phone: '555-0165', schedule: 'Thu-Fri 10:00-13:00' },
];

const defaultStudents = [
    { id: 's1', name: 'Rahul Sharma', group: 'Grade 10', guardian: 'Mrs. Sharma', contact: '555-0110' },
    { id: 's2', name: 'Mira Joshi', group: 'Grade 11', guardian: 'Mr. Joshi', contact: '555-0188' },
    { id: 's3', name: 'Arjun Kumar', group: 'Grade 10', guardian: 'Mr. Rajesh Kumar', contact: '555-0142' },
    { id: 's4', name: 'Priya Desai', group: 'Grade 12', guardian: 'Mrs. Anjali Desai', contact: '555-0167' },
    { id: 's5', name: 'Rohan Verma', group: 'Grade 9', guardian: 'Mr. Sandeep Verma', contact: '555-0191' },
    { id: 's6', name: 'Neha Singh', group: 'Grade 11', guardian: 'Mrs. Neelam Singh', contact: '555-0174' },
    { id: 's7', name: 'Aman Gupta', group: 'Grade 10', guardian: 'Mrs. Kavita Gupta', contact: '555-0185' },
];

const defaultAppointments = [
    { id: 'a1', studentId: 's1', teacherId: 't1', date: getRelativeDate(1), time: '10:00', fee: 45, status: 'Confirmed' },
    { id: 'a2', studentId: 's2', teacherId: 't2', date: getRelativeDate(2), time: '12:00', fee: 50, status: 'Confirmed' },
    { id: 'a3', studentId: 's3', teacherId: 't1', date: getRelativeDate(3), time: '11:00', fee: 45, status: 'Confirmed' },
    { id: 'a4', studentId: 's4', teacherId: 't3', date: getRelativeDate(4), time: '13:00', fee: 40, status: 'Confirmed' },
    { id: 'a5', studentId: 's5', teacherId: 't4', date: getRelativeDate(5), time: '15:00', fee: 50, status: 'Confirmed' },
    { id: 'a6', studentId: 's6', teacherId: 't5', date: getRelativeDate(6), time: '15:30', fee: 45, status: 'Confirmed' },
    { id: 'a7', studentId: 's1', teacherId: 't2', date: getRelativeDate(7), time: '14:00', fee: 50, status: 'Confirmed' },
    { id: 'a8', studentId: 's7', teacherId: 't6', date: getRelativeDate(8), time: '10:30', fee: 40, status: 'Confirmed' },
    { id: 'a9', studentId: 's2', teacherId: 't4', date: getRelativeDate(9), time: '16:00', fee: 50, status: 'Confirmed' },
    { id: 'a10', studentId: 's3', teacherId: 't5', date: getRelativeDate(10), time: '16:00', fee: 45, status: 'Confirmed' },
];

const defaultFees = [
    { id: 'f1', studentId: 's1', amount: 180, month: 'April', year: 2026, paid: true, target: 200 },
    { id: 'f2', studentId: 's2', amount: 150, month: 'April', year: 2026, paid: false, target: 150 },
    { id: 'f3', studentId: 's3', amount: 200, month: 'April', year: 2026, paid: true, target: 200 },
    { id: 'f4', studentId: 's4', amount: 175, month: 'April', year: 2026, paid: true, target: 200 },
    { id: 'f5', studentId: 's5', amount: 120, month: 'April', year: 2026, paid: false, target: 180 },
    { id: 'f6', studentId: 's6', amount: 200, month: 'April', year: 2026, paid: true, target: 200 },
    { id: 'f7', studentId: 's7', amount: 150, month: 'April', year: 2026, paid: false, target: 200 },
    { id: 'f8', studentId: 's1', amount: 180, month: 'March', year: 2026, paid: true, target: 200 },
    { id: 'f9', studentId: 's2', amount: 150, month: 'March', year: 2026, paid: true, target: 150 },
    { id: 'f10', studentId: 's3', amount: 200, month: 'March', year: 2026, paid: true, target: 200 },
    { id: 'f11', studentId: 's4', amount: 200, month: 'March', year: 2026, paid: true, target: 200 },
    { id: 'f12', studentId: 's5', amount: 180, month: 'March', year: 2026, paid: true, target: 180 },
];

const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

// Global State
let teachers = [];
let students = [];
let appointments = [];
let fees = [];
let settings = { darkMode: true };

// DOM Elements
let pages, navButtons, statusSummary, themeToggle, modalBackdrop, modalTitle, modalSubtitle, modalBody, closeModal;
let letterPreview, letterAppointment, letterDate, generateLetter, exportPdf;
let openBooking, openTeacher, openStudent, openFee;

// Utility Functions
function getRelativeDate(daysAhead) {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    return date.toISOString().slice(0, 10);
}

function loadStorage(key, fallback) {
    const raw = localStorage.getItem(key);
    try {
        return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
        return fallback;
    }
}

function saveStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function notify(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `rounded-2xl border px-4 py-3 text-sm shadow-lg transition ${type === 'success' ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-200'}`;
    toast.textContent = message;
    document.getElementById('toast-container').appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

function applyDarkMode() {
    if (settings.darkMode) {
        document.documentElement.classList.add('dark');
        themeToggle.textContent = 'Light Mode';
    } else {
        document.documentElement.classList.remove('dark');
        themeToggle.textContent = 'Dark Mode';
    }
    saveStorage(STORAGE_KEYS.settings, settings);
}

function showPage(pageId) {
    pages.forEach((page) => page.classList.toggle('hidden', page.id !== pageId));
    navButtons.forEach((btn) => {
        const active = btn.dataset.page === pageId;
        btn.classList.toggle('bg-slate-100', active);
        btn.classList.toggle('dark:bg-slate-800', active);
    });
}

function openModal(title, subtitle, content) {
    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle;
    modalBody.innerHTML = '';
    modalBody.appendChild(content);
    modalBackdrop.classList.remove('hidden');
}

function closeModalDialog() {
    modalBackdrop.classList.add('hidden');
}

// Rendering Functions
function renderDashboard() {
    document.getElementById('summaryAppointments').textContent = appointments.length;
    document.getElementById('summaryTeachers').textContent = teachers.length;
    document.getElementById('summaryStudents').textContent = students.length;
    const revenue = fees.filter((fee) => fee.paid).reduce((sum, fee) => sum + fee.amount, 0);
    document.getElementById('summaryRevenue').textContent = `$${revenue}`;

    const bookedCount = appointments.length;
    const availableCount = Math.max(0, teachers.length * timeSlots.length - bookedCount);
    document.getElementById('statusAvailable').textContent = availableCount;
    document.getElementById('statusBooked').textContent = bookedCount;
    document.getElementById('statusLetters').textContent = appointments.length;

    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyFees = labels.map((_, idx) => fees.filter((fee) => new Date(`${fee.month} 1, ${fee.year}`).getMonth() === idx && fee.paid).reduce((sum, fee) => sum + fee.amount, 0));
    const monthlyBookings = labels.map((_, idx) => appointments.filter((apt) => new Date(apt.date).getMonth() === idx).length);

    if (window.dashboardChart) {
        window.dashboardChart.data.datasets[0].data = monthlyFees;
        window.dashboardChart.data.datasets[1].data = monthlyBookings;
        window.dashboardChart.update();
    } else {
        const ctx = document.getElementById('dashboardChart');
        window.dashboardChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels,
                datasets: [
                    { label: 'Fees Collected', data: monthlyFees, borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.16)', tension: 0.3, fill: true },
                    { label: 'Bookings', data: monthlyBookings, borderColor: '#14b8a6', backgroundColor: 'rgba(20,184,166,0.18)', tension: 0.3, fill: true },
                ],
            },
            options: { responsive: true, plugins: { legend: { labels: { color: settings.darkMode ? '#e2e8f0' : '#0f172a' } } }, scales: { x: { ticks: { color: settings.darkMode ? '#cbd5e1' : '#475569' } }, y: { ticks: { color: settings.darkMode ? '#cbd5e1' : '#475569' } } } },
        });
    }
}

function renderTeachers() {
    const tbody = document.getElementById('teachersTable');
    tbody.innerHTML = '';
    teachers.forEach((teacher) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-4 py-4">${teacher.name}</td>
            <td class="px-4 py-4">${teacher.subject}</td>
            <td class="px-4 py-4">${teacher.qualification}</td>
            <td class="px-4 py-4">${teacher.schedule}</td>
            <td class="px-4 py-4 space-x-2">
                <button data-action="edit" data-id="${teacher.id}" class="rounded-2xl bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-200">Edit</button>
                <button data-action="remove" data-id="${teacher.id}" class="rounded-2xl bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-200">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function renderStudents() {
    const tbody = document.getElementById('studentsTable');
    tbody.innerHTML = '';
    students.forEach((student) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-4 py-4">${student.name}</td>
            <td class="px-4 py-4">${student.group}</td>
            <td class="px-4 py-4">${student.guardian}</td>
            <td class="px-4 py-4">${student.contact}</td>
            <td class="px-4 py-4 space-x-2">
                <button data-action="edit" data-id="${student.id}" class="rounded-2xl bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-200">Edit</button>
                <button data-action="remove" data-id="${student.id}" class="rounded-2xl bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-200">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function renderFees() {
    const tbody = document.getElementById('feesTable');
    tbody.innerHTML = '';
    fees.forEach((fee) => {
        const student = students.find((s) => s.id === fee.studentId);
        const statusClass = fee.paid ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-4 py-4">${student ? student.name : 'Unknown'}</td>
            <td class="px-4 py-4">$${fee.amount}</td>
            <td class="px-4 py-4">${fee.month} ${fee.year}</td>
            <td class="px-4 py-4"><span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass}">${fee.paid ? 'Paid' : 'Pending'}</span></td>
            <td class="px-4 py-4 space-x-2">
                <button data-action="toggle" data-id="${fee.id}" class="rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">Toggle</button>
                <button data-action="remove" data-id="${fee.id}" class="rounded-2xl bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-200">Delete</button>
            </td>
        `;
        tbody.appendChild(row);
    });
    renderFeeChart();
}

function renderAppointments() {
    const tbody = document.getElementById('appointmentsTable');
    tbody.innerHTML = '';
    appointments.sort((a, b) => new Date(a.date) - new Date(b.date) || a.time.localeCompare(b.time));
    appointments.forEach((apt) => {
        const student = students.find((s) => s.id === apt.studentId) || { name: 'Unknown' };
        const teacher = teachers.find((t) => t.id === apt.teacherId) || { name: 'Unknown' };
        const statusClass = apt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-4 py-4">${student.name}</td>
            <td class="px-4 py-4">${teacher.name}</td>
            <td class="px-4 py-4">${apt.date}</td>
            <td class="px-4 py-4">${apt.time}</td>
            <td class="px-4 py-4"><span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass}">${apt.status}</span></td>
        `;
        tbody.appendChild(row);
    });
    const summary = document.getElementById('appointmentSummary');
    summary.innerHTML = '';
    const nextThree = appointments.slice(0, 3);
    nextThree.forEach((apt) => {
        const student = students.find((s) => s.id === apt.studentId) || { name: 'Unknown' };
        const teacher = teachers.find((t) => t.id === apt.teacherId) || { name: 'Unknown' };
        const item = document.createElement('div');
        item.className = 'rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900';
        item.innerHTML = `<p class="font-semibold">${student.name} with ${teacher.name}</p><p class="text-sm text-slate-500 dark:text-slate-400">${apt.date} • ${apt.time}</p>`;
        summary.appendChild(item);
    });
    renderSlotOverview();
}

function renderSlotOverview() {
    const overview = document.getElementById('slotOverview');
    overview.innerHTML = '';
    const today = new Date().toISOString().slice(0, 10);
    const bookedTimes = appointments.filter((apt) => apt.date === today).map((apt) => apt.time);
    timeSlots.forEach((slot) => {
        const isBooked = bookedTimes.includes(slot);
        const label = document.createElement('div');
        label.className = `flex items-center justify-between rounded-2xl px-4 py-3 ${isBooked ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200'}`;
        label.innerHTML = `<span>${slot}</span><span>${isBooked ? 'Booked' : 'Available'}</span>`;
        overview.appendChild(label);
    });
}

function renderLetterOptions() {
    letterAppointment.innerHTML = '';
    appointments.forEach((apt) => {
        const student = students.find((s) => s.id === apt.studentId) || { name: 'Unknown' };
        const teacher = teachers.find((t) => t.id === apt.teacherId) || { name: 'Unknown' };
        const option = document.createElement('option');
        option.value = apt.id;
        option.textContent = `${student.name} / ${teacher.name} • ${apt.date} ${apt.time}`;
        letterAppointment.appendChild(option);
    });
    if (!appointments.length) {
        const option = document.createElement('option');
        option.textContent = 'No appointments available';
        letterAppointment.appendChild(option);
    }
    letterDate.value = new Date().toISOString().slice(0, 10);
    generateLetterPreview();
}

function renderFeeChart() {
    const ctx = document.getElementById('feesChart');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const paid = months.map((_, idx) => fees.filter((fee) => fee.paid && new Date(`${fee.month} 1, ${fee.year}`).getMonth() === idx).reduce((sum, fee) => sum + fee.amount, 0));
    const target = months.map(() => fees.reduce((sum, fee) => sum + (fee.target || 0), 0) / (fees.length || 1));
    if (window.feesChart) {
        window.feesChart.data.datasets[0].data = paid;
        window.feesChart.data.datasets[1].data = target;
        window.feesChart.update();
    } else {
        window.feesChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [
                    { label: 'Collected', data: paid, backgroundColor: '#6366f1' },
                    { label: 'Target', data: target, backgroundColor: '#f59e0b' },
                ],
            },
            options: { responsive: true, plugins: { legend: { labels: { color: settings.darkMode ? '#e2e8f0' : '#0f172a' } } }, scales: { x: { ticks: { color: settings.darkMode ? '#cbd5e1' : '#475569' } }, y: { ticks: { color: settings.darkMode ? '#cbd5e1' : '#475569' } } } },
        });
    }
}

function generateLetterPreview() {
    const selectedId = letterAppointment.value;
    const appointment = appointments.find((apt) => apt.id === selectedId) || appointments[0];
    if (!appointment) {
        letterPreview.innerHTML = '<p class="text-slate-500 dark:text-slate-400">Select an appointment to preview the letter.</p>';
        return;
    }
    const student = students.find((s) => s.id === appointment.studentId) || { name: 'Unknown', group: '-', guardian: '-', contact: '-' };
    const teacher = teachers.find((t) => t.id === appointment.teacherId) || { name: 'Unknown', subject: '-', qualification: '-' };
    const letterDateValue = letterDate.value || new Date().toISOString().slice(0, 10);
    letterPreview.innerHTML = `
        <div class="space-y-4">
            <div>
                <p class="text-sm text-slate-500 dark:text-slate-400">Date: ${letterDateValue}</p>
                <h3 class="text-xl font-semibold">Appointment Confirmation</h3>
            </div>
            <p>Dear ${student.guardian},</p>
            <p>We are pleased to confirm an appointment for <strong>${student.name}</strong> with <strong>${teacher.name}</strong> (${teacher.subject}). Please find the session details below:</p>
            <ul class="space-y-2">
                <li><strong>Student:</strong> ${student.name}</li>
                <li><strong>Teacher:</strong> ${teacher.name}</li>
                <li><strong>Subject:</strong> ${teacher.subject}</li>
                <li><strong>Date:</strong> ${appointment.date}</li>
                <li><strong>Time:</strong> ${appointment.time}</li>
                <li><strong>Fees:</strong> $${appointment.fee}</li>
            </ul>
            <p>The teacher holds ${teacher.qualification} and follows schedule: ${teacher.schedule}. Please ensure a timely arrival at least 10 minutes before the scheduled slot.</p>
            <p class="font-semibold">Thank you for choosing our academy.</p>
            <p class="text-sm text-slate-500 dark:text-slate-400">Academy Appointment & Management System</p>
        </div>
    `;
}

function exportLetterPdf() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const text = letterPreview.innerText.split('\n').filter((line) => line.trim());
    let y = 40;
    doc.setFontSize(12);
    text.forEach((line) => {
        doc.text(line, 40, y);
        y += 18;
        if (y > 780) {
            doc.addPage();
            y = 40;
        }
    });
    doc.save('Appointment-Letter.pdf');
    notify('PDF exported successfully.');
}

function saveAll() {
    saveStorage(STORAGE_KEYS.teachers, teachers);
    saveStorage(STORAGE_KEYS.students, students);
    saveStorage(STORAGE_KEYS.appointments, appointments);
    saveStorage(STORAGE_KEYS.fees, fees);
    saveStorage(STORAGE_KEYS.settings, settings);
}

// Modal Functions
function addTeacherModal(teacher = null) {
    const form = document.createElement('form');
    form.className = 'space-y-4';
    form.innerHTML = `
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Name <input name="name" value="${teacher ? teacher.name : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Subject <input name="subject" value="${teacher ? teacher.subject : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Qualification <input name="qualification" value="${teacher ? teacher.qualification : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Schedule <input name="schedule" value="${teacher ? teacher.schedule : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Email <input type="email" name="email" value="${teacher ? teacher.email : ''}" class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Phone <input name="phone" value="${teacher ? teacher.phone : ''}" class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
        </div>
        <div class="flex justify-end gap-3">
            <button type="button" id="cancelTeacher" class="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900">Cancel</button>
            <button type="submit" class="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">${teacher ? 'Save Changes' : 'Add Teacher'}</button>
        </div>
    `;
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const newTeacher = {
            id: teacher ? teacher.id : `t${Date.now()}`,
            name: data.get('name'),
            subject: data.get('subject'),
            qualification: data.get('qualification'),
            schedule: data.get('schedule'),
            email: data.get('email'),
            phone: data.get('phone'),
        };
        if (teacher) {
            teachers = teachers.map((item) => (item.id === teacher.id ? newTeacher : item));
            notify('Teacher updated successfully.');
        } else {
            teachers.push(newTeacher);
            notify('Teacher added successfully.');
        }
        saveAll();
        renderTeachers();
        renderDashboard();
        renderLetterOptions();
        closeModalDialog();
    });
    openModal(teacher ? 'Edit Teacher' : 'Add Teacher', 'Complete all fields and save the teacher profile.', form);
    document.getElementById('cancelTeacher').addEventListener('click', closeModalDialog);
}

function addStudentModal(student = null) {
    const form = document.createElement('form');
    form.className = 'space-y-4';
    form.innerHTML = `
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Name <input name="name" value="${student ? student.name : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Class / Group <input name="group" value="${student ? student.group : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Guardian <input name="guardian" value="${student ? student.guardian : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Contact <input name="contact" value="${student ? student.contact : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
        </div>
        <div class="flex justify-end gap-3">
            <button type="button" id="cancelStudent" class="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900">Cancel</button>
            <button type="submit" class="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">${student ? 'Save Changes' : 'Add Student'}</button>
        </div>
    `;
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const newStudent = {
            id: student ? student.id : `s${Date.now()}`,
            name: data.get('name'),
            group: data.get('group'),
            guardian: data.get('guardian'),
            contact: data.get('contact'),
        };
        if (student) {
            students = students.map((item) => (item.id === student.id ? newStudent : item));
            notify('Student updated successfully.');
        } else {
            students.push(newStudent);
            notify('Student added successfully.');
        }
        saveAll();
        renderStudents();
        renderDashboard();
        renderLetterOptions();
        closeModalDialog();
    });
    openModal(student ? 'Edit Student' : 'Add Student', 'Complete the student profile and save.', form);
    document.getElementById('cancelStudent').addEventListener('click', closeModalDialog);
}

function addFeeModal(fee = null) {
    const form = document.createElement('form');
    form.className = 'space-y-4';
    const studentOptions = students.map((student) => `<option value="${student.id}" ${fee && fee.studentId === student.id ? 'selected' : ''}>${student.name}</option>`).join('');
    form.innerHTML = `
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Student <select name="studentId" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">${studentOptions}</select>
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Amount <input type="number" min="0" name="amount" value="${fee ? fee.amount : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Month <input name="month" value="${fee ? fee.month : ''}" required placeholder="April" class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Year <input type="number" min="2024" name="year" value="${fee ? fee.year : new Date().getFullYear()}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Target <input type="number" min="0" name="target" value="${fee ? fee.target : ''}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Paid <select name="paid" class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"><option value="true" ${fee && fee.paid ? 'selected' : ''}>Yes</option><option value="false" ${fee && !fee.paid ? 'selected' : ''}>No</option></select>
            </label>
        </div>
        <div class="flex justify-end gap-3">
            <button type="button" id="cancelFee" class="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900">Cancel</button>
            <button type="submit" class="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">${fee ? 'Save Fee' : 'Add Record'}</button>
        </div>
    `;
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const feeData = {
            id: fee ? fee.id : `f${Date.now()}`,
            studentId: data.get('studentId'),
            amount: Number(data.get('amount')),
            month: data.get('month'),
            year: Number(data.get('year')),
            paid: data.get('paid') === 'true',
            target: Number(data.get('target')),
        };
        if (fee) {
            fees = fees.map((item) => (item.id === fee.id ? feeData : item));
            notify('Fee updated successfully.');
        } else {
            fees.push(feeData);
            notify('Fee record added successfully.');
        }
        saveAll();
        renderFees();
        renderDashboard();
        closeModalDialog();
    });
    openModal(fee ? 'Edit Fee Record' : 'New Fee Record', 'Track payment targets and collection status.', form);
    document.getElementById('cancelFee').addEventListener('click', closeModalDialog);
}

function addAppointmentModal() {
    const form = document.createElement('form');
    form.className = 'space-y-4';
    const studentOptions = students.map((student) => `<option value="${student.id}">${student.name}</option>`).join('');
    const teacherOptions = teachers.map((teacher) => `<option value="${teacher.id}">${teacher.name} - ${teacher.subject}</option>`).join('');
    form.innerHTML = `
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Student <select name="studentId" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">${studentOptions}</select>
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Teacher <select id="appointmentTeacher" name="teacherId" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">${teacherOptions}</select>
            </label>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Date <input id="appointmentDate" type="date" name="date" value="${new Date().toISOString().slice(0, 10)}" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Time <select id="appointmentTime" name="time" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">${timeSlots.map((slot) => `<option value="${slot}">${slot}</option>`).join('')}</select>
            </label>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-200">
                Fee <input type="number" min="1" name="fee" value="50" required class="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" />
            </label>
            <div class="flex flex-col justify-between">
                <p class="text-sm font-medium text-slate-700 dark:text-slate-200">Time slot status</p>
                <p id="timeStatus" class="mt-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">Choose date and time to validate.</p>
            </div>
        </div>
        <div class="flex justify-end gap-3">
            <button type="button" id="cancelAppointment" class="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900">Cancel</button>
            <button type="submit" class="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">Book Appointment</button>
        </div>
    `;
    const teacherSelect = form.querySelector('#appointmentTeacher');
    const dateInput = form.querySelector('#appointmentDate');
    const timeSelect = form.querySelector('#appointmentTime');
    const statusText = form.querySelector('#timeStatus');

    function updateTimeStatus() {
        const teacherId = teacherSelect.value;
        const date = dateInput.value;
        const time = timeSelect.value;
        const studentId = form.querySelector('[name="studentId"]').value;
        const conflict = appointments.some((apt) => (apt.teacherId === teacherId || apt.studentId === studentId) && apt.date === date && apt.time === time);
        statusText.textContent = conflict ? 'Conflict detected: slot already booked' : 'Slot is available';
        statusText.className = `mt-2 rounded-2xl px-4 py-3 text-sm ${conflict ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200'}`;
    }
    teacherSelect.addEventListener('change', updateTimeStatus);
    dateInput.addEventListener('change', updateTimeStatus);
    timeSelect.addEventListener('change', updateTimeStatus);
    form.querySelector('[name="studentId"]').addEventListener('change', updateTimeStatus);
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const studentId = data.get('studentId');
        const teacherId = data.get('teacherId');
        const date = data.get('date');
        const time = data.get('time');
        const feeAmount = Number(data.get('fee'));
        const duplicate = appointments.some((apt) => (apt.teacherId === teacherId || apt.studentId === studentId) && apt.date === date && apt.time === time);
        if (duplicate) {
            notify('Cannot book a duplicate appointment for selected slot.', 'error');
            return;
        }
        appointments.push({ id: `a${Date.now()}`, studentId, teacherId, date, time, fee: feeAmount, status: 'Confirmed' });
        saveAll();
        renderAppointments();
        renderDashboard();
        renderLetterOptions();
        notify('Appointment booked successfully.');
        closeModalDialog();
    });
    openModal('Book Appointment', 'Select a student, teacher, date and time.', form);
    document.getElementById('cancelAppointment').addEventListener('click', closeModalDialog);
    updateTimeStatus();
}

// Event Binding
function bindTableActions() {
    document.getElementById('teachersTable').addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        const id = button.dataset.id;
        if (button.dataset.action === 'edit') {
            const teacher = teachers.find((item) => item.id === id);
            addTeacherModal(teacher);
        } else if (button.dataset.action === 'remove') {
            teachers = teachers.filter((item) => item.id !== id);
            appointments = appointments.filter((apt) => apt.teacherId !== id);
            saveAll();
            renderTeachers();
            renderAppointments();
            renderDashboard();
            renderLetterOptions();
            notify('Teacher removed and related appointments cleared.');
        }
    });

    document.getElementById('studentsTable').addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        const id = button.dataset.id;
        if (button.dataset.action === 'edit') {
            const student = students.find((item) => item.id === id);
            addStudentModal(student);
        } else if (button.dataset.action === 'remove') {
            students = students.filter((item) => item.id !== id);
            appointments = appointments.filter((apt) => apt.studentId !== id);
            fees = fees.filter((fee) => fee.studentId !== id);
            saveAll();
            renderStudents();
            renderAppointments();
            renderFees();
            renderDashboard();
            renderLetterOptions();
            notify('Student removed along with related appointments and fees.');
        }
    });

    document.getElementById('feesTable').addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        const id = button.dataset.id;
        if (button.dataset.action === 'toggle') {
            fees = fees.map((fee) => fee.id === id ? { ...fee, paid: !fee.paid } : fee);
            saveAll();
            renderFees();
            renderDashboard();
            notify('Fee payment status updated.');
        } else if (button.dataset.action === 'remove') {
            fees = fees.filter((fee) => fee.id !== id);
            saveAll();
            renderFees();
            renderDashboard();
            notify('Fee record deleted.');
        }
    });
}

// Render Revenue page with INR conversion
function renderRevenue() {
    const totalRevenue = fees.filter(fee => fee.paid).reduce((sum, fee) => sum + fee.amount, 0);
    const totalRevenueINR = Math.round(totalRevenue * 82); // USD to INR conversion
    const thisMonthRevenue = fees.filter(fee => fee.paid && fee.month === 'April' && fee.year === 2026).reduce((sum, fee) => sum + fee.amount, 0);
    const thisMonthRevenueINR = Math.round(thisMonthRevenue * 82);
    const avgFee = fees.length > 0 ? Math.round(fees.reduce((sum, fee) => sum + fee.amount, 0) / fees.length * 82) : 0;
    const pendingRevenue = fees.filter(fee => !fee.paid).reduce((sum, fee) => sum + fee.amount, 0);
    const pendingRevenueINR = Math.round(pendingRevenue * 82);
    
    document.getElementById('totalRevenue').textContent = totalRevenueINR.toLocaleString();
    document.getElementById('thisMonthRevenue').textContent = thisMonthRevenueINR.toLocaleString();
    document.getElementById('avgFee').textContent = avgFee.toLocaleString();
    document.getElementById('pendingRevenue').textContent = pendingRevenueINR.toLocaleString();
    
    // Revenue chart
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyRevenue = months.map((_, idx) => {
        const total = fees.filter(fee => fee.paid && new Date(`${fee.month} 1, ${fee.year}`).getMonth() === idx).reduce((sum, fee) => sum + fee.amount, 0);
        return Math.round(total * 82);
    });
    
    const ctx = document.getElementById('revenuChart');
    if (window.revenueChart) {
        window.revenueChart.data.datasets[0].data = monthlyRevenue;
        window.revenueChart.update();
    } else {
        window.revenueChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Revenue (₹)',
                    data: monthlyRevenue,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { labels: { color: settings.darkMode ? '#e2e8f0' : '#0f172a' } }
                },
                scales: {
                    y: { ticks: { color: settings.darkMode ? '#cbd5e1' : '#475569' }, beginAtZero: true },
                    x: { ticks: { color: settings.darkMode ? '#cbd5e1' : '#475569' } }
                }
            }
        });
    }
    
    // Top revenue students
    const topStudents = document.getElementById('topStudentsRevenue');
    topStudents.innerHTML = '';
    const studentRevenue = {};
    fees.filter(fee => fee.paid).forEach(fee => {
        if (!studentRevenue[fee.studentId]) studentRevenue[fee.studentId] = 0;
        studentRevenue[fee.studentId] += fee.amount * 82;
    });
    
    Object.entries(studentRevenue)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .forEach(([studentId, revenue]) => {
            const student = students.find(s => s.id === studentId);
            const item = document.createElement('div');
            item.className = 'flex items-center justify-between rounded-2xl bg-white p-3 dark:bg-slate-900';
            item.innerHTML = `
                <div>
                    <p class="font-semibold">${student.name}</p>
                    <p class="text-xs text-slate-500 dark:text-slate-400">${student.group}</p>
                </div>
                <p class="font-semibold text-green-600 dark:text-green-400">₹${Math.round(revenue).toLocaleString()}</p>
            `;
            topStudents.appendChild(item);
        });
}

// Render Monthly Fee page
function renderMonthlyFee() {
    const aprilFees = fees.filter(fee => fee.month === 'April' && fee.year === 2026);
    const collectedFees = aprilFees.filter(fee => fee.paid).reduce((sum, fee) => sum + fee.amount, 0);
    const targetFees = aprilFees.reduce((sum, fee) => sum + fee.target, 0);
    const collectionRate = targetFees > 0 ? Math.round((collectedFees / targetFees) * 100) : 0;
    const pendingPayments = aprilFees.filter(fee => !fee.paid).length;
    const targetVsActual = targetFees > 0 ? Math.round((collectedFees / targetFees) * 100) : 0;
    
    document.getElementById('collectionRate').textContent = collectionRate;
    document.getElementById('pendingPayments').textContent = pendingPayments;
    document.getElementById('targetVsActual').textContent = targetVsActual;
    
    // Monthly Fee Table
    const tbody = document.getElementById('monthlyFeeTable');
    tbody.innerHTML = '';
    aprilFees.forEach(fee => {
        const student = students.find(s => s.id === fee.studentId);
        const statusClass = fee.paid ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-200';
        const collectionPct = fee.amount > 0 ? Math.round((fee.amount / fee.target) * 100) : 0;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-4 py-4">${student.name}</td>
            <td class="px-4 py-4">$${fee.target}</td>
            <td class="px-4 py-4">$${fee.amount}</td>
            <td class="px-4 py-4"><span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass}">${fee.paid ? '✓ Paid' : '⏳ Pending'}</span></td>
            <td class="px-4 py-4"><span class="inline-flex items-center justify-center rounded-full h-8 w-8 ${collectionPct >= 100 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40'}">${collectionPct}%</span></td>
        `;
        tbody.appendChild(row);
    });
}

// Render Appointment Trends page
function renderAppointmentTrends() {
    const totalBookings = appointments.length;
    const thisMonthBookings = appointments.filter(apt => new Date(apt.date).getMonth() === 3).length; // April = month 3
    const avgPerDay = Math.round(totalBookings / 30); // assuming 30 day month
    
    document.getElementById('trendTotalBookings').textContent = totalBookings;
    document.getElementById('trendThisMonth').textContent = thisMonthBookings;
    document.getElementById('trendAvgPerDay').textContent = avgPerDay;
    
    // Appointment trends chart (last 12 months)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyAppointments = months.map((_, idx) => appointments.filter(apt => new Date(apt.date).getMonth() === idx).length);
    
    const ctx = document.getElementById('trendChart');
    if (window.trendChart) {
        window.trendChart.data.datasets[0].data = monthlyAppointments;
        window.trendChart.update();
    } else {
        window.trendChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: months,
                datasets: [{
                    label: 'Appointments',
                    data: monthlyAppointments,
                    backgroundColor: '#a78bfa',
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { labels: { color: settings.darkMode ? '#e2e8f0' : '#0f172a' } }
                },
                scales: {
                    y: { ticks: { color: settings.darkMode ? '#cbd5e1' : '#475569' }, beginAtZero: true },
                    x: { ticks: { color: settings.darkMode ? '#cbd5e1' : '#475569' } }
                }
            }
        });
    }
    
    // Most booked teachers
    const mostBooked = document.getElementById('mostBookedTeachers');
    mostBooked.innerHTML = '';
    const teacherBookings = {};
    appointments.forEach(apt => {
        if (!teacherBookings[apt.teacherId]) teacherBookings[apt.teacherId] = 0;
        teacherBookings[apt.teacherId]++;
    });
    
    Object.entries(teacherBookings)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .forEach(([teacherId, count]) => {
            const teacher = teachers.find(t => t.id === teacherId);
            const item = document.createElement('div');
            item.className = 'flex items-center justify-between rounded-2xl bg-white p-3 dark:bg-slate-900';
            item.innerHTML = `
                <div>
                    <p class="font-semibold">${teacher.name}</p>
                    <p class="text-xs text-slate-500 dark:text-slate-400">${teacher.subject}</p>
                </div>
                <p class="font-semibold text-blue-600 dark:text-blue-400">${count} bookings</p>
            `;
            mostBooked.appendChild(item);
        });
}

// Button hover text effect
function addButtonHoverEffect() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        const bgColor = window.getComputedStyle(button).backgroundColor;
        const originalColor = window.getComputedStyle(button).color;
        
        // Check if button has white/light background
        const isWhiteButton = bgColor.includes('rgb(255, 255, 255)') || 
                             button.classList.toString().includes('bg-white') ||
                             button.textContent.trim() === 'Add teacher' ||
                             button.textContent.trim() === 'Track fees' ||
                             button.textContent.trim() === 'Edit' ||
                             button.textContent.trim() === 'Delete' ||
                             button.textContent.trim() === 'Toggle';
        
        button.addEventListener('mouseenter', function() {
            this.style.color = isWhiteButton ? '#1e293b' : 'white'; // slate-900 for white buttons, white for colored
        });
        button.addEventListener('mouseleave', function() {
            this.style.color = originalColor;
        });
    });
}

// Initialization
function init() {
    // Cache DOM elements
    pages = document.querySelectorAll('.page-section');
    navButtons = document.querySelectorAll('.nav-btn');
    statusSummary = document.getElementById('status-summary');
    themeToggle = document.getElementById('theme-toggle');
    modalBackdrop = document.getElementById('modalBackdrop');
    modalTitle = document.getElementById('modalTitle');
    modalSubtitle = document.getElementById('modalSubtitle');
    modalBody = document.getElementById('modalBody');
    closeModal = document.getElementById('closeModal');
    letterPreview = document.getElementById('letterPreview');
    letterAppointment = document.getElementById('letterAppointment');
    letterDate = document.getElementById('letterDate');
    generateLetter = document.getElementById('generateLetter');
    exportPdf = document.getElementById('exportPdf');
    openBooking = document.getElementById('openBooking');
    openTeacher = document.getElementById('openTeacher');
    openStudent = document.getElementById('openStudent');
    openFee = document.getElementById('openFee');

    // Load data from storage
    teachers = loadStorage(STORAGE_KEYS.teachers, defaultTeachers);
    students = loadStorage(STORAGE_KEYS.students, defaultStudents);
    appointments = loadStorage(STORAGE_KEYS.appointments, defaultAppointments);
    fees = loadStorage(STORAGE_KEYS.fees, defaultFees);
    settings = loadStorage(STORAGE_KEYS.settings, settings);

    // Initialize UI
    applyDarkMode();
    showPage('dashboard');
    renderDashboard();
    renderTeachers();
    renderStudents();
    renderFees();
    renderAppointments();
    renderLetterOptions();
    renderRevenue();
    renderMonthlyFee();
    renderAppointmentTrends();
    bindTableActions();
    addButtonHoverEffect();

    // Event listeners
    navButtons.forEach((button) => {
        button.addEventListener('click', () => showPage(button.dataset.page));
    });

    // Quick Actions buttons
    const quickBookAppointment = document.getElementById('quickBookAppointment');
    const quickAddTeacher = document.getElementById('quickAddTeacher');
    const quickTrackFees = document.getElementById('quickTrackFees');
    
    if (quickBookAppointment) quickBookAppointment.addEventListener('click', () => showPage('appointments'));
    if (quickAddTeacher) quickAddTeacher.addEventListener('click', () => showPage('teachers'));
    if (quickTrackFees) quickTrackFees.addEventListener('click', () => showPage('fees'));

    themeToggle.addEventListener('click', () => {
        settings.darkMode = !settings.darkMode;
        applyDarkMode();
        renderDashboard();
        renderFeeChart();
        renderRevenue();
        renderMonthlyFee();
        renderAppointmentTrends();
    });

    closeModal.addEventListener('click', closeModalDialog);

    modalBackdrop.addEventListener('click', (event) => {
        if (event.target === modalBackdrop) closeModalDialog();
    });

    generateLetter.addEventListener('click', generateLetterPreview);
    exportPdf.addEventListener('click', exportLetterPdf);
    openBooking.addEventListener('click', addAppointmentModal);
    openTeacher.addEventListener('click', () => addTeacherModal(null));
    openStudent.addEventListener('click', () => addStudentModal(null));
    openFee.addEventListener('click', () => addFeeModal(null));
    letterAppointment.addEventListener('change', generateLetterPreview);
    letterDate.addEventListener('change', generateLetterPreview);
}

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
