const Auth = {
    currentUser: null,

    init: function() {
        this.checkAuth();
        this.setupEventListeners();
    },

    checkAuth: function() {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                this.currentUser = JSON.parse(userStr);
                return true;
            } catch (e) {
                this.logout();
                return false;
            }
        }
        return false;
    },

    getUser: function() {
        return this.currentUser;
    },

    setupEventListeners: function() {
        const logoutBtn = document.querySelector('.logout-btn-3d');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }
        
        // Update user initial in avatar
        const userInitial = document.getElementById('userInitial');
        if (userInitial && this.currentUser) {
            userInitial.textContent = this.currentUser.fullname.charAt(0).toUpperCase();
        }
    },

    logout: async function() {
        try {
            await fetch('/api/logout', { method: 'POST' });
            this.show3DNotification('Logged out successfully', 'success');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('user');
            this.currentUser = null;
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    },

    requireAuth: function() {
        if (!this.checkAuth()) {
            window.location.href = 'index.html';
            return false;
        }
        return true;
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

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
    Auth.init();
});

window.Auth = Auth;