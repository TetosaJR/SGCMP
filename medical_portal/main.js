// Function to generate a mock Google Meet link
function generateMeetLink() {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    const segment = () => Array.from({ length: 3 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    return `https://meet.google.com/${segment()}-${segment()}-${segment()}`;
}

// Function to get a date string offset by days, skipping weekends
function getDateOffset(days) {
    const d = new Date();
    // Si hoy es fin de semana, adelantamos al lunes
    if (d.getDay() === 6) d.setDate(d.getDate() + 2);
    else if (d.getDay() === 0) d.setDate(d.getDate() + 1);

    // Sumamos los días saltando fines de semana
    for (let i = 0; i < days; i++) {
        d.setDate(d.getDate() + 1);
        if (d.getDay() === 6) d.setDate(d.getDate() + 2);
        else if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    }
    return d.toISOString().split('T')[0];
}

function isWeekend(dateString) {
    const d = new Date(dateString);
    return d.getDay() === 0 || d.getDay() === 6;
}

// Mock Data for Doctor's Dashboard
let appointments = JSON.parse(localStorage.getItem('sgcmp_appointments'));

if (!appointments || appointments.length === 0) {
    appointments = [];
    const validTimes = ['09:00', '09:30', '10:00', '10:30', '12:00', '12:30', '13:00', '13:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'];
    const namesPool = ["Carlos Ruiz", "Laura Pérez", "Miguel Soto", "Elena Gómez", "Ana Martín", "Javier Castillo", "Sara Ruiz", "Pedro Gómez", "Lucía Navarro", "Diego Torres", "Carmen Blanco", "Raúl Ortiz"];
    const reasonsPool = ["Revisión anual", "Dolor de cabeza", "Resultados de análisis", "Renovación de recetas", "Seguimiento", "Dolor articular", "Malestar general", "Consulta de rutina", "Curación de herida"];

    for (let day = 0; day < 5; day++) {
        const dateStr = getDateOffset(day);
        validTimes.forEach(time => {
            if (Math.random() > 0.15) { // Llenamos alrededor del 85% de las franjas horarias
                const type = Math.random() > 0.3 ? 'presencial' : 'video';
                appointments.push({
                    date: dateStr,
                    time: time,
                    name: namesPool[Math.floor(Math.random() * namesPool.length)],
                    reason: reasonsPool[Math.floor(Math.random() * reasonsPool.length)],
                    type: type,
                    phone: '600' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0'),
                    email: 'paciente@ejemplo.es',
                    meetLink: type === 'video' ? generateMeetLink() : null,
                    documents: Math.random() > 0.7 ? ['Analisis_Sangre.pdf', 'Informe_Radiologico.jpg'] : []
                });
            }
        });
    }
}

let historyAppointments = JSON.parse(localStorage.getItem('sgcmp_history')) || [];

function saveAppointments() {
    localStorage.setItem('sgcmp_appointments', JSON.stringify(appointments));
    localStorage.setItem('sgcmp_history', JSON.stringify(historyAppointments));
}

const commonPatients = [
    { name: 'Antonio Fernández', visits: 45, reason: 'Control de Diabetes' },
    { name: 'María Dolores', visits: 32, reason: 'Tratamiento de Hipertensión' },
    { name: 'Javier Castillo', visits: 28, reason: 'Rehabilitación Física' }
];

const catalogMeds = [
    { name: 'Ibuprofeno', mg: '600mg', desc: 'Antiinflamatorio no esteroideo' },
    { name: 'Paracetamol', mg: '1g', desc: 'Analgésico y antipirético' },
    { name: 'Aspirina', mg: '500mg', desc: 'Analgésico' },
    { name: 'Enantyum (Dexketoprofeno)', mg: '25mg', desc: 'Dolor agudo muscular/dental' },
    { name: 'Nolotil (Metamizol)', mg: '575mg', desc: 'Analgésico fuerte, fiebre' },
    { name: 'Diclofenaco', mg: '50mg', desc: 'Antiinflamatorio articular' },
    { name: 'Amoxicilina', mg: '500mg', desc: 'Antibiótico de amplio espectro' },
    { name: 'Azitromicina', mg: '500mg', desc: 'Antibiótico macrólido' },
    { name: 'Ciprofloxacino', mg: '500mg', desc: 'Infecciones urinarias/respiratorias' },
    { name: 'Omeprazol', mg: '20mg', desc: 'Protector gástrico' },
    { name: 'Pantoprazol', mg: '40mg', desc: 'Inhibidor bomba de protones' },
    { name: 'Almax (Almagato)', mg: '1g', desc: 'Antiácido para acidez' },
    { name: 'Enalapril', mg: '20mg', desc: 'Antihipertensivo' },
    { name: 'Losartán', mg: '50mg', desc: 'Presión arterial alta' },
    { name: 'Atorvastatina', mg: '20mg', desc: 'Reductor de colesterol' },
    { name: 'Lorazepam', mg: '1mg', desc: 'Ansiolítico y sedante' },
    { name: 'Diazepam', mg: '5mg', desc: 'Relajante muscular / ansiedad' },
    { name: 'Sertralina', mg: '50mg', desc: 'Antidepresivo' },
    { name: 'Metformina', mg: '850mg', desc: 'Antidiabético oral' },
    { name: 'Loratadina', mg: '10mg', desc: 'Alergias' },
    { name: 'Ebastina', mg: '10mg', desc: 'Antihistamínico' },
    { name: 'Ventolín (Salbutamol)', mg: 'Inhalador', desc: 'Asma y broncoespasmo' },
    { name: 'Lactulosa', mg: 'Jarabe', desc: 'Laxante' },
    { name: 'Furosemida', mg: '40mg', desc: 'Diurético' }
];

// Navigation
// Accessibility State
let isNarrationEnabled = false;
let currentFontSize = 1;

function navigateTo(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active-view'));
    document.getElementById(`view-${viewId}`).classList.add('active-view');
    
    // Smooth scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Render logic
    if (viewId === 'doctor') {
        renderDashboard();
    } else if (viewId === 'medications') {
        renderMedicationsPage();
    }

    // Voice Announcement
    if (isNarrationEnabled) {
        const viewNames = {
            'home': 'Inicio',
            'about': 'Sobre nosotros',
            'doctors': 'Nuestros médicos',
            'medications': 'Catálogo de medicamentos',
            'emergency': 'Centro de emergencias',
            'doctor': 'Panel de control médico'
        };
        const name = viewNames[viewId] || viewId;
        speakText(`Navegando a la sección: ${name}`);
    }
}

// Voice narration helper
window.speakText = function(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
};


// Theme Toggle Functionality
window.toggleTheme = function() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('sgcmp_theme', newTheme);
    
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.innerHTML = newTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }
};

