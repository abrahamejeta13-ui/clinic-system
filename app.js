/* =============================================
   CLINIC CARE — APP.JS
   Vanilla JS · localStorage · No dependencies
============================================= */

'use strict';

// ─────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────

const KEYS = {
  patients:     'cc_patients',
  appointments: 'cc_appointments',
};

const AVATAR_COLORS = ['avatar--blue','avatar--teal','avatar--purple','avatar--rose'];

const DOCTORS = [
  {
    id: 'd1',
    name: 'Dr. Sarah Mitchell',
    specialty: 'General Physician',
    department: 'General Medicine',
    days: 'Mon – Fri',
    hours: '8:00 AM – 4:00 PM',
    online: true,
    initials: 'SM',
    color: 'avatar--blue',
  },
  {
    id: 'd2',
    name: 'Dr. James Okoye',
    specialty: 'Dentist',
    department: 'Dental',
    days: 'Mon, Wed, Fri',
    hours: '9:00 AM – 5:00 PM',
    online: true,
    initials: 'JO',
    color: 'avatar--teal',
  },
  {
    id: 'd3',
    name: 'Dr. Priya Sharma',
    specialty: 'Pediatrician',
    department: 'Pediatrics',
    days: 'Tue – Sat',
    hours: '7:00 AM – 3:00 PM',
    online: true,
    initials: 'PS',
    color: 'avatar--purple',
  },
  {
    id: 'd4',
    name: 'Dr. Ahmed Hassan',
    specialty: 'Lab Director',
    department: 'Laboratory',
    days: 'Mon – Thu',
    hours: '8:00 AM – 6:00 PM',
    online: false,
    initials: 'AH',
    color: 'avatar--rose',
  },
  {
    id: 'd5',
    name: 'Dr. Clara Voss',
    specialty: 'General Physician',
    department: 'General Medicine',
    days: 'Mon – Fri',
    hours: '10:00 AM – 6:00 PM',
    online: true,
    initials: 'CV',
    color: 'avatar--blue',
  },
  {
    id: 'd6',
    name: 'Dr. Kevin Tran',
    specialty: 'Dental Surgeon',
    department: 'Dental',
    days: 'Tue, Thu, Sat',
    hours: '9:00 AM – 4:00 PM',
    online: false,
    initials: 'KT',
    color: 'avatar--teal',
  },
];

const SAMPLE_PATIENTS = [
  { id: uid(), name: 'Emily Carter',    age: 32, gender: 'Female', phone: '+1 555-0101', blood: 'A+',  notes: 'Allergic to penicillin.',           createdAt: daysAgo(10) },
  { id: uid(), name: 'Marcus Williams', age: 45, gender: 'Male',   phone: '+1 555-0102', blood: 'B+',  notes: 'Hypertension, on daily medication.', createdAt: daysAgo(8)  },
  { id: uid(), name: 'Sophia Nguyen',   age: 7,  gender: 'Female', phone: '+1 555-0103', blood: 'O+',  notes: 'Routine pediatric checkup.',         createdAt: daysAgo(6)  },
  { id: uid(), name: 'David Kim',       age: 60, gender: 'Male',   phone: '+1 555-0104', blood: 'AB-', notes: 'Diabetic, quarterly lab review.',     createdAt: daysAgo(5)  },
  { id: uid(), name: 'Aisha Patel',     age: 28, gender: 'Female', phone: '+1 555-0105', blood: 'O-',  notes: 'First visit, dental pain.',           createdAt: daysAgo(3)  },
  { id: uid(), name: 'Robert Johnson',  age: 52, gender: 'Male',   phone: '+1 555-0106', blood: 'A-',  notes: 'Follow-up after surgery.',            createdAt: daysAgo(1)  },
];

