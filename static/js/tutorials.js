// Tutorials page functionality
class TutorialManager {
    constructor() {
        this.tutorials = {};
        this.currentTopic = null;
        this.init();
    }

    async init() {
        await this.loadTutorials();
        this.renderTopicList();
    }

    async loadTutorials() {
        try {
            const response = await fetch('/static/data/tutorials.json');
            this.tutorials = await response.json();
        } catch (error) {
            console.error('Error loading tutorials:', error);
            this.tutorials = this.getFallbackTutorials();
        }
    }

    getFallbackTutorials() {
        return {
            "html": {
                "title": "HTML5 Fundamentals",
                "description": "Learn the structure and semantics of modern web pages",
                "icon": "fab fa-html5",
                "color": "text-danger",
                "content": `
                    <h1>Introduction to HTML5</h1>
                    <p>HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of web pages using markup.</p>
                    
                    <h2>Basic HTML Structure</h2>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
    &lt;title&gt;My First Web Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Welcome to HTML5&lt;/h1&gt;
    &lt;p&gt;This is a paragraph.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
                    
                    <h3>HTML Elements</h3>
                    <p>HTML elements are the building blocks of HTML pages. An HTML element is defined by:</p>
                    <ul>
                        <li><strong>Start tag:</strong> &lt;tagname&gt;</li>
                        <li><strong>Content:</strong> The content between tags</li>
                        <li><strong>End tag:</strong> &lt;/tagname&gt;</li>
                    </ul>
                    
                    <h3>Common HTML Tags</h3>
                    <ul>
                        <li><code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code> - Headings</li>
                        <li><code>&lt;p&gt;</code> - Paragraphs</li>
                        <li><code>&lt;a&gt;</code> - Links</li>
                        <li><code>&lt;img&gt;</code> - Images</li>
                        <li><code>&lt;div&gt;</code> - Division/Container</li>
                        <li><code>&lt;span&gt;</code> - Inline container</li>
                    </ul>
                    
                    <blockquote>
                        <strong>Tip:</strong> Always close your HTML tags and use lowercase for tag names.
                    </blockquote>
                `
            },
            "css": {
                "title": "CSS3 Styling",
                "description": "Style your web pages with modern CSS techniques",
                "icon": "fab fa-css3-alt",
                "color": "text-primary",
                "content": `
                    <h1>Introduction to CSS3</h1>
                    <p>CSS (Cascading Style Sheets) is used to style and layout web pages. It controls the appearance of HTML elements.</p>
                    
                    <h2>CSS Syntax</h2>
                    <pre><code>selector {
    property: value;
    property: value;
}</code></pre>
                    
                    <h3>CSS Selectors</h3>
                    <ul>
                        <li><strong>Element selector:</strong> <code>p { }</code></li>
                        <li><strong>Class selector:</strong> <code>.classname { }</code></li>
                        <li><strong>ID selector:</strong> <code>#idname { }</code></li>
                        <li><strong>Universal selector:</strong> <code>* { }</code></li>
                    </ul>
                    
                    <h3>Common CSS Properties</h3>
                    <pre><code>.example {
    color: blue;
    background-color: #f0f0f0;
    font-size: 16px;
    margin: 10px;
    padding: 5px;
    border: 1px solid #ccc;
}</code></pre>
                    
                    <h3>CSS Box Model</h3>
                    <p>The CSS box model describes the rectangular boxes generated for elements:</p>
                    <ul>
                        <li><strong>Content:</strong> The actual content of the box</li>
                        <li><strong>Padding:</strong> Space between content and border</li>
                        <li><strong>Border:</strong> A border surrounding the padding</li>
                        <li><strong>Margin:</strong> Space outside the border</li>
                    </ul>
                    
                    <blockquote>
                        <strong>Tip:</strong> Use developer tools in your browser to inspect and modify CSS in real-time.
                    </blockquote>
                `
            },
            "javascript": {
                "title": "JavaScript Programming",
                "description": "Add interactivity to your web pages",
                "icon": "fab fa-js-square",
                "color": "text-warning",
                "content": `
                    <h1>Introduction to JavaScript</h1>
                    <p>JavaScript is a programming language that enables interactive web pages. It's an essential part of web applications.</p>
                    
                    <h2>JavaScript Basics</h2>
                    <pre><code>// Variables
let message = "Hello, World!";
const pi = 3.14159;
var oldStyleVariable = "Still works but not recommended";

// Functions
function greetUser(name) {
    return "Hello, " + name + "!";
}

// Arrow function (ES6)
const add = (a, b) => a + b;</code></pre>
                    
                    <h3>Data Types</h3>
                    <ul>
                        <li><strong>String:</strong> <code>"Hello"</code> or <code>'Hello'</code></li>
                        <li><strong>Number:</strong> <code>42</code> or <code>3.14</code></li>
                        <li><strong>Boolean:</strong> <code>true</code> or <code>false</code></li>
                        <li><strong>Array:</strong> <code>[1, 2, 3]</code></li>
                        <li><strong>Object:</strong> <code>{name: "John", age: 30}</code></li>
                    </ul>
                    
                    <h3>DOM Manipulation</h3>
                    <pre><code>// Select elements
const element = document.getElementById('myId');
const elements = document.querySelectorAll('.myClass');

// Modify content
element.textContent = 'New text';
element.innerHTML = '&lt;strong&gt;Bold text&lt;/strong&gt;';

// Add event listeners
element.addEventListener('click', function() {
    alert('Element clicked!');
});</code></pre>
                    
                    <blockquote>
                        <strong>Tip:</strong> Use <code>console.log()</code> to debug your JavaScript code.
                    </blockquote>
                `
            },
            "datastructures": {
                "title": "Data Structures",
                "description": "Fundamental data structures and their applications",
                "icon": "fas fa-project-diagram",
                "color": "text-info",
                "content": `
                    <h1>Data Structures Overview</h1>
                    <p>Data structures are ways of organizing and storing data to enable efficient access and modification.</p>
                    
                    <h2>Arrays</h2>
                    <p>Arrays are collections of elements stored in contiguous memory locations.</p>
                    <pre><code>// JavaScript Array
let numbers = [1, 2, 3, 4, 5];
numbers.push(6); // Add element
numbers.pop(); // Remove last element
console.log(numbers[0]); // Access first element</code></pre>
                    
                    <h3>Time Complexity</h3>
                    <ul>
                        <li><strong>Access:</strong> O(1)</li>
                        <li><strong>Search:</strong> O(n)</li>
                        <li><strong>Insertion:</strong> O(n)</li>
                        <li><strong>Deletion:</strong> O(n)</li>
                    </ul>
                    
                    <h2>Linked Lists</h2>
                    <p>A linked list is a linear data structure where elements are stored in nodes.</p>
                    <pre><code>class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }
    
    append(data) {
        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while (current.next) {
            current = current.next;
        }
        current.next = newNode;
    }
}</code></pre>
                    
                    <blockquote>
                        <strong>Remember:</strong> Choose the right data structure based on your use case and performance requirements.
                    </blockquote>
                `
            },
            "algorithms": {
                "title": "Algorithms",
                "description": "Sorting, searching, and optimization algorithms",
                "icon": "fas fa-cogs",
                "color": "text-secondary",
                "content": `
                    <h1>Introduction to Algorithms</h1>
                    <p>An algorithm is a step-by-step procedure for solving a problem or completing a task.</p>
                    
                    <h2>Sorting Algorithms</h2>
                    
                    <h3>Bubble Sort</h3>
                    <pre><code>function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}</code></pre>
                    
                    <h3>Quick Sort</h3>
                    <pre><code>function quickSort(arr) {
    if (arr.length <= 1) return arr;
    
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(x => x < pivot);
    const middle = arr.filter(x => x === pivot);
    const right = arr.filter(x => x > pivot);
    
    return [...quickSort(left), ...middle, ...quickSort(right)];
}</code></pre>
                    
                    <h2>Searching Algorithms</h2>
                    
                    <h3>Binary Search</h3>
                    <pre><code>function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    
    return -1; // Not found
}</code></pre>
                    
                    <h3>Algorithm Complexity</h3>
                    <ul>
                        <li><strong>Bubble Sort:</strong> O(n²)</li>
                        <li><strong>Quick Sort:</strong> O(n log n) average</li>
                        <li><strong>Binary Search:</strong> O(log n)</li>
                    </ul>
                    
                    <blockquote>
                        <strong>Big O Notation:</strong> Describes the upper bound of algorithm performance as input size grows.
                    </blockquote>
                `
            },
            "database": {
                "title": "Database Management",
                "description": "Database concepts and SQL fundamentals",
                "icon": "fas fa-database",
                "color": "text-success",
                "content": `
                    <h1>Database Fundamentals</h1>
                    <p>A database is an organized collection of data that can be easily accessed, managed, and updated.</p>
                    
                    <h2>Relational Databases</h2>
                    <p>Relational databases store data in tables with rows and columns. Each row represents a record, and each column represents a field.</p>
                    
                    <h3>SQL Basics</h3>
                    <pre><code>-- Create a table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    age INT
);

-- Insert data
INSERT INTO users (name, email, age) 
VALUES ('John Doe', 'john@example.com', 30);

-- Select data
SELECT * FROM users;
SELECT name, email FROM users WHERE age > 25;</code></pre>
                    
                    <h3>Common SQL Commands</h3>
                    <ul>
                        <li><strong>SELECT:</strong> Retrieve data from tables</li>
                        <li><strong>INSERT:</strong> Add new records</li>
                        <li><strong>UPDATE:</strong> Modify existing records</li>
                        <li><strong>DELETE:</strong> Remove records</li>
                    </ul>
                    
                    <h3>Joins</h3>
                    <pre><code>-- Inner Join
SELECT users.name, orders.total
FROM users
INNER JOIN orders ON users.id = orders.user_id;

-- Left Join
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON users.id = orders.user_id;</code></pre>
                    
                    <h3>Database Design Principles</h3>
                    <ul>
                        <li><strong>Normalization:</strong> Eliminate data redundancy</li>
                        <li><strong>Primary Keys:</strong> Unique identifiers for records</li>
                        <li><strong>Foreign Keys:</strong> References to other tables</li>
                        <li><strong>Indexes:</strong> Improve query performance</li>
                    </ul>
                    
                    <blockquote>
                        <strong>Best Practice:</strong> Always use parameterized queries to prevent SQL injection attacks.
                    </blockquote>
                `
            }
        };
    }

