
document.addEventListener("DOMContentLoaded", () => {

    console.log("ANBARASU R G - SYSTEM ONLINE");

// ==================================
// CINEMATIC LOADING SCREEN
// ==================================

const loaderScreen = document.getElementById("loaderScreen");
const loaderPercentage = document.getElementById("loaderPercentage");
const loaderProgressBar = document.getElementById("loaderProgressBar");
const loaderStatus = document.getElementById("loaderStatus");

if (loaderScreen && loaderPercentage && loaderProgressBar && loaderStatus) {

    let progress = 0;

    const loadingMessages = [
        "INITIALIZING SYSTEM...",
        "LOADING PORTFOLIO MODULES...",
        "ESTABLISHING DIGITAL CONNECTION...",
        "PREPARING USER INTERFACE...",
        "SYSTEM READY."
    ];

    const loaderInterval = setInterval(() => {

        progress += Math.floor(Math.random() * 4) + 1;

        if (progress >= 100) {
            progress = 100;
        }

        loaderPercentage.textContent = progress + "%";
        loaderProgressBar.style.width = progress + "%";

        const messageIndex = Math.min(
            Math.floor(progress / 25),
            loadingMessages.length - 1
        );

        loaderStatus.textContent = loadingMessages[messageIndex];

        if (progress >= 100) {

            clearInterval(loaderInterval);

            setTimeout(() => {

                loaderScreen.classList.add("loader-hidden");

                setTimeout(() => {
                    loaderScreen.remove();
                }, 900);

            }, 500);
        }

    }, 60);
}

    // ==================================
    // ADVANCED HERO TYPING EFFECT
    // ==================================

    const typingText = document.getElementById("typingText");

    if (typingText) {

        const words = [
            "Python Developer",
            "Data Analyst",
            "Power BI Explorer",
            "Problem Solver",
            "Technology Enthusiast",
            "Web Developer"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (!deleting) {

                typingText.textContent =
                    currentWord.substring(0, characterIndex + 1);

                characterIndex++;

                if (characterIndex === currentWord.length) {

                    deleting = true;

                    setTimeout(typeEffect, 1600);
                    return;
                }

            } else {

                typingText.textContent =
                    currentWord.substring(0, characterIndex - 1);

                characterIndex--;

                if (characterIndex === 0) {

                    deleting = false;

                    wordIndex = (wordIndex + 1) % words.length;
                }
            }

            setTimeout(typeEffect, deleting ? 45 : 85);
        }

        typeEffect();
    }

    // ==================================
    // MOUSE RESPONSIVE PORTRAIT
    // ==================================

    const portrait = document.querySelector(".portrait-area");

    if (portrait && window.matchMedia("(hover: hover)").matches) {

        portrait.addEventListener("mousemove", (event) => {

            const rect = portrait.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 12;
            const rotateX = (0.5 - y / rect.height) * 12;

            portrait.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        portrait.addEventListener("mouseleave", () => {
            portrait.style.transform = "rotateX(0deg) rotateY(0deg)";
        });
    }

    // ==================================
    // FLOATING PARTICLES
    // ==================================

    const particleContainer = document.getElementById("particles");

    if (particleContainer) {

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");
            particle.classList.add("particle");

            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDuration =
                (Math.random() * 12 + 8) + "s";
            particle.style.animationDelay =
                Math.random() * 10 + "s";

            if (i % 2 === 0) {
                particle.style.background = "#ff36dc";
                particle.style.boxShadow = "0 0 10px #ff36dc";
            }

            particleContainer.appendChild(particle);
        }
    }

    // ==================================
    // CONTACT FORM
    // ==================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.getElementById("contactName").value;
            const email = document.getElementById("contactEmail").value;
            const message = document.getElementById("contactMessage").value;

            const subject = encodeURIComponent(
                "Portfolio Contact from " + name
            );

            const body = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\n\nMessage:\n" + message
            );

            window.location.href =
                "mailto:anbarasug7777@gmail.com?subject=" +
                subject + "&body=" + body;
        });
    }

    // ==================================
    // ACTIVE NAVIGATION HIGHLIGHT
    // ==================================

    const sections = document.querySelectorAll("main[id], section[id]");
    const navLinks = document.querySelectorAll("header nav a");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {
                        link.classList.remove("active");
                    });

                    const activeLink = document.querySelector(
                        `header nav a[href="#${entry.target.id}"]`
                    );

                    if (activeLink) {
                        activeLink.classList.add("active");
                    }
                }
            });

        }, { threshold: 0.3 });

        sections.forEach(section => observer.observe(section));
    }

    // ==================================
    // CINEMATIC SCROLL REVEAL
    // ==================================

    const revealElements = document.querySelectorAll(".reveal-on-scroll");

    if ("IntersectionObserver" in window) {

        document.body.classList.add("reveal-ready");

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });

            },
            { threshold: 0.12 }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });
    }

    // ==========================================
    // CINEMATIC PORTFOLIO PRESENTATION
    // ==========================================

    const cinematicOverlay = document.getElementById("cinematicOverlay");
    const cinematicContent = document.getElementById("cinematicContent");

    const cinematicEyebrow = document.getElementById("cinematicEyebrow");
    const cinematicTitle = document.getElementById("cinematicTitle");
    const cinematicDescription = document.getElementById("cinematicDescription");
    const cinematicDetails = document.getElementById("cinematicDetails");

    const cinematicCounter = document.getElementById("cinematicCounter");
    const cinematicProgress = document.getElementById("cinematicProgress");

    const cinematicClose = document.getElementById("cinematicClose");

    const startIntro = document.getElementById("startIntro");
    const introOverlay = document.getElementById("introOverlay");
    const closeIntro = document.getElementById("closeIntro");

    const introOptions = document.querySelectorAll(".intro-option");
    const exploreAll = document.getElementById("exploreAll");

    // PRESENTATION CONTENT

   
