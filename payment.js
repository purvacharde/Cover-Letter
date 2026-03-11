// Payment page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const plan = urlParams.get('plan');

    if (plan === 'basic') {
        document.getElementById('planName').textContent = 'Basic Plan';
        document.getElementById('planPrice').textContent = '$9.99/month';
    } else if (plan === 'premium') {
        document.getElementById('planName').textContent = 'Premium Plan';
        document.getElementById('planPrice').textContent = '$19.99/month';
    }

    document.getElementById('paymentForm').addEventListener('submit', function(event) {
        event.preventDefault();
        // Simulate payment processing
        alert('Payment successful! Your premium features are now unlocked.');
        localStorage.setItem('isPremium', 'true');
        window.location.href = 'index.html';
    });
});
