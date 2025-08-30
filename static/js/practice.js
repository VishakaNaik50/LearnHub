// Practice problems page functionality
class PracticeManager {
    constructor() {
        this.problems = [];
        this.filteredProblems = [];
        this.currentFilter = 'all';
        this.currentProblem = null;
        this.userSolutions = {};
        this.init();
    }

    async init() {
        await this.loadProblems();
        this.loadUserSolutions();
        this.renderProblems();
    }

    async loadProblems() {
        try {
            const response = await fetch('/static/data/practice.json');
            const data = await response.json();
            this.problems = data.problems;
            this.filteredProblems = [...this.problems];
        } catch (error) {
            console.error('Error loading practice problems:', error);
            this.problems = [];
            this.filteredProblems = [];
        }
    }

    loadUserSolutions() {
        if (authManager.isLoggedIn) {
            const currentUser = authManager.getCurrentUser();
            if (currentUser && currentUser.progress && currentUser.progress.practiceProblems) {
                currentUser.progress.practiceProblems.forEach(problem => {
                    this.userSolutions[problem.id] = problem.solution || '';
                });
            }
        }
    }

    filterProblems(difficulty) {
        this.currentFilter = difficulty;
        
        // Update active button
        const filterButtons = document.querySelectorAll('.btn-group button');
        filterButtons.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        
        if (difficulty === 'all') {
            this.filteredProblems = [...this.problems];
        } else {
            this.filteredProblems = this.problems.filter(problem => problem.difficulty === difficulty);
        }
        
        this.renderProblems();
    }

