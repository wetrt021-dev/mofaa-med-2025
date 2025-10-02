// --- Global Data and Utility Functions ---

// Student Data [cite: 157-161]
const studentsData = [
    { id: '240311791', name: 'ودود لؤي', lastName: 'الشعبان', father: 'لؤي', mother: 'مجدولين', university: 'حمص', nationalId: '04080040026', compId: '8135', nationality: 'عربي سوري', gender: 'ذكر', avg2400: 2349, grades: { physics: 81, chemistry: 88, english1: 67, biology: 91, history: 91, genetics: 94, statistics: 85, english2: 70, anatomy: 90, physiology: 86 } },
    { id: '240314159', name: 'هود غياث', lastName: 'قصراوي', father: 'غياث', mother: 'نادين', university: 'حمص', nationalId: '04140072039', compId: '8211', nationality: 'عربي سوري', gender: 'ذكر', avg2400: 2377, grades: { physics: 75, chemistry: 67, english1: 74, biology: 78, history: 86, genetics: 86, statistics: 81, english2: 87, anatomy: 83, physiology: 80 } },
    { id: '240314160', name: 'هود ماجد', lastName: 'شحود', father: 'ماجد', mother: 'جميلة', university: 'حمص', nationalId: '04140061505', compId: '8124', nationality: 'عربي سوري', gender: 'ذكر', avg2400: 2339, grades: { physics: 65, chemistry: 70, english1: 65, biology: 58, history: 62, genetics: 85, statistics: 70, english2: 75, anatomy: 83, physiology: 65 } },
    { id: '240318976', name: 'هيا أسامة', lastName: 'الديب', father: 'أسامة', mother: 'ايمان', university: 'حمص', nationalId: '04010965989', compId: '7719', nationality: 'عربي سوري', gender: 'انثى', avg2400: 2342, grades: { physics: 73, chemistry: 60, english1: 83, biology: 78, history: 70, genetics: 61, statistics: 68, english2: 86, anatomy: 53, physiology: 60 } }
];

// Practical Grades Data [cite: 162-182] - Combined and structured for easier lookup
const practicalGrades = [
    { studentId: '240311791', subject: 'الفيزيولوجيا الطبية', أعمال: 10, مذاكرة: 9, امتحان: 10 },
    { studentId: '240314159', subject: 'الفيزيولوجيا الطبية', أعمال: 10, مذاكرة: 4, امتحان: 10 },
    { studentId: '240314160', subject: 'الفيزيولوجيا الطبية', أعمال: 8, مذاكرة: 7, امتحان: 8 },
    { studentId: '240318976', subject: 'الفيزيولوجيا الطبية', أعمال: 10, مذاكرة: 9, امتحان: 8 },
    { studentId: '240311791', subject: 'التشريح العام', أعمال: 10, مذاكرة: 7, امتحان: 7 },
    { studentId: '240314159', subject: 'التشريح العام', أعمال: 8, مذاكرة: 8, امتحان: 5 },
    { studentId: '240314160', subject: 'التشريح العام', أعمال: 8, مذاكرة: 6, امتحان: 8 },
    { studentId: '240318976', subject: 'التشريح العام', أعمال: 9, مذاكرة: 9, امتحان: 8 },
    { studentId: '240311791', subject: 'الفيزياء', أعمال: 8, مذاكرة: 10, امتحان: 8 },
    { studentId: '240314159', subject: 'الفيزياء', أعمال: 7, مذاكرة: 2, امتحان: 8 },
    { studentId: '240314160', subject: 'الفيزياء', أعمال: 7, مذاكرة: 8, امتحان: 7 },
    { studentId: '240318976', subject: 'الفيزياء', أعمال: 8, مذاكرة: 3, امتحان: 3 },
    { studentId: '240311791', subject: 'الكيمياء', أعمال: 10, مذاكرة: 7, امتحان: 8 },
    { studentId: '240314159', subject: 'الكيمياء', أعمال: 10, مذاكرة: 8, امتحان: 6 },
    { studentId: '240314160', subject: 'الكيمياء', أعمال: 10, مذاكرة: 9, امتحان: 6 },
    { studentId: '240318976', subject: 'الكيمياء', أعمال: 10, مذاكرة: 10, امتحان: 6 },
    { studentId: '240311791', subject: 'بيولوجيا الخلية', أعمال: 10, مذاكرة: 9, امتحان: 9 },
    { studentId: '240314159', subject: 'بيولوجيا الخلية', أعمال: 10, مذاكرة: 1, امتحان: 2 },
    { studentId: '240314160', subject: 'بيولوجيا الخلية', أعمال: 10, مذاكرة: 5, امتحان: 6 },
    { studentId: '240318976', subject: 'بيولوجيا الخلية', أعمال: 10, مذاكرة: 6.5, امتحان: 6.5 }
];

// Subjects list for Page 2 and calculation
const subjects = [
    { key: 'physics', name: 'الفيزياء', semester: 1 },
    { key: 'chemistry', name: 'الكيمياء', semester: 1 },
    { key: 'english1', name: 'اللغة الإنكليزية 1', semester: 1 },
    { key: 'biology', name: 'بيولوجيا الخلية', semester: 1 },
    { key: 'history', name: 'تاريخ العلوم الطبية', semester: 1 },
    { key: 'genetics', name: 'الوراثة الطبية', semester: 2 },
    { key: 'statistics', name: 'الإحصاء', semester: 2 },
    { key: 'english2', name: 'اللغة الإنكليزية 2', semester: 2 },
    { key: 'anatomy', name: 'التشريح العام', semester: 2 },
    { key: 'physiology', name: 'الفيزيولوجيا الطبية', semester: 2 }
];

