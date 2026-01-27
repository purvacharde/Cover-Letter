// Handle clicking on "Use This Template" buttons
document.querySelectorAll('.use-template-btn').forEach(button => {
    button.addEventListener('click', function() {
        const template = this.parentElement.getAttribute('data-template');
        // Store selected template in localStorage
        localStorage.setItem('selectedTemplate', template);
        // Navigate to home page
        window.location.href = 'index.html';
    });
});
