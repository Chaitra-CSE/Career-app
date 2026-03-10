const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const path = require('path');
const multer = require('multer');
const fs = require('fs-extra');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Cache resources
app.use((req, res, next) => {
    res.set('Cache-Control', 'public, max-age=300');
    next();
});

// Session configuration
app.use(session({
  secret: 'rural-career-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ success: false, message: 'Please login first' });
  }
};

// ============= FILE-BASED DATABASE FUNCTIONS =============

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, 'data');
fs.ensureDirSync(DATA_DIR);

// File paths
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const MENTORS_FILE = path.join(DATA_DIR, 'mentors.json');
const RESOURCES_FILE = path.join(DATA_DIR, 'resources.json');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');
const DOWNLOADS_FILE = path.join(DATA_DIR, 'downloads.json');
const LANGUAGE_PREFS_FILE = path.join(DATA_DIR, 'language_prefs.json');

// Initialize data files if they don't exist
async function initDataFiles() {
    console.log('📁 Checking data files...');
    
    // Users file
    if (!await fs.pathExists(USERS_FILE)) {
        await fs.writeJson(USERS_FILE, []);
        console.log('✅ Created users.json');
    }
    
    // Mentors file with sample data
    if (!await fs.pathExists(MENTORS_FILE)) {
        const sampleMentors = [
            {
                id: 1,
                name: 'Sunita Devi',
                expertise: 'Agriculture Expert',
                village: 'Rampur',
                availability: 'Mon-Wed 9AM-5PM',
                contact: '9876543210',
                rating: 4.5,
                image_url: '/images/default-mentor.jpg',
                languages_spoken: ['hi', 'mr']
            },
            {
                id: 2,
                name: 'Ravi Kumar',
                expertise: 'Software Developer',
                village: 'Any',
                availability: 'Weekends 10AM-4PM',
                contact: '9876543211',
                rating: 4.8,
                image_url: '/images/default-mentor.jpg',
                languages_spoken: ['en', 'hi', 'kn']
            },
            {
                id: 3,
                name: 'Kavita Sharma',
                expertise: 'Design Coach',
                village: 'Nagpur',
                availability: 'Tue-Thu 2PM-6PM',
                contact: '9876543212',
                rating: 4.2,
                image_url: '/images/default-mentor.jpg',
                languages_spoken: ['hi', 'mr', 'en']
            },
            {
                id: 4,
                name: 'Dr. Meena Singh',
                expertise: 'Local Clinic Doctor',
                village: 'Any',
                availability: 'Mon-Fri 6PM-8PM',
                contact: '9876543213',
                rating: 4.9,
                image_url: '/images/default-mentor.jpg',
                languages_spoken: ['hi', 'te', 'ta']
            },
            {
                id: 5,
                name: 'Arjun Patel',
                expertise: 'Architecture Student',
                village: 'Pune',
                availability: 'Sat-Sun 11AM-3PM',
                contact: '9876543214',
                rating: 4.0,
                image_url: '/images/default-mentor.jpg',
                languages_spoken: ['en', 'hi', 'mr']
            },
            {
                id: 6,
                name: 'Lakshmi Krishnan',
                expertise: 'Nursing Trainer',
                village: 'Chennai',
                availability: 'Mon-Fri 10AM-2PM',
                contact: '9876543215',
                rating: 4.7,
                image_url: '/images/default-mentor.jpg',
                languages_spoken: ['ta', 'te', 'en']
            },
            {
                id: 7,
                name: 'Basavaraj Gouda',
                expertise: 'Agri-scientist',
                village: 'Hubli',
                availability: 'Weekdays 4PM-7PM',
                contact: '9876543216',
                rating: 4.6,
                image_url: '/images/default-mentor.jpg',
                languages_spoken: ['kn', 'te', 'hi']
            }
        ];
        await fs.writeJson(MENTORS_FILE, sampleMentors);
        console.log('✅ Created mentors.json with sample data');
    }
    
    // Resources file with sample data
    if (!await fs.pathExists(RESOURCES_FILE)) {
        const sampleResources = [
            {
                id: 1,
                title: 'Basic Computer Skills',
                description: 'Learn computer fundamentals',
                title_local: {
                    hi: 'बेसिक कंप्यूटर सीखें',
                    mr: 'मूलभूत संगणक शिक्षा',
                    kn: 'ಮೂಲ ಕಂಪ್ಯೂಟರ್ ಕಲಿಯಿರಿ',
                    te: 'బేసిక్ కంప్యూటర్ నేర్చుకోండి',
                    ta: 'அடிப்படை கணினி கற்க'
                },
                description_local: {
                    hi: 'कंप्यूटर की बुनियादी जानकारी आसान भाषा में',
                    mr: 'संगणकाचे मूलभूत धडे सोप्या भाषेत',
                    kn: 'ಕಂಪ್ಯೂಟರ್ ಮೂಲಭೂತ ಅಂಶಗಳು ಕನ್ನಡದಲ್ಲಿ',
                    te: 'కంప్యూటర్ ప్రాథమిక అంశాలు తెలుగులో',
                    ta: 'கணினி அடிப்படைகள் தமிழில்'
                },
                category: 'Technology',
                file_path: '/files/basic_computing_en.pdf',
                language: 'English',
                language_code: 'en',
                downloads: 150
            },
            {
                id: 2,
                title: 'Web Development Basics',
                description: 'Start learning HTML, CSS, JavaScript',
                title_local: null,
                description_local: null,
                category: 'Technology',
                file_path: '/files/web_dev_basics_en.pdf',
                language: 'English',
                language_code: 'en',
                downloads: 180
            },
            {
                id: 3,
                title: 'Government Job Guide',
                description: 'How to prepare for government exams',
                title_local: {
                    hi: 'सरकारी नौकरी गाइड',
                    mr: 'सरकारी नोकरी मार्गदर्शिका',
                    kn: 'ಸರ್ಕಾರಿ ಉದ್ಯೋಗ ಮಾರ್ಗದರ್ಶಿ',
                    te: 'ప్రభుత్వ ఉద్యోగ గైడ్',
                    ta: 'அரசு வேலை வழிகாட்டி'
                },
                description_local: {
                    hi: 'सरकारी परीक्षाओं की तैयारी कैसे करें',
                    mr: 'सरकारी परीक्षांची तयारी कशी करावी',
                    kn: 'ಸರ್ಕಾರಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಹೇಗೆ ತಯಾರಿ ನಡೆಸಬೇಕು',
                    te: 'ప్రభుత్వ పరీక్షలకు ఎలా సిద్ధం కావాలి',
                    ta: 'அரசு தேர்வுகளுக்கு எவ்வாறு தயாரிப்பது'
                },
                category: 'Career',
                file_path: '/files/govt_jobs_en.pdf',
                language: 'English',
                language_code: 'en',
                downloads: 250
            },
            {
                id: 4,
                title: 'बेसिक कंप्यूटर सीखें',
                description: 'कंप्यूटर की बुनियादी जानकारी आसान भाषा में',
                title_local: {
                    hi: 'बेसिक कंप्यूटर सीखें',
                    mr: 'मूलभूत संगणक शिक्षा',
                    kn: 'ಮೂಲ ಕಂಪ್ಯೂಟರ್ ಕಲಿಯಿರಿ'
                },
                description_local: {
                    hi: 'कंप्यूटर की बुनियादी जानकारी आसान भाषा में',
                    mr: 'संगणकाचे मूलभूत धडे सोप्या भाषेत',
                    kn: 'ಕಂಪ್ಯೂಟರ್ ಮೂಲಭೂತ ಅಂಶಗಳು ಕನ್ನಡದಲ್ಲಿ'
                },
                category: 'Technology',
                file_path: '/files/basic_computing_hi.pdf',
                language: 'हिन्दी',
                language_code: 'hi',
                downloads: 250
            },
            {
                id: 5,
                title: 'आधुनिक खेती के तरीके',
                description: 'छोटे किसानों के लिए उन्नत खेती',
                title_local: {
                    hi: 'आधुनिक खेती के तरीके',
                    mr: 'आधुनिक शेती पद्धती',
                    kn: 'ಆಧುನಿಕ ಕೃಷಿ ವಿಧಾನಗಳು'
                },
                description_local: {
                    hi: 'छोटे किसानों के लिए उन्नत खेती की जानकारी',
                    mr: 'छोट्या शेतकऱ्यांसाठी प्रगत शेती पद्धती',
                    kn: 'ಸಣ್ಣ ರೈತರಿಗೆ ಸುಧಾರಿತ ಕೃಷಿ ತಂತ್ರಗಳು'
                },
                category: 'Agriculture',
                file_path: '/files/modern_farming_hi.pdf',
                language: 'हिन्दी',
                language_code: 'hi',
                downloads: 200
            },
            {
                id: 6,
                title: 'प्राथमिक उपचार मार्गदर्शिका',
                description: 'गांवों के लिए आवश्यक प्राथमिक उपचार',
                title_local: {
                    hi: 'प्राथमिक उपचार मार्गदर्शिका',
                    mr: 'प्रथमोपचार मार्गदर्शिका',
                    ta: 'முதலுதவி வழிகாட்டி'
                },
                description_local: {
                    hi: 'गांवों के लिए आवश्यक प्राथमिक उपचार की जानकारी',
                    mr: 'गावांसाठी आवश्यक प्रथमोपचार माहिती',
                    ta: 'கிராமங்களுக்கு அத்தியாவசிய முதலுதவி தகவல்கள்'
                },
                category: 'Medical',
                file_path: '/files/first_aid_hi.pdf',
                language: 'हिन्दी',
                language_code: 'hi',
                downloads: 300
            },
            {
                id: 7,
                title: 'सरकारी नौकरी गाइड',
                description: 'सरकारी परीक्षाओं की तैयारी कैसे करें',
                title_local: {
                    hi: 'सरकारी नौकरी गाइड',
                    mr: 'सरकारी नोकरी मार्गदर्शिका',
                    kn: 'ಸರ್ಕಾರಿ ಉದ್ಯೋಗ ಮಾರ್ಗದರ್ಶಿ'
                },
                description_local: {
                    hi: 'सरकारी परीक्षाओं की तैयारी कैसे करें',
                    mr: 'सरकारी परीक्षांची तयारी कशी करावी',
                    kn: 'ಸರ್ಕಾರಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಹೇಗೆ ತಯಾರಿ ನಡೆಸಬೇಕು'
                },
                category: 'Career',
                file_path: '/files/govt_jobs_hi.pdf',
                language: 'हिन्दी',
                language_code: 'hi',
                downloads: 280
            },
            {
                id: 8,
                title: 'मूलभूत संगणक शिक्षा',
                description: 'संगणकाचे मूलभूत धडे सोप्या भाषेत',
                title_local: {
                    mr: 'मूलभूत संगणक शिक्षा',
                    hi: 'बेसिक कंप्यूटर सीखें'
                },
                description_local: {
                    mr: 'संगणकाचे मूलभूत धडे सोप्या भाषेत',
                    hi: 'कंप्यूटर की बुनियादी जानकारी'
                },
                category: 'Technology',
                file_path: '/files/basic_computing_mr.pdf',
                language: 'मराठी',
                language_code: 'mr',
                downloads: 180
            },
            {
                id: 9,
                title: 'प्रथमोपचार मार्गदर्शिका',
                description: 'गावांसाठी आवश्यक प्रथमोपचार',
                title_local: {
                    mr: 'प्रथमोपचार मार्गदर्शिका',
                    hi: 'प्राथमिक उपचार मार्गदर्शिका'
                },
                description_local: {
                    mr: 'गावांसाठी आवश्यक प्रथमोपचार माहिती',
                    hi: 'गांवों के लिए आवश्यक प्राथमिक उपचार'
                },
                category: 'Medical',
                file_path: '/files/first_aid_mr.pdf',
                language: 'मराठी',
                language_code: 'mr',
                downloads: 320
            },
            {
                id: 10,
                title: 'ಮೂಲ ಕಂಪ್ಯೂಟರ್ ಕಲಿಯಿರಿ',
                description: 'ಕಂಪ್ಯೂಟರ್ ಮೂಲಭೂತ ಅಂಶಗಳು ಕನ್ನಡದಲ್ಲಿ',
                title_local: {
                    kn: 'ಮೂಲ ಕಂಪ್ಯೂಟರ್ ಕಲಿಯಿರಿ',
                    te: 'బేసిక్ కంప్యూటర్ నేర్చుకోండి'
                },
                description_local: {
                    kn: 'ಕಂಪ್ಯೂಟರ್ ಮೂಲಭೂತ ಅಂಶಗಳು ಕನ್ನಡದಲ್ಲಿ',
                    te: 'కంప్యూటర్ ప్రాథమిక అంశాలు తెలుగులో'
                },
                category: 'Technology',
                file_path: '/files/basic_computing_kn.pdf',
                language: 'ಕನ್ನಡ',
                language_code: 'kn',
                downloads: 120
            },
            {
                id: 11,
                title: 'ಸರ್ಕಾರಿ ಉದ್ಯೋಗ ಮಾರ್ಗದರ್ಶಿ',
                description: 'ಸರ್ಕಾರಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಹೇಗೆ ತಯಾರಿ ನಡೆಸಬೇಕು',
                title_local: {
                    kn: 'ಸರ್ಕಾರಿ ಉದ್ಯೋಗ ಮಾರ್ಗದರ್ಶಿ',
                    te: 'ప్రభుత్వ ఉద్యోగ గైడ్'
                },
                description_local: {
                    kn: 'ಸರ್ಕಾರಿ ಪರೀಕ್ಷೆಗಳಿಗೆ ಹೇಗೆ ತಯಾರಿ ನಡೆಸಬೇಕು',
                    te: 'ప్రభుత్వ పరీక్షలకు ఎలా సిద్ధం కావాలి'
                },
                category: 'Career',
                file_path: '/files/govt_jobs_kn.pdf',
                language: 'ಕನ್ನಡ',
                language_code: 'kn',
                downloads: 180
            },
            {
                id: 12,
                title: 'బేసిక్ కంప్యూటర్ నేర్చుకోండి',
                description: 'కంప్యూటర్ ప్రాథమిక అంశాలు తెలుగులో',
                title_local: {
                    te: 'బేసిక్ కంప్యూటర్ నేర్చుకోండి',
                    ta: 'அடிப்படை கணினி கற்க'
                },
                description_local: {
                    te: 'కంప్యూటర్ ప్రాథమిక అంశాలు తెలుగులో',
                    ta: 'கணினி அடிப்படைகள் தமிழில்'
                },
                category: 'Technology',
                file_path: '/files/basic_computing_te.pdf',
                language: 'తెలుగు',
                language_code: 'te',
                downloads: 130
            },
            {
                id: 13,
                title: 'அடிப்படை கணினி கற்க',
                description: 'கணினி அடிப்படைகள் தமிழில்',
                title_local: {
                    ta: 'அடிப்படை கணினி கற்க',
                    te: 'బేసిక్ కంప్యూటర్ నేర్చుకోండి'
                },
                description_local: {
                    ta: 'கணினி அடிப்படைகள் தமிழில்',
                    te: 'కంప్యూటర్ ప్రాథమిక అంశాలు తెలుగులో'
                },
                category: 'Technology',
                file_path: '/files/basic_computing_ta.pdf',
                language: 'தமிழ்',
                language_code: 'ta',
                downloads: 140
            },
            {
                id: 14,
                title: 'முதலுதவி வழிகாட்டி',
                description: 'கிராமங்களுக்கு அத்தியாவசிய முதலுதவி',
                title_local: {
                    ta: 'முதலுதவி வழிகாட்டி',
                    mr: 'प्रथमोपचार मार्गदर्शिका'
                },
                description_local: {
                    ta: 'கிராமங்களுக்கு அத்தியாவசிய முதலுதவி தகவல்கள்',
                    mr: 'गावांसाठी आवश्यक प्रथमोपचार माहिती'
                },
                category: 'Medical',
                file_path: '/files/first_aid_ta.pdf',
                language: 'தமிழ்',
                language_code: 'ta',
                downloads: 210
            },
            {
                id: 15,
                title: 'அரசு வேலை வழிகாட்டி',
                description: 'அரசு தேர்வுகளுக்கு எவ்வாறு தயாரிப்பது',
                title_local: {
                    ta: 'அரசு வேலை வழிகாட்டி',
                    te: 'ప్రభుత్వ ఉద్యోగ గైడ్'
                },
                description_local: {
                    ta: 'அரசு தேர்வுகளுக்கு எவ்வாறு தயாரிப்பது',
                    te: 'ప్రభుత్వ పరీక్షలకు ఎలా సిద్ధం కావాలి'
                },
                category: 'Career',
                file_path: '/files/govt_jobs_ta.pdf',
                language: 'தமிழ்',
                language_code: 'ta',
                downloads: 220
            }
        ];
        await fs.writeJson(RESOURCES_FILE, sampleResources);
        console.log('✅ Created resources.json with sample data');
    }
    
    // Other files
    if (!await fs.pathExists(BOOKINGS_FILE)) {
        await fs.writeJson(BOOKINGS_FILE, []);
        console.log('✅ Created bookings.json');
    }
    if (!await fs.pathExists(PROGRESS_FILE)) {
        await fs.writeJson(PROGRESS_FILE, []);
        console.log('✅ Created progress.json');
    }
    if (!await fs.pathExists(DOWNLOADS_FILE)) {
        await fs.writeJson(DOWNLOADS_FILE, []);
        console.log('✅ Created downloads.json');
    }
    if (!await fs.pathExists(LANGUAGE_PREFS_FILE)) {
        await fs.writeJson(LANGUAGE_PREFS_FILE, []);
        console.log('✅ Created language_prefs.json');
    }
    
    console.log('📁 All data files ready!');
}

