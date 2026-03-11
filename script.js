// Dark mode functionality
function toggleDarkMode() {
    const body = document.body;
    const toggleBtn = document.getElementById('darkModeToggle');

    body.classList.toggle('dark-mode');

    // Save preference to localStorage
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);

    // Update button icon
    toggleBtn.textContent = isDarkMode ? '☀️' : '🌙';
}

// Initialize dark mode on page load
function initializeDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    const toggleBtn = document.getElementById('darkModeToggle');

    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        toggleBtn.textContent = '☀️';
    } else {
        toggleBtn.textContent = '🌙';
    }

    // Add event listener to toggle button
    toggleBtn.addEventListener('click', toggleDarkMode);
}

// Progress indicator functionality
function initializeProgressIndicator() {
    const form = document.getElementById('coverLetterForm');
    const progressBar = document.querySelector('.progress-bar');
    const progressSteps = document.querySelectorAll('.progress-step');

    // Guard: only initialize if the expected elements exist (prevents errors on other pages)
    if (!form || !progressBar || progressSteps.length === 0) return;

    function updateProgress() {
        const personalInfoFields = ['name', 'email', 'phone', 'address'];
        const jobInfoFields = ['jobTitle', 'company', 'skills', 'experience'];

        let completedSteps = 0;

        // Check Personal Info step
        const personalComplete = personalInfoFields.every(field => {
            const el = document.getElementById(field);
            return el && el.value.trim() !== '';
        });
        if (personalComplete) {
            progressSteps[0].classList.add('completed');
            completedSteps++;
        } else {
            progressSteps[0].classList.remove('completed');
        }

        // Check Job Info step
        const jobComplete = jobInfoFields.every(field => {
            const el = document.getElementById(field);
            return el && el.value.trim() !== '';
        });
        if (jobComplete) {
            progressSteps[1].classList.add('completed');
            completedSteps++;
        } else {
            progressSteps[1].classList.remove('completed');
        }

        // Template selection is always available, mark as active
        progressSteps[2].classList.add('active');

        // Update progress bar width
        const progressWidth = (completedSteps / 3) * 100;
        progressBar.style.setProperty('--progress-width', `${progressWidth}%`);
    }

    // Add event listeners to form fields
    form.addEventListener('input', updateProgress);
    form.addEventListener('change', updateProgress);

    // Initialize progress
    updateProgress();
}

