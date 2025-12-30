document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const otpForm = document.getElementById('otpForm');
    const resendOtpBtn = document.getElementById('resendOtp');
    let generatedOtp = '';

    // Generate random 4-digit OTP
    function generateOtp() {
        generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
        alert(`Your OTP is: ${generatedOtp}`); // For demo purpose only
    }

    // Handle Login Form Submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const mobile = document.getElementById('mobile').value.trim();

        if (!name || !email || !mobile) {
            alert('Please fill all fields.');
            return;
        }

        // Save basic user info temporarily
        localStorage.setItem('user', JSON.stringify({ name, email, mobile }));

        // Generate and display OTP
        generateOtp();

        // Show OTP form and hide login form
        loginForm.style.display = 'none';
        otpForm.style.display = 'block';
    });

    // Handle OTP Verification
    otpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userOtp = document.getElementById('otp').value.trim();

        if (userOtp === generatedOtp) {
            alert('✅ OTP Verified Successfully!');
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'index.html'; // Redirect to home page
        } else {
            alert('❌ Invalid OTP. Please try again.');
        }
    });

    // Resend OTP
    resendOtpBtn.addEventListener('click', () => {
        generateOtp();
        alert('🔁 OTP Resent Successfully!');
    });
});
