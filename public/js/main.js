const App = {
    currentUser: null,
    mentors: [],
    resources: [],
    currentMentorId: null,
    currentSection: 'career',
    currentLanguage: 'en',
    availableLanguages: [],
    quizAnswers: [],

    languages: {
        hi: { name: 'हिन्दी', code: 'hi', flag: '🇮🇳' },
        mr: { name: 'मराठी', code: 'mr', flag: '🇮🇳' },
        kn: { name: 'ಕನ್ನಡ', code: 'kn', flag: '🇮🇳' },
        te: { name: 'తెలుగు', code: 'te', flag: '🇮🇳' },
        ta: { name: 'தமிழ்', code: 'ta', flag: '🇮🇳' },
        en: { name: 'English', code: 'en', flag: '🇬🇧' }
    },

    uiTranslations: {
        hi: {
            'Career Discovery': 'करियर खोज',
            'Mentor Matching': 'मेंटर मिलान',
            'Skill Development': 'कौशल विकास',
            'Resources': 'संसाधन',
            'My Progress': 'मेरी प्रगति',
            'Career Quiz': 'करियर क्विज',
            'Select your interests': 'अपनी रुचियां चुनें',
            'Download': 'डाउनलोड करें',
            'Book Session': 'सत्र बुक करें',
            'All Categories': 'सभी श्रेणियां',
            'Technology': 'प्रौद्योगिकी',
            'Medical': 'चिकित्सा',
            'Agriculture': 'कृषि',
            'Design': 'डिजाइन',
            'Teaching': 'शिक्षण',
            'Career': 'करियर',
            'Confirm': 'पुष्टि करें',
            'Cancel': 'रद्द करें',
            'See Results': 'परिणाम देखें',
            'Resources Viewed': 'देखे गए संसाधन',
            'Completed': 'पूर्ण हुए',
            'Downloads': 'डाउनलोड',
            'Recently Viewed': 'हाल ही में देखे गए'
        },
        mr: {
            'Career Discovery': 'करिअर शोध',
            'Mentor Matching': 'मार्गदर्शक जुळणी',
            'Skill Development': 'कौशल्य विकास',
            'Resources': 'संसाधने',
            'My Progress': 'माझी प्रगती',
            'Career Quiz': 'करिअर प्रश्नावली',
            'Select your interests': 'तुमच्या आवडी निवडा',
            'Download': 'डाउनलोड करा',
            'Book Session': 'सत्र बुक करा',
            'All Categories': 'सर्व श्रेणी',
            'Technology': 'तंत्रज्ञान',
            'Medical': 'वैद्यकीय',
            'Agriculture': 'शेती',
            'Design': 'डिझाइन',
            'Teaching': 'शिक्षण'
        },
        kn: {
            'Career Discovery': 'ವೃತ್ತಿ ಶೋಧನೆ',
            'Mentor Matching': 'ಮಾರ್ಗದರ್ಶಿ ಹೊಂದಾಣಿಕೆ',
            'Skill Development': 'ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿ',
            'Resources': 'ಸಂಪನ್ಮೂಲಗಳು',
            'My Progress': 'ನನ್ನ ಪ್ರಗತಿ',
            'Career Quiz': 'ವೃತ್ತಿ ರಸಪ್ರಶ್ನೆ',
            'Select your interests': 'ನಿಮ್ಮ ಆಸಕ್ತಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
            'Download': 'ಡೌನ್‌ಲೋಡ್',
            'Book Session': 'ಸೆಷನ್ ಬುಕ್ ಮಾಡಿ',
            'All Categories': 'ಎಲ್ಲಾ ವರ್ಗಗಳು'
        },
        te: {
            'Career Discovery': 'కెరీర్ డిస్కవరీ',
            'Mentor Matching': 'మెంటర్ మ్యాచింగ్',
            'Skill Development': 'నైపుణ్యాభివృద్ధి',
            'Resources': 'వనరులు',
            'My Progress': 'నా పురోగతి',
            'Career Quiz': 'కెరీర్ క్విజ్',
            'Select your interests': 'మీ ఆసక్తులను ఎంచుకోండి',
            'Download': 'డౌన్‌లోడ్',
            'Book Session': 'సెషన్ బుక్ చేయండి',
            'All Categories': 'అన్ని వర్గాలు'
        },
        ta: {
            'Career Discovery': 'தொழில் கண்டுபிடிப்பு',
            'Mentor Matching': 'வழிகாட்டி பொருத்தம்',
            'Skill Development': 'திறன் மேம்பாடு',
            'Resources': 'வளங்கள்',
            'My Progress': 'எனது முன்னேற்றம்',
            'Career Quiz': 'தொழில் வினாடி வினா',
            'Select your interests': 'உங்கள் ஆர்வங்களைத் தேர்ந்தெடுக்கவும்',
            'Download': 'பதிவிறக்கம்',
            'Book Session': 'அமர்வை முன்பதிவு செய்யவும்',
            'All Categories': 'அனைத்து வகைகள்'
        }
    },

    quizQuestions: [
        {
            question: "Do you enjoy working with computers and technology?",
            options: ["Yes, I love it!", "Sometimes", "No, not really"],
            tech: 3, medical: 0, agri: 0, design: 1, teaching: 0
        },
        {
            question: "Do you like helping people and caring for others?",
            options: ["Yes, very much", "Sometimes", "No"],
            tech: 0, medical: 3, agri: 0, design: 0, teaching: 2
        },
        {
            question: "Are you interested in plants, farming, or working outdoors?",
            options: ["Yes, love outdoors", "Maybe", "No, prefer indoors"],
            tech: 0, medical: 0, agri: 3, design: 1, teaching: 0
        },
        {
            question: "Do you enjoy creative activities like drawing, painting, or designing?",
            options: ["Yes, very creative", "A little", "No"],
            tech: 1, medical: 0, agri: 0, design: 3, teaching: 1
        },
        {
            question: "Do you like teaching or explaining things to others?",
            options: ["Yes, I'm good at it", "Sometimes", "No"],
            tech: 1, medical: 1, agri: 1, design: 0, teaching: 3
        }
    ],

    init: function() {
        if (!Auth.requireAuth()) return;
        
        this.currentUser = Auth.getUser();
        this.updateUserInfo();
        this.setupEventListeners();
        this.loadInitialData();
        this.initLanguageSystem();
        this.add3DEffects();
    },

    add3DEffects: function() {
        document.querySelectorAll('.card-3d').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    },

    updateUserInfo: function() {
        const userNameElement = document.getElementById('userName');
        const userInitial = document.getElementById('userInitial');
        
        if (userNameElement && this.currentUser) {
            userNameElement.textContent = this.currentUser.fullname;
        }
        if (userInitial && this.currentUser) {
            userInitial.textContent = this.currentUser.fullname.charAt(0).toUpperCase();
        }
    },

    setupEventListeners: function() {
        document.querySelectorAll('.nav-btn-3d').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sectionId = btn.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
                if (sectionId) {
                    this.showSection(sectionId);
                }
            });
        });

        const mentorFilter = document.getElementById('mentorFilter');
        if (mentorFilter) {
            mentorFilter.addEventListener('change', () => this.filterMentors());
        }

        ['skillCategory', 'resourceCategory'].forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', () => this.filterResources());
            }
        });

        const closeBtn = document.querySelector('.btn-cancel-3d');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeModal());
        }

        window.addEventListener('click', (e) => {
            const modal = document.getElementById('bookingModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });

        const dateInput = document.getElementById('bookingDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    },

    loadInitialData: async function() {
        this.showLoader('mentorList');
        this.showLoader('resourceList');
        this.showLoader('allResourcesList');
        
        await Promise.all([
            this.loadMentors(),
            this.loadResources(),
            this.loadProgress()
        ]);
        this.loadQuiz();
        this.loadTrendingCareers();
    },

    showLoader: function(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            element.innerHTML = '<div class="loader-3d"></div>';
        }
    },

    loadTrendingCareers: function() {
        const container = document.getElementById('trendingCareers');
        if (!container) return;
        
        const trending = [
            { title: 'Solar Panel Technician', desc: 'Growing demand in rural areas for renewable energy', icon: '☀️' },
            { title: 'Telemedicine Assistant', desc: 'Connect patients with doctors remotely', icon: '📱' },
            { title: 'Organic Farming Consultant', desc: 'Help farmers transition to organic methods', icon: '🌱' },
            { title: 'Drone Operator', desc: 'Use drones for agriculture and surveying', icon: '🚁' }
        ];
        
        container.innerHTML = trending.map(career => `
            <div class="resource-card-3d">
                <div class="resource-title">${career.icon} ${career.title}</div>
                <div class="resource-description">${career.desc}</div>
            </div>
        `).join('');
    },

    showSection: function(sectionId) {
        document.querySelectorAll('.section-3d').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById(sectionId)?.classList.add('active');
        
        document.querySelectorAll('.nav-btn-3d').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('onclick')?.includes(sectionId)) {
                btn.classList.add('active');
            }
        });

        this.currentSection = sectionId;

        switch(sectionId) {
            case 'mentors':
                this.loadMentors();
                break;
            case 'skills':
            case 'resources':
                this.loadResources();
                break;
            case 'progress':
                this.loadProgress();
                break;
        }
    },

    // ============= LANGUAGE SYSTEM =============
    initLanguageSystem: async function() {
        await this.loadAvailableLanguages();
        await this.loadUserLanguagePreference();
        this.setupLanguageDropdown();
    },

    loadAvailableLanguages: async function() {
        try {
            const response = await fetch('/api/languages');
            if (!response.ok) throw new Error('Failed to load languages');
            this.availableLanguages = await response.json();
            this.populateLanguageDropdown();
        } catch (error) {
            console.error('Failed to load languages:', error);
        }
    },

    loadUserLanguagePreference: async function() {
        try {
            const response = await fetch('/api/user/language-preference');
            if (!response.ok) throw new Error('Failed to load language preference');
            const data = await response.json();
            this.currentLanguage = data.preferred_language || 'en';
            this.updateUILanguage();
        } catch (error) {
            console.error('Failed to load language preference:', error);
        }
    },

    setupLanguageDropdown: function() {
        const list = document.getElementById('languageList');
        if (!list) return;

        list.innerHTML = this.availableLanguages.map(lang => `
            <div class="language-option ${lang.code === this.currentLanguage ? 'selected' : ''}" 
                 onclick="App.changeLanguage('${lang.code}')">
                <span class="language-name">${lang.flag || '🌐'} ${lang.name}</span>
                <span class="language-count">${lang.count} resources</span>
            </div>
        `).join('');
    },

    toggleLanguageDropdown: function() {
        const dropdown = document.getElementById('languageDropdown');
        dropdown.classList.toggle('show');
        
        if (dropdown.classList.contains('show')) {
            setTimeout(() => {
                document.addEventListener('click', function closeDropdown(e) {
                    if (!e.target.closest('.language-selector-3d')) {
                        dropdown.classList.remove('show');
                        document.removeEventListener('click', closeDropdown);
                    }
                });
            }, 100);
        }
    },

    filterLanguages: function() {
        const searchTerm = document.getElementById('languageSearch').value.toLowerCase();
        const options = document.querySelectorAll('.language-option');
        
        options.forEach(opt => {
            const name = opt.querySelector('.language-name').textContent.toLowerCase();
            opt.style.display = name.includes(searchTerm) ? 'flex' : 'none';
        });
    },

    changeLanguage: async function(langCode) {
        this.currentLanguage = langCode;
        
        document.getElementById('currentLanguage').innerHTML = `${this.languages[langCode]?.name || 'English'}`;
        
        document.querySelectorAll('.language-option').forEach(opt => {
            opt.classList.remove('selected');
            if (opt.getAttribute('onclick')?.includes(langCode)) {
                opt.classList.add('selected');
            }
        });
        
        await fetch('/api/user/language-preference', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ preferred_language: langCode })
        });
        
        this.updateUILanguage();
        this.loadResourcesByLanguage(langCode);
        this.show3DNotification(`Language changed to ${this.languages[langCode]?.name}`, 'success');
        
        document.getElementById('languageDropdown').classList.remove('show');
    },

    updateUILanguage: function() {
        const translations = this.uiTranslations[this.currentLanguage];
        if (!translations) return;
        
        document.querySelectorAll('[data-translate]').forEach(el => {
            const key = el.getAttribute('data-translate');
            if (translations[key]) {
                if (el.classList.contains('nav-text')) {
                    el.textContent = translations[key];
                } else {
                    el.innerHTML = el.innerHTML.replace(el.textContent, translations[key]);
                }
            }
        });
    },

    loadResourcesByLanguage: async function(langCode) {
        try {
            const response = await fetch(`/api/resources/language/${langCode}`);
            if (!response.ok) throw new Error('Failed to load resources');
            const resources = await response.json();
            
            this.displayResources('resourceList', resources);
            this.displayResources('allResourcesList', resources);
        } catch (error) {
            console.error('Failed to load resources by language:', error);
        }
    },

    // ============= MENTORS - FIXED VERSION =============
    loadMentors: async function() {
        const mentorList = document.getElementById('mentorList');
        if (!mentorList) return;

        try {
            console.log('📥 Loading mentors...');
            const response = await fetch('/api/mentors');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log('✅ Mentors received:', data);
            
            if (Array.isArray(data) && data.length > 0) {
                this.mentors = data;
                this.displayMentors(this.mentors);
            } else if (Array.isArray(data) && data.length === 0) {
                mentorList.innerHTML = `
                    <div style="text-align: center; padding: 3rem;" class="card-3d">
                        <p style="font-size: 3rem; margin-bottom: 1rem;">👥</p>
                        <h3 style="color: var(--primary);">No Mentors Available</h3>
                        <p style="color: var(--text-secondary);">Check back later for mentors in your area</p>
                    </div>
                `;
            } else {
                throw new Error('Invalid data format received');
            }
        } catch (error) {
            console.error('❌ Failed to load mentors:', error);
            mentorList.innerHTML = `
                <div style="text-align: center; padding: 3rem;" class="card-3d">
                    <p style="font-size: 3rem; margin-bottom: 1rem;">⚠️</p>
                    <h3 style="color: var(--danger);">Failed to Load Mentors</h3>
                    <p style="color: var(--text-secondary);">${error.message}</p>
                    <button onclick="App.loadMentors()" class="btn-3d btn-primary-3d" style="margin-top: 1rem;">
                        🔄 Try Again
                    </button>
                </div>
            `;
        }
    },

    displayMentors: function(mentorsList) {
        const mentorList = document.getElementById('mentorList');
        if (!mentorList) return;

        mentorList.innerHTML = mentorsList.map(mentor => {
            const languages = mentor.languages_spoken || [];
            
            return `
                <div class="mentor-card-3d">
                    <div class="mentor-name">${this.escapeHtml(mentor.name)}</div>
                    <div class="mentor-expertise">${this.escapeHtml(mentor.expertise)}</div>
                    <div class="mentor-languages">
                        ${languages.map(lang => {
                            const langInfo = this.languages[lang];
                            return langInfo ? 
                                `<span class="language-badge">${langInfo.flag} ${langInfo.name}</span>` : 
                                '';
                        }).join('')}
                    </div>
                    <div class="mentor-details">
                        <span>📍</span> ${this.escapeHtml(mentor.village || 'Any')}
                    </div>
                    <div class="mentor-details">
                        <span>⏰</span> ${this.escapeHtml(mentor.availability || 'Flexible')}
                    </div>
                    <div class="rating">
                        ${this.getStarRating(mentor.rating || 0)}
                    </div>
                    <button class="btn-3d btn-primary-3d btn-block-3d" onclick="App.openBookingModal(${mentor.id})">
                        <span class="btn-icon">📅</span>
                        Book Session
                    </button>
                </div>
            `;
        }).join('');
    },

    filterMentors: function() {
        const filter = document.getElementById('mentorFilter')?.value;
        if (!filter) {
            this.displayMentors(this.mentors);
        } else {
            const filtered = this.mentors.filter(m => 
                (m.village && m.village.toLowerCase() === filter.toLowerCase()) || 
                m.village === 'Any'
            );
            this.displayMentors(filtered);
        }
    },

    // ============= RESOURCES =============
    loadResources: async function(category = '') {
        try {
            let url = '/api/resources';
            const params = new URLSearchParams();
            if (category) params.append('category', category);
            if (this.currentLanguage !== 'en') params.append('language', this.currentLanguage);
            if (params.toString()) url += '?' + params.toString();

            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to load resources');
            
            this.resources = await response.json();
            this.displayResources('resourceList', this.resources);
            this.displayResources('allResourcesList', this.resources);
        } catch (error) {
            console.error('Failed to load resources:', error);
        }
    },

    displayResources: function(containerId, resourcesList) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (!resourcesList || resourcesList.length === 0) {
            container.innerHTML = '<p class="text-center">No resources available in this language.</p>';
            return;
        }

        container.innerHTML = resourcesList.map(resource => {
            let title = resource.title;
            let description = resource.description;
            
            if (resource.title_local && resource.title_local[this.currentLanguage]) {
                title = resource.title_local[this.currentLanguage];
            }
            
            if (resource.description_local && resource.description_local[this.currentLanguage]) {
                description = resource.description_local[this.currentLanguage];
            }
            
            const langInfo = this.languages[resource.language_code] || 
                            { name: resource.language, flag: '🌐' };
            
            return `
                <div class="resource-card-3d">
                    <div class="resource-title">${this.escapeHtml(title)}</div>
                    <div class="resource-description">${this.escapeHtml(description || '')}</div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin: 0.5rem 0;">
                        <span class="resource-category">${this.escapeHtml(resource.category)}</span>
                        <span class="resource-language">
                            ${langInfo.flag} ${langInfo.name}
                        </span>
                    </div>
                    <div class="resource-meta">
                        <span>📥 ${resource.downloads || 0} downloads</span>
                    </div>
                    <button class="btn-3d btn-secondary-3d btn-block-3d" onclick="App.downloadResource(${resource.id}, '${resource.file_path}')">
                        <span class="btn-icon">⬇️</span>
                        Download
                    </button>
                </div>
            `;
        }).join('');
    },

    filterResources: function() {
        const category = document.getElementById('skillCategory')?.value || 
                        document.getElementById('resourceCategory')?.value || '';
        this.loadResources(category);
    },

    downloadResource: async function(resourceId, filePath) {
        try {
            await fetch('/api/track-download', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resourceId })
            });

            await fetch('/api/track-progress', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resourceId })
            });

            window.open(filePath, '_blank');
            this.show3DNotification('Download started!', 'success');
            this.loadResources();
            this.loadProgress();
        } catch (error) {
            console.error('Download failed:', error);
            this.show3DNotification('Download failed', 'error');
            window.open(filePath, '_blank');
        }
    },

    // ============= PROGRESS =============
    loadProgress: async function() {
        try {
            const [progressRes, downloadsRes] = await Promise.all([
                fetch('/api/my-progress'),
                fetch('/api/my-downloads')
            ]);

            const progress = await progressRes.json();
            const downloads = await downloadsRes.json();

            this.updateProgressStats(progress, downloads);
            this.displayRecentActivity(progress);
        } catch (error) {
            console.error('Failed to load progress:', error);
        }
    },

    updateProgressStats: function(progress, downloads) {
        const totalElement = document.getElementById('totalResources');
        const completedElement = document.getElementById('completedResources');
        const downloadElement = document.getElementById('downloadCount');

        if (totalElement) totalElement.textContent = progress.length;
        if (completedElement) completedElement.textContent = progress.filter(p => p.completed).length;
        if (downloadElement) downloadElement.textContent = downloads.length;
    },

    displayRecentActivity: function(progress) {
        const container = document.getElementById('recentActivity');
        if (!container) return;

        if (!progress || progress.length === 0) {
            container.innerHTML = '<p class="text-center">No recent activity</p>';
            return;
        }

        const recent = progress.slice(0, 3);
        container.innerHTML = recent.map(item => `
            <div class="resource-card-3d">
                <div class="resource-title">${this.escapeHtml(item.title)}</div>
                <div class="resource-meta">
                    <span>👁️ Viewed: ${new Date(item.viewed_at).toLocaleDateString()}</span>
                </div>
                <div class="progress-bar-3d">
                    <div class="progress-fill-3d" style="width: ${item.completed ? '100%' : '30%'}"></div>
                </div>
                ${!item.completed ? `
                    <button class="btn-3d btn-success-3d btn-sm-3d btn-block-3d" onclick="App.markComplete(${item.id})">
                        Mark Complete
                    </button>
                ` : '<p style="color: var(--success);">✅ Completed</p>'}
            </div>
        `).join('');
    },

    markComplete: async function(resourceId) {
        try {
            const response = await fetch('/api/complete-resource', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ resourceId })
            });

            const data = await response.json();
            if (data.success) {
                this.show3DNotification('Progress updated!', 'success');
                this.loadProgress();
            }
        } catch (error) {
            console.error('Failed to update progress:', error);
            this.show3DNotification('Failed to update progress', 'error');
        }
    },

    // ============= BOOKING =============
    openBookingModal: function(mentorId) {
        this.currentMentorId = mentorId;
        const modal = document.getElementById('bookingModal');
        if (modal) {
            modal.classList.add('active');
            
            const dateInput = document.getElementById('bookingDate');
            if (dateInput) {
                const today = new Date().toISOString().split('T')[0];
                dateInput.min = today;
                dateInput.value = today;
            }
        }
    },

    closeModal: function() {
        const modal = document.getElementById('bookingModal');
        if (modal) {
            modal.classList.remove('active');
            this.currentMentorId = null;
        }
    },

    confirmBooking: async function() {
        const date = document.getElementById('bookingDate')?.value;
        const time = document.getElementById('bookingTime')?.value;

        if (!date || !time) {
            this.show3DNotification('Please select date and time', 'error');
            return;
        }

        try {
            const response = await fetch('/api/book-mentor', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    mentorId: this.currentMentorId,
                    date,
                    time,
                    language_preference: this.currentLanguage
                })
            });

            const data = await response.json();
            if (data.success) {
                this.show3DNotification('Mentor booked successfully!', 'success');
                this.closeModal();
                document.getElementById('bookingDate').value = '';
                document.getElementById('bookingTime').value = '';
            } else {
                this.show3DNotification(data.message || 'Booking failed', 'error');
            }
        } catch (error) {
            console.error('Booking failed:', error);
            this.show3DNotification('Booking failed', 'error');
        }
    },

    // ============= QUIZ =============
    loadQuiz: function() {
        const quizContainer = document.getElementById('quiz');
        if (!quizContainer) return;

        quizContainer.innerHTML = this.quizQuestions.map((q, index) => `
            <div class="question-3d">
                <h4>${index + 1}. ${q.question}</h4>
                <div class="options-3d">
                    ${q.options.map(opt => `
                        <label class="option-3d">
                            <input type="radio" name="q${index}" value="${opt}" 
                                   onchange="App.saveAnswer(${index}, '${opt}')">
                            ${opt}
                        </label>
                    `).join('')}
                </div>
            </div>
        `).join('');

        const submitBtn = document.getElementById('submitQuiz');
        if (submitBtn) {
            submitBtn.style.display = 'block';
            submitBtn.disabled = true;
        }
    },

    saveAnswer: function(index, answer) {
        this.quizAnswers[index] = answer;
        
        const allAnswered = this.quizAnswers.length === this.quizQuestions.length &&
                           this.quizAnswers.every(a => a);
        
        const submitBtn = document.getElementById('submitQuiz');
        if (submitBtn) {
            submitBtn.disabled = !allAnswered;
        }
    },

    submitQuiz: function() {
        const scores = {
            tech: 0, medical: 0, agri: 0, design: 0, teaching: 0
        };

        this.quizAnswers.forEach((answer, index) => {
            if (answer && !answer.includes("No")) {
                const q = this.quizQuestions[index];
                if (answer.includes("Yes") || answer.includes("love")) {
                    scores.tech += q.tech || 0;
                    scores.medical += q.medical || 0;
                    scores.agri += q.agri || 0;
                    scores.design += q.design || 0;
                    scores.teaching += q.teaching || 0;
                } else if (answer.includes("Sometimes") || answer.includes("Maybe") || answer.includes("A little")) {
                    scores.tech += Math.floor((q.tech || 0) / 2);
                    scores.medical += Math.floor((q.medical || 0) / 2);
                    scores.agri += Math.floor((q.agri || 0) / 2);
                    scores.design += Math.floor((q.design || 0) / 2);
                    scores.teaching += Math.floor((q.teaching || 0) / 2);
                }
            }
        });

        const careerMatches = Object.entries(scores)
            .map(([key, score]) => ({ career: key, score }))
            .filter(c => c.score > 0)
            .sort((a, b) => b.score - a.score);

        const careerNames = {
            tech: { name: 'Technology', icon: '💻', paths: ['Web Developer', 'App Developer', 'IT Support', 'Data Analyst'] },
            medical: { name: 'Medical & Healthcare', icon: '🏥', paths: ['Nurse', 'Lab Technician', 'Community Health Worker'] },
            agri: { name: 'Agriculture', icon: '🌾', paths: ['Modern Farmer', 'Agri-business', 'Soil Scientist'] },
            design: { name: 'Design & Creative', icon: '🎨', paths: ['Graphic Designer', 'Fashion Designer', 'Animator'] },
            teaching: { name: 'Teaching & Education', icon: '📚', paths: ['School Teacher', 'Coach', 'Education Counselor'] }
        };

        const resultsDiv = document.getElementById('quizResults');
        if (!resultsDiv) return;

        if (careerMatches.length === 0) {
            resultsDiv.innerHTML = `
                <div class="alert alert-info">
                    <h3>No clear matches found</h3>
                    <p>Try retaking the quiz with different answers.</p>
                </div>
            `;
            return;
        }

        const topCareer = careerMatches[0];
        const careerInfo = careerNames[topCareer.career];

        resultsDiv.innerHTML = `
            <div class="card-3d card-glow">
                <h3 class="title-3d">${careerInfo.icon} Your Top Career Match: ${careerInfo.name}</h3>
                <div class="progress-bar-3d" style="height: 20px; margin: 1rem 0;">
                    <div class="progress-fill-3d" style="width: ${Math.min(100, (topCareer.score / 10) * 100)}%"></div>
                </div>
                <h4>Career Paths You Can Explore:</h4>
                <ul style="margin: 1rem 0; padding-left: 1.5rem;">
                    ${careerInfo.paths.map(path => `<li>${path}</li>`).join('')}
                </ul>
            </div>
        `;

        fetch('/api/save-assessment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                answers: this.quizAnswers,
                recommendedCareers: careerMatches.map(m => m.career)
            })
        }).catch(error => console.error('Failed to save assessment:', error));
    },

    // ============= CAREER SUGGESTIONS =============
    showCareerSuggestion: function(interest) {
        const result = document.getElementById('career-result');
        if (!result) return;

        const suggestions = {
            tech: {
                title: "💻 Technology Careers",
                paths: ["Web Developer", "App Developer", "Data Analyst", "Cybersecurity Expert", "IT Support"],
                education: ["BCA", "B.Tech", "Diploma in CS", "Online Certifications"]
            },
            art: {
                title: "🎨 Art & Design Careers",
                paths: ["Graphic Designer", "Fashion Designer", "Animator", "Interior Designer"],
                education: ["BFA", "Diploma in Design", "Canva certifications"]
            },
            agri: {
                title: "🌾 Agriculture Careers",
                paths: ["Modern Farmer", "Agri-business", "Soil Scientist", "Agricultural Officer"],
                education: ["B.Sc Agriculture", "Diploma in Agriculture", "ICAR exams"]
            },
            medical: {
                title: "🏥 Medical Careers",
                paths: ["Doctor", "Nurse", "Lab Technician", "Community Health Worker", "Pharmacist"],
                education: ["MBBS", "B.Sc Nursing", "D.Pharm", "ANM/GNM"]
            },
            arch: {
                title: "🏛️ Architecture Careers",
                paths: ["Architect", "Urban Planner", "Interior Designer", "Construction Manager"],
                education: ["B.Arch", "Diploma in Architecture", "NATA"]
            },
            teaching: {
                title: "📚 Teaching Careers",
                paths: ["School Teacher", "College Professor", "Coach", "Education Counselor"],
                education: ["B.Ed", "D.El.Ed", "CTET/TET", "Masters in Education"]
            }
        };

        const suggestion = suggestions[interest];
        if (suggestion) {
            result.innerHTML = `
                <h3 style="color: var(--primary); margin-bottom: 1rem;">${suggestion.title}</h3>
                <p><strong>Career Paths:</strong> ${suggestion.paths.join(', ')}</p>
                <p><strong>Education Needed:</strong> ${suggestion.education.join(', ')}</p>
            `;
        } else {
            result.innerHTML = '<p>Select an interest to see career suggestions!</p>';
        }
    },

    // ============= UTILITY FUNCTIONS =============
    escapeHtml: function(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    getStarRating: function(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
        
        return '⭐'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars);
    },

    show3DNotification: function(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification-3d notification-${type}`;
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <span>${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
};

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.nav-3d')) {
        App.init();
    }
});

window.App = App;