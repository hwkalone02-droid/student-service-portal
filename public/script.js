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
        const submitBtn = contactForm.querySelector('button');

        try {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';

            const response = await fetch('/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            
            if (result.success) {
                responseMessage.textContent = '✓ Message sent successfully!';
                responseMessage.style.color = '#10b981';
                contactForm.reset();
            } else {
                responseMessage.textContent = '✕ Error: ' + result.error;
                responseMessage.style.color = '#ef4444';
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            responseMessage.textContent = '✕ An error occurred. Please try again.';
            responseMessage.style.color = '#ef4444';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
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

        const validUsername = 'admin';
        const validPassword = 'password123';

        if (usernameInput === validUsername && passwordInput === validPassword) {
            loginMessage.textContent = '✓ Login successful! Redirecting...';
            loginMessage.style.color = '#10b981';
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 1000);
        } else {
            loginMessage.textContent = '✕ Invalid username or password.';
            loginMessage.style.color = '#ef4444';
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

        tableBody.innerHTML = '';

        if (submissions.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #64748b; padding: 3rem;">No submissions found yet.</td></tr>';
            return;
        }

        submissions.reverse().forEach(sub => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td style="font-weight: 600; color: #4f46e5;">#${sub.id.toString().slice(-4)}</td>
                <td style="font-weight: 500;">${sub.name}</td>
                <td><a href="mailto:${sub.email}" style="color: #6366f1; text-decoration: none;">${sub.email}</a></td>
                <td style="color: #475569; max-width: 300px;">${sub.message}</td>
                <td style="color: #94a3b8; font-size: 0.85rem;">${new Date(sub.date).toLocaleDateString()} ${new Date(sub.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error fetching submissions:', error);
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #ef4444; padding: 3rem;">Failed to load data. Please refresh.</td></tr>';
    }
}