    renderTopicList() {
        const topicList = document.getElementById('topicList');
        if (!topicList) return;

        let html = '';
        Object.entries(this.tutorials).forEach(([key, tutorial]) => {
            html += `
                <a href="#" class="list-group-item list-group-item-action d-flex align-items-center" onclick="tutorialManager.loadTutorial('${key}')">
                    <i class="${tutorial.icon} ${tutorial.color} me-3" style="font-size: 1.2rem;"></i>
                    <div>
                        <div class="fw-bold">${tutorial.title}</div>
                        <small class="text-muted">${tutorial.description}</small>
                    </div>
                </a>
            `;
        });

        topicList.innerHTML = html;
    }

    loadTutorial(topic) {
        const tutorial = this.tutorials[topic];
        if (!tutorial) return;

        this.currentTopic = topic;
        
        // Update active state in sidebar
        const listItems = document.querySelectorAll('#topicList .list-group-item');
        listItems.forEach(item => item.classList.remove('active'));
        event.target.closest('.list-group-item').classList.add('active');

        // Load tutorial content
        const contentContainer = document.getElementById('tutorialContent');
        if (contentContainer) {
            contentContainer.innerHTML = `
                <div class="tutorial-content">
                    ${tutorial.content}
                    <div class="mt-4 p-3 bg-light rounded">
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="text-muted">Mark as completed:</span>
                            <button class="btn btn-success btn-sm" onclick="tutorialManager.markCompleted('${topic}')">
                                <i class="fas fa-check me-2"></i>Complete Tutorial
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    markCompleted(topic) {
        if (!authManager.isLoggedIn) {
            alert('Please log in to track your progress.');
            return;
        }

        const currentUser = authManager.getCurrentUser();
        if (currentUser.progress.completedTutorials.includes(topic)) {
            alert('You have already completed this tutorial!');
            return;
        }

        authManager.updateUserProgress('tutorial', topic);
        alert('Tutorial marked as completed! Check your profile to see your progress.');
    }
}

// Initialize tutorial manager when DOM is loaded
let tutorialManager;
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname === '/tutorials') {
        tutorialManager = new TutorialManager();
    }
});