const cinematicSections = [
    {
        id: "home",
        eyebrow: "// WELCOME TO MY DIGITAL WORLD",
        title: 'ANBARASU <span>R G</span>',
        description: "Computer Science and Business Systems student passionate about Python, Data Analytics and emerging technologies.",
        details: "LEARN · BUILD · INNOVATE"
    },
    {
        id: "about",
        eyebrow: "// THE PERSON BEHIND THE CODE",
        title: 'ABOUT <span>ME</span>',
        description: "I'm a B.Tech CSBS student at M. Kumarasamy College of Engineering, exploring technology, solving problems and building meaningful projects.",
        details: "HACKATHON WINNER · FIRST PRIZE"
    },
    {
        id: "skills",
        eyebrow: "// MY TECHNICAL ABILITIES",
        title: 'MY <span>SKILLS</span>',
        description: "Exploring Python, C, C++, Java, Power BI, Microsoft Excel, Data Analytics, HTML and CSS.",
        details: "PROGRAMMING · DATA · TECHNOLOGY"
    },
    {
        id: "projects",
        eyebrow: "// IDEAS TRANSFORMED INTO REALITY",
        title: 'MY <span>PROJECTS</span>',
        description: "Discover HealthGuard, AcademeX, Power BI dashboards, Excel analytics and Udyam Guide.",
        details: "DESIGN · DEVELOP · CREATE"
    },
    {
        id: "certifications",
        eyebrow: "// MY QUALIFICATIONS",
        title: 'MY <span>CERTIFICATIONS</span>',
        description: "Explore my certifications in C, C++, Python, Java, J2EE and Typewriting English Junior.",
        details: "LEARNING · CERTIFICATION · GROWTH"
    },
    {
        id: "experience",
        eyebrow: "// MY PROFESSIONAL JOURNEY",
        title: 'MY <span>EXPERIENCE</span>',
        description: "Data Analytics internship at Cybernaut, national-level hackathon participation at Rathinam College and workshops at Selvam College and Eshwar College.",
        details: "INTERNSHIP · HACKATHON · WORKSHOPS"
    },
    {
        id: "contact",
        eyebrow: "// ESTABLISH CONNECTION",
        title: "LET'S <span>CONNECT</span>",
        description: "I'm open to internships, collaborations, technology projects and opportunities to learn.",
        details: "EMAIL · LINKEDIN · GITHUB"
    }
];


    let cinematicIndex = 0;
    let typingTimer = null;
    let autoAdvanceTimer = null;
    let presentationRunId = 0;

    // TYPEWRITER AND AUTOMATIC SECTION TRANSITION

    function showCinematicSection(index) {

        if (!cinematicOverlay || !cinematicContent) return;
        if (index < 0 || index >= cinematicSections.length) return;

        cinematicIndex = index;

        clearInterval(typingTimer);
        clearTimeout(autoAdvanceTimer);

        const currentRun = ++presentationRunId;
        const section = cinematicSections[index];

        cinematicContent.classList.remove("animate-in");

        cinematicEyebrow.innerHTML = section.eyebrow;
        cinematicTitle.innerHTML = section.title;
        cinematicDescription.textContent = "";
        cinematicDetails.textContent = section.details;

        cinematicCounter.textContent =
            String(index + 1).padStart(2, "0") +
            " / " +
            String(cinematicSections.length).padStart(2, "0");

        cinematicProgress.style.width =
            ((index + 1) / cinematicSections.length * 100) + "%";

        void cinematicContent.offsetWidth;
        cinematicContent.classList.add("animate-in");

        const message = section.description;
        let characterIndex = 0;

        typingTimer = setInterval(() => {

            if (currentRun !== presentationRunId) {
                clearInterval(typingTimer);
                return;
            }

            cinematicDescription.textContent +=
                message.charAt(characterIndex);

            characterIndex++;

            if (characterIndex >= message.length) {

                clearInterval(typingTimer);

                // WAIT 3 SECONDS, THEN AUTOMATICALLY SHOW NEXT

                if (index < cinematicSections.length - 1) {

                    autoAdvanceTimer = setTimeout(() => {

                        if (currentRun === presentationRunId) {
                            showCinematicSection(index + 1);
                        }

                    }, 3000);

                } else {

                    console.log("CINEMATIC PRESENTATION COMPLETED");
                }
            }

        }, 40);
    }

    // OPEN CINEMATIC PRESENTATION

    function openCinematic(index) {

        if (!cinematicOverlay) return;

        cinematicOverlay.classList.add("active");
        document.body.style.overflow = "hidden";

        showCinematicSection(index);
    }

    // CLOSE CINEMATIC PRESENTATION

    function closeCinematic() {

        if (!cinematicOverlay) return;

        presentationRunId++;

        clearInterval(typingTimer);
        clearTimeout(autoAdvanceTimer);

        cinematicOverlay.classList.remove("active");
        document.body.style.overflow = "";
    }

    // OPEN INTRO MENU

    if (startIntro && introOverlay) {

        startIntro.addEventListener("click", () => {
            introOverlay.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    }

    // CLOSE INTRO MENU

    function closeIntroMenu() {

        if (!introOverlay) return;

        introOverlay.classList.remove("active");
        document.body.style.overflow = "";
    }

    if (closeIntro) {
        closeIntro.addEventListener("click", closeIntroMenu);
    }

    if (introOverlay) {

        introOverlay.addEventListener("click", (event) => {

            if (event.target === introOverlay) {
                closeIntroMenu();
            }
        });
    }

    // SELECT ANY SECTION

    introOptions.forEach(button => {

        button.addEventListener("click", () => {

            const targetId = button.dataset.target;

            const index = cinematicSections.findIndex(
                section => section.id === targetId
            );

            if (index !== -1) {
                closeIntroMenu();
                openCinematic(index);
            }
        });
    });
// ==================================
// MAGNETIC CYBER CURSOR
// ==================================

const cursor = document.querySelector(".custom-cursor");
const follower = document.querySelector(".cursor-follower");

if (
    cursor &&
    follower &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + "px";
        cursor.style.top = mouseY + "px";
    });

    function animateFollower() {

        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;

        follower.style.left = followerX + "px";
        follower.style.top = followerY + "px";

        requestAnimationFrame(animateFollower);
    }

    animateFollower();

    document.querySelectorAll("a, button, .project-card").forEach(item => {

        item.addEventListener("mouseenter", () => {
            follower.classList.add("active");
        });

        item.addEventListener("mouseleave", () => {
            follower.classList.remove("active");
        });

    });
}

// EXPLORE ALL SECTIONS AUTOMATICALLY

    if (exploreAll) {

        exploreAll.addEventListener("click", () => {
            closeIntroMenu();
            openCinematic(0);
        });
    }

    // CLOSE BUTTON

    if (cinematicClose) {
        cinematicClose.addEventListener("click", closeCinematic);
    }

    // ESCAPE KEY

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            if (cinematicOverlay &&
                cinematicOverlay.classList.contains("active")) {
                closeCinematic();

            } else if (introOverlay &&
                introOverlay.classList.contains("active")) {
                closeIntroMenu();
            }
        }
    });

    // ==================================
    // CINEMATIC SCROLL TRANSITIONS
    // ==================================

    const cinematicRevealElements = document.querySelectorAll(
        "section, .section-heading, .project-card, .skill-card"
    );

    cinematicRevealElements.forEach(element => {
        element.classList.add("cinematic-reveal");
    });

    const cinematicObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
            } else {
                entry.target.classList.remove("reveal-active");
            }

        });

    }, {
        threshold: 0.12
    });

    cinematicRevealElements.forEach(element => {
        cinematicObserver.observe(element);
    });

}); 