// Initialize data files on startup
initDataFiles();

// Helper functions for file operations
async function getUsers() {
    return await fs.readJson(USERS_FILE);
}

async function saveUsers(users) {
    await fs.writeJson(USERS_FILE, users, { spaces: 2 });
}

async function getMentors() {
    return await fs.readJson(MENTORS_FILE);
}

async function getResources() {
    return await fs.readJson(RESOURCES_FILE);
}

async function getBookings() {
    return await fs.readJson(BOOKINGS_FILE);
}

async function saveBookings(bookings) {
    await fs.writeJson(BOOKINGS_FILE, bookings, { spaces: 2 });
}

async function getProgress() {
    return await fs.readJson(PROGRESS_FILE);
}

async function saveProgress(progress) {
    await fs.writeJson(PROGRESS_FILE, progress, { spaces: 2 });
}

async function getDownloads() {
    return await fs.readJson(DOWNLOADS_FILE);
}

async function saveDownloads(downloads) {
    await fs.writeJson(DOWNLOADS_FILE, downloads, { spaces: 2 });
}

async function getLanguagePrefs() {
    return await fs.readJson(LANGUAGE_PREFS_FILE);
}

async function saveLanguagePrefs(prefs) {
    await fs.writeJson(LANGUAGE_PREFS_FILE, prefs, { spaces: 2 });
}