function logout() {
    if (confirm("¿Estás seguro de que deseas cerrar la sesión?")) {
        currentDoctor = null;
        navigateTo('home');
        if (isNarrationEnabled) speakText("Sesión cerrada correctamente");
        // Reset forms and search
        const searchInput = document.getElementById('search-apt');
        if (searchInput) searchInput.value = '';
        const dateInput = document.getElementById('filter-date');
        if (dateInput) dateInput.value = '';
    }
}

const registeredDoctors = [
    { username: 'drmartinez', password: 'password123', name: 'Dr. Martínez', specialty: 'Medicina General', role: 'doctor' },
    { username: 'dragomez', password: 'password123', name: 'Dra. Gómez', specialty: 'Pediatría', role: 'doctor' },
    { username: 'drlopez', password: 'password123', name: 'Dr. López', specialty: 'Cardiología', role: 'doctor' },
    { username: 'drafernandez', password: 'password123', name: 'Dra. Fernández', specialty: 'Dermatología', role: 'doctor' },
    { username: 'drsanchez', password: 'password123', name: 'Dr. Sánchez', specialty: 'Traumatología', role: 'doctor' },
    { username: 'draruiz', password: 'password123', name: 'Dra. Ruiz', specialty: 'Ginecología', role: 'doctor' },
    { username: 'enflucia', password: 'password123', name: 'Enf. Lucía', specialty: 'Enfermería General', role: 'nurse' },
    { username: 'enfpedro', password: 'password123', name: 'Enf. Pedro', specialty: 'Enfermería de Urgencias', role: 'nurse' },
    { username: 'enfmarta', password: 'password123', name: 'Enf. Marta', specialty: 'Enfermería Pediátrica', role: 'nurse' },
    { username: 'enfraul', password: 'password123', name: 'Enf. Raúl', specialty: 'Cuidados Críticos', role: 'nurse' },
    { username: 'enfcarmen', password: 'password123', name: 'Enf. Carmen', specialty: 'Geriatría', role: 'nurse' }
];

let currentDoctor = null;

// Login Handling
document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const user = document.getElementById('login-user').value;
    const pass = document.getElementById('login-pass').value;
    const errorMsg = document.getElementById('login-error');

    const doctor = registeredDoctors.find(doc => doc.username === user && doc.password === pass);

    if (doctor || (user === 'admin' && pass === 'admin')) {
        currentDoctor = doctor || { name: 'Administrador general', specialty: 'Gestión' };
        errorMsg.classList.add('hidden');
        e.target.reset();
        
        // Efecto de carga premium
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Iniciando sesión...';
        
        setTimeout(() => {
            navigateTo('doctor');
            if (isNarrationEnabled) speakText(`Bienvenido ${currentDoctor.name}`);
            btn.disabled = false;
            btn.innerHTML = originalText;
        }, 800);
    } else {
        errorMsg.classList.remove('hidden');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('sgcmp_theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.innerHTML = savedTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }
});