function buildSampleAppointments(patients) {
  const today = new Date();
  const fmt = d => d.toISOString().slice(0,10);
  const offset = n => { const d=new Date(today); d.setDate(d.getDate()+n); return fmt(d); };

  return [
    { id: uid(), patient: patients[0].name, phone: patients[0].phone, dept: 'General Medicine', doctor: 'Dr. Sarah Mitchell', date: offset(0),  time: '09:00', reason: 'Annual checkup',          status: 'Scheduled',  createdAt: daysAgo(1) },
    { id: uid(), patient: patients[1].name, phone: patients[1].phone, dept: 'General Medicine', doctor: 'Dr. Clara Voss',     date: offset(0),  time: '11:30', reason: 'Blood pressure review',    status: 'Scheduled',  createdAt: daysAgo(1) },
    { id: uid(), patient: patients[2].name, phone: patients[2].phone, dept: 'Pediatrics',       doctor: 'Dr. Priya Sharma',  date: offset(0),  time: '14:00', reason: 'Vaccination',              status: 'Completed',  createdAt: daysAgo(2) },
    { id: uid(), patient: patients[3].name, phone: patients[3].phone, dept: 'Laboratory',       doctor: 'Dr. Ahmed Hassan',  date: offset(1),  time: '08:30', reason: 'Blood glucose test',       status: 'Scheduled',  createdAt: daysAgo(1) },
    { id: uid(), patient: patients[4].name, phone: patients[4].phone, dept: 'Dental',           doctor: 'Dr. James Okoye',   date: offset(1),  time: '10:00', reason: 'Tooth extraction consult',  status: 'Scheduled',  createdAt: daysAgo(0) },
    { id: uid(), patient: patients[5].name, phone: patients[5].phone, dept: 'General Medicine', doctor: 'Dr. Sarah Mitchell', date: offset(-2), time: '15:30', reason: 'Post-op follow-up',        status: 'Completed',  createdAt: daysAgo(3) },
    { id: uid(), patient: 'Thomas Reed',    phone: '+1 555-0120',     dept: 'Dental',           doctor: 'Dr. Kevin Tran',    date: offset(-1), time: '09:00', reason: 'Root canal consultation',   status: 'Cancelled',  createdAt: daysAgo(2) },
  ];
}

// ─────────────────────────────────────────────
// UTILS
// ─────────────────────────────────────────────

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(str) {
  if (!str) return '—';
  const d = new Date(str + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateTime(date, time) {
  return `${formatDate(date)} · ${time}`;
}

function avatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function initials(name) {
  return name.split(' ').slice(0,2).map(w => w[0]).join('').toUpperCase();
}

function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

// ─────────────────────────────────────────────
// STORAGE
// ─────────────────────────────────────────────

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function initStorage() {
  if (!localStorage.getItem(KEYS.patients)) {
    save(KEYS.patients, SAMPLE_PATIENTS);
  }
  if (!localStorage.getItem(KEYS.appointments)) {
    const pts = load(KEYS.patients);
    save(KEYS.appointments, buildSampleAppointments(pts));
  }
}

function resetDemoData() {
  localStorage.removeItem(KEYS.patients);
  localStorage.removeItem(KEYS.appointments);
  initStorage();
  renderAll();
  showToast('Demo data has been reset.', 'info');
}

// ─────────────────────────────────────────────
// TOAST
// ─────────────────────────────────────────────

function showToast(message, type = 'success') {
  const icons = {
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>',
    error:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    info:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `${icons[type] || icons.info}<span>${escHtml(message)}</span>`;

  const container = document.getElementById('toastContainer');
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3200);
}

// ─────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────

const SECTION_TITLES = {
  dashboard:    'Dashboard',
  appointments: 'Appointments',
  patients:     'Patients',
  doctors:      'Doctors',
};

function switchSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const section = document.getElementById(`section-${id}`);
  if (section) section.classList.add('active');

  const navItem = document.querySelector(`.nav-item[data-section="${id}"]`);
  if (navItem) navItem.classList.add('active');

  document.getElementById('topbarTitle').textContent = SECTION_TITLES[id] || id;

  closeSidebar();

  if (id === 'dashboard') renderDashboard();
  if (id === 'appointments') renderAppointments();
  if (id === 'patients') renderPatients();
  if (id === 'doctors') renderDoctors();
}

function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

// ─────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────

function renderDashboard() {
  const patients     = load(KEYS.patients);
  const appointments = load(KEYS.appointments);
  const today        = todayStr();

  const todayAppts   = appointments.filter(a => a.date === today);
  const pending      = appointments.filter(a => a.status === 'Scheduled');
  const availDoctors = DOCTORS.filter(d => d.online).length;

  document.getElementById('statPatients').textContent = patients.length;
  document.getElementById('statToday').textContent    = todayAppts.length;
  document.getElementById('statDoctors').textContent  = availDoctors;
  document.getElementById('statPending').textContent  = pending.length;

  // Recent appointments (latest 5)
  const recent = [...appointments]
    .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const tbody = document.getElementById('dashRecentBody');
  if (recent.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#94A3B8;padding:24px">No appointments yet</td></tr>`;
    return;
  }

  tbody.innerHTML = recent.map(a => `
    <tr>
      <td><strong>${escHtml(a.patient)}</strong></td>
      <td>${escHtml(a.doctor)}</td>
      <td>${escHtml(a.dept)}</td>
      <td>${formatDate(a.date)}</td>
      <td><span class="badge badge--${a.status.toLowerCase()}">${escHtml(a.status)}</span></td>
    </tr>
  `).join('');
}

// ─────────────────────────────────────────────
// APPOINTMENTS
// ─────────────────────────────────────────────

function renderAppointments(filterText = '', filterStatus = '') {
  let data = load(KEYS.appointments);

  const search = filterText.trim().toLowerCase();
  if (search) {
    data = data.filter(a =>
      a.patient.toLowerCase().includes(search) ||
      a.doctor.toLowerCase().includes(search) ||
      a.dept.toLowerCase().includes(search)
    );
  }
  if (filterStatus) {
    data = data.filter(a => a.status === filterStatus);
  }

  data.sort((a,b) => new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time));

  const tbody = document.getElementById('appointmentsBody');
  const empty = document.getElementById('apptEmpty');

  if (data.length === 0) {
    tbody.innerHTML = '';
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  tbody.innerHTML = data.map(a => {
    const isScheduled = a.status === 'Scheduled';
    return `
      <tr>
        <td><strong>${escHtml(a.patient)}</strong></td>
        <td>${escHtml(a.phone)}</td>
        <td>${escHtml(a.dept)}</td>
        <td>${escHtml(a.doctor)}</td>
        <td style="white-space:nowrap">${formatDateTime(a.date, a.time)}</td>
        <td><span class="badge badge--${a.status.toLowerCase()}">${escHtml(a.status)}</span></td>
        <td>
          <div class="actions-cell">
            ${isScheduled ? `<button class="action-btn action-btn--complete" onclick="apptAction('complete','${a.id}')">✓ Done</button>` : ''}
            ${isScheduled ? `<button class="action-btn action-btn--cancel"   onclick="apptAction('cancel','${a.id}')">Cancel</button>` : ''}
            <button class="action-btn action-btn--delete" onclick="apptAction('delete','${a.id}')">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function apptAction(action, id) {
  const appointments = load(KEYS.appointments);
  const idx = appointments.findIndex(a => a.id === id);
  if (idx === -1) return;

  if (action === 'complete') {
    appointments[idx].status = 'Completed';
    showToast('Appointment marked as completed.', 'success');
  } else if (action === 'cancel') {
    appointments[idx].status = 'Cancelled';
    showToast('Appointment cancelled.', 'warning');
  } else if (action === 'delete') {
    if (!confirm('Delete this appointment?')) return;
    appointments.splice(idx, 1);
    showToast('Appointment deleted.', 'error');
  }

  save(KEYS.appointments, appointments);
  renderAppointments(
    document.getElementById('apptSearch').value,
    document.getElementById('apptFilter').value
  );
  renderDashboard();
}

function populateDoctorSelect() {
  const sel = document.getElementById('apptDoctor');
  const deptSel = document.getElementById('apptDept');
  const dept = deptSel.value;

  sel.innerHTML = '<option value="">Select doctor</option>';
  DOCTORS
    .filter(d => !dept || d.department === dept)
    .forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.name;
      opt.textContent = d.name;
      sel.appendChild(opt);
    });
}

// ─────────────────────────────────────────────
// PATIENTS
// ─────────────────────────────────────────────

function renderPatients(filterText = '') {
  let data = load(KEYS.patients);

  const search = filterText.trim().toLowerCase();
  if (search) {
    data = data.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.phone.toLowerCase().includes(search) ||
      (p.blood && p.blood.toLowerCase().includes(search))
    );
  }

  data.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));

  const grid  = document.getElementById('patientsGrid');
  const empty = document.getElementById('patientEmpty');

  if (data.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';

  grid.innerHTML = data.map(p => {
    const color = avatarColor(p.name);
    const ini   = initials(p.name);
    return `
      <div class="patient-card">
        <div class="patient-card-header">
          <div class="patient-avatar ${color}">${escHtml(ini)}</div>
          <div>
            <div class="patient-name">${escHtml(p.name)}</div>
            <div class="patient-sub">${escHtml(p.gender)} · ${escHtml(String(p.age))} yrs · ${escHtml(p.phone)}</div>
          </div>
        </div>
        <div class="patient-meta">
          ${p.blood ? `<span class="meta-chip">🩸 ${escHtml(p.blood)}</span>` : ''}
          <span class="meta-chip">📅 ${formatDate(p.createdAt)}</span>
        </div>
        ${p.notes ? `<div class="patient-notes">${escHtml(p.notes)}</div>` : ''}
        <div class="patient-actions">
          <button class="action-btn action-btn--view"   onclick="viewPatient('${p.id}')">View</button>
          <button class="action-btn action-btn--delete" onclick="deletePatient('${p.id}')">Delete</button>
        </div>
      </div>
    `;
  }).join('');
}

function deletePatient(id) {
  if (!confirm('Delete this patient record?')) return;
  const patients = load(KEYS.patients).filter(p => p.id !== id);
  save(KEYS.patients, patients);
  renderPatients(document.getElementById('patientSearch').value);
  renderDashboard();
  showToast('Patient record deleted.', 'error');
}

function viewPatient(id) {
  const p = load(KEYS.patients).find(p => p.id === id);
  if (!p) return;

  const body = document.getElementById('patientDetailBody');
  body.innerHTML = `
    <div class="detail-row">
      <div class="detail-item"><label>Full Name</label><span>${escHtml(p.name)}</span></div>
      <div class="detail-item"><label>Age</label><span>${escHtml(String(p.age))} years</span></div>
    </div>
    <div class="detail-row">
      <div class="detail-item"><label>Gender</label><span>${escHtml(p.gender)}</span></div>
      <div class="detail-item"><label>Blood Group</label><span>${escHtml(p.blood || 'Not recorded')}</span></div>
    </div>
    <div class="detail-row">
      <div class="detail-item"><label>Phone</label><span>${escHtml(p.phone)}</span></div>
      <div class="detail-item"><label>Registered</label><span>${formatDate(p.createdAt)}</span></div>
    </div>
    ${p.notes ? `
    <div>
      <div class="detail-item" style="margin-bottom:6px"><label>Notes</label></div>
      <div class="detail-notes">${escHtml(p.notes)}</div>
    </div>` : ''}
  `;

  openModal('viewPatientModal');
}

// ─────────────────────────────────────────────
// DOCTORS
// ─────────────────────────────────────────────

function renderDoctors() {
  const grid = document.getElementById('doctorsGrid');
  grid.innerHTML = DOCTORS.map(d => `
    <div class="doctor-card">
      <div class="doctor-top">
        <div class="doctor-avatar ${d.color}">${escHtml(d.initials)}</div>
        <div class="doctor-info">
          <div class="doctor-name">${escHtml(d.name)}</div>
          <div class="doctor-specialty">${escHtml(d.specialty)}</div>
          <div class="doctor-dept">${escHtml(d.department)}</div>
        </div>
        <span class="badge ${d.online ? 'badge--online' : 'badge--offline'}">${d.online ? '● Online' : '○ Away'}</span>
      </div>
      <div class="doctor-schedule">
        <div class="schedule-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>${escHtml(d.days)}</span>
        </div>
        <div class="schedule-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>${escHtml(d.hours)}</span>
        </div>
      </div>
      <div class="doctor-footer">
        <span>${escHtml(d.department)}</span>
        <span style="color:${d.online ? '#0D9488' : '#94A3B8'}; font-weight:600">${d.online ? 'Available today' : 'Not available'}</span>
      </div>
    </div>
  `).join('');
}

// ─────────────────────────────────────────────
// MODALS
// ─────────────────────────────────────────────

function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}

// ─────────────────────────────────────────────
// FORM VALIDATION
// ─────────────────────────────────────────────

function validateFields(fields) {
  let valid = true;
  fields.forEach(el => {
    el.classList.remove('invalid');
    const v = el.value.trim();
    if (!v) {
      el.classList.add('invalid');
      valid = false;
    }
  });
  return valid;
}

// ─────────────────────────────────────────────
// RENDER ALL
// ─────────────────────────────────────────────

function renderAll() {
  renderDashboard();
  renderAppointments();
  renderPatients();
  renderDoctors();
}

// ─────────────────────────────────────────────
// EVENT LISTENERS
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // ── Init ──────────────────────────────────
  initStorage();
  renderAll();

  // Set today's date as default for appointment date
  document.getElementById('apptDate').value = todayStr();

  // Show current date in topbar
  const now = new Date();
  document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
  });

  // Populate doctor select initially
  populateDoctorSelect();

  // ── Navigation ────────────────────────────
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      switchSection(item.dataset.section);
    });
  });

  document.getElementById('hamburger').addEventListener('click', openSidebar);
  document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
  document.getElementById('overlay').addEventListener('click', closeSidebar);

  // ── Reset demo data ───────────────────────
  document.getElementById('resetBtn').addEventListener('click', () => {
    if (confirm('Reset all data to demo defaults? This will erase your current data.')) {
      resetDemoData();
    }
  });

  // ── Appointment form ──────────────────────
  document.getElementById('apptDept').addEventListener('change', populateDoctorSelect);

  document.getElementById('appointmentForm').addEventListener('submit', e => {
    e.preventDefault();

    const patientEl = document.getElementById('apptPatient');
    const phoneEl   = document.getElementById('apptPhone');
    const deptEl    = document.getElementById('apptDept');
    const doctorEl  = document.getElementById('apptDoctor');
    const dateEl    = document.getElementById('apptDate');
    const timeEl    = document.getElementById('apptTime');

    if (!validateFields([patientEl, phoneEl, deptEl, doctorEl, dateEl, timeEl])) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const appt = {
      id:        uid(),
      patient:   patientEl.value.trim(),
      phone:     phoneEl.value.trim(),
      dept:      deptEl.value,
      doctor:    doctorEl.value,
      date:      dateEl.value,
      time:      timeEl.value,
      reason:    document.getElementById('apptReason').value.trim(),
      status:    'Scheduled',
      createdAt: new Date().toISOString(),
    };

    const appointments = load(KEYS.appointments);
    appointments.push(appt);
    save(KEYS.appointments, appointments);

    document.getElementById('appointmentForm').reset();
    document.getElementById('apptDate').value = todayStr();
    populateDoctorSelect();

    renderAppointments(
      document.getElementById('apptSearch').value,
      document.getElementById('apptFilter').value
    );
    renderDashboard();

    showToast(`Appointment booked for ${appt.patient}.`, 'success');
  });

  // Appointment search & filter
  document.getElementById('apptSearch').addEventListener('input', () => {
    renderAppointments(
      document.getElementById('apptSearch').value,
      document.getElementById('apptFilter').value
    );
  });

  document.getElementById('apptFilter').addEventListener('change', () => {
    renderAppointments(
      document.getElementById('apptSearch').value,
      document.getElementById('apptFilter').value
    );
  });

  // ── Patient modal ─────────────────────────
  document.getElementById('addPatientBtn').addEventListener('click', () => {
    document.getElementById('patientForm').reset();
    document.getElementById('patientModalTitle').textContent = 'Add New Patient';
    openModal('patientModal');
  });

  document.getElementById('patientModalClose').addEventListener('click', () => closeModal('patientModal'));
  document.getElementById('cancelPatientBtn').addEventListener('click', () => closeModal('patientModal'));

  document.getElementById('patientForm').addEventListener('submit', e => {
    e.preventDefault();

    const nameEl   = document.getElementById('ptName');
    const ageEl    = document.getElementById('ptAge');
    const genderEl = document.getElementById('ptGender');
    const phoneEl  = document.getElementById('ptPhone');

    if (!validateFields([nameEl, ageEl, genderEl, phoneEl])) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const patient = {
      id:        uid(),
      name:      nameEl.value.trim(),
      age:       parseInt(ageEl.value, 10),
      gender:    genderEl.value,
      phone:     phoneEl.value.trim(),
      blood:     document.getElementById('ptBlood').value,
      notes:     document.getElementById('ptNotes').value.trim(),
      createdAt: new Date().toISOString(),
    };

    const patients = load(KEYS.patients);
    patients.push(patient);
    save(KEYS.patients, patients);

    closeModal('patientModal');
    renderPatients(document.getElementById('patientSearch').value);
    renderDashboard();
    showToast(`Patient "${patient.name}" added.`, 'success');
  });

  // ── View patient modal close ───────────────
  document.getElementById('viewPatientClose').addEventListener('click', () => closeModal('viewPatientModal'));

  // Close modals on backdrop click
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // ── Patient search ────────────────────────
  document.getElementById('patientSearch').addEventListener('input', () => {
    renderPatients(document.getElementById('patientSearch').value);
  });

  // Keyboard ESC closes modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal('patientModal');
      closeModal('viewPatientModal');
      closeSidebar();
    }
  });
});

// Expose action functions globally (called from inline onclick)
window.apptAction    = apptAction;
window.deletePatient = deletePatient;
window.viewPatient   = viewPatient;