// Check if a template was selected from samples page
window.addEventListener('load', function() {
    const selectedTemplate = localStorage.getItem('selectedTemplate');
    if (selectedTemplate) {
        // Pre-select the template (radio) and update UI selection
        const radio = document.querySelector(`input[name="template"][value="${selectedTemplate}"]`);
        if (radio) {
            radio.checked = true;
        }
        // Also call selectTemplate if available to add visual selection and scroll into view
        if (typeof selectTemplate === 'function') {
            selectTemplate(selectedTemplate);
        }
        const selCard = document.querySelector(`.template-card[data-template="${selectedTemplate}"]`);
        if (selCard) {
            selCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        // Clear the stored selection
        localStorage.removeItem('selectedTemplate');
    }

    // Load saved draft if exists (only on cover letter page)
    if (document.getElementById('coverLetterForm')) {
        // Load silently on page load to avoid showing a toast every reload
        loadDraft(true);
    }

    // Check premium status
    checkPremiumStatus();

    // Initialize dark mode
    initializeDarkMode();

    // Initialize progress indicator (only if we're on the cover letter page)
    if (document.getElementById('coverLetterForm')) {
        initializeProgressIndicator();
    }
});

// Form submission
const _coverForm = document.getElementById('coverLetterForm');
if (_coverForm) {
    _coverForm.addEventListener('submit', function(event) {
        event.preventDefault();

        // Collect form data
        const data = {
            name: document.getElementById('name') ? document.getElementById('name').value : '',
            email: document.getElementById('email') ? document.getElementById('email').value : '',
            phone: document.getElementById('phone') ? document.getElementById('phone').value : '',
            address: document.getElementById('address') ? document.getElementById('address').value : '',
            jobTitle: document.getElementById('jobTitle') ? document.getElementById('jobTitle').value : '',
            company: document.getElementById('company') ? document.getElementById('company').value : '',
            skills: document.getElementById('skills') ? document.getElementById('skills').value : '',
            experience: document.getElementById('experience') ? document.getElementById('experience').value : '',
            template: (document.querySelector('input[name="template"]:checked') || {}).value || ''
        };

        // Generate cover letter based on template
        const coverLetter = generateCoverLetter(data);

        // Display the cover letter
        const out = document.getElementById('coverLetterContent');
        const outContainer = document.getElementById('coverLetterOutput');
        if (out) out.textContent = coverLetter;
        if (outContainer) outContainer.classList.remove('hidden');
    });
}

function generateCoverLetter(data) {
    const templates = {
        formal: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am writing to express my interest in the ${data.jobTitle} position at ${data.company}. With my background in ${data.experience}, I am confident in my ability to contribute effectively to your team.

My skills include ${data.skills}, which I believe align well with the requirements of the role. I am eager to bring my expertise to ${data.company} and help drive success.

Thank you for considering my application. I look forward to the opportunity to discuss how my qualifications can benefit ${data.company}.

Sincerely,
${data.name}`,

        creative: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

Imagine a world where innovation meets passion – that's the world I bring to the ${data.jobTitle} role at ${data.company}. My journey in ${data.experience} has equipped me with unique skills in ${data.skills}, ready to transform challenges into opportunities.

I'm excited about the possibility of joining ${data.company} and contributing my creative energy to your dynamic team. Let's create something amazing together!

Best regards,
${data.name}`,

        concise: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am applying for the ${data.jobTitle} position at ${data.company}. My experience in ${data.experience} and skills in ${data.skills} make me a strong candidate for this role.

I am enthusiastic about contributing to ${data.company} and would welcome the opportunity to discuss my qualifications further.

Sincerely,
${data.name}`,

        modern: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I'm thrilled about the opportunity to bring my expertise in ${data.experience} to ${data.company} as a ${data.jobTitle}. In my previous roles, I've leveraged skills in ${data.skills} to drive impactful results and innovative solutions.

What excites me most about ${data.company} is your commitment to pushing boundaries and delivering exceptional value. I'd love to contribute to projects that challenge the status quo and create meaningful change.

Let's connect and explore how I can add value to your team.

Best,
${data.name}`,

        storytelling: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

Every great story has a beginning, middle, and end. Mine started with a passion for ${data.experience}, leading me to pursue excellence in my field. The middle has been filled with challenging projects and continuous growth in ${data.skills}.

Now, I'm ready for the next chapter at ${data.company}, where I can help craft experiences that resonate with users and drive success. My background in ${data.experience} and skills in ${data.skills} would allow me to contribute meaningfully to your team's mission as a ${data.jobTitle}.

I'd be excited to discuss how my story aligns with ${data.company}'s vision.

Warmly,
${data.name}`,

        professional: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am pleased to apply for the ${data.jobTitle} position at ${data.company}, as advertised. With extensive experience in ${data.experience}, I possess a comprehensive skill set including ${data.skills}, which positions me to make significant contributions to your esteemed organization.

Throughout my career, I have demonstrated a commitment to excellence and a proven track record of delivering results. I am particularly drawn to ${data.company}'s reputation for innovation and would welcome the opportunity to discuss how my background aligns with your needs.

Thank you for your consideration. I look forward to the possibility of contributing to ${data.company}'s continued success.

Sincerely,
${data.name}`,

        entrylevel: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am excited to apply for the ${data.jobTitle} position at ${data.company}. As a recent graduate with a strong foundation in ${data.experience}, I am eager to begin my career in a dynamic environment like yours.

During my studies and internships, I developed skills in ${data.skills}, and I am enthusiastic about applying these abilities to contribute to ${data.company}'s goals. I am a quick learner, highly motivated, and ready to bring fresh perspectives to your team.

Thank you for considering my application. I would be thrilled to discuss how I can support ${data.company}'s mission.

Sincerely,
${data.name}`,

        tech: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am writing to express my interest in the ${data.jobTitle} position at ${data.company}. With a strong background in ${data.experience}, I am excited to bring my technical expertise to your innovative team.

My proficiency in ${data.skills} has enabled me to develop scalable solutions and optimize system performance. I am passionate about leveraging cutting-edge technologies to solve complex problems and drive digital transformation.

I would welcome the opportunity to discuss how my technical skills and innovative mindset can contribute to ${data.company}'s continued success in the tech industry.

Best regards,
${data.name}`,

        marketing: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am thrilled to apply for the ${data.jobTitle} position at ${data.company}. With extensive experience in ${data.experience}, I am passionate about creating compelling brand stories that resonate with target audiences.

My expertise in ${data.skills} has driven successful campaigns that increased engagement and ROI. I excel at analyzing market trends, developing strategic marketing plans, and executing multi-channel campaigns that deliver measurable results.

I am eager to bring my creative vision and data-driven approach to ${data.company} and help amplify your brand presence in the marketplace.

Sincerely,
${data.name}`,

        finance: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am pleased to apply for the ${data.jobTitle} position at ${data.company}. With a solid foundation in ${data.experience}, I bring analytical rigor and strategic financial acumen to support your organization's growth objectives.

My skills in ${data.skills} have enabled me to optimize financial operations, manage risk effectively, and drive profitability. I am adept at financial modeling, regulatory compliance, and implementing efficient processes that enhance operational excellence.

I would welcome the opportunity to discuss how my financial expertise and commitment to excellence can contribute to ${data.company}'s financial success and long-term sustainability.

Sincerely,
${data.name}`,

        executive: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am pleased to apply for the ${data.jobTitle} position at ${data.company}. With extensive executive experience in ${data.experience}, I bring proven leadership capabilities and a track record of driving organizational success.

My expertise in ${data.skills} has enabled me to lead high-performing teams, implement strategic initiatives, and deliver exceptional results. I excel at stakeholder management, change leadership, and creating cultures of innovation and accountability.

I am excited about the opportunity to bring my strategic vision and operational excellence to ${data.company} and contribute to your continued growth and market leadership.

Sincerely,
${data.name}`,

        academic: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am writing to express my interest in the ${data.jobTitle} position at ${data.company}. With a strong academic background in ${data.experience}, I am passionate about advancing knowledge and contributing to innovative research initiatives.

My research and teaching experience has developed my skills in ${data.skills}, enabling me to conduct rigorous analysis, publish scholarly work, and mentor the next generation of professionals. I am committed to excellence in academic pursuits and translating research into practical applications.

I would welcome the opportunity to discuss how my academic expertise and research capabilities can contribute to ${data.company}'s mission and objectives.

Sincerely,
${data.name}`,

        sales: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am excited to apply for the ${data.jobTitle} position at ${data.company}. With proven success in ${data.experience}, I bring a results-driven approach to sales and business development.

My skills in ${data.skills} have enabled me to consistently exceed targets, build strong client relationships, and drive revenue growth. I excel at consultative selling, market analysis, and developing strategic partnerships that create mutual value.

I am eager to bring my sales expertise and customer-focused mindset to ${data.company} and help accelerate your business growth and market expansion.

Sincerely,
${data.name}`,

        healthcare: `${data.name}
${data.address}
${data.email} | ${data.phone}

[Date]

Hiring Manager
${data.company}
[Company Address]

Dear Hiring Manager,

I am pleased to apply for the ${data.jobTitle} position at ${data.company}. With a strong background in ${data.experience}, I am committed to delivering exceptional patient care and advancing healthcare outcomes.

My expertise in ${data.skills} has enabled me to provide compassionate, evidence-based care while maintaining the highest standards of safety and professionalism. I excel at interdisciplinary collaboration, patient education, and implementing best practices that improve health outcomes.

I am enthusiastic about the opportunity to contribute my clinical skills and dedication to patient-centered care to ${data.company}'s mission of improving community health.

Sincerely,
${data.name}`
    };

    return templates[data.template];
}

// Download functionality
document.getElementById('downloadBtn').addEventListener('click', function() {
    const content = document.getElementById('coverLetterContent').textContent;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cover_letter.txt';
    a.click();
    URL.revokeObjectURL(url);
});

// Form validation
function validateForm() {
    const requiredFields = ['name', 'email', 'phone', 'address', 'jobTitle', 'company', 'skills', 'experience'];
    let isValid = true;
    requiredFields.forEach(field => {
        const element = document.getElementById(field);
        if (!element.value.trim()) {
            element.style.borderColor = 'red';
            isValid = false;
        } else {
            element.style.borderColor = '#ddd';
        }
    });

    // Email validation
    const email = document.getElementById('email').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById('email').style.borderColor = 'red';
        isValid = false;
    }

    // Phone validation (basic)
    const phone = document.getElementById('phone').value;
    const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById('phone').style.borderColor = 'red';
        isValid = false;
    }

    return isValid;
}

// Save draft
function saveDraft() {
    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        jobTitle: document.getElementById('jobTitle').value,
        company: document.getElementById('company').value,
        skills: document.getElementById('skills').value,
        experience: document.getElementById('experience').value,
        template: document.querySelector('input[name="template"]:checked')?.value || 'formal'
    };
    localStorage.setItem('coverLetterDraft', JSON.stringify(data));
    // Update UI and notify
    updateLoadDraftButtonState();
    showToast('Draft saved');
}

// Load draft
function loadDraft(silent = false) {
    const draft = localStorage.getItem('coverLetterDraft');
    if (draft) {
        const data = JSON.parse(draft);
        document.getElementById('name').value = data.name || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('address').value = data.address || '';
        document.getElementById('jobTitle').value = data.jobTitle || '';
        document.getElementById('company').value = data.company || '';
        document.getElementById('skills').value = data.skills || '';
        document.getElementById('experience').value = data.experience || '';
        const radio = document.querySelector(`input[name="template"][value="${data.template}"]`);
        if (radio) radio.checked = true;
        // Update dependent UI
        updatePreviewButtonState();
        if (!silent) showToast('Draft loaded');
    } else {
        if (!silent) showToast('No saved draft found');
    }
}

// Check premium status
function checkPremiumStatus() {
    const isPremium = localStorage.getItem('isPremium') === 'true';
    if (!isPremium) {
        // Disable premium templates
        const premiumTemplates = ['professional', 'entrylevel'];
        premiumTemplates.forEach(template => {
            const card = document.querySelector(`.template-card[data-template="${template}"]`);
            if (card) {
                card.classList.add('premium-disabled');
                card.style.opacity = '0.5';
                card.title = 'Upgrade to Premium to unlock this template';
            }
        });
    }
}

// Modal helpers with focus trapping and scroll lock
function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    // remember previously focused element to restore later
    modal._previouslyFocused = document.activeElement;

    // show modal and make accessible
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // lock background scroll

    // collect focusable elements inside modal
    const focusableSelector = 'a[href], area[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(modal.querySelectorAll(focusableSelector));
    const firstFocusable = focusable[0];
    const lastFocusable = focusable[focusable.length - 1];

    // If no focusable element, make the modal itself focusable
    if (!firstFocusable) {
        modal.setAttribute('tabindex', '-1');
        setTimeout(() => { modal.focus(); }, 80);
    } else {
        setTimeout(() => { firstFocusable.focus(); }, 80);
    }

    // Key handler: Escape to close, Tab trapping, Enter/Space activate .close
    function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(id); return; }

        if (e.key === 'Tab') {
            if (focusable.length === 0) {
                e.preventDefault();
                return;
            }
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable || document.activeElement === modal) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }

        // Support keyboard activation on close control (Enter / Space)
        if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.classList && document.activeElement.classList.contains('close')) {
            e.preventDefault();
            closeModal(id);
        }
    }

    modal._escHandler = onKey;
    document.addEventListener('keydown', onKey);

    // Close on overlay click
    modal._outsideHandler = function(event) {
        if (event.target === modal) closeModal(id);
    };
    modal.addEventListener('mousedown', modal._outsideHandler);
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    // hide modal
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('show');
    document.body.style.overflow = '';

    // cleanup handlers
    if (modal._escHandler) { document.removeEventListener('keydown', modal._escHandler); delete modal._escHandler; }
    if (modal._outsideHandler) { modal.removeEventListener('mousedown', modal._outsideHandler); delete modal._outsideHandler; }

    // remove temporary tabindex if set
    if (modal.hasAttribute('tabindex')) modal.removeAttribute('tabindex');

    // restore focus
    try { if (modal._previouslyFocused && modal._previouslyFocused.focus) modal._previouslyFocused.focus(); } catch (e) {}
    delete modal._previouslyFocused;
}

// Preview button helpers
function updatePreviewButtonState() {
    const btn = document.getElementById('previewBtn');
    if (!btn) return;
    const isValid = validateForm();
    if (isValid) {
        btn.removeAttribute('disabled');
        btn.setAttribute('aria-disabled', 'false');
    } else {
        btn.setAttribute('disabled', '');
        btn.setAttribute('aria-disabled', 'true');
    }
}

function attachPreviewButtonHandlers() {
    const form = document.getElementById('coverLetterForm');
    if (form) {
        form.addEventListener('input', updatePreviewButtonState);
        form.addEventListener('change', updatePreviewButtonState);
    }
    // also initialize on page load
    updatePreviewButtonState();
}

// Load Draft button state helper
function updateLoadDraftButtonState() {
    const btn = document.getElementById('loadDraftBtn');
    if (!btn) return;
    const hasDraft = !!localStorage.getItem('coverLetterDraft');
    if (hasDraft) {
        btn.removeAttribute('disabled');
        btn.setAttribute('aria-disabled', 'false');
    } else {
        btn.setAttribute('disabled', '');
        btn.setAttribute('aria-disabled', 'true');
    }
}

// Simple toast helper
function showToast(message, timeout = 2200) {
    const el = document.getElementById('toast');
    if (!el) { alert(message); return; }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => { el.classList.remove('show'); }, timeout);
}

// Preview functionality with validation
function showPreview(e) {
    // if invoked from button, make sure it's enabled
    const btn = document.getElementById('previewBtn');
    if (btn && btn.disabled) return;

    if (!validateForm()) {
        // keep subtle UX: focus first invalid field instead of an alert
        const requiredFields = ['name','email','phone','address','jobTitle','company','skills','experience'];
        for (const field of requiredFields) {
            const el = document.getElementById(field);
            if (el && el.value.trim() === '') {
                el.focus();
                break;
            }
        }
        return;
    }

    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        jobTitle: document.getElementById('jobTitle').value,
        company: document.getElementById('company').value,
        skills: document.getElementById('skills').value,
        experience: document.getElementById('experience').value,
        template: (document.querySelector('input[name="template"]:checked') || {}).value || 'formal'
    };

    const coverLetter = generateCoverLetter(data);
    const previewEl = document.getElementById('previewContent');
    if (previewEl) previewEl.textContent = coverLetter;
    openModal('previewModal');
}

// Initialize preview button handlers on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    attachPreviewButtonHandlers();
    updateLoadDraftButtonState();
}); 

// Edit functionality
function editLetter() {
    // Close preview modal (if open) and open edit modal
    closeModal('previewModal');
    const content = (document.getElementById('previewContent') && document.getElementById('previewContent').textContent) || (document.getElementById('coverLetterContent') && document.getElementById('coverLetterContent').textContent) || '';
    const textarea = document.getElementById('editTextarea');
    if (textarea) textarea.value = content;
    openModal('editModal');
} 

// Save edited letter
function saveEditedLetter() {
    const editedContent = document.getElementById('editTextarea').value;
    document.getElementById('coverLetterContent').textContent = editedContent;
    document.getElementById('coverLetterOutput').classList.remove('hidden');
    closeModal('editModal');
    closeModal('previewModal');
} 

// Preview template functionality
function previewTemplate(templateName) {
    const data = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '(123) 456-7890',
        address: '123 Main St, City, State 12345',
        jobTitle: 'Software Engineer',
        company: 'ABC Company',
        skills: 'JavaScript, Python, React',
        experience: 'full-stack development'
    };

    const coverLetter = generateCoverLetter({ ...data, template: templateName });
    document.getElementById('templatePreviewContent').textContent = coverLetter;
    openModal('templatePreviewModal');
}

// Select template functionality
function selectTemplate(templateName) {
    // Remove selected class from all cards
    document.querySelectorAll('.template-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Add selected class to clicked card
    const selectedCard = document.querySelector(`.template-card[data-template="${templateName}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }

    // Set the hidden radio button
    const radio = document.querySelector(`input[name="template"][value="${templateName}"]`);
    if (radio) {
        radio.checked = true;
    }
}

// PDF download
function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const content = document.getElementById('coverLetterContent').textContent;
    doc.text(content, 10, 10);
    doc.save('cover_letter.pdf');
}