// Form Handling
document.getElementById('appointment-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('patient-name').value;
    const reason = document.getElementById('appointment-reason').value;
    const time = document.getElementById('appointment-time').value;
    const date = document.getElementById('appointment-date').value;
    const type = document.getElementById('consultation-type').value;
    const phone = document.getElementById('patient-phone').value;
    const email = document.getElementById('patient-email').value;
    const docsInput = document.getElementById('appointment-docs');
    const documents = Array.from(docsInput.files).map(file => file.name);

    const newAppointment = {
        date: date,
        time: time,
        name: name,
        reason: reason,
        type: type,
        phone: phone,
        email: email,
        meetLink: type === 'video' ? generateMeetLink() : null,
        documents: documents
    };

    appointments.push(newAppointment);
    appointments.sort((a, b) => {
        if (a.date === b.date) return a.time.localeCompare(b.time);
        return a.date.localeCompare(b.date);
    });
    saveAppointments();

    const successAlert = document.getElementById('success-message');
    const successText = successAlert.querySelector('p');

    if (newAppointment.type === 'video') {
        successText.innerHTML = `¡Cita solicitada con éxito! <br><strong>Enlace de Videollamada:</strong> <br>
        <a href="${newAppointment.meetLink}" target="_blank" class="btn-primary" style="display: inline-block; text-decoration: none; margin-top: 10px; width: auto; padding: 0.8rem 1.5rem; background: #4285f4;">
            <i class="fa-solid fa-video"></i> Unirse a Google Meet
        </a><br>
        <small style="display:block; margin-top:10px; color:var(--text-muted);">Se ha enviado una copia a su correo.</small>`;
    } else {
        successText.textContent = '¡Cita solicitada con éxito! Su médico ha sido notificado.';
    }

    successAlert.classList.remove('hidden');
    e.target.querySelector('button[type="submit"]').style.display = 'none';

    setTimeout(() => {
        e.target.reset();
        successAlert.classList.add('hidden');
        e.target.querySelector('button[type="submit"]').style.display = 'block';
        navigateTo('home');
    }, 3500);
});

// Render Dashboard
function renderDashboard() {
    const titleEl = document.getElementById('doctor-dashboard-title');
    if (titleEl && currentDoctor) {
        titleEl.textContent = `Panel de Control - ${currentDoctor.name} (${currentDoctor.specialty})`;
    }

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = new Date().toLocaleDateString('es-ES', options);
    document.getElementById('current-date').textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);

    const filterInput = document.getElementById('filter-date');
    const searchInput = document.getElementById('search-apt');
    const selectedDate = filterInput ? filterInput.value : '';
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

    let filteredAppointments = appointments;
    
    if (selectedDate) {
        filteredAppointments = filteredAppointments.filter(apt => apt.date === selectedDate);
    }
    
    if (searchTerm) {
        filteredAppointments = filteredAppointments.filter(apt => 
            apt.name.toLowerCase().includes(searchTerm) || 
            apt.reason.toLowerCase().includes(searchTerm)
        );
    }

    const aptContainer = document.getElementById('doctor-appointments');
    aptContainer.innerHTML = '';
    if (filteredAppointments.length === 0) {
        aptContainer.innerHTML = `
            <div style="color: var(--text-muted); text-align: center; padding: 3rem 0; display: flex; flex-direction: column; align-items: center; gap: 1rem;">
                <i class="fa-solid fa-calendar-check" style="font-size: 3rem; opacity: 0.2;"></i>
                <p>No hay citas programadas para esta fecha.</p>
            </div>
        `;
    } else {
        filteredAppointments.forEach((apt) => {
            const originalIndex = appointments.indexOf(apt);
            const aptDateObj = new Date(apt.date);
            const dateDisplayStr = aptDateObj.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });

            aptContainer.innerHTML += `
                <li class="appointment-item">
                    <div style="background: var(--primary-light); color: white; padding: 0.3rem 0.5rem; border-radius: 6px; font-size: 0.75rem; text-align: center; min-width: 80px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
                        <strong style="text-transform: capitalize;">${dateDisplayStr}</strong><br>
                        <span style="font-size: 0.9rem;">${apt.time}</span>
                    </div>
                    <div class="apt-details">
                        <span class="apt-name">
                            ${apt.name} 
                            ${apt.type === 'video' ? `
                                <a href="${apt.meetLink}" target="_blank" style="font-size: 0.8rem; margin-left: 0.5rem; color: white; background: #4285f4; padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: normal; text-decoration: none; display: inline-flex; align-items: center; gap: 0.3rem;">
                                    <i class="fa-solid fa-video"></i> Meet
                                </a>
                            ` : `
                                <span style="font-size: 0.8rem; margin-left: 0.5rem; color: var(--primary); background: var(--bg-gradient-1); padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: normal;">
                                    <i class="fa-solid fa-house-medical"></i> Presencial
                                </span>
                            `}
                        </span>
                        <span class="apt-reason">${apt.reason}</span>
                        ${apt.documents && apt.documents.length > 0 ? `
                            <div style="margin-top: 0.8rem; display: flex; gap: 0.5rem; flex-wrap: wrap; justify-content: center;">
                                ${apt.documents.map(doc => `
                                    <span onclick="verDocumento('${doc}')" style="font-size: 0.75rem; background: var(--bg-color); color: var(--primary); padding: 0.2rem 0.6rem; border-radius: 4px; border: 1px solid var(--primary-light); cursor: pointer; display: flex; align-items: center; gap: 0.3rem;" title="Ver documento adjunto">
                                        <i class="fa-solid fa-file-lines"></i> ${doc}
                                    </span>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; justify-content: center; margin-top: 1rem; border-top: 1px solid var(--border-color); pt: 1rem; width: 100%; padding-top: 1rem;">
                        <button onclick="viewPatientStats('${apt.name}')" style="background: var(--primary); color: white; border: none; padding: 0.5rem 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: all 0.3s;" title="Ver estadísticas de salud del paciente"><i class="fa-solid fa-chart-line"></i> Stats</button>
                        <button onclick="subirDocumentoDoctor(${originalIndex})" style="background: var(--primary-dark); color: white; border: none; padding: 0.5rem 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: all 0.3s;" title="Adjuntar informe médico o resultados"><i class="fa-solid fa-file-upload"></i> Subir</button>
                        <button onclick="enviarRecordatorio(${originalIndex})" style="background: #17a2b8; color: white; border: none; padding: 0.5rem 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: all 0.3s;" title="Enviar recordatorio SMS/Email al paciente"><i class="fa-solid fa-bell"></i> Avisar</button>
                        <button onclick="atenderCita(${originalIndex})" style="background: var(--secondary); color: white; border: none; padding: 0.5rem 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: all 0.3s;" title="Marcar como atendida"><i class="fa-solid fa-check"></i> Atender</button>
                        <button onclick="eliminarCitaDia(${originalIndex})" style="background: #dc3545; color: white; border: none; padding: 0.5rem 0.8rem; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: all 0.3s;" title="Eliminar cita"><i class="fa-solid fa-trash"></i> Cancelar</button>
                    </div>
                </li>
            `;
        });
    }

    renderHistory();
    updateDashboardStats();
    renderCommonPatients();
    setupPrescriptionForm();
    renderCatalog();
}

