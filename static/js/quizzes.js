// Quiz management functionality
class QuizManager {
    constructor() {
        this.quizzes = {};
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.init();
    }

    async init() {
        await this.loadQuizzes();
        this.renderQuizCategories();
    }

    async loadQuizzes() {
        try {
            const response = await fetch('/static/data/quizzes.json');
            this.quizzes = await response.json();
        } catch (error) {
            console.error('Error loading quizzes:', error);
            this.quizzes = this.getFallbackQuizzes();
        }
    }

    getFallbackQuizzes() {
        return {
            "html": {
                "title": "HTML Fundamentals Quiz",
                "description": "Test your knowledge of HTML basics",
                "icon": "fab fa-html5",
                "color": "text-danger",
                "questions": [
                    {
                        "question": "What does HTML stand for?",
                        "options": [
                            "Hyper Text Markup Language",
                            "High Tech Modern Language",
                            "Home Tool Markup Language",
                            "Hyperlink and Text Markup Language"
                        ],
                        "correct": 0
                    },
                    {
                        "question": "Which HTML tag is used for the largest heading?",
                        "options": ["<h6>", "<heading>", "<h1>", "<header>"],
                        "correct": 2
                    },
                    {
                        "question": "What is the correct HTML tag for inserting a line break?",
                        "options": ["<break>", "<br>", "<lb>", "<newline>"],
                        "correct": 1
                    },
                    {
                        "question": "Which attribute is used to provide a unique identifier for an HTML element?",
                        "options": ["class", "name", "id", "key"],
                        "correct": 2
                    },
                    {
                        "question": "What is the correct HTML tag for creating a hyperlink?",
                        "options": ["<link>", "<a>", "<href>", "<url>"],
                        "correct": 1
                    }
                ]
            },
            "css": {
                "title": "CSS Styling Quiz",
                "description": "Test your CSS knowledge",
                "icon": "fab fa-css3-alt",
                "color": "text-primary",
                "questions": [
                    {
                        "question": "What does CSS stand for?",
                        "options": [
                            "Computer Style Sheets",
                            "Cascading Style Sheets",
                            "Creative Style Sheets",
                            "Colorful Style Sheets"
                        ],
                        "correct": 1
                    },
                    {
                        "question": "Which CSS property is used to change the text color?",
                        "options": ["text-color", "color", "font-color", "text-style"],
                        "correct": 1
                    },
                    {
                        "question": "How do you select an element with id 'header' in CSS?",
                        "options": [".header", "#header", "*header", "header"],
                        "correct": 1
                    },
                    {
                        "question": "Which CSS property controls the space between elements?",
                        "options": ["padding", "margin", "spacing", "gap"],
                        "correct": 1
                    },
                    {
                        "question": "What is the default display value for most HTML elements?",
                        "options": ["inline", "block", "flex", "grid"],
                        "correct": 1
                    }
                ]
            },
            "javascript": {
                "title": "JavaScript Basics Quiz",
                "description": "Test your JavaScript fundamentals",
                "icon": "fab fa-js-square",
                "color": "text-warning",
                "questions": [
                    {
                        "question": "Which method is used to write content to the browser console?",
                        "options": ["console.write()", "console.log()", "console.print()", "console.output()"],
                        "correct": 1
                    },
                    {
                        "question": "What is the correct way to declare a JavaScript variable?",
                        "options": ["var myVar;", "variable myVar;", "v myVar;", "declare myVar;"],
                        "correct": 0
                    },
                    {
                        "question": "Which operator is used to assign a value to a variable?",
                        "options": ["=", "==", "===", "=>"],
                        "correct": 0
                    },
                    {
                        "question": "What will '2' + 3 return in JavaScript?",
                        "options": ["5", "'23'", "undefined", "Error"],
                        "correct": 1
                    },
                    {
                        "question": "Which method is used to add an element to the end of an array?",
                        "options": ["add()", "append()", "push()", "insert()"],
                        "correct": 2
                    }
                ]
            }
        };
    }

