// Authentication and user management
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.isLoggedIn = false;
        this.init();
    }

    init() {
        // Check if user is logged in
        const isLoggedIn = localStorage.getItem('learnhub_isLoggedIn') === 'true';
        const currentUser = JSON.parse(localStorage.getItem('learnhub_currentUser') || 'null');
        
        if (isLoggedIn && currentUser) {
            this.currentUser = currentUser;
            this.isLoggedIn = true;
            this.updateNavbar();
        }
    }

    updateNavbar() {
        const publicLinks = document.querySelectorAll('.public-link');
        const protectedLinks = document.querySelectorAll('.protected-link');
        const usernameDisplay = document.getElementById('username-display');

        if (this.isLoggedIn) {
            // Hide public links (Login, Sign Up)
            publicLinks.forEach(link => {
                link.style.display = 'none';
            });
            
            // Show protected links (Tutorials, Quizzes, etc.)
            protectedLinks.forEach(link => {
                link.style.display = 'block';
            });
            
            // Update username display
            if (usernameDisplay && this.currentUser) {
                usernameDisplay.textContent = this.currentUser.fullName || 'User';
            }
        } else {
            // Show public links
            publicLinks.forEach(link => {
                link.style.display = 'block';
            });
            
            // Hide protected links
            protectedLinks.forEach(link => {
                link.style.display = 'none';
            });
        }
    }

    login(email, password) {
        const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            this.isLoggedIn = true;
            localStorage.setItem('learnhub_currentUser', JSON.stringify(user));
            localStorage.setItem('learnhub_isLoggedIn', 'true');
            this.updateNavbar();
            return { success: true, user };
        }
        
        return { success: false, message: 'Invalid email or password' };
    }

    register(userData) {
        const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
        
        // Check if user already exists
        if (users.find(u => u.email === userData.email)) {
            return { success: false, message: 'User with this email already exists' };
        }

        const newUser = {
            id: Date.now().toString(),
            fullName: userData.fullName,
            email: userData.email,
            password: userData.password, // In a real app, this would be hashed
            joinDate: new Date().toISOString(),
            progress: {
                completedTutorials: [],
                quizScores: [],
                practiceProblems: []
            }
        };

        users.push(newUser);
        localStorage.setItem('learnhub_users', JSON.stringify(users));
        
        // Auto-login after registration
        this.currentUser = newUser;
        this.isLoggedIn = true;
        localStorage.setItem('learnhub_currentUser', JSON.stringify(newUser));
        localStorage.setItem('learnhub_isLoggedIn', 'true');
        this.updateNavbar();

        return { success: true, user: newUser };
    }

    logout() {
        this.currentUser = null;
        this.isLoggedIn = false;
        localStorage.removeItem('learnhub_currentUser');
        localStorage.setItem('learnhub_isLoggedIn', 'false');
        localStorage.removeItem('learnhub_rememberMe');
        this.updateNavbar();
    }

    requireAuth() {
        if (!this.isLoggedIn) {
            window.location.href = '/login';
            return false;
        }
        return true;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    updateUserProgress(type, data) {
        if (!this.currentUser) return;

        const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
        const userIndex = users.findIndex(u => u.id === this.currentUser.id);
        
        if (userIndex === -1) return;

        switch (type) {
            case 'tutorial':
                if (!users[userIndex].progress.completedTutorials.includes(data)) {
                    users[userIndex].progress.completedTutorials.push(data);
                }
                break;
            case 'quiz':
                users[userIndex].progress.quizScores.push({
                    topic: data.topic,
                    score: data.score,
                    date: new Date().toISOString()
                });
                break;
            case 'practice':
                const existingProblem = users[userIndex].progress.practiceProblems.find(p => p.id === data.id);
                if (existingProblem) {
                    existingProblem.solution = data.solution;
                    existingProblem.lastAttempted = new Date().toISOString();
                } else {
                    users[userIndex].progress.practiceProblems.push({
                        id: data.id,
                        title: data.title,
                        solution: data.solution,
                        lastAttempted: new Date().toISOString()
                    });
                }
                break;
        }

        // Update localStorage
        localStorage.setItem('learnhub_users', JSON.stringify(users));
        this.currentUser = users[userIndex];
        localStorage.setItem('learnhub_currentUser', JSON.stringify(this.currentUser));
    }
}

// Global auth manager instance
const authManager = new AuthManager();

// Global logout function
function logout() {
    authManager.logout();
    window.location.href = '/';
}

// Function to check authentication before accessing protected pages
function checkAuthAndRedirect(url) {
    if (authManager.isLoggedIn) {
        window.location.href = url;
    } else {
        window.location.href = '/login';
    }
}

// Utility function for email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on a protected page
    const protectedPages = ['/tutorials', '/quizzes', '/practice', '/profile'];
    const currentPath = window.location.pathname;
    
    if (protectedPages.includes(currentPath) && !authManager.isLoggedIn) {
        window.location.href = '/login';
    }
});