// Wishes List [cite: 183-228]
const wishesList = [
    { id: 1, name: 'الطب البشري', city: 'دمشق', type: 'عام', minAvg: 90.89 },
    { id: 2, name: 'الطب البشري', city: 'حلب', type: 'عام', minAvg: 85.79 },
    { id: 3, name: 'الطب البشري', city: 'اللاذقية', type: 'عام', minAvg: 89.38 },
    { id: 4, name: 'الطب البشري', city: 'طرطوس', type: 'عام', minAvg: 90.701 },
    { id: 5, name: 'الطب البشري', city: 'حمص', type: 'عام', minAvg: 86.41 },
    { id: 6, name: 'الطب البشري', city: 'حماه', type: 'عام', minAvg: 88.46 },
    { id: 7, name: 'الطب البشري', city: 'دير الزور', type: 'عام', minAvg: 0 },
    { id: 8, name: 'طب الأسنان', city: 'دمشق', type: 'عام', minAvg: 84.95 },
    { id: 9, name: 'طب الأسنان', city: 'حلب', type: 'عام', minAvg: 83.037 },
    { id: 10, name: 'طب الأسنان', city: 'اللاذقية', type: 'عام', minAvg: 82.77 },
    { id: 11, name: 'طب الأسنان', city: 'حمص', type: 'عام', minAvg: 80.401 },
    { id: 12, name: 'طب الأسنان', city: 'حماه', type: 'عام', minAvg: 79.263 },
    { id: 13, name: 'طب الأسنان', city: 'طرطوس', type: 'عام', minAvg: 81.37 },
    { id: 14, name: 'طب الأسنان', city: 'الحسكة', type: 'عام', minAvg: 0 },
    { id: 15, name: 'الصيدلة', city: 'دمشق', type: 'عام', minAvg: 75.48 },
    { id: 16, name: 'الصيدلة', city: 'حلب', type: 'عام', minAvg: 68.769 },
    { id: 17, name: 'الصيدلة', city: 'اللاذقية', type: 'عام', minAvg: 72.77 },
    { id: 18, name: 'الصيدلة', city: 'حمص', type: 'عام', minAvg: 66.012 },
    { id: 19, name: 'الصيدلة', city: 'حماه', type: 'عام', minAvg: 67.99 },
    { id: 20, name: 'الصيدلة', city: 'طرطوس', type: 'عام', minAvg: 73.69 },
    { id: 21, name: 'الصيدلة', city: 'الرقة', type: 'عام', minAvg: 0 },
    { id: 22, name: 'الطب البشري', city: 'دمشق', type: 'موازي', minAvg: 88.95 },
    { id: 23, name: 'الطب البشري', city: 'حلب', type: 'موازي', minAvg: 83.85 },
    { id: 24, name: 'الطب البشري', city: 'اللاذقية', type: 'موازي', minAvg: 87.44 },
    { id: 25, name: 'الطب البشري', city: 'طرطوس', type: 'موازي', minAvg: 88.13 },
    { id: 26, name: 'الطب البشري', city: 'حمص', type: 'موازي', minAvg: 85.01 },
    { id: 27, name: 'الطب البشري', city: 'حماه', type: 'موازي', minAvg: 86.21 },
    // Missing ID 28
    { id: 29, name: 'طب الأسنان', city: 'دمشق', type: 'موازي', minAvg: 82.98 },
    { id: 30, name: 'طب الأسنان', city: 'حلب', type: 'موازي', minAvg: 81.58 },
    { id: 31, name: 'طب الأسنان', city: 'اللاذقية', type: 'موازي', minAvg: 80.9 },
    { id: 32, name: 'طب الأسنان', city: 'حمص', type: 'موازي', minAvg: 78.531 },
    { id: 33, name: 'طب الأسنان', city: 'حماه', type: 'موازي', minAvg: 77.393 },
    { id: 34, name: 'طب الأسنان', city: 'طرطوس', type: 'موازي', minAvg: 79.5 },
    // Missing ID 35
    { id: 36, name: 'الصيدلة', city: 'دمشق', type: 'موازي', minAvg: 68.5 },
    { id: 37, name: 'الصيدلة', city: 'حلب', type: 'موازي', minAvg: 0 },
    { id: 38, name: 'الصيدلة', city: 'اللاذقية', type: 'موازي', minAvg: 65.79 },
    { id: 39, name: 'الصيدلة', city: 'حمص', type: 'موازي', minAvg: 0 },
    { id: 40, name: 'الصيدلة', city: 'حماه', type: 'موازي', minAvg: 0 },
    { id: 41, name: 'الصيدلة', city: 'طرطوس', type: 'موازي', minAvg: 66.057 },
    // Missing ID 42
    { id: 43, name: 'الطب البشري', city: 'دمشق', type: 'ملتزم', minAvg: 78.98 },
    { id: 44, name: 'الطب البشري', city: 'حلب', type: 'ملتزم', minAvg: 75.875 },
    { id: 45, name: 'الطب البشري', city: 'اللاذقية', type: 'ملتزم', minAvg: 78.34 },
    { id: 46, name: 'الطب البشري', city: 'طرطوس', type: 'ملتزم', minAvg: 79.598 },
    { id: 47, name: 'الطب البشري', city: 'حمص', type: 'ملتزم', minAvg: 77.45 },
    { id: 48, name: 'الطب البشري', city: 'حماه', type: 'ملتزم', minAvg: 76.73 }
];