// Language configuration
const languages = {
    hi: { name: 'हिन्दी', code: 'hi', flag: '🇮🇳' },
    mr: { name: 'मराठी', code: 'mr', flag: '🇮🇳' },
    kn: { name: 'ಕನ್ನಡ', code: 'kn', flag: '🇮🇳' },
    te: { name: 'తెలుగు', code: 'te', flag: '🇮🇳' },
    ta: { name: 'தமிழ்', code: 'ta', flag: '🇮🇳' },
    en: { name: 'English', code: 'en', flag: '🇬🇧' }
};

// ============= AUTHENTICATION ROUTES =============

// User Registration
app.post('/api/register', async (req, res) => {
    const { username, password, fullname, village, interests, preferred_language } = req.body;
    
    try {
        const users = await getUsers();
        
        // Check if username exists
        if (users.find(u => u.username === username)) {
            return res.status(400).json({ success: false, message: 'Username already exists' });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = {
            id: users.length + 1,
            username,
            password: hashedPassword,
            fullname,
            village,
            interests: interests || [],
            assessment_answers: null,
            recommended_careers: null,
            created_at: new Date().toISOString()
        };
        
        users.push(newUser);
        await saveUsers(users);
        
        // Save language preference
        const prefs = await getLanguagePrefs();
        prefs.push({
            id: prefs.length + 1,
            user_id: newUser.id,
            preferred_language: preferred_language || 'en',
            secondary_languages: []
        });
        await saveLanguagePrefs(prefs);
        
        res.status(201).json({ success: true, message: 'Registration successful! Please login.' });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, message: 'Registration failed' });
    }
});