function updateDashboardStats() {
    const today = new Date().toISOString().split('T')[0];
    
    const pendingToday = appointments.filter(apt => apt.date === today).length;
    const attendedToday = historyAppointments.filter(apt => {
        // Handle potential different date formats in history
        const todayStr = new Date().toLocaleDateString('es-ES');
        return apt.dateArchived === todayStr;
    }).length;
    const totalWeek = appointments.length;

    const pendingEl = document.getElementById('stats-pending-today');
    const attendedEl = document.getElementById('stats-attended-today');
    const totalEl = document.getElementById('stats-total-week');

    if (pendingEl) pendingEl.textContent = pendingToday;
    if (attendedEl) attendedEl.textContent = attendedToday;
    if (totalEl) totalEl.textContent = totalWeek;
}

function renderHistory() {
    const historyContainer = document.getElementById('history-appointments');
    if (!historyContainer) return;
    historyContainer.innerHTML = '';
    if (historyAppointments.length === 0) {
        historyContainer.innerHTML = `
            <div style="color: var(--text-muted); text-align: center; padding: 2rem 0; display: flex; flex-direction: column; align-items: center; gap: 1rem;">
                <i class="fa-solid fa-box-archive" style="font-size: 2.5rem; opacity: 0.2;"></i>
                <p>El historial está vacío.</p>
            </div>
        `;
    } else {
        const sortedHistory = [...historyAppointments].reverse();
        sortedHistory.forEach((apt, index) => {
            const realIndex = historyAppointments.length - 1 - index;
            historyContainer.innerHTML += `
                <li class="appointment-item" style="opacity: 0.8; border-left: 4px solid var(--secondary);">
                    <div style="background: var(--secondary); color: white; padding: 0.3rem 0.5rem; border-radius: 6px; font-size: 0.7rem; text-align: center; min-width: 90px;">
                        <strong>${apt.dateArchived}</strong><br>
                        <span>${apt.timeArchived || '--:--'}</span>
                    </div>
                    <div class="apt-details">
                        <span class="apt-name">${apt.name} <small style="font-weight: normal; color: var(--text-muted);">atendido por ${apt.attendedBy || 'Dr.'}</small></span>
                        <span class="apt-reason"><strong>Motivo:</strong> ${apt.reason}</span>
                        <span style="display: block; font-size: 0.85rem; color: #555; margin-top: 0.3rem; font-style: italic;">"${apt.notes || 'Sin observaciones adicionales.'}"</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <span style="color: var(--secondary); font-size: 0.85rem; font-weight: 600;"><i class="fa-solid fa-check-double"></i> Atendida</span>
                        <button onclick="eliminarCitaHistorial(${realIndex})" style="background: #dc3545; color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 6px; cursor: pointer; font-size: 0.8rem; transition: all 0.3s;" title="Borrar registro"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </li>
            `;
        });
    }
}

