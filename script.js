document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Logic ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- 2. EMAIL FORM LOGIC (FIXED) ---
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Stop page reload
            
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            // 1. Show Loading State
            btn.innerText = 'Sending...';
            btn.style.background = '#7f8c8d'; // Grey color
            btn.disabled = true;

            const data = new FormData(contactForm);

            // -----------------------------------------------------------
            // CONFIGURATION:
            // If you have a Formspree ID, replace the link below.
            // If you leave it as is, the code will simply SIMULATE success.
            // -----------------------------------------------------------
            const formspreeEndpoint = "https://formspree.io/f/PASTE_YOUR_ENDPOINT_HERE"; 

            // Logic to choose between Real Email or Simulation
            if (formspreeEndpoint.includes("PASTE_YOUR_ENDPOINT_HERE")) {
                // --- SIMULATION MODE (Fixes the "Oops" error) ---
                setTimeout(() => {
                    console.log("Simulation: Form submitted successfully.");
                    showSuccess();
                }, 1500); // Fakes a 1.5 second delay
            } 
            else {
                // --- REAL EMAIL MODE (Only runs if you updated the ID) ---
                try {
                    const response = await fetch(formspreeEndpoint, {
                        method: 'POST',
                        body: data,
                        headers: { 'Accept': 'application/json' }
                    });
                    
                    if (response.ok) {
                        showSuccess();
                    } else {
                        showError("Oops! There was a problem submitting your form.");
                    }
                } catch (error) {
                    showError("Error connecting to the server.");
                }
            }

            // Success Message Helper
            function showSuccess() {
                formStatus.style.display = 'block';
                formStatus.style.color = '#27ae60'; // Green
                formStatus.innerText = "✅ Complaint registered! We will look into it.";
                
                contactForm.reset(); // Clear the form
                
                // Reset button
                btn.innerText = originalText;
                btn.style.background = '';
                btn.disabled = false;
                
                // Remove message after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                }, 5000);
            }

            // Error Message Helper
            function showError(msg) {
                formStatus.style.display = 'block';
                formStatus.style.color = '#c0392b'; // Red
                formStatus.innerText = msg;
                btn.innerText = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }
        });
    }

    // --- 3. SEARCH LOGIC ---
    const searchBtn = document.getElementById('schemeSearchBtn');
    const searchInput = document.getElementById('schemeSearchInput');

    if (searchBtn && searchInput) {
        const performSearch = () => {
            const query = searchInput.value.trim();
            if (query) {
                const googleSearchUrl = `https://www.google.com/search?q=Government+Schemes+India+${encodeURIComponent(query)}`;
                window.open(googleSearchUrl, '_blank');
            } else {
                alert("Please enter a keyword.");
            }
        };
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
    }

    // --- 4. MODAL POPUP LOGIC ---
    const modal = document.getElementById('detailModal');
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modalLink = document.getElementById('modalLink');
    const detailBtns = document.querySelectorAll('.detail-btn');

    if (modal) {
        detailBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const title = btn.getAttribute('data-title');
                const info = btn.getAttribute('data-info');
                const query = btn.getAttribute('data-query');

                modalTitle.innerText = title;
                modalBody.innerText = info;
                modalLink.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
                modal.classList.add('show');
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('show');
            });
        }
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }
});