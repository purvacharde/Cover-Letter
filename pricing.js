// Pricing page functionality

// Billing toggle functionality
document.getElementById('billingToggle').addEventListener('change', function() {
    const isAnnual = this.checked;
    const prices = document.querySelectorAll('.price');
    const periods = document.querySelectorAll('.period');
    const annualPrices = document.querySelectorAll('.annual-price');

    prices.forEach(price => {
        const monthlyPrice = price.getAttribute('data-monthly');
        const annualPrice = price.getAttribute('data-annual');

        if (isAnnual && annualPrice) {
            price.textContent = `$${annualPrice}`;
        } else if (monthlyPrice) {
            price.textContent = `$${monthlyPrice}`;
        }
    });

    periods.forEach(period => {
        if (isAnnual) {
            period.textContent = '/year';
        } else {
            period.textContent = '/month';
        }
    });

    annualPrices.forEach(annualPrice => {
        if (isAnnual) {
            annualPrice.style.display = 'none';
        } else {
            annualPrice.style.display = 'block';
        }
    });
});

// Initialize pricing on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set initial state (monthly)
    const toggle = document.getElementById('billingToggle');
    toggle.checked = false;

    // Trigger change event to set initial prices
    toggle.dispatchEvent(new Event('change'));
});
