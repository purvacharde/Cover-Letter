// Handle clicking on "Use This Template" buttons and card clicks
document.addEventListener('DOMContentLoaded', () => {
    // Make these buttons behave and look like formal buttons
    document.querySelectorAll('.use-template-btn').forEach(btn => {
        btn.setAttribute('type', 'button');
        btn.classList.add('btn', 'btn--secondary');
    });

    // Button click (explicit)
    document.querySelectorAll('.use-template-btn').forEach(button => {
        button.addEventListener('click', function(event) {
            event.stopPropagation();
            const card = this.closest('.sample-card');
            const template = card ? (card.dataset.template || card.getAttribute('data-template')) : null;
            if (!template) return;
            localStorage.setItem('selectedTemplate', template);
            window.location.href = 'index.html';
        });
    });

    // Card click (clicking anywhere on the card also selects the template)
    document.querySelectorAll('.sample-card').forEach(card => {
        card.addEventListener('click', function(event) {
            // Ignore if the click came from a button which has its own handler
            if (event.target.closest('.use-template-btn')) return;
            const template = this.dataset.template || this.getAttribute('data-template');
            if (!template) return;
            localStorage.setItem('selectedTemplate', template);
            window.location.href = 'index.html';
        });
    });
});