function renderCommonPatients() {
    const patContainer = document.getElementById('common-patients');
    if (!patContainer) return;
    patContainer.innerHTML = '';
    commonPatients.forEach(pat => {
        const initials = pat.name.split(' ').map(n => n[0]).join('');
        patContainer.innerHTML += `
            <div class="patient-card" onclick="viewPatientStats('${pat.name}')" style="cursor: pointer; transition: transform 0.3s;" title="Haga clic para ver estadísticas detalladas">
                <div class="patient-avatar">${initials}</div>
                <div style="flex: 1;">
                    <div style="font-weight: 600; color: var(--text-main); display: flex; justify-content: space-between; align-items: center;">
                        ${pat.name}
                        <i class="fa-solid fa-chevron-right" style="font-size: 0.8rem; color: var(--primary); opacity: 0.5;"></i>
                    </div>
                    <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.2rem; line-height: 1.4;">
                        <strong>${pat.visits} visitas en total</strong><br>
                        <em>Motivo: ${pat.reason}</em>
                    </div>
                </div>
            </div>
        `;
    });
}

function setupPrescriptionForm() {
    const prescForm = document.getElementById('prescription-form');
    if (prescForm) {
        const newForm = prescForm.cloneNode(true);
        prescForm.parentNode.replaceChild(newForm, prescForm);
        newForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const patientName = document.getElementById('presc-patient').value;
            const medication = document.getElementById('presc-medication').value;
            const dosage = document.getElementById('presc-dosage').value;
            const pharmacy = document.getElementById('presc-pharmacy').value;
            if (!patientName || !medication || !dosage) {
                alert("Por favor, rellene todos los campos obligatorios.");
                return;
            }
            const printOptions = { year: 'numeric', month: 'long', day: 'numeric' };
            document.getElementById('print-date').textContent = new Date().toLocaleDateString('es-ES', printOptions);
            document.getElementById('print-patient-name').textContent = patientName;
            document.getElementById('print-med-name').textContent = medication;
            document.getElementById('print-med-dosage').textContent = dosage;
            document.getElementById('print-pharmacy-name').textContent = pharmacy;
            window.print();
            setTimeout(() => {
                e.target.reset();
            }, 1000);
        });
    }
}

function renderCatalog() {
    const catalogContainer = document.getElementById('med-catalog-list');
    if (!catalogContainer) return;
    catalogContainer.innerHTML = '';
    catalogMeds.forEach(med => {
        catalogContainer.innerHTML += `
            <div class="catalog-item" onclick="selectMedication('${med.name} ${med.mg}')">
                <div class="catalog-item-name">${med.name} <span style="font-weight:normal; color:#666;">${med.mg}</span></div>
                <div class="catalog-item-desc">${med.desc}</div>
            </div>
        `;
    });
}

window.selectMedication = function (medName) {
    const medInput = document.getElementById('presc-medication');
    if (medInput) {
        medInput.value = medName;
        medInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.getElementById('presc-dosage').focus();
    }
};

window.atenderCita = function (index) {
    const apt = appointments.splice(index, 1)[0];
    const now = new Date();
    apt.dateArchived = now.toLocaleDateString('es-ES');
    apt.timeArchived = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    apt.attendedBy = currentDoctor ? currentDoctor.name : 'Sistema';
    
    // Simular un resumen de la consulta
    const observations = [
        "Paciente estable. Se recomienda seguimiento.",
        "Se ajusta medicación habitual.",
        "Resultados de analítica normales.",
        "Se solicita prueba complementaria.",
        "Mejoría notable tras el último tratamiento."
    ];
    apt.notes = observations[Math.floor(Math.random() * observations.length)];
    
    historyAppointments.push(apt);
    saveAppointments();
    renderDashboard();
    alert(`✅ Cita de ${apt.name} marcada como atendida y registrada en el historial.`);
};

window.enviarRecordatorio = function (index) {
    const apt = appointments[index];
    const aptDateObj = new Date(apt.date);
    const dateStr = aptDateObj.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    let extraInfo = '';
    if (apt.type === 'video' && apt.meetLink) {
        extraInfo = `\n✅ Enlace de Meet incluido: ${apt.meetLink}`;
    }
    alert(`📢 SISTEMA DE ALERTAS SGCMP\n\nSe ha enviado un recordatorio automático al paciente: ${apt.name}.\n\n✅ SMS enviado al: ${apt.phone || 'N/D'}\n✅ Email enviado al: ${apt.email || 'N/D'}${extraInfo}\n\nMensaje enviado:\n"Hola ${apt.name}, desde SGCMP le recordamos que tiene una cita ${apt.type === 'video' ? 'por videollamada' : 'presencial'} el ${dateStr} a las ${apt.time}. ${apt.type === 'video' ? 'Enlace: ' + apt.meetLink : 'Por favor, acuda con puntualidad.'}"`);
};

window.verDocumento = function (docName) {
    alert(`📄 VISUALIZADOR DE DOCUMENTOS SGCMP\n\nAbriendo archivo: ${docName}\n\n(En un sistema real, aquí se abriría el PDF o la imagen almacenada en el servidor).`);
};