// Utility function to convert number to Arabic text [cite: 36]
function numberToArabicText(n) {
    if (n === 100) return "مئة";
    if (n === 0) return "صفر";
    const units = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
    const tens = ["", "عشرة", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
    const teens = ["عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];

    const num = Math.floor(n);

    if (num < 10) return units[num];
    if (num < 20) return teens[num - 10];
    if (num < 100) {
        const u = num % 10;
        const t = Math.floor(num / 10);
        return u === 0 ? tens[t] : units[u] + " و" + tens[t];
    }
    return n.toString(); // Fallback for out of range
}

// Global state for temporary data storage [cite: 241]
let appState = JSON.parse(localStorage.getItem('appState')) || {
    isLoggedIn: false,
    user: null,
    compCode: null,
    paymentCode: null,
    hasPaid: false,
    wishes: [],
    resultsCheckCount: 0,
    isDarkMode: false,
    registeredEmail: null,
    registeredPassword: null
};

// Save state to localStorage
function saveState() {
    localStorage.setItem('appState', JSON.stringify(appState));
}

// Function to generate random 10-digit number
function generateRandomCode() {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

// Function to calculate averages [cite: 38, 39]
function calculateAverages(student) {
    const grades = student.grades;
    const avgSecPercent = (student.avg2400 / 2400) * 100; // Secondary average in %

    const semester1Grades = subjects.filter(s => s.semester === 1).map(s => grades[s.key]);
    const semester2Grades = subjects.filter(s => s.semester === 2).map(s => grades[s.key]);

    const avgSem1 = semester1Grades.reduce((sum, grade) => sum + grade, 0) / semester1Grades.length;
    const avgSem2 = semester2Grades.reduce((sum, grade) => sum + grade, 0) / semester2Grades.length;

    // Metal Alfarz: 30% Sem1 + 30% Sem2 + 40% Secondary
    const sortingAvg = (0.3 * avgSem1) + (0.3 * avgSem2) + (0.4 * avgSecPercent);

    return {
        avgSec2400: student.avg2400.toFixed(0),
        avgSecPercent: avgSecPercent.toFixed(4), // No rounding [cite: 42]
        avgSem1: avgSem1.toFixed(4),
        avgSem2: avgSem2.toFixed(4),
        sortingAvg: sortingAvg.toFixed(4),
        failCount: subjects.filter(s => grades[s.key] < 60).length
    };
}

// --- Navigation and Theme ---

// Show custom modal (pop-up) [cite: 244]
function showModal(type, title, message) {
    const modal = document.getElementById('custom-modal');
    const titleEl = document.getElementById('modal-title');
    const messageEl = document.getElementById('modal-message');
    const iconEl = document.getElementById('modal-icon');

    titleEl.textContent = title;
    messageEl.textContent = message;

    // Reset classes
    modal.className = 'modal';
    iconEl.className = 'modal-icon';
    modal.querySelector('.modal-content').className = 'modal-content officially-styled';

    if (type === 'success') {
        modal.classList.add('modal-success');
        iconEl.innerHTML = '<i class="fas fa-check-circle"></i>';
        modal.querySelector('.modal-content').style.borderColor = 'var(--color-accent)';
    } else if (type === 'error') {
        modal.classList.add('modal-error');
        iconEl.innerHTML = '<i class="fas fa-times-circle"></i>';
        modal.querySelector('.modal-content').style.borderColor = '#cc0000';
    } else if (type === 'info') {
        modal.classList.add('modal-info');
        iconEl.innerHTML = '<i class="fas fa-info-circle"></i>';
        modal.querySelector('.modal-content').style.borderColor = 'var(--color-dark-blue)';
    } else {
        iconEl.innerHTML = '';
        modal.querySelector('.modal-content').style.borderColor = 'var(--color-primary)';
    }

    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('custom-modal').style.display = 'none';
}

// Page navigation [cite: 231]
function showPage(pageId, isBack = false) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.display = 'none';
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        // Handle student auth for restricted pages
        if (targetPage.dataset.authRequired === 'true' && !appState.isLoggedIn) {
             // In a real application, this would redirect to login. Here, we show an error.
             showModal('error', 'خطأ في الوصول', 'يجب عليك تسجيل الدخول أولاً للوصول لهذه الصفحة.');
             return;
        }

        targetPage.style.display = 'block';
        
        // Dynamic title update (Page Header Title)
        const titleEl = targetPage.querySelector('.page-header-title h2');
        if (titleEl) {
            titleEl.innerHTML = targetPage.dataset.title || 'المفاضلة';
        }

        // Add special animation class (e.g., slide-in-top) on navigation
        targetPage.classList.remove('fade-in', 'slide-in-top', 'slide-in-bottom');
        targetPage.classList.add(isBack ? 'fade-in' : 'slide-in-top');
        
        // Run specific page initialization logic
        if (pageId === 'page-two') initPageTwo();
        if (pageId === 'page-four') initPageFour();
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Overlay Menu [cite: 245]
function openNav() {
    document.getElementById("nav-overlay").style.width = "100%";
}

function closeNav() {
    document.getElementById("nav-overlay").style.width = "0%";
}

// Theme Toggle [cite: 230]
function toggleTheme() {
    const body = document.body;
    const toggleBtn = document.getElementById('theme-toggle');
    appState.isDarkMode = !appState.isDarkMode;
    
    if (appState.isDarkMode) {
        body.classList.add('dark-mode');
        toggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        body.classList.remove('dark-mode');
        toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    saveState();
}

// Apply initial theme
function applyInitialTheme() {
    if (appState.isDarkMode) {
        document.body.classList.add('dark-mode');
        document.getElementById('theme-toggle').innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.body.classList.remove('dark-mode');
        document.getElementById('theme-toggle').innerHTML = '<i class="fas fa-sun"></i>';
    }
    // Initialize birth year/month/day dropdowns on load
    initializeDateDropdowns();
    // Show the initial page
    showPage('welcome-page');
}

document.addEventListener('DOMContentLoaded', applyInitialTheme);
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);


// --- Authentication (Welcome, Register, Login) ---

function handleRegistration(stage) {
    if (stage === 'reg') {
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const confirmPassword = document.getElementById('reg-confirm-password').value;

        if (!email || !password || !confirmPassword) {
            return showModal('error', 'خطأ في الإدخال', 'الرجاء ملء جميع الحقول.');
        }

        if (password !== confirmPassword) {
            return showModal('error', 'خطأ في كلمة السر', 'كلمة السر وتأكيدها غير متطابقين.');
        }

        // Simulate sending email and saving temp data
        appState.registeredEmail = email;
        appState.registeredPassword = password;
        saveState();

        // Simulate a fixed verification code for simplicity
        localStorage.setItem('verificationCode', '1234'); // Temp code
        
        showPage('verification-page');
        showModal('info', 'تم الإرسال', `تم إرسال رمز التوثيق (1234) إلى ${email} (لأغراض العرض). [cite: 15]`);

    } else if (stage === 'verify') {
        const enteredCode = document.getElementById('verification-code').value;
        const correctCode = localStorage.getItem('verificationCode');

        if (enteredCode === correctCode) {
            // Success: save final account and clear temp code
            appState.user = { email: appState.registeredEmail, password: appState.registeredPassword }; // [cite: 17]
            appState.registeredEmail = null;
            appState.registeredPassword = null;
            localStorage.removeItem('verificationCode');
            saveState();
            showModal('success', 'نجاح التوثيق', 'تم توثيق حسابك بنجاح. يمكنك الآن تسجيل الدخول. [cite: 19]');
            showPage('welcome-page');
        } else {
            showModal('error', 'خطأ في الرمز', 'رمز التوثيق غير صحيح. [cite: 16]');
        }
    }
}

function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (appState.user && appState.user.email === email && appState.user.password === password) {
        appState.isLoggedIn = true;
        saveState();
        showModal('success', 'نجاح تسجيل الدخول', `أهلاً بك ${email}.`);
        showPage('page-one'); // Go to the first functional page
    } else {
        showModal('error', 'خطأ في تسجيل الدخول', 'البريد الإلكتروني أو كلمة السر غير صحيحة، أو الحساب غير موثق. [cite: 9]');
    }
}


// --- Page 1: Competition Code Generation ---

// Initialize Date dropdowns [cite: 27]
function initializeDateDropdowns() {
    const daySelect = document.getElementById('birth-day');
    const monthSelect = document.getElementById('birth-month');
    const yearSelect = document.getElementById('birth-year');

    // Days (1-31)
    for (let i = 1; i <= 31; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        daySelect.appendChild(option);
    }

    // Months (1-12)
    for (let i = 1; i <= 12; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        monthSelect.appendChild(option);
    }

    // Years (2000-2010) [cite: 27]
    for (let i = 2010; i >= 2000; i--) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        yearSelect.appendChild(option);
    }
}

let currentStudent = null;

function searchStudent() {
    const searchInput = document.getElementById('exam-num-search').value.trim();
    const searchResultsDiv = document.getElementById('student-search-results');
    const studentCardPreview = document.getElementById('student-card-preview');
    const dataEntryDiv = document.getElementById('student-data-entry');
    const nextBtn = document.getElementById('next-to-page-two');

    searchResultsDiv.style.display = 'none';
    dataEntryDiv.style.display = 'none';
    nextBtn.disabled = true;

    if (searchInput.length < 2) {
        return showModal('info', 'تنبيه', 'الرجاء إدخال حرفين على الأقل للبحث.');
    }

    // Find student by exam ID or partial ID [cite: 22]
    const student = studentsData.find(s => s.id.includes(searchInput));

    if (student) {
        currentStudent = student;
        searchResultsDiv.style.display = 'block';

        studentCardPreview.innerHTML = `
            <div class="card-info">
                <h4 class="dark-green-text"><i class="fas fa-user-circle"></i> ${student.name} ${student.lastName}</h4>
                <p>الرقم الامتحاني: <strong>${student.id}</strong></p>
            </div>
            <p class="gray-text mt-2 text-center">انقر لملء البيانات</p>
        `;
        // Match information [cite: 25, 26]
        document.getElementById('full-name').value = student.name;
        document.getElementById('last-name').value = student.lastName;
        document.getElementById('father-name').value = student.father;
        document.getElementById('mother-name').value = student.mother;
        
    } else {
        currentStudent = null;
        showModal('error', 'خطأ في البحث', 'لم يتم العثور على طالب يطابق الرقم الامتحاني المدخل.');
    }
}

// Open student data entry area
function openStudentDataEntry() {
    if (!currentStudent) return;

    const dataEntryDiv = document.getElementById('student-data-entry');
    dataEntryDiv.style.display = 'block';
    dataEntryDiv.scrollIntoView({ behavior: 'smooth' });

    // Display all student information in the hidden section [cite: 26]
    let studentDetails = `
        <h4 class="dark-blue-text text-center"><i class="fas fa-id-card-alt"></i> بطاقة معلومات الطالب</h4>
        <div class="official-border mt-3 p-3">
            <p><strong>الاسم:</strong> ${currentStudent.name}</p>
            <p><strong>الكنية:</strong> ${currentStudent.lastName}</p>
            <p><strong>اسم الأب:</strong> ${currentStudent.father}</p>
            <p><strong>اسم الأم:</strong> ${currentStudent.mother}</p>
            <p><strong>الجامعة:</strong> ${currentStudent.university}</p>
            <p><strong>الجنس:</strong> ${currentStudent.gender}</p>
            <p><strong>الرقم الوطني:</strong> ${currentStudent.nationalId}</p>
            <p><strong>الرقم الجامعي:</strong> ${currentStudent.compId}</p>
        </div>
    `;

    // Temporarily append the full details to the card preview before data entry
    const studentCardPreview = document.getElementById('student-card-preview');
    studentCardPreview.innerHTML = studentDetails;
}


// Generate the competition code [cite: 28]
function generateCompetitionCode() {
    const mobile = document.getElementById('mobile-num').value.trim();
    const phone = document.getElementById('phone-num').value.trim();
    const address = document.getElementById('address').value.trim();
    const day = document.getElementById('birth-day').value;
    const month = document.getElementById('birth-month').value;
    const year = document.getElementById('birth-year').value;

    if (!mobile || !phone || !address || !day || !month || !year) {
        return showModal('error', 'خطأ في البيانات', 'الرجاء إدخال جميع معلومات الاتصال والميلاد بدقة.');
    }
    
    if (appState.compCode && appState.user.id === currentStudent.id) {
        showModal('info', 'رمز موجود', `رمز التقدم الخاص بك هو: ${appState.compCode}`);
        document.getElementById('comp-code-box').textContent = appState.compCode;
        document.getElementById('competition-code-display').style.display = 'block';
        document.getElementById('next-to-page-two').disabled = false;
        return;
    }

    // Success: Generate and save code
    const compCode = generateRandomCode();
    appState.compCode = compCode;
    appState.user.id = currentStudent.id;
    appState.user.mobile = mobile;
    appState.user.phone = phone;
    appState.user.address = address;
    appState.user.dob = `${year}-${month}-${day}`; // Format YYYY-MM-DD
    appState.user.studentInfo = currentStudent; // Save student details
    saveState();

    document.getElementById('comp-code-box').textContent = compCode;
    document.getElementById('competition-code-display').style.display = 'block';
    document.getElementById('next-to-page-two').disabled = false;
    showModal('success', 'تم التوليد', 'تم توليد رمز التقدم بنجاح! احتفظ به.');
}

function copyCompetitionCode() {
    const code = document.getElementById('comp-code-box').textContent;
    navigator.clipboard.writeText(code).then(() => {
        showModal('success', 'تم النسخ', 'تم نسخ رمز التقدم بنجاح.');
    }).catch(err => {
        showModal('error', 'خطأ في النسخ', 'لم يتمكن المتصفح من النسخ، يرجى النسخ يدوياً.');
    });
}


// --- Page 2: Student Info & Grades Display ---

function loginToPageTwo() {
    const compCode = document.getElementById('p2-comp-code').value.trim();
    const examNum = document.getElementById('p2-exam-num').value.trim();
    const displayDiv = document.getElementById('student-grades-display');

    if (compCode !== appState.compCode || examNum !== appState.user.studentInfo.id) {
        displayDiv.style.display = 'none';
        return showModal('error', 'خطأ في تسجيل الدخول', 'رمز التقدم أو الرقم الامتحاني غير صحيح.');
    }

    displayDiv.style.display = 'block';
    displayStudentGrades(appState.user.studentInfo);
}

function displayStudentGrades(student) {
    const gradesTableBody = document.getElementById('p2-grades-table');
    const secAvgTableBody = document.getElementById('p2-sec-avg-table');
    const sortingAvgTableBody = document.getElementById('p2-sorting-avg-table');
    const studentNameEl = document.getElementById('p2-student-name');
    
    gradesTableBody.innerHTML = '';
    secAvgTableBody.innerHTML = '';
    sortingAvgTableBody.innerHTML = '';

    studentNameEl.innerHTML = `${student.name} ${student.father} ${student.lastName} (والدته: ${student.mother}) [cite: 35]`;

    const averages = calculateAverages(student);

    // 1. Grades Table [cite: 36, 37]
    subjects.forEach(subject => {
        const grade = student.grades[subject.key];
        const status = grade >= 60 ? 'ناجح' : 'راسب';
        const statusClass = grade >= 60 ? 'status-pass' : 'status-fail';

        gradesTableBody.innerHTML += `
            <tr>
                <td>${subject.name} (${subject.semester === 1 ? 'ف1' : 'ف2'})</td>
                <td>${grade}</td>
                <td>${numberToArabicText(grade)}</td>
                <td class="${statusClass}">${status}</td>
            </tr>
        `;
    });

    // 2. Secondary Average Table [cite: 38]
    secAvgTableBody.innerHTML = `
        <tr>
            <td>${averages.avgSec2400}</td>
            <td>${averages.avgSecPercent}%</td>
        </tr>
    `;

    // 3. Sorting Averages Table [cite: 39]
    sortingAvgTableBody.innerHTML = `
        <tr>
            <td>${averages.avgSem1}%</td>
            <td>${averages.avgSem2}%</td>
            <td><strong class="gold-text">${averages.sortingAvg}%</strong></td>
        </tr>
    `;
    
    // Save averages to state for later use
    appState.user.averages = averages;
    saveState();
}

// Initializer for Page 2
function initPageTwo() {
    // Attempt to pre-fill/display if data exists
    if (appState.compCode && appState.user.studentInfo) {
        document.getElementById('p2-comp-code').value = appState.compCode;
        document.getElementById('p2-exam-num').value = appState.user.studentInfo.id;
        loginToPageTwo();
    }
}


// --- Page 3: Fees Payment ---

function inquireFees() {
    const compCode = document.getElementById('p3-comp-code').value.trim();
    const displayArea = document.getElementById('fees-display-area');
    const nextBtn = document.getElementById('next-to-page-four');

    if (compCode !== appState.compCode) {
        displayArea.style.display = 'none';
        nextBtn.disabled = true;
        return showModal('error', 'خطأ في الرمز', 'رمز التقدم للمفاضلات غير صحيح.');
    }

    displayArea.style.display = 'block';

    const student = appState.user.studentInfo;
    document.getElementById('p3-student-info').innerHTML = `
        الاسم الثلاثي: <strong>${student.name} ${student.father} ${student.lastName}</strong> | الرقم الامتحاني: <strong>${student.id}</strong>
    `;

    if (!appState.paymentCode) {
        appState.paymentCode = generateRandomCode(); // [cite: 47]
        saveState();
    }
    
    document.getElementById('payment-code-box').textContent = appState.paymentCode;
    nextBtn.disabled = !appState.hasPaid;
}

function confirmPayment() {
    // In a real application, this would contact a payment gateway.
    // Here, we simulate immediate success.
    
    if (!appState.paymentCode) {
        return showModal('error', 'خطأ', 'الرجاء النقر على استعلام أولاً.');
    }

    appState.hasPaid = true;
    saveState();
    
    showModal('success', 'تأكيد الدفع', 'تم تأكيد العملية بنجاح. يمكنك الآن الانتقال للصفحة التالية لإدخال الرغبات.');
    document.getElementById('next-to-page-four').disabled = false;
}


// --- Page 4: Wishes Entry ---

function loginToPageFour() {
    const compCode = document.getElementById('p4-comp-code').value.trim();
    const entryArea = document.getElementById('wishes-entry-area');
    
    if (compCode !== appState.compCode) {
        entryArea.style.display = 'none';
        return showModal('error', 'خطأ في الرمز', 'رمز التقدم للمفاضلة غير صحيح.');
    }
    
    if (!appState.hasPaid) {
        entryArea.style.display = 'none';
        return showModal('error', 'خطأ في الدفع', 'يجب دفع رسوم المفاضلة أولاً قبل إدخال الرغبات.');
    }

    entryArea.style.display = 'block';
    
    const student = appState.user.studentInfo;
    document.getElementById('p4-student-name').innerHTML = `${student.name} ${student.father} ${student.lastName} (والدته: ${student.mother}) [cite: 54]`;

    populateWishesDropdown();
    renderWishesTable();
}

// Initializer for Page 4
function initPageFour() {
    // Attempt to pre-fill/display if data exists
    if (appState.compCode && appState.user.studentInfo) {
        document.getElementById('p4-comp-code').value = appState.compCode;
        loginToPageFour();
    }
}

function populateWishesDropdown() {
    const dropdown = document.getElementById('wish-select');
    dropdown.innerHTML = '<option value="" disabled selected>-- اختر رغبة --</option>'; // [cite: 57]
    
    const selectedIds = appState.wishes.map(w => w.id);
    
    wishesList.forEach(wish => {
        // Hide already selected wishes [cite: 64]
        if (!selectedIds.includes(wish.id)) {
            const option = document.createElement('option');
            option.value = wish.id;
            // Name format: (كلية - نوع القبول - المدينة)
            option.textContent = `${wish.name} - ${wish.type} - ${wish.city}`; 
            dropdown.appendChild(option);
        }
    });
}

function addWish() {
    const dropdown = document.getElementById('wish-select');
    const selectedId = parseInt(dropdown.value);
    
    if (isNaN(selectedId)) {
        return showModal('info', 'تنبيه', 'الرجاء اختيار رغبة من القائمة.');
    }
    
    if (appState.wishes.length >= 25) { // Max 25 wishes [cite: 55]
        return showModal('error', 'خطأ', 'وصلت للحد الأقصى المسموح به من الرغبات (25).');
    }

    const wishToAdd = wishesList.find(w => w.id === selectedId);
    
    // Check if wish is already selected (though dropdown hides it, this is a safety check) [cite: 59]
    if (appState.wishes.some(w => w.id === selectedId)) {
        return showModal('error', 'خطأ', 'لا يمكن اختيار الرغبة مرتين. [cite: 59]');
    }

    appState.wishes.push(wishToAdd);
    saveState();
    
    populateWishesDropdown();
    renderWishesTable();
    dropdown.value = ""; // Reset dropdown after adding
    showModal('success', 'تم الإضافة', `${wishToAdd.name} - ${wishToAdd.city} أضيفت إلى قائمة الرغبات.`);
}

function deleteWish(wishId) {
    // Check if wishes have been confirmed
    if (appState.wishesConfirmed) {
        return showModal('error', 'خطأ', 'تم تأكيد الرغبات، لا يمكن الحذف. [cite: 62]');
    }
    
    appState.wishes = appState.wishes.filter(w => w.id !== wishId);
    saveState();
    
    populateWishesDropdown();
    renderWishesTable();
    showModal('info', 'تم الحذف', 'تم حذف الرغبة بنجاح.');
}

function renderWishesTable() {
    const tableBody = document.getElementById('p4-wishes-table');
    tableBody.innerHTML = ''; // [cite: 61]
    
    appState.wishes.forEach((wish, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${wish.name} - ${wish.type} - ${wish.city}</td>
                <td>
                    <button class="btn-warning" onclick="deleteWish(${wish.id})" ${appState.wishesConfirmed ? 'disabled' : ''}><i class="fas fa-trash-alt"></i> حذف رغبة [cite: 58]</button>
                </td>
            </tr>
        `;
    });
    
    if (appState.wishes.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="3" class="gray-text">لم يتم إدخال أي رغبات بعد.</td></tr>';
    }
    
    // Enable next button if minimum requirements are met and not confirmed
    const nextBtn = document.getElementById('next-to-page-five');
    if (appState.wishes.length >= 5 && !appState.wishesConfirmed) { // Min 5 wishes [cite: 55]
        nextBtn.disabled = true; // Wait for confirmation
    } else if (appState.wishesConfirmed) {
        nextBtn.disabled = false;
    } else {
        nextBtn.disabled = true;
    }
}

function confirmWishes() {
    if (appState.wishesConfirmed) {
        return showModal('info', 'تأكيد', 'تم تأكيد الرغبات مسبقاً.');
    }
    
    if (appState.wishes.length < 5) { // Min 5 wishes [cite: 55]
        return showModal('error', 'خطأ', 'الحد الأدنى لعدد الرغبات هو 5 رغبات.');
    }

    // Warning message before confirmation [cite: 62]
    const confirmation = window.confirm("رسالة تحذيرية: إن ضغطت على زر تأكيد الرغبات فلن يمكنك تعديل هذه الرغبات أبداً. هل أنت متأكد؟");

    if (confirmation) {
        appState.wishesConfirmed = true;
        saveState();
        renderWishesTable(); // Re-render to disable delete buttons
        showModal('success', 'تأكيد الرغبات', 'تم تأكيد رغباتك بنجاح. [cite: 62]');
        document.getElementById('next-to-page-five').disabled = false;
        showPage('page-five'); // Navigate to card page [cite: 63]
    }
}


// --- Page 5: Competition Card Generation (Print Functions) ---

// Show Staff Login [cite: 86]
function showStaffLogin() {
    document.getElementById('staff-login-area').style.display = 'block';
}

// Staff Login [cite: 87]
function loginStaff() {
    const serial = document.getElementById('staff-serial').value.trim();
    const nationalId = document.getElementById('staff-national-id').value.trim();
    
    // Hardcoded staff credentials [cite: 87]
    const correctSerial = '11791';
    const correctNationalId = '0408002001';

    if (serial === correctSerial && nationalId === correctNationalId) {
        showModal('success', 'نجاح تسجيل الدخول', 'تم تسجيل دخول الموظف بنجاح. يتم إنشاء بطاقة شؤون الطلبة.');
        printStaffCard();
    } else {
        showModal('error', 'خطأ في تسجيل الدخول', 'الرقم التسلسلي أو الرقم الوطني للموظف غير صحيح.');
    }
}


// Main print function for both student and staff cards
function generatePrintContent(isStaffCard) {
    if (!appState.wishesConfirmed) {
        showModal('error', 'خطأ', 'يجب تأكيد الرغبات أولاً لطباعة البطاقة.');
        return null;
    }

    const student = appState.user.studentInfo;
    const info = appState.user;
    const averages = appState.user.averages;
    const now = new Date();
    const printDate = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    const printTime = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
    const totalRequestNum = info.compCode + info.paymentCode; // [cite: 73, 93, 135]
    
    const failCount = averages.failCount;
    const status = failCount < 4 ? 'ناجح ومنقول' : 'راسب'; // [cite: 72, 92, 134]

    let content = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${isStaffCard ? 'بطاقة شؤون الطلبة' : 'بطاقة مفاضلة الفرز'} - ${student.name} ${student.lastName}</title>
        <link rel="stylesheet" href="style.css" media="print">
    </head>
    <body>
        <div class="print-card-container">
            <div class="card-header">
                <h1>وزارة التعليم العالي و البحث العلمي ${isStaffCard ? '– شؤون الطلبة' : ''} [cite: 70, 88]</h1>
                ${isStaffCard ? `
                    <h2>مديرية الإمتحانات – السنة التحضيرية [cite: 89]</h2>
                    <h2>جامعة حمص [cite: 90]</h2>
                ` : ''}
                <h2>بطاقة مفاضلة فرز السنة التحضيرية للعام 2025-2026 [cite: 71, 91]</h2>
            </div>

            <div style="text-align: center; margin-bottom: 15px;">
                <h3 style="background-color: #f0f0f0; padding: 5px; border: 1px solid #000;">الحالة: <strong style="color: ${failCount < 4 ? 'green' : 'red'};">${status}</strong></h3>
            </div>
            
            <div class="info-box">
                <div class="data-row"><div class="data-label">رقم الطلب</div><div class="data-value">${totalRequestNum} [cite: 73, 93]</div></div>
                ${isStaffCard ? `
                    <div class="data-row"><div class="data-label">الرقم التسلسلي</div><div class="data-value">9876000 [cite: 94]</div></div>
                ` : ''}
            </div>

            <div class="separator"></div>

            <h3 style="text-align: center; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">معلومات الطالب</h3>
            <div class="info-box">
                <div class="data-row"><div class="data-label">الرقم الامتحاني</div><div class="data-value">${student.id}</div></div>
                <div class="data-row"><div class="data-label">الاسم الثلاثي</div><div class="data-value">${student.name} ${student.father} ${student.lastName}</div></div>
                <div class="data-row"><div class="data-label">اسم الأم</div><div class="data-value">${student.mother}</div></div>
                <div class="data-row"><div class="data-label">الجنسية</div><div class="data-value">${student.nationality}</div></div>
                <div class="data-row"><div class="data-label">الرقم الوطني</div><div class="data-value">${student.nationalId}</div></div>
                ${!isStaffCard ? `<div class="data-row"><div class="data-label">الجامعة</div><div class="data-value">${student.university}</div></div>
                <div class="data-row"><div class="data-label">الجنس</div><div class="data-value">${student.gender}</div></div>
                <div class="data-row"><div class="data-label">الرقم الجامعي</div><div class="data-value">${student.compId}</div></div>` : ''}
                <div class="data-row"><div class="data-label">رقم الهاتف</div><div class="data-value">${info.phone}</div></div>
                <div class="data-row"><div class="data-label">رقم الجوال</div><div class="data-value">${info.mobile}</div></div>
                <div class="data-row"><div class="data-label">تاريخ الميلاد</div><div class="data-value">${info.dob}</div></div>
                <div class="data-row"><div class="data-label">العنوان</div><div class="data-value">${info.address}</div></div>
            </div>

            ${isStaffCard ? `
            <div class="separator"></div>
            <p style="text-align: center; padding: 10px; border: 1px solid #000; background-color: #f0f0f0;">
                تقدم الطالب <strong>${student.name} ${student.father} ${student.lastName}</strong> والدته <strong>${student.mother}</strong> ذو الرقم الجامعي <strong>${student.compId}</strong> الى مفاضلة فرز السنة التحضيرية للعام 2025-2026 لدراسة البطاقة واظهار نتائجها في اقرب وقت ممكن. [cite: 98]
            </p>
            <div class="info-box mt-3">
                <div class="data-row"><div class="data-label">نوع القبول في السنة التحضيرية</div><div class="data-value">عام [cite: 99]</div></div>
                <div class="data-row"><div class="data-label">الفئة التي كان بها الطالب</div><div class="data-value">الفئة السادسة عشر (16) [cite: 100]</div></div>
            </div>
            
            <div class="separator"></div>
            <h3 style="text-align: center; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">درجات العملي الخاصة بالطالب</h3>
            ${generatePracticalGradesTable(student.id)}
            ` : ''}

            <div class="separator"></div>

            <h3 style="text-align: center; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">درجات المواد والمعدلات</h3>
            ${generateGradesSummaryTable(student)}

            <div class="separator"></div>

            <h3 style="text-align: center; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">الرغبات المدخلة</h3>
            ${generateWishesPrintTable()}
            
            ${appState.wishes.length < 10 ? `
                <div class="separator"></div>
                <p style="text-align: center; font-weight: bold; padding: 10px; border: 1px solid #000; background-color: #ffe0e0;">
                    عدد الرغبات التي اخترتها في المفاضلة العامة لا يخولك للتقدم بطلب تسوية في حال رفضت جميع رغباتك [cite: 81, 109]
                </p>
            ` : ''}

            <div class="separator"></div>

            <div class="card-footer print-only">
                <p><strong>رقم البطاقة:</strong> ${generateRandomCode().substring(0, 8)}</p>
                <p><strong>تاريخ ووقت الطباعة:</strong> ${printDate} - ${printTime}</p> [cite: 83, 111, 120]
                
                <div class="stamp-box">
                    ختم عام [cite: 84, 112]
                </div>
                
                ${isStaffCard ? `
                    <div class="signatures">
                        <span><strong>توقيع مدير شؤون الطلاب:</strong> محمود علي أحمد [cite: 113]</span>
                        <span><strong>توقيع مدير الإمتحانات:</strong> رياض جميل ابراهيم [cite: 113]</span>
                        <span><strong>توقيع مدير القبول في الكليات الطبية:</strong> هند عبدالله حبيب [cite: 113]</span>
                    </div>
                ` : ''}
                
                <p style="margin-top: 15px;"><strong>رقم الأرشيف:</strong> ${generateRandomCode().substring(0, 3)} [cite: 114]</p>
                <div class="barcode" title="CCode39 Simulation">(${totalRequestNum}) [cite: 115]</div>
            </div>
            
            <button class="no-print" onclick="window.print()">طباعة البطاقة [cite: 117]</button>
        </div>
    </body>
    </html>
    `;
    return content;
}

function generateWishesPrintTable() {
    let html = `
    <table class="print-table">
        <thead>
            <tr>
                <th>تسلسل الرغبة</th>
                <th>رمز الرغبة</th>
                <th>اسم الرغبة</th>
                <th>المدينة</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    appState.wishes.forEach((wish, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${wish.id}</td>
                <td>${wish.name} - ${wish.type}</td>
                <td>${wish.city}</td>
            </tr>
        `;
    });
    
    html += `</tbody></table>`;
    return html;
}

function generateGradesSummaryTable(student) {
    const grades = student.grades;
    const averages = appState.user.averages;
    let html = `
    <table class="print-table" style="font-size: 0.85em;">
        <thead>
            <tr>
                <th>المادة</th>
                <th>الدرجة</th>
                <th>كتابةً</th>
                <th>المادة</th>
                <th>الدرجة</th>
                <th>كتابةً</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    // Subjects for the two-column layout [cite: 78, 106]
    const semester1Subjects = subjects.filter(s => s.semester === 1);
    const semester2Subjects = subjects.filter(s => s.semester === 2);
    
    const allSubjects = [...semester1Subjects, ...semester2Subjects];
    
    for (let i = 0; i < allSubjects.length; i += 2) {
        const sub1 = allSubjects[i];
        const sub2 = allSubjects[i+1];
        
        html += `<tr>`;
        
        // Col 1 (Subject 1)
        if (sub1) {
            const grade1 = grades[sub1.key];
            html += `
                <td>${sub1.name}</td>
                <td>${grade1}</td>
                <td>${numberToArabicText(grade1)}</td>
            `;
        } else {
            html += `<td colspan="3"></td>`;
        }
        
        // Col 2 (Subject 2)
        if (sub2) {
            const grade2 = grades[sub2.key];
            html += `
                <td>${sub2.name}</td>
                <td>${grade2}</td>
                <td>${numberToArabicText(grade2)}</td>
            `;
        } else {
            html += `<td colspan="3"></td>`;
        }
        
        html += `</tr>`;
    }
    
    // Averages Row
    html += `
        <tr>
            <td colspan="3" style="font-weight: bold; background-color: #f0f0f0;">معدل الثانوية العامة:</td>
            <td colspan="3">${averages.avgSecPercent}% (${averages.avgSec2400}/2400)</td>
        </tr>
        <tr>
            <td colspan="3" style="font-weight: bold; background-color: #f0f0f0;">معدل الفرز:</td>
            <td colspan="3" style="font-weight: bold;">${averages.sortingAvg}%</td>
        </tr>
    `;
    
    html += `</tbody></table>`;
    return html;
}

function generatePracticalGradesTable(studentId) {
    const studentPractical = practicalGrades.filter(g => g.studentId === studentId);
    let html = `
    <table class="print-table">
        <thead>
            <tr>
                <th>اسم المادة</th>
                <th>درجة الأعمال</th>
                <th>المذاكرة</th>
                <th>الإمتحان</th>
                <th>المجموع رقماً</th>
                <th>المجموع كتابةً</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    studentPractical.forEach(item => {
        const total = item.أعمال + item.مذاكرة + item.امتحان;
        html += `
            <tr>
                <td>${item.subject}</td>
                <td>${item.أعمال}</td>
                <td>${item.مذاكرة}</td>
                <td>${item.امتحان}</td>
                <td>${total}</td>
                <td>${numberToArabicText(total)}</td>
            </tr>
        `;
    });
    
    html += `</tbody></table>`;
    return html;
}


// Print Student Card [cite: 69, 118]
function printStudentCard() {
    const content = generatePrintContent(false);
    if (!content) return;
    
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
}

// Print Staff Card [cite: 85, 118]
function printStaffCard() {
    const content = generatePrintContent(true);
    if (!content) return;
    
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
}


// --- Page 6: Results Display ---

function loginToPageSix() {
    const compCode = document.getElementById('p6-comp-code').value.trim();
    const examNum = document.getElementById('p6-exam-num').value.trim();
    const resultsArea = document.getElementById('results-area');

    if (compCode !== appState.compCode || examNum !== appState.user.studentInfo.id) {
        resultsArea.style.display = 'none';
        return showModal('error', 'خطأ في تسجيل الدخول', 'رمز التقدم أو الرقم الامتحاني غير صحيح.');
    }

    resultsArea.style.display = 'block';
    
    // Reset check count and button state
    appState.resultsCheckCount = 0;
    saveState();
    document.getElementById('check-results-btn').disabled = false;
    document.getElementById('print-final-file-btn').disabled = true;
}

function checkResults() {
    appState.resultsCheckCount = (appState.resultsCheckCount || 0) + 1;
    saveState();
    
    const student = appState.user.studentInfo;
    const averages = appState.user.averages;
    const studentSortingAvg = parseFloat(averages.sortingAvg);
    const failCount = averages.failCount;

    if (appState.resultsCheckCount < 4) { // Simulate "Not yet released" [cite: 128]
        return showModal('info', 'لم تصدر النتائج بعد', `لم تصدر النتائج بعد. (محاولة رقم ${appState.resultsCheckCount} من 4)`);
    }

    // After 4 attempts, release results and enable printing
    document.getElementById('check-results-btn').disabled = true;
    document.getElementById('print-final-file-btn').disabled = false; // [cite: 129]

    let acceptedWish = null;
    
    // Determine acceptance based on wishes and minimum average (first accepted wish)
    for (const wish of appState.wishes) {
        // Find wish's minAvg in the main list (using the stored ID)
        const fullWish = wishesList.find(w => w.id === wish.id); 
        const minAvg = fullWish ? fullWish.minAvg : 0; 

        // If minAvg is 0, acceptance is not possible in this simulated scenario for simplicity
        if (minAvg > 0 && studentSortingAvg >= minAvg) {
            acceptedWish = wish;
            break; // Stop at the highest priority accepted wish [cite: 126]
        }
    }

    let resultTitle, resultMessage, resultClass;
    
    if (failCount >= 4) { // Check if student passed preparatory year [cite: 134]
        resultTitle = `راسب في السنة التحضيرية`;
        resultMessage = `عزيزي الطالب، لم يتم قبولك بسبب رسوبك في ${failCount} مواد.`;
        resultClass = 'rejected';
        acceptedWish = null; // No acceptance if failed too many courses
    } else if (acceptedWish) {
        resultTitle = `تهانينا، تم قبولك!`;
        resultMessage = `تم قبولك في: ${acceptedWish.name} - ${acceptedWish.city} (${acceptedWish.type})`;
        resultClass = 'accepted';
        appState.finalAcceptance = acceptedWish; // Save acceptance details
    } else {
        resultTitle = `جميع الرغبات مرفوضة`;
        resultMessage = `عزيزي الطالب، لم تحقق معدل القبول لأي من الرغبات المدخلة. [cite: 127]`;
        resultClass = 'rejected';
        appState.finalAcceptance = null;
    }
    
    saveState();

    // Show result in a custom modal (pop-up) [cite: 126, 127]
    showModal(resultClass === 'accepted' ? 'success' : 'error', resultTitle, `${student.name} ${student.father} ${student.lastName}، ${resultMessage}`);
}


// Print Final Student File [cite: 129]
function printFinalFile() {
    const student = appState.user.studentInfo;
    const info = appState.user;
    const averages = appState.user.averages;
    const now = new Date();
    const printDate = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
    const printTime = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
    const totalRequestNum = info.compCode + info.paymentCode; // [cite: 135]
    
    const failCount = averages.failCount;
    const status = failCount < 4 ? 'ناجح ومنقول' : 'راسب'; // [cite: 134]

    let acceptanceText;
    if (appState.finalAcceptance) {
        const acc = appState.finalAcceptance;
        acceptanceText = `بعد دراسة ملف الطالب تم قبوله في كلية (${acc.name}) في جامعة (${acc.city}) – نوع القبول (${acc.type}) [cite: 151]`;
    } else {
        acceptanceText = 'لم يتم قبول الطالب في أي رغبة أو لم يحقق شروط النجاح في السنة التحضيرية.';
    }

    let content = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ملف الطالب النهائي - ${student.name} ${student.lastName}</title>
        <link rel="stylesheet" href="style.css" media="print">
    </head>
    <body>
        <div class="print-card-container">
            <div class="card-header">
                <h1>وزارة التعليم العالي و البحث العلمي [cite: 130]</h1>
                <h2>السنة التحضيرية في الكليات الطبية [cite: 131]</h2>
                <h2>جامعة حمص [cite: 132]</h2>
                <h2>بطاقة مفاضلة فرز السنة التحضيرية للعام 2025-2026 [cite: 133]</h2>
            </div>

            <div style="text-align: center; margin-bottom: 15px;">
                <h3 style="background-color: #f0f0f0; padding: 5px; border: 1px solid #000;">الحالة: <strong style="color: ${failCount < 4 ? 'green' : 'red'};">${status}</strong></h3>
            </div>
            
            <div class="info-box">
                <div class="data-row"><div class="data-label">رقم الطلب</div><div class="data-value">${totalRequestNum} [cite: 135]</div></div>
            </div>

            <div class="separator"></div>

            <h3 style="text-align: center; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">معلومات الطالب</h3>
            <div class="info-box">
                <div class="data-row"><div class="data-label">الرقم الامتحاني</div><div class="data-value">${student.id}</div></div>
                <div class="data-row"><div class="data-label">الاسم الثلاثي</div><div class="data-value">${student.name} ${student.father} ${student.lastName}</div></div>
                <div class="data-row"><div class="data-label">اسم الأم</div><div class="data-value">${student.mother}</div></div>
                <div class="data-row"><div class="data-label">الجنسية</div><div class="data-value">${student.nationality}</div></div>
                <div class="data-row"><div class="data-label">الرقم الوطني</div><div class="data-value">${student.nationalId}</div></div>
                <div class="data-row"><div class="data-label">رقم الهاتف</div><div class="data-value">${info.phone}</div></div>
                <div class="data-row"><div class="data-label">رقم الجوال</div><div class="data-value">${info.mobile}</div></div>
                <div class="data-row"><div class="data-label">تاريخ الميلاد</div><div class="data-value">${info.dob}</div></div>
                <div class="data-row"><div class="data-label">العنوان</div><div class="data-value">${info.address}</div></div>
            </div>
            
            <div class="separator"></div>
            
            <div class="info-box mt-3">
                <div class="data-row"><div class="data-label">نوع القبول في السنة التحضيرية</div><div class="data-value">عام [cite: 139]</div></div>
                <div class="data-row"><div class="data-label">الفئة التي كان بها الطالب</div><div class="data-value">الفئة السادسة عشر (16) [cite: 140]</div></div>
            </div>

            <div class="separator"></div>

            <h3 style="text-align: center; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">درجات العملي الخاصة بالطالب</h3>
            ${generatePracticalGradesTable(student.id)}

            <div class="separator"></div>

            <h3 style="text-align: center; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">درجات المواد والمعدلات</h3>
            ${generateGradesSummaryTable(student)}

            <div class="separator"></div>

            <h3 style="text-align: center; margin-bottom: 10px; border-bottom: 1px solid #000; padding-bottom: 5px;">الرغبات المدخلة</h3>
            ${generateWishesPrintTable()}
            
            ${appState.wishes.length < 10 ? `
                <div class="separator"></div>
                <p style="text-align: center; font-weight: bold; padding: 10px; border: 1px solid #000; background-color: #ffe0e0;">
                    عدد الرغبات التي اخترها في المفاضلة العامة لا يخولك للتقدم بطلب تسوية في حال رفضت جميع رغباتك [cite: 149]
                </p>
            ` : ''}

            <div class="separator"></div>

            <h3 style="text-align: center; color: #003366; padding: 10px; border: 2px solid #003366; background-color: #e6f0ff;">
                ${acceptanceText}
            </h3>

            <div class="separator"></div>

            <div class="card-footer print-only">
                <p><strong>رقم البطاقة:</strong> ${generateRandomCode().substring(0, 8)}</p>
                <p><strong>تاريخ ووقت الطباعة:</strong> ${printDate} - ${printTime}</p> [cite: 153]
                
                <div class="stamp-box">
                    ختم عام [cite: 154]
                </div>
                
                <div class="signatures">
                    <span><strong>توقيع مدير شؤون الطلاب:</strong> محمود علي أحمد [cite: 155]</span>
                </div>
            </div>
            
            <button class="no-print" onclick="window.print()">طباعة الملف النهائي</button>
        </div>
    </body>
    </html>
    `;
    
    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.focus();
}

// Initial page load to ensure state is checked and theme is applied
// The event listener is at the bottom of the script.