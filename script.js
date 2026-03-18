document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Menu Toggle
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    const menuLinks = document.querySelectorAll("#mobile-menu a");
    
    btn.addEventListener("click", () => {
        menu.classList.toggle("hidden");
    });
    
    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.add("hidden");
        });
    });

    // 2. Typing Animation
    const typingElement = document.querySelector(".typing-text");
    if (typingElement) {
        const words = ["Full Stack Developer", "Web Developer", "Software Engineer"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let typeSpeed = isDeleting ? 40 : 120;
            
            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }
            
            setTimeout(type, typeSpeed);
        }
        
        type();
    }

    // 3. Scroll Reveal Animation & Progress Bar triggers
    const reveals = document.querySelectorAll(".reveal");
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("active");
                
                // Animate progress bars when skill section is reached
                if (reveal.classList.contains("skills-container")) {
                    const bars = reveal.querySelectorAll(".progress-bar");
                    bars.forEach(bar => {
                        const targetWidth = bar.getAttribute("data-width");
                        bar.style.width = targetWidth;
                    });
                }
            }
        });
    }
    
    window.addEventListener("scroll", checkReveal);
    checkReveal(); // Trigger once on load

    // 4. Active Section Highlighting
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function highlightNav() {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute("id");
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("text-primary");
                    link.classList.add("text-textPrimary");
                    if (link.getAttribute("href").includes(sectionId)) {
                        link.classList.remove("text-textPrimary");
                        link.classList.add("text-primary");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", highlightNav);
    
    // 5. Navbar Scrolled State
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            navbar.classList.add("shadow-md", "shadow-teal-500/5", "bg-white/95", "backdrop-blur-md");
            navbar.classList.remove("bg-white/80", "py-4");
            navbar.classList.add("py-2");
        } else {
            navbar.classList.remove("shadow-md", "shadow-teal-500/5", "bg-white/95", "backdrop-blur-md", "py-2");
            navbar.classList.add("bg-white/80", "py-4");
        }
    });

    // 6. Contact Form EmailJS Integration
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Prevent default form submission

            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin ml-2"></i>';
            submitBtn.disabled = true;

            // Replace with actual ones from EmailJS dashboard
            const serviceID = "service_l8zi36m";
            const templateID = "template_3rxgrms";

            emailjs.sendForm(serviceID, templateID, this)
                .then(() => {
                    alert("Message sent successfully!");
                    contactForm.reset();
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                }, (error) => {
                    alert("Failed to send message. Please try again.");
                    console.error("EmailJS Error:", error);
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.disabled = false;
                });
        });
    }
});