    renderQuizCategories() {
        const container = document.getElementById('quizCategories');
        if (!container) return;

        let html = '';
        Object.entries(this.quizzes).forEach(([key, quiz]) => {
            html += `
                <div class="col-md-6 col-lg-4 mb-4">
                    <div class="card h-100 shadow-sm">
                        <div class="card-body text-center">
                            <div class="mb-3">
                                <i class="${quiz.icon} ${quiz.color}" style="font-size: 3rem;"></i>
                            </div>
                            <h5 class="card-title">${quiz.title}</h5>
                            <p class="card-text text-muted">${quiz.description}</p>
                            <p class="text-muted small">${quiz.questions.length} Questions</p>
                            <button class="btn btn-success" onclick="quizManager.startQuiz('${key}')">
                                Start Quiz
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    }

    startQuiz(quizKey) {
        this.currentQuiz = this.quizzes[quizKey];
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;

        if (!this.currentQuiz) return;

        // Hide categories and show quiz container
        document.getElementById('quizCategories').style.display = 'none';
        document.getElementById('quizContainer').style.display = 'block';

        // Update quiz title
        document.getElementById('quizTitle').textContent = this.currentQuiz.title;

        this.renderQuestion();
    }

    renderQuestion() {
        if (!this.currentQuiz) return;

        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        const totalQuestions = this.currentQuiz.questions.length;

        // Update progress
        const progress = ((this.currentQuestionIndex + 1) / totalQuestions) * 100;
        document.querySelector('.progress-bar').style.width = progress + '%';

        // Update counter
        document.getElementById('questionCounter').textContent = 
            `${this.currentQuestionIndex + 1} of ${totalQuestions}`;

        // Render question
        const container = document.getElementById('questionContainer');
        let html = `
            <h4 class="mb-4">${question.question}</h4>
            <div class="options">
        `;

        question.options.forEach((option, index) => {
            const selected = this.userAnswers[this.currentQuestionIndex] === index ? 'selected' : '';
            html += `
                <div class="quiz-option ${selected}" onclick="quizManager.selectOption(${index})">
                    <div class="d-flex align-items-center">
                        <div class="me-3">
                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="question${this.currentQuestionIndex}" 
                                       value="${index}" ${selected ? 'checked' : ''}>
                            </div>
                        </div>
                        <div>${option}</div>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;

        // Update navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        prevBtn.disabled = this.currentQuestionIndex === 0;
        
        if (this.currentQuestionIndex === totalQuestions - 1) {
            nextBtn.textContent = 'Finish Quiz';
            nextBtn.innerHTML = '<i class="fas fa-check me-2"></i>Finish Quiz';
        } else {
            nextBtn.innerHTML = 'Next<i class="fas fa-arrow-right ms-2"></i>';
        }
    }

    selectOption(optionIndex) {
        this.userAnswers[this.currentQuestionIndex] = optionIndex;
        
        // Update visual selection
        const options = document.querySelectorAll('.quiz-option');
        options.forEach((option, index) => {
            option.classList.remove('selected');
            const radio = option.querySelector('input[type="radio"]');
            radio.checked = false;
            
            if (index === optionIndex) {
                option.classList.add('selected');
                radio.checked = true;
            }
        });
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.renderQuestion();
        }
    }

    nextQuestion() {
        const totalQuestions = this.currentQuiz.questions.length;
        
        if (this.currentQuestionIndex < totalQuestions - 1) {
            this.currentQuestionIndex++;
            this.renderQuestion();
        } else {
            this.finishQuiz();
        }
    }

    finishQuiz() {
        this.calculateScore();
        this.showResults();
    }

    calculateScore() {
        this.score = 0;
        this.currentQuiz.questions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correct) {
                this.score++;
            }
        });
    }

    showResults() {
        const totalQuestions = this.currentQuiz.questions.length;
        const percentage = Math.round((this.score / totalQuestions) * 100);
        
        let resultClass = 'text-danger';
        let resultIcon = 'fa-times-circle';
        let resultMessage = 'Keep studying and try again!';
        
        if (percentage >= 80) {
            resultClass = 'text-success';
            resultIcon = 'fa-trophy';
            resultMessage = 'Excellent work!';
        } else if (percentage >= 60) {
            resultClass = 'text-warning';
            resultIcon = 'fa-medal';
            resultMessage = 'Good job! You can do even better!';
        }

        const resultContent = document.getElementById('resultContent');
        resultContent.innerHTML = `
            <div class="mb-4">
                <i class="fas ${resultIcon} ${resultClass}" style="font-size: 4rem;"></i>
            </div>
            <h3 class="${resultClass}">${percentage}%</h3>
            <p class="lead">You scored ${this.score} out of ${totalQuestions} questions correctly.</p>
            <p class="text-muted">${resultMessage}</p>
            
            <div class="mt-4">
                <div class="row text-center">
                    <div class="col-4">
                        <div class="h5 text-success">${this.score}</div>
                        <small class="text-muted">Correct</small>
                    </div>
                    <div class="col-4">
                        <div class="h5 text-danger">${totalQuestions - this.score}</div>
                        <small class="text-muted">Wrong</small>
                    </div>
                    <div class="col-4">
                        <div class="h5 text-primary">${totalQuestions}</div>
                        <small class="text-muted">Total</small>
                    </div>
                </div>
            </div>
        `;

        // Save quiz score if user is logged in
        if (authManager.isLoggedIn) {
            const quizKey = Object.keys(this.quizzes).find(key => this.quizzes[key] === this.currentQuiz);
            authManager.updateUserProgress('quiz', {
                topic: this.currentQuiz.title,
                score: percentage
            });
        }

        // Show results modal
        new bootstrap.Modal(document.getElementById('resultsModal')).show();
    }

    retakeQuiz() {
        // Close modal
        bootstrap.Modal.getInstance(document.getElementById('resultsModal')).hide();
        
        // Reset quiz
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.renderQuestion();
    }

    goBackToCategories() {
        document.getElementById('quizContainer').style.display = 'none';
        document.getElementById('quizCategories').style.display = 'block';
        this.currentQuiz = null;
    }
}

// Global functions for button handlers
function previousQuestion() {
    quizManager.previousQuestion();
}

function nextQuestion() {
    quizManager.nextQuestion();
}

function retakeQuiz() {
    quizManager.retakeQuiz();
}

// Initialize quiz manager
let quizManager;
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname === '/quizzes') {
        quizManager = new QuizManager();
    }
});