    renderProblems() {
        const container = document.getElementById('problemsList');
        const countDisplay = document.getElementById('problemCount');
        
        if (!container) return;
        
        // Update count
        if (countDisplay) {
            countDisplay.textContent = `${this.filteredProblems.length} problems`;
        }
        
        if (this.filteredProblems.length === 0) {
            container.innerHTML = `
                <div class="text-center py-5">
                    <i class="fas fa-search text-muted" style="font-size: 3rem;"></i>
                    <h4 class="text-muted mt-3">No problems found</h4>
                    <p class="text-muted">Try adjusting your filter criteria.</p>
                </div>
            `;
            return;
        }

        let html = '';
        this.filteredProblems.forEach(problem => {
            const difficultyClass = this.getDifficultyClass(problem.difficulty);
            const isAttempted = this.userSolutions[problem.id] ? true : false;
            const attemptedIcon = isAttempted ? '<i class="fas fa-check-circle text-success me-2"></i>' : '';
            
            html += `
                <div class="card problem-card difficulty-${problem.difficulty} mb-3 shadow-sm">
                    <div class="card-body">
                        <div class="row align-items-center">
                            <div class="col-md-8">
                                <div class="d-flex align-items-center mb-2">
                                    ${attemptedIcon}
                                    <h5 class="card-title mb-0 me-3">${problem.title}</h5>
                                    <span class="badge difficulty-badge ${problem.difficulty}">${problem.difficulty.toUpperCase()}</span>
                                </div>
                                <p class="card-text text-muted mb-2">${problem.description.substring(0, 150)}...</p>
                                <div class="d-flex align-items-center">
                                    <span class="badge bg-secondary me-2">
                                        <i class="fas fa-tag me-1"></i>${problem.category}
                                    </span>
                                    ${isAttempted ? '<span class="badge bg-success"><i class="fas fa-code me-1"></i>Attempted</span>' : ''}
                                </div>
                            </div>
                            <div class="col-md-4 text-md-end">
                                <button class="btn btn-outline-success" onclick="practiceManager.viewProblem(${problem.id})">
                                    <i class="fas fa-eye me-2"></i>View Problem
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    }

    getDifficultyClass(difficulty) {
        switch (difficulty) {
            case 'easy': return 'text-success';
            case 'medium': return 'text-warning';
            case 'hard': return 'text-danger';
            default: return 'text-muted';
        }
    }

    viewProblem(problemId) {
        this.currentProblem = this.problems.find(p => p.id === problemId);
        if (!this.currentProblem) return;

        // Load existing solution if available
        const existingSolution = this.userSolutions[problemId] || '';
        
        this.renderProblemModal(existingSolution);
        new bootstrap.Modal(document.getElementById('problemModal')).show();
    }

    renderProblemModal(existingSolution = '') {
        const problem = this.currentProblem;
        if (!problem) return;

        const difficultyClass = this.getDifficultyClass(problem.difficulty);
        
        // Update modal title
        document.getElementById('problemTitle').innerHTML = `
            ${problem.title}
            <span class="badge difficulty-badge ${problem.difficulty} ms-2">${problem.difficulty.toUpperCase()}</span>
        `;

        // Update modal content
        const content = document.getElementById('problemContent');
        content.innerHTML = `
            <div class="problem-description">
                <h6>Description</h6>
                <p>${problem.description}</p>
            </div>

            <div class="problem-example mt-4">
                <h6>Example</h6>
                <div class="bg-light p-3 rounded">
                    <strong>Input:</strong> ${problem.example.input}<br>
                    <strong>Output:</strong> ${problem.example.output}<br>
                    <strong>Explanation:</strong> ${problem.example.explanation}
                </div>
            </div>

            <div class="problem-constraints mt-4">
                <h6>Constraints</h6>
                <ul>
                    ${problem.constraints.map(constraint => `<li>${constraint}</li>`).join('')}
                </ul>
            </div>

            ${problem.hints ? `
                <div class="problem-hints mt-4">
                    <h6>Hints</h6>
                    <div class="accordion" id="hintsAccordion">
                        ${problem.hints.map((hint, index) => `
                            <div class="accordion-item">
                                <h2 class="accordion-header" id="hint${index}">
                                    <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${index}">
                                        Hint ${index + 1}
                                    </button>
                                </h2>
                                <div id="collapse${index}" class="accordion-collapse collapse" data-bs-parent="#hintsAccordion">
                                    <div class="accordion-body">
                                        ${hint}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        `;

        // Load existing solution in textarea
        document.getElementById('solutionArea').value = existingSolution;
    }

    saveSolution() {
        if (!this.currentProblem) return;
        
        const solution = document.getElementById('solutionArea').value.trim();
        
        if (!solution) {
            alert('Please write a solution before saving.');
            return;
        }

        if (!authManager.isLoggedIn) {
            alert('Please log in to save your solutions.');
            return;
        }

        // Update local storage
        this.userSolutions[this.currentProblem.id] = solution;
        
        // Update user progress
        authManager.updateUserProgress('practice', {
            id: this.currentProblem.id,
            title: this.currentProblem.title,
            solution: solution
        });

        // Show success message
        showNotification('Solution saved successfully!', 'success');
        
        // Close modal and refresh problems list
        bootstrap.Modal.getInstance(document.getElementById('problemModal')).hide();
        this.renderProblems();
    }

    // Search functionality
    searchProblems(query) {
        if (!query.trim()) {
            this.filteredProblems = [...this.problems];
        } else {
            const searchTerm = query.toLowerCase();
            this.filteredProblems = this.problems.filter(problem =>
                problem.title.toLowerCase().includes(searchTerm) ||
                problem.description.toLowerCase().includes(searchTerm) ||
                problem.category.toLowerCase().includes(searchTerm)
            );
        }
        this.renderProblems();
    }

    // Sort problems
    sortProblems(criteria) {
        switch (criteria) {
            case 'title':
                this.filteredProblems.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'difficulty':
                const difficultyOrder = { 'easy': 1, 'medium': 2, 'hard': 3 };
                this.filteredProblems.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
                break;
            case 'category':
                this.filteredProblems.sort((a, b) => a.category.localeCompare(b.category));
                break;
            default:
                break;
        }
        this.renderProblems();
    }

    // Get problem statistics
    getProblemStats() {
        const total = this.problems.length;
        const attempted = Object.keys(this.userSolutions).length;
        const byDifficulty = {
            easy: this.problems.filter(p => p.difficulty === 'easy').length,
            medium: this.problems.filter(p => p.difficulty === 'medium').length,
            hard: this.problems.filter(p => p.difficulty === 'hard').length
        };
        
        return {
            total,
            attempted,
            byDifficulty,
            completionRate: total > 0 ? Math.round((attempted / total) * 100) : 0
        };
    }
}

// Global functions for button handlers
function filterProblems(difficulty) {
    practiceManager.filterProblems(difficulty);
}

function saveSolution() {
    practiceManager.saveSolution();
}

// Initialize practice manager
let practiceManager;
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname === '/practice') {
        practiceManager = new PracticeManager();
        
        // Add search functionality
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.className = 'form-control';
        searchInput.placeholder = 'Search problems...';
        searchInput.style.maxWidth = '300px';
        
        const searchContainer = document.querySelector('.row.mb-4 .col-md-6:last-child');
        if (searchContainer) {
            searchContainer.appendChild(searchInput);
            
            searchInput.addEventListener('input', debounce((e) => {
                practiceManager.searchProblems(e.target.value);
            }, 300));
        }
    }
});

// Utility function for debouncing search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Utility function to show notifications
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 150);
        }
    }, 3000);
}
