// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    setTheme(currentTheme);
    
    // Toggle theme when button is clicked
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
    
    // Function to set the theme
    function setTheme(theme) {
        body.setAttribute('data-theme', theme);
        
        if (theme === 'light') {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
    
    // Active navigation link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // AI Interview Section
    const categoryButtons = document.querySelectorAll('.category-btn');
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-btn');
    const feedbackContent = document.getElementById('feedback-content');
    
    let currentCategory = '';
    let currentQuestionIndex = 0;
    
    // Interview questions by category
    const interviewQuestions = {
        technical: [
            {
                question: "Explain the difference between == and === in JavaScript.",
                feedback: "Good answer! == checks for value equality with type coercion, while === checks for strict equality without type coercion."
            },
            {
                question: "What is the purpose of the 'this' keyword in JavaScript?",
                feedback: "Well explained! 'this' refers to the object that is executing the current function, and its value depends on how a function is called."
            },
            {
                question: "How would you optimize a website's performance?",
                feedback: "Great suggestions! Common optimization techniques include minimizing HTTP requests, optimizing images, using CDNs, and minimizing CSS/JS."
            },
            {
                question: "Explain the concept of closures in JavaScript.",
                feedback: "Excellent! A closure is a function that has access to its outer scope even after the outer function has returned."
            },
            {
                question: "What is the difference between REST and GraphQL?",
                feedback: "Good comparison! REST is an architectural style with multiple endpoints, while GraphQL is a query language with a single endpoint."
            }
        ],
        behavioral: [
            {
                question: "Tell me about a time when you faced a challenging situation in a project and how you handled it.",
                feedback: "Great example! You effectively demonstrated problem-solving skills and resilience in a challenging situation."
            },
            {
                question: "How do you prioritize your tasks when working on multiple projects?",
                feedback: "Well explained! Your approach to prioritization shows good time management and organizational skills."
            },
            {
                question: "Describe a situation where you had to collaborate with a difficult team member.",
                feedback: "Good response! You showed professionalism and effective communication skills in a challenging team dynamic."
            },
            {
                question: "How do you stay updated with the latest technologies and trends?",
                feedback: "Excellent! Continuous learning is crucial in tech, and your methods show dedication to professional growth."
            },
            {
                question: "Tell me about a project you're particularly proud of and why.",
                feedback: "Great choice! Your enthusiasm for the project and the impact it made came through clearly."
            }
        ],
        mixed: [
            {
                question: "What programming languages are you most comfortable with, and why?",
                feedback: "Good explanation! Your familiarity with multiple languages shows versatility as a developer."
            },
            {
                question: "How do you approach debugging a complex issue?",
                feedback: "Excellent approach! Systematic debugging is a key skill for any developer."
            },
            {
                question: "Describe your ideal work environment.",
                feedback: "Well articulated! Knowing what environment you thrive in helps find the right cultural fit."
            },
            {
                question: "How do you handle constructive criticism?",
                feedback: "Great attitude! Being open to feedback is essential for growth and improvement."
            },
            {
                question: "Where do you see yourself in 5 years?",
                feedback: "Good vision! Having clear professional goals shows ambition and planning."
            }
        ]
    };
    
    // Add event listeners to category buttons
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            currentCategory = this.getAttribute('data-category');
            currentQuestionIndex = 0;
            
            // Reset chat
            chatMessages.innerHTML = `
                <div class="ai-message">
                    <p>Hello! I'm your AI interview assistant. I'll be asking you ${currentCategory} questions. Take your time to respond, and I'll provide feedback on your answers.</p>
                </div>
            `;
            
            // Enable input
            userInput.disabled = false;
            sendButton.disabled = false;
            userInput.focus();
            
            // Ask first question
            setTimeout(() => {
                askQuestion();
            }, 1000);
        });
    });
    
    // Function to ask a question
    function askQuestion() {
        const questions = interviewQuestions[currentCategory];
        if (currentQuestionIndex < questions.length) {
            const question = questions[currentQuestionIndex].question;
            
            // Add AI message with question
            const aiMessage = document.createElement('div');
            aiMessage.className = 'ai-message';
            aiMessage.innerHTML = `<p><strong>Question ${currentQuestionIndex + 1}:</strong> ${question}</p>`;
            chatMessages.appendChild(aiMessage);
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Clear feedback
            feedbackContent.innerHTML = '<p>Provide your answer, and I\'ll give you feedback.</p>';
        } else {
            // End of interview
            const aiMessage = document.createElement('div');
            aiMessage.className = 'ai-message';
            aiMessage.innerHTML = '<p>Thank you for completing the interview practice! You can select another category to continue practicing.</p>';
            chatMessages.appendChild(aiMessage);
            
            // Disable input
            userInput.disabled = true;
            sendButton.disabled = true;
            
            // Update feedback
            feedbackContent.innerHTML = '<p>Great job completing the interview! Remember to practice regularly and focus on areas where you can improve.</p>';
        }
    }
    
    // Function to handle user response
    function handleResponse() {
        const userResponse = userInput.value.trim();
        if (userResponse === '') return;
        
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'user-message';
        userMessage.innerHTML = `<p>${userResponse}</p>`;
        chatMessages.appendChild(userMessage);
        
        // Clear input
        userInput.value = '';
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Get feedback
        const questions = interviewQuestions[currentCategory];
        const feedback = questions[currentQuestionIndex].feedback;
        
        // Update feedback
        feedbackContent.innerHTML = `<p>${feedback}</p>`;
        
        // Move to next question
        currentQuestionIndex++;
        
        // Ask next question after a delay
        setTimeout(() => {
            askQuestion();
        }, 1500);
    }
    
    // Add event listeners for send button and enter key
    sendButton.addEventListener('click', handleResponse);
    
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleResponse();
        }
    });
    
    // Semester result data
    const semesterResults = {
        1: {
            sgpa: "7.35/10",
            credits: "20",
            status: "Pass",
            subjects: [
                { name: "Mathematics I", credits: "4", grade: "A", gradePoints: "9" },
                { name: "Workshop", credits: "4", grade: "B", gradePoints: "8" },
                { name: "Chemistry", credits: "3", grade: "A", gradePoints: "9" },
                { name: "Programming for Problem Solving", credits: "3", grade: "A", gradePoints: "9" },
                { name: "English", credits: "3", grade: "B", gradePoints: "8" },
                { name: "Communication Skills", credits: "3", grade: "A", gradePoints: "9" }
            ],
            documentPath: "documents/semester1-result.pdf",
            documentType: "pdf"
        },
        2: {
            sgpa: "6.00/10",
            credits: "21",
            status: "Pass",
            subjects: [
                { name: "Mathematics II", credits: "4", grade: "A", gradePoints: "9" },
                { name: "Physics ", credits: "4", grade: "A", gradePoints: "9" },
                { name: "Basic Electric Enginerring", credits: "3", grade: "A", gradePoints: "9" },
                { name: "Engineering Graphics design", credits: "3", grade: "A", gradePoints: "9" },
               
                
            ],
            documentPath: "documents/semester2-result.pdf",
            documentType: "pdf"
        },
        3: {
            sgpa: "7.00/10",
            credits: "22",
            status: "Pass",
            subjects: [
                { name: "Mathematics III", credits: "4", grade: "A", gradePoints: "9" },
                { name: "Digital Electronics", credits: "4", grade: "A", gradePoints: "9" },
                { name: "Computer Artitecture", credits: "4", grade: "B", gradePoints: "8" },
                { name: "OOPS", credits: "4", grade: "A", gradePoints: "9" },
                { name: "DSA", credits: "3", grade: "B", gradePoints: "8" },
               
            ],
            documentPath: "documents/semester3-result.pdf",
            documentType: "pdf"
        },
        4: {
            sgpa: "8.00/10",
            credits: "22",
            status: "Pass",
            subjects: [
                { name: "Design and Analysis of Algorithms", credits: "4", grade: "A", gradePoints: "9" },
                { name: "Operating Systems", credits: "4", grade: "A", gradePoints: "9" },
                { name: "Computer Networks", credits: "4", grade: "A", gradePoints: "9" },
                { name: "Discrete Mathematics", credits: "3", grade: "A", gradePoints: "9" },
                { name: "Development of Society", credits: "3", grade: "A", gradePoints: "9" },
                { name: "Enviornmental Society", credits: "3", grade: "A", gradePoints: "9" },
                
            ],
            documentPath: "documents/semester4-result.pdf",
            documentType: "pdf"
        },
      
    };
    
    // Modal functionality
    // Get modal elements
    const modal = document.getElementById('result-modal');
    const modalTitle = document.getElementById('modal-title');
    const closeModal = document.getElementsByClassName('close-modal')[0];
    const viewResultBtns = document.querySelectorAll('.view-result-btn');
    
    // Get result display elements
    const resultSgpa = document.getElementById('result-sgpa');
    const resultCredits = document.getElementById('result-credits');
    const resultStatus = document.getElementById('result-status');
    const resultTbody = document.getElementById('result-tbody');
    const documentFrame = document.getElementById('document-frame');
    const resultImage = document.getElementById('result-image');
    const downloadResult = document.getElementById('download-result');
    const viewFullscreen = document.getElementById('view-fullscreen');
    
    // Add event listeners to view result buttons
    viewResultBtns.forEach(button => {
        button.addEventListener('click', function() {
            const semester = this.getAttribute('data-semester');
            showResult(semester);
        });
    });
    
    // Function to show result in modal
    function showResult(semester) {
        const result = semesterResults[semester];
        
        if (!result) return;
        
        // Set modal title
        modalTitle.textContent = `Semester ${semester} Result`;
        
        // Set summary information
        resultSgpa.textContent = result.sgpa;
        resultCredits.textContent = result.credits;
        resultStatus.textContent = result.status;
        
        // Clear and populate subject table
        resultTbody.innerHTML = '';
        result.subjects.forEach(subject => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${subject.name}</td>
                <td>${subject.credits}</td>
                <td>${subject.grade}</td>
                <td>${subject.gradePoints}</td>
            `;
            resultTbody.appendChild(row);
        });
        
        // Hide both document viewers first
        documentFrame.style.display = 'none';
        resultImage.style.display = 'none';
        
        // Set document based on type
        if (result.documentType === 'pdf') {
            documentFrame.src = result.documentPath;
            documentFrame.style.display = 'block';
        } else {
            resultImage.src = result.documentPath;
            resultImage.style.display = 'block';
        }
        
        // Set download and fullscreen links
        downloadResult.href = result.documentPath;
        viewFullscreen.href = result.documentPath;
        
        // Display modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    }
    
    // Close modal when close button is clicked
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    });
    
    // Close modal when clicking outside of modal content
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        }
    });
});