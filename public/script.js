// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        const responseMessage = document.getElementById('responseMessage');

        try {
            const response = await fetch('/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            
            if (result.success) {
                responseMessage.textContent = 'Message sent successfully!';
                responseMessage.style.color = '#1abc9c';
                contactForm.reset();
            } else {
                responseMessage.textContent = 'Error: ' + result.error;
                responseMessage.style.color = '#e74c3c';
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            responseMessage.textContent = 'An error occurred. Please try again later.';
            responseMessage.style.color = '#e74c3c';
        }
    });
}

// Login Validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const usernameInput = document.getElementById('username').value;
        const passwordInput = document.getElementById('password').value;
        const loginMessage = document.getElementById('loginMessage');

        // Hardcoded credentials as requested
        const validUsername = 'admin';
        const validPassword = 'password123';

        if (usernameInput === validUsername && passwordInput === validPassword) {
            // Redirect to admin page
            window.location.href = 'admin.html';
        } else {
            loginMessage.textContent = 'Invalid username or password.';
        }
    });
}

// Fetch submissions for Admin page
async function fetchSubmissions() {
    const tableBody = document.getElementById('submissionsTableBody');
    if (!tableBody) return;

    try {
        const response = await fetch('/getData');
        const submissions = await response.json();

        tableBody.innerHTML = ''; // Clear previous entries

        if (submissions.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No submissions yet.</td></tr>';
            return;
        }

        submissions.forEach(sub => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${sub.id}</td>
                <td>${sub.name}</td>
                <td>${sub.email}</td>
                <td>${sub.message}</td>
                <td>${new Date(sub.date).toLocaleString()}</td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error fetching submissions:', error);
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: red;">Failed to load data.</td></tr>';
    }
}