// User Login
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const users = await getUsers();
        const user = users.find(u => u.username === username);
        
        if (user) {
            const match = await bcrypt.compare(password, user.password);
            
            if (match) {
                req.session.userId = user.id;
                req.session.username = user.username;
                req.session.fullname = user.fullname;
                
                res.json({ 
                    success: true, 
                    message: 'Login successful',
                    user: {
                        id: user.id,
                        username: user.username,
                        fullname: user.fullname,
                        village: user.village
                    }
                });
            } else {
                res.status(401).json({ success: false, message: 'Invalid credentials' });
            }
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: 'Database error' });
    }
});

// Logout
app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true, message: 'Logged out successfully' });
});

// Get current user
app.get('/api/current-user', requireAuth, (req, res) => {
    res.json({
        id: req.session.userId,
        username: req.session.username,
        fullname: req.session.fullname
    });
});

// ============= MENTOR ROUTES =============

// Get all mentors - FIXED VERSION with error handling
app.get('/api/mentors', requireAuth, async (req, res) => {
    try {
        console.log('📥 Fetching mentors...');
        
        // Check if mentors file exists
        if (!await fs.pathExists(MENTORS_FILE)) {
            console.log('⚠️ Mentors file not found, creating default...');
            // Create default mentors if file doesn't exist
            const defaultMentors = [
                {
                    id: 1,
                    name: 'Sunita Devi',
                    expertise: 'Agriculture Expert',
                    village: 'Rampur',
                    availability: 'Mon-Wed 9AM-5PM',
                    contact: '9876543210',
                    rating: 4.5,
                    image_url: '/images/default-mentor.jpg',
                    languages_spoken: ['hi', 'mr']
                },
                {
                    id: 2,
                    name: 'Ravi Kumar',
                    expertise: 'Software Developer',
                    village: 'Any',
                    availability: 'Weekends 10AM-4PM',
                    contact: '9876543211',
                    rating: 4.8,
                    image_url: '/images/default-mentor.jpg',
                    languages_spoken: ['en', 'hi', 'kn']
                },
                {
                    id: 3,
                    name: 'Kavita Sharma',
                    expertise: 'Design Coach',
                    village: 'Nagpur',
                    availability: 'Tue-Thu 2PM-6PM',
                    contact: '9876543212',
                    rating: 4.2,
                    image_url: '/images/default-mentor.jpg',
                    languages_spoken: ['hi', 'mr', 'en']
                },
                {
                    id: 4,
                    name: 'Dr. Meena Singh',
                    expertise: 'Local Clinic Doctor',
                    village: 'Any',
                    availability: 'Mon-Fri 6PM-8PM',
                    contact: '9876543213',
                    rating: 4.9,
                    image_url: '/images/default-mentor.jpg',
                    languages_spoken: ['hi', 'te', 'ta']
                },
                {
                    id: 5,
                    name: 'Arjun Patel',
                    expertise: 'Architecture Student',
                    village: 'Pune',
                    availability: 'Sat-Sun 11AM-3PM',
                    contact: '9876543214',
                    rating: 4.0,
                    image_url: '/images/default-mentor.jpg',
                    languages_spoken: ['en', 'hi', 'mr']
                }
            ];
            await fs.writeJson(MENTORS_FILE, defaultMentors);
        }
        
        const mentors = await fs.readJson(MENTORS_FILE);
        console.log(`✅ Mentors loaded: ${mentors.length}`);
        res.json(mentors);
    } catch (error) {
        console.error('❌ Error loading mentors:', error);
        res.status(500).json({ error: 'Failed to load mentors', details: error.message });
    }
});

