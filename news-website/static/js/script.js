// Custom JavaScript for TBC News Network

document.addEventListener('DOMContentLoaded', function() {

    // Auto-hide alerts after 5 seconds
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });

    // Form validation enhancement
    const forms = document.querySelectorAll('.needs-validation');
    forms.forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Add active class to current page in navbar
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        }
    });

    // Image preview for article submission
    const imageUrlInput = document.querySelector('#image_url');
    if (imageUrlInput) {
        const previewContainer = document.createElement('div');
        previewContainer.className = 'mt-2';
        previewContainer.innerHTML = `
            <img id="imagePreview" src="" alt="Image Preview" class="img-fluid rounded" style="max-height: 200px; display: none;">
        `;
        imageUrlInput.parentNode.appendChild(previewContainer);

        imageUrlInput.addEventListener('input', function() {
            const preview = document.getElementById('imagePreview');
            if (this.value) {
                preview.src = this.value;
                preview.style.display = 'block';
                preview.onerror = function() {
                    preview.style.display = 'none';
                };
            } else {
                preview.style.display = 'none';
            }
        });
    }

    // Character counter for article content
    const contentTextarea = document.querySelector('#content');
    if (contentTextarea) {
        const counter = document.createElement('div');
        counter.className = 'form-text text-end';
        counter.id = 'charCounter';
        counter.textContent = `Characters: ${contentTextarea.value.length}`;
        contentTextarea.parentNode.appendChild(counter);

        contentTextarea.addEventListener('input', function() {
            counter.textContent = `Characters: ${this.value.length}`;
            if (this.value.length < 20) {
                counter.classList.add('text-danger');
                counter.classList.remove('text-success');
            } else {
                counter.classList.remove('text-danger');
                counter.classList.add('text-success');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Initialize all tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize all popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function(popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Dark mode toggle (optional feature)
    const darkModeToggle = document.createElement('button');
    darkModeToggle.className = 'btn btn-sm btn-outline-secondary position-fixed bottom-0 end-0 m-3';
    darkModeToggle.innerHTML = '<i class="bi bi-moon"></i>';
    darkModeToggle.style.zIndex = '1000';
    darkModeToggle.title = 'Toggle Dark Mode';

    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            this.innerHTML = '<i class="bi bi-sun"></i>';
            localStorage.setItem('darkMode', 'enabled');
        } else {
            this.innerHTML = '<i class="bi bi-moon"></i>';
            localStorage.setItem('darkMode', 'disabled');
        }
    });

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="bi bi-sun"></i>';
    }

    document.body.appendChild(darkModeToggle);
});

// Dark mode styles
const darkModeStyles = `
    <style>
        body.dark-mode {
            background-color: #121212;
            color: #e0e0e0;
        }

        body.dark-mode .card {
            background-color: #1e1e1e;
            color: #e0e0e0;
        }

        body.dark-mode .table {
            color: #e0e0e0;
        }

        body.dark-mode .table-hover tbody tr:hover {
            background-color: rgba(255, 255, 255, 0.05);
        }

        body.dark-mode .form-control,
        body.dark-mode .form-select {
            background-color: #2d2d2d;
            border-color: #444;
            color: #e0e0e0;
        }

        body.dark-mode .modal-content {
            background-color: #1e1e1e;
        }

        body.dark-mode footer {
            background: linear-gradient(to right, #121212, #1e1e1e);
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', darkModeStyles);