window.subirDocumentoDoctor = function (index) {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.onchange = function (e) {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            if (!appointments[index].documents) {
                appointments[index].documents = [];
            }
            files.forEach(file => {
                appointments[index].documents.push(file.name + " (Subido por Dr.)");
            });
            saveAppointments();
            renderDashboard();
            alert(`✅ Se han adjuntado ${files.length} documento(s) a la cita de ${appointments[index].name}.`);
        }
    };
    input.click();
};

window.eliminarCitaDia = function (index) {
    if (confirm("¿Estás seguro de que quieres cancelar y eliminar esta cita?")) {
        appointments.splice(index, 1);
        saveAppointments();
        renderDashboard();
    }
};

window.eliminarCitaHistorial = function (index) {
    if (confirm("¿Deseas eliminar permanentemente este registro?")) {
        historyAppointments.splice(index, 1);
        saveAppointments();
        renderDashboard();
    }
};

window.descargarHistorial = function () {
    if (historyAppointments.length === 0) {
        alert("El historial está vacío.");
        return;
    }
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Fecha Atendida,Hora Original,Nombre Paciente,Motivo\n";
    historyAppointments.forEach(apt => {
        const reason = apt.reason.replace(/,/g, " ");
        const name = apt.name.replace(/,/g, " ");
        csvContent += `${apt.dateArchived},${apt.time},${name},${reason}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "historial_citas.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

const GLOBAL_VALID_TIMES = ['09:00', '09:30', '10:00', '10:30', '12:00', '12:30', '13:00', '13:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'];

function updateAvailableTimes() {
    const dateInput = document.getElementById('appointment-date');
    const timeSelect = document.getElementById('appointment-time');
    if (!dateInput || !timeSelect) return;
    timeSelect.innerHTML = '<option value="">Seleccione una hora...</option>';
    if (!dateInput.value || isWeekend(dateInput.value)) {
        timeSelect.innerHTML = '<option value="">Seleccione primero un día válido...</option>';
        timeSelect.disabled = true;
        return;
    }
    timeSelect.disabled = false;
    const dayAppointments = appointments.filter(apt => apt.date === dateInput.value);
    const occupiedTimes = dayAppointments.map(apt => apt.time);
    GLOBAL_VALID_TIMES.forEach(time => {
        const option = document.createElement('option');
        option.value = time;
        if (occupiedTimes.includes(time)) {
            option.textContent = `${time} (Ocupado)`;
            option.disabled = true;
            option.style.color = '#dc3545';
        } else {
            option.textContent = time;
        }
        timeSelect.appendChild(option);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const doctorSelect = document.getElementById('doctor-select');
    if (doctorSelect && typeof registeredDoctors !== 'undefined') {
        registeredDoctors.forEach(doc => {
            const option = document.createElement('option');
            option.value = doc.name;
            option.textContent = `${doc.name} (${doc.specialty})`;
            doctorSelect.appendChild(option);
        });
    }

    const dateInput = document.getElementById('appointment-date');
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
        dateInput.addEventListener('change', function () {
            if (this.value && isWeekend(this.value)) {
                alert('No hay consultas los fines de semana.');
                this.value = '';
            }
            updateAvailableTimes();
        });
        const timeSelect = document.getElementById('appointment-time');
        if (timeSelect) timeSelect.disabled = true;
    }

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const htmlElement = document.documentElement;
        const themeIcon = themeToggle.querySelector('i');
        const savedTheme = localStorage.getItem('sgcmp_theme') || 'light';
        htmlElement.setAttribute('data-theme', savedTheme);
        if (themeIcon) {
            themeIcon.className = savedTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('sgcmp_theme', newTheme);
            if (themeIcon) {
                themeIcon.className = newTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            }
        });
    }
});

function renderMedicationsPage() {
    const listContainer = document.getElementById('medications-page-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    catalogMeds.forEach(med => {
        listContainer.innerHTML += `
            <div class="med-page-card">
                <div class="med-name">${med.name}</div>
                <div class="med-mg">${med.mg}</div>
                <div class="med-desc">${med.desc}</div>
            </div>
        `;
    });
}

window.checkSymptoms = function() {
    const selected = Array.from(document.querySelectorAll('input[name="symptom"]:checked')).map(cb => cb.value);
    const resultDiv = document.getElementById('symptom-result');
    if (!resultDiv) return;

    if (selected.length === 0) {
        resultDiv.style.display = 'block';
        resultDiv.className = 'result-normal';
        resultDiv.innerHTML = '<i class="fa-solid fa-circle-info"></i> Por favor, seleccione al menos un síntoma para la evaluación.';
        return;
    }

    const isUrgent = selected.includes('chest') || selected.includes('breath') || (selected.includes('fever') && selected.includes('headache'));

    resultDiv.style.display = 'block';
    if (isUrgent) {
        resultDiv.className = 'result-urgent';
        resultDiv.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <strong>RECOMENDACIÓN URGENTE:</strong> Sus síntomas sugieren una situación que requiere atención médica inmediata. Por favor, acuda a urgencias o llame al 112.';
    } else {
        resultDiv.className = 'result-normal';
        resultDiv.innerHTML = '<i class="fa-solid fa-check-circle"></i> <strong>RECOMENDACIÓN:</strong> Sus síntomas no parecen indicar una emergencia vital inmediata. Le recomendamos solicitar una cita con su médico de cabecera lo antes posible.';
    }
};

/* Accessibility Logic */
window.toggleA11yMenu = function() {
    const menu = document.getElementById('a11y-menu');
    if (menu) menu.classList.toggle('active');
};

window.changeFontSize = function(factor) {
    currentFontSize *= factor;
    if (currentFontSize > 2.0) currentFontSize = 2.0;
    if (currentFontSize < 0.8) currentFontSize = 0.8;
    document.documentElement.style.fontSize = `${currentFontSize * 100}%`;
};

window.toggleHighContrast = function() {
    document.body.classList.toggle('high-contrast');
};

window.toggleDyslexiaFont = function() {
    document.body.classList.toggle('dyslexia-font');
};

window.narratePage = function() {
    isNarrationEnabled = !isNarrationEnabled;
    const msg = isNarrationEnabled
        ? "Asistente de voz activado. El sistema anunciará las secciones al navegar."
        : "Asistente de voz desactivado.";
    speakText(msg);
};

/* Translation System */
const translations = {
    es: {
        'nav-home': 'Inicio',
        'nav-about': 'Sobre Nosotros',
        'nav-doctors': 'Nuestros Médicos',
        'nav-meds': 'Medicamentos',
        'nav-emergency': '<i class="fa-solid fa-truck-medical"></i> Emergencias',
        'home-title': 'Bienvenido a SGCMP',
        'home-subtitle': 'La plataforma moderna para gestionar tu salud. Por favor, selecciona tu perfil para continuar.',
        'role-patient': 'Paciente',
        'role-patient-desc': 'Pide tu cita y consulta tu historial médico.',
        'role-doctor': 'Personal Médico',
        'role-doctor-desc': 'Accede a tu panel de gestión de consultas.'
    },
    en: {
        'nav-home': 'Home',
        'nav-about': 'About Us',
        'nav-doctors': 'Our Doctors',
        'nav-meds': 'Medications',
        'nav-emergency': '<i class="fa-solid fa-truck-medical"></i> Emergencies',
        'home-title': 'Welcome to SGCMP',
        'home-subtitle': 'The modern platform to manage your health. Please select your profile to continue.',
        'role-patient': 'Patient',
        'role-patient-desc': 'Book your appointment and consult your medical history.',
        'role-doctor': 'Medical Staff',
        'role-doctor-desc': 'Access your consultation management panel.'
    },
    fr: {
        'nav-home': 'Accueil',
        'nav-about': 'À propos',
        'nav-doctors': 'Nos Médecins',
        'nav-meds': 'Médicaments',
        'nav-emergency': '<i class="fa-solid fa-truck-medical"></i> Urgences',
        'home-title': 'Bienvenue à SGCMP',
        'home-subtitle': 'La plateforme moderne pour gérer votre santé. Veuillez sélectionner votre profil pour continuer.',
        'role-patient': 'Patient',
        'role-patient-desc': 'Prenez rendez-vous et consultez votre dossier médical.',
        'role-doctor': 'Personnel Médical',
        'role-doctor-desc': 'Accédez à votre panneau de gestión des consultations.'
    },
    de: {
        'nav-home': 'Startseite',
        'nav-about': 'Über uns',
        'nav-doctors': 'Unsere Ärzte',
        'nav-meds': 'Medikamente',
        'nav-emergency': '<i class="fa-solid fa-truck-medical"></i> Notfälle',
        'home-title': 'Willkommen bei SGCMP',
        'home-subtitle': 'Die moderne Plattform zur Verwaltung Ihrer Gesundheit. Bitte wählen Sie Ihr Profil aus, um fortzufahren.',
        'role-patient': 'Patient',
        'role-patient-desc': 'Buchen Sie Ihren Termin und konsultieren Sie Ihre Krankengeschichte.',
        'role-doctor': 'Medizinisches Personal',
        'role-doctor-desc': 'Greifen Sie auf Ihr Beratungsmanagement-Panel zu.'
    }
};

window.changeLanguage = function(lang) {
    const langBtn = document.getElementById('current-lang-btn');
    const flags = { es: '🇪🇸', en: '🇺🇸', fr: '🇫🇷', de: '🇩🇪' };
    if (langBtn) langBtn.textContent = flags[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    localStorage.setItem('sgcmp_lang', lang);
};

// Initialize language on load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('sgcmp_lang') || 'es';
    changeLanguage(savedLang);
});

/* Virtual Assistant Logic */
window.toggleChat = function() {
    const chat = document.getElementById('chat-window');
    if (chat) chat.classList.toggle('active');
};

window.sendQuickMsg = function(text) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) return;

    // User message
    const userMsg = document.createElement('div');
    userMsg.className = 'msg msg-user';
    userMsg.textContent = text;
    chatMessages.appendChild(userMsg);

    // Bot response
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'msg msg-bot';
        
        let response = "";
        if (text.includes('cita')) {
            response = "Para pedir una cita, ve a la sección de 'Paciente' y rellena el formulario de solicitud.";
        } else if (text.includes('emergencia')) {
            response = "Si tienes una urgencia, pulsa el botón rojo de 'Emergencias' en el menú superior o llama al 112.";
        } else if (text.includes('medicamentos')) {
            response = "Puedes consultar todo nuestro catálogo de fármacos en la nueva sección de 'Medicamentos' del menú.";
        } else if (text.includes('accesibilidad')) {
            response = "Contamos con un menú de accesibilidad (icono azul abajo a la izquierda) con asistente de voz y modos de lectura.";
        } else {
            response = "He recibido tu mensaje. ¿En qué más puedo ayudarte?";
        }
        
        botMsg.textContent = response;
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 600);

    chatMessages.scrollTop = chatMessages.scrollHeight;
};

window.toggleNotifications = function() {
    const dropdown = document.getElementById('notif-dropdown');
    if (dropdown) dropdown.classList.toggle('active');
};

window.viewPatientStats = function (patientName) {
    const patientData = {
        'Juan Pérez': { age: 45, blood: 'O+', weight: '82', bp: '124/82', hr: '72', glucose: '92', history: ['Resfriado común (Ene)', 'Revisión anual (Mar)'] },
        'Ana García': { age: 32, blood: 'A-', weight: '64', bp: '110/70', hr: '68', glucose: '88', history: ['Migrañas recurrentes (Feb)', 'Control de peso (Abr)'] },
        'Carlos López': { age: 58, blood: 'B+', weight: '90', bp: '145/95', hr: '84', glucose: '115', history: ['Hipertensión (Ene)', 'Dolor lumbar (May)'] },
        'Marta Sánchez': { age: 29, blood: 'O-', weight: '58', bp: '105/65', hr: '70', glucose: '92', history: ['Control prenatal (Mar)', 'Gripe (Dic)'] }
    };

    const data = patientData[patientName] || { 
        age: 30 + (patientName.length % 20),
        blood: 'A+',
        weight: (70 + (patientName.length % 10)).toString(), 
        bp: '120/80', 
        hr: (70 + (patientName.length % 5)).toString(), 
        glucose: (90 + (patientName.length % 15)).toString(),
        history: ['Sin registros previos recientes.']
    };

    // Actualizar el Panel de Análisis Clínico
    document.getElementById('stat-bp').textContent = data.bp;
    document.getElementById('stat-hr').innerHTML = `${data.hr} <small style="font-size: 1rem; opacity: 0.7;">bpm</small>`;
    document.getElementById('stat-gl').innerHTML = `${data.glucose} <small style="font-size: 1rem; opacity: 0.7;">mg/dL</small>`;
    document.getElementById('stat-weight').innerHTML = `${data.weight} <small style="font-size: 1rem; opacity: 0.7;">kg</small>`;
    
    // Datos adicionales
    document.getElementById('stat-age').textContent = `${data.age} años`;
    document.getElementById('stat-blood').textContent = data.blood;
    
    const historyEl = document.getElementById('stat-history');
    if (historyEl) {
        historyEl.innerHTML = data.history.map(h => `<div style="padding: 0.4rem 0; border-bottom: 1px solid rgba(255,255,255,0.05);"><i class="fa-solid fa-check-circle" style="color: #2ecc71; font-size: 0.8rem; margin-right: 0.5rem;"></i> ${h}</div>`).join('');
    }

    const patientTag = document.getElementById('active-patient-tag');
    const patientNameSpan = document.getElementById('active-patient-name');
    if (patientTag && patientNameSpan) {
        patientTag.style.display = 'block';
        patientNameSpan.textContent = patientName;
    }

    // Efecto visual de actualización
    const panel = document.getElementById('clinical-analysis-panel');
    if (panel) {
        panel.style.boxShadow = '0 0 30px rgba(77, 171, 245, 0.4)';
        panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
            panel.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        }, 1500);
    }
};

window.closeStatsModal = function() {
    const modal = document.getElementById('stats-modal');
    if (modal) modal.remove();
};




window.markAllAsRead = function() {
    const badge = document.getElementById('notif-badge-el');
    const list = document.getElementById('notif-list');
    
    if (badge) badge.style.display = 'none';
    if (list) {
        list.innerHTML = `
            <div style="padding: 2rem; text-align: center; color: var(--text-muted);">
                <i class="fa-solid fa-check-double" style="font-size: 2rem; display: block; margin-bottom: 1rem; opacity: 0.3;"></i>
                No tienes notificaciones pendientes.
            </div>
        `;
    }
};