// Get mentors by village
app.get('/api/mentors/nearby', requireAuth, async (req, res) => {
    const { village } = req.query;
    
    try {
        const mentors = await getMentors();
        const filtered = mentors.filter(m => m.village === village || m.village === 'Any');
        res.json(filtered);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Book a mentor session
app.post('/api/book-mentor', requireAuth, async (req, res) => {
    const { mentorId, date, time, language_preference } = req.body;
    const userId = req.session.userId;
    
    try {
        const bookings = await getBookings();
        const newBooking = {
            id: bookings.length + 1,
            user_id: userId,
            mentor_id: mentorId,
            booking_date: date,
            booking_time: time,
            status: 'pending',
            language_preference: language_preference || 'en',
            created_at: new Date().toISOString()
        };
        
        bookings.push(newBooking);
        await saveBookings(bookings);
        
        res.json({ success: true, message: 'Mentor booked successfully!' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Booking failed' });
    }
});

// ============= RESOURCES ROUTES =============

// Get all resources
app.get('/api/resources', requireAuth, async (req, res) => {
    const { category, language } = req.query;
    
    try {
        let resources = await getResources();
        
        if (category) {
            resources = resources.filter(r => r.category === category);
        }
        if (language) {
            resources = resources.filter(r => r.language_code === language);
        }
        
        resources.sort((a, b) => b.downloads - a.downloads);
        res.json(resources);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Get resources by language
app.get('/api/resources/language/:lang', requireAuth, async (req, res) => {
    const { lang } = req.params;
    const { category } = req.query;
    
    try {
        let resources = await getResources();
        resources = resources.filter(r => r.language_code === lang);
        
        if (category) {
            resources = resources.filter(r => r.category === category);
        }
        
        resources.sort((a, b) => b.downloads - a.downloads);
        res.json(resources);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Get all available languages with resource counts
app.get('/api/languages', requireAuth, async (req, res) => {
    try {
        const resources = await getResources();
        const counts = {};
        
        resources.forEach(r => {
            counts[r.language_code] = (counts[r.language_code] || 0) + 1;
        });
        
        const result = Object.entries(counts).map(([code, count]) => ({
            ...languages[code] || { name: code, code, flag: '🌐' },
            count
        }));
        
        // Sort by priority
        const priority = { en: 1, hi: 2, mr: 3, kn: 4, te: 5, ta: 6 };
        result.sort((a, b) => (priority[a.code] || 99) - (priority[b.code] || 99));
        
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Track resource download
app.post('/api/track-download', requireAuth, async (req, res) => {
    const { resourceId } = req.body;
    const userId = req.session.userId;
    
    try {
        // Update resource download count
        const resources = await getResources();
        const resource = resources.find(r => r.id == resourceId);
        if (resource) {
            resource.downloads = (resource.downloads || 0) + 1;
            await fs.writeJson(RESOURCES_FILE, resources, { spaces: 2 });
        }
        
        // Track download
        const downloads = await getDownloads();
        downloads.push({
            id: downloads.length + 1,
            user_id: userId,
            resource_id: resourceId,
            download_date: new Date().toISOString()
        });
        await saveDownloads(downloads);
        
        res.json({ success: true });
    } catch (error) {
        console.error('Error tracking download:', error);
        res.json({ success: true });
    }
});

// Get user's download history
app.get('/api/my-downloads', requireAuth, async (req, res) => {
    const userId = req.session.userId;
    
    try {
        const downloads = await getDownloads();
        const resources = await getResources();
        
        const userDownloads = downloads
            .filter(d => d.user_id === userId)
            .map(d => {
                const resource = resources.find(r => r.id === d.resource_id);
                return {
                    ...resource,
                    download_date: d.download_date
                };
            })
            .sort((a, b) => new Date(b.download_date) - new Date(a.download_date));
        
        res.json(userDownloads);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// ============= PROGRESS TRACKING =============

// Track resource view
app.post('/api/track-progress', requireAuth, async (req, res) => {
    const { resourceId } = req.body;
    const userId = req.session.userId;
    
    try {
        const progress = await getProgress();
        const existing = progress.find(p => p.user_id === userId && p.resource_id === resourceId);
        
        if (existing) {
            existing.viewed_at = new Date().toISOString();
        } else {
            progress.push({
                id: progress.length + 1,
                user_id: userId,
                resource_id: resourceId,
                completed: false,
                viewed_at: new Date().toISOString(),
                completion_date: null
            });
        }
        
        await saveProgress(progress);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false });
    }
});

// Mark resource as completed
app.post('/api/complete-resource', requireAuth, async (req, res) => {
    const { resourceId } = req.body;
    const userId = req.session.userId;
    
    try {
        const progress = await getProgress();
        const entry = progress.find(p => p.user_id === userId && p.resource_id === resourceId);
        
        if (entry) {
            entry.completed = true;
            entry.completion_date = new Date().toISOString().split('T')[0];
        }
        
        await saveProgress(progress);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false });
    }
});

// Get user progress
app.get('/api/my-progress', requireAuth, async (req, res) => {
    const userId = req.session.userId;
    
    try {
        const progress = await getProgress();
        const resources = await getResources();
        
        const userProgress = progress
            .filter(p => p.user_id === userId)
            .map(p => {
                const resource = resources.find(r => r.id === p.resource_id);
                return {
                    ...resource,
                    completed: p.completed,
                    viewed_at: p.viewed_at,
                    completion_date: p.completion_date
                };
            })
            .sort((a, b) => new Date(b.viewed_at) - new Date(a.viewed_at));
        
        res.json(userProgress);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// ============= LANGUAGE PREFERENCES =============

// Save user language preference
app.post('/api/user/language-preference', requireAuth, async (req, res) => {
    const { preferred_language, secondary_languages } = req.body;
    const userId = req.session.userId;
    
    try {
        const prefs = await getLanguagePrefs();
        const existing = prefs.find(p => p.user_id === userId);
        
        if (existing) {
            existing.preferred_language = preferred_language;
            existing.secondary_languages = secondary_languages || [];
        } else {
            prefs.push({
                id: prefs.length + 1,
                user_id: userId,
                preferred_language: preferred_language || 'en',
                secondary_languages: secondary_languages || []
            });
        }
        
        await saveLanguagePrefs(prefs);
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false });
    }
});

// Get user language preference
app.get('/api/user/language-preference', requireAuth, async (req, res) => {
    const userId = req.session.userId;
    
    try {
        const prefs = await getLanguagePrefs();
        const userPref = prefs.find(p => p.user_id === userId);
        
        if (userPref) {
            res.json({
                preferred_language: userPref.preferred_language,
                secondary_languages: userPref.secondary_languages || []
            });
        } else {
            res.json({ preferred_language: 'en', secondary_languages: [] });
        }
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// ============= CAREER ASSESSMENT =============

// Save assessment results
app.post('/api/save-assessment', requireAuth, async (req, res) => {
    const { answers, recommendedCareers } = req.body;
    const userId = req.session.userId;
    
    try {
        const users = await getUsers();
        const user = users.find(u => u.id === userId);
        
        if (user) {
            user.assessment_answers = answers;
            user.recommended_careers = recommendedCareers;
            await saveUsers(users);
        }
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false });
    }
});

// Get user's assessment
app.get('/api/my-assessment', requireAuth, async (req, res) => {
    const userId = req.session.userId;
    
    try {
        const users = await getUsers();
        const user = users.find(u => u.id === userId);
        
        if (user) {
            res.json({
                answers: user.assessment_answers || {},
                careers: user.recommended_careers || []
            });
        } else {
            res.json({ answers: {}, careers: [] });
        }
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Debug endpoint to check mentors
app.get('/api/debug/mentors', requireAuth, async (req, res) => {
    try {
        const exists = await fs.pathExists(MENTORS_FILE);
        const mentors = exists ? await fs.readJson(MENTORS_FILE) : null;
        
        res.json({
            fileExists: exists,
            filePath: MENTORS_FILE,
            mentorCount: mentors ? mentors.length : 0,
            data: mentors
        });
    } catch (error) {
        res.json({ error: error.message });
    }
});

// Error handling
process.on('uncaughtException', (err) => {
    console.log('⚠️ Server error caught:', err.message);
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log('========================================');
    console.log(`✅ Server running on http://localhost:${PORT}`);
    console.log('✅ No database needed! Using JSON files in /data folder');
    console.log('✅ All 6 languages supported: English, Hindi, Marathi, Kannada, Telugu, Tamil');
    console.log('========================================');
});