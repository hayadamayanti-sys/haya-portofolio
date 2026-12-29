(() => {
    'use strict';

    const PROJECTS_DATA = {
        jiwaplus: {
            id: 'jiwaplus',
            title: 'Redesign Jiwa+',
            image: 'assets/images/redesign-jiwaplus-1.jpg',
            images: [
                'assets/images/redesign-jiwaplus-1.jpg',
                'assets/images/redesign-jiwaplus-2.jpg'
            ],
            imageAlt: 'Redesign Jiwa+ project preview',
            categories: ['UI/UX Design', 'Management Information Systems'],
            role: 'System Design & Documentation',
            focus: 'Interface Redesign & System Documentation',
            description: 'Jiwa+ is a UI/UX interface redesign project for a food and beverage ordering application focused on improving the user experience, particularly in the take-away ordering process. This redesign was motivated by several issues, such as order statuses sometimes changing to ready for pickup before the order was completed and a rating feature that did not yet adapt to the order type and service method selected by users. In this project, I contributed to redesigning the application interface using Figma, including proposing improvements to the ordering flow and rating feature to better match user needs. In addition, I also assisted in compiling system documentation and project presentation materials using Draw.io, Microsoft Word, and Canva.',
            highlights: [
                'Simplified the ordering flow so users can choose and order services more clearly.',
                'Designed a rating mechanism differentiated by the type of service used.',
                'Compiled system documentation and flow diagrams to support the Management Information Systems structure.'
            ],
            toolsHeading: 'Technology & Tools',
            tools: ['Figma', 'Draw.io', 'Microsoft Word', 'Canva']
        },
        photohunt: {
            id: 'photohunt',
            title: 'PhotoHunt',
            image: 'assets/images/PhotoHunt.jpg',
            images: [
                'assets/images/PhotoHunt.jpg',
                'assets/images/Photohunt Beranda 2 (1).jpg',
                'assets/images/Photohunt Beranda 2 (2).jpg',
                'assets/images/Photohunt Beranda 2 (3).jpg',
                'assets/images/Photohunt Beranda 2 (4).jpg',
                'assets/images/Photohunt Beranda 2 (5).jpg',
                'assets/images/Photohunt Beranda 2 (6).jpg',
                'assets/images/Photohunt Beranda 2 (7).jpg',
                'assets/images/Photohunt Beranda 2 (8).jpg',
                'assets/images/Photohunt Riwayat Reservasi.jpg'
            ],
            imageAlt: 'PhotoHunt project preview',
            categories: ['UI/UX Design', 'Software Engineering'],
            role: 'UI/UX Design & Feature Design',
            focus: 'Photobooth & Photostudio Booking Application',
            description: 'PhotoHunt is a website design project for photobooth and photostudio reservation services aimed at helping users book and manage reservations online with ease. The website is designed with various features supporting the reservation process, ranging from payment, booking history, and reservation detail information to order cancellation and rating submission. In this project, I contributed as a UI/UX Designer by designing the user interface and user flows for several website features using Figma. I was also involved in preparing the final project report using Microsoft Word to document the design outcomes.',
            highlights: [
                'Designed registration, schedule selection, and reservation flows for photobooth and photostudio services.',
                'Provided structured views for payment processing, booking history, and cancellation features.',
                'Introduced partner communication features and AI support to find the nearest Photobooth and Photostudio locations.'
            ],
            toolsHeading: 'Technology & Tools',
            tools: ['Figma']
        },
        'mua-smart-suitcase': {
            id: 'mua-smart-suitcase',
            title: 'Technology Innovation',
            image: 'assets/images/MUA Booking Website & Smart Suitcase.jpg',
            images: [
                'assets/images/MUA Booking Website & Smart Suitcase.jpg',
                'assets/images/MUA Booking Website & Smart Suitcase (2).jpg'
            ],
            liveUrl: 'https://nichanissamua.vercel.app/',
            liveLabel: 'Visit MUA Booking Website',
            imageAlt: 'Technology Innovation (MUA Booking Website & Smart Suitcase) project preview',
            categories: ['Web Development', 'Innovation & Technology'],
            role: 'Web Development, Product & Prototype Development (Team Project)',
            focus: 'MUA Service Website & Smart Suitcase Prototype',
            description: 'MUA Booking is a website development project designed to help a Makeup Artist (MUA) showcase their services and manage prospective client needs online. The website provides a platform to display makeup portfolios, share service information, facilitate consultations, and streamline the reservation process. In this project, I contributed as a Web Developer by helping build the website using HTML, CSS, and JavaScript, refining its layout and functionality, and managing the codebase via GitHub. In addition, I was involved in the Smart Suitcase project, which focused on designing and building a smart luggage prototype as a technology-based product innovation. Both projects provided hands-on experience in web development, prototyping, and team collaboration to turn ideas into tangible products.',
            highlights: [
                'Presented Makeup Artist service information, portfolio gallery, as well as consultation and online booking flows.',
                'Developed the concept and prototype of an interconnected Smart Suitcase to support practical usage.',
                'Built collaboratively as a team using HTML, CSS, JavaScript, GitHub, Visual Studio Code, and AI Tools.'
            ],
            toolsHeading: 'Technology & Tools',
            tools: ['HTML', 'CSS', 'JavaScript', 'GitHub', 'Visual Studio Code', 'AI Tools']
        },
        'iot-transjakarta': {
            id: 'iot-transjakarta',
            title: 'IoT TransJakarta',
            image: 'assets/images/iot transjakarta (3).jpg',
            images: [
                'assets/images/iot transjakarta (3).jpg',
                'assets/images/iot transjakarta (4).jpg',
                'assets/images/IoT TransJakarta.jpg',
                'assets/images/IoT TransJakarta (2).jpg'
            ],
            imageAlt: 'IoT TransJakarta project preview',
            categories: ['Internet of Things'],
            role: 'Concept, Sample Design, and Independent Project Documentation',
            focus: 'Pothole Detection Sensor Concept',
            description: 'The IoT TransJakarta project is an Internet of Things (IoT)-based pothole detection system concept aimed at helping monitor road conditions along public transportation routes. This project was developed in response to road damage issues that can disrupt travel comfort and safety. The system is designed to utilize sensor technology to detect road conditions, which was then developed into an IoT-based solution concept. In this project, I developed the idea, designed the concept and system workflow, created sample visual designs to illustrate the implementation of the solution, and compiled the project documentation independently using Microsoft Word.',
            highlights: [
                'Designed an IoT sensor concept to identify potholes along public transportation routes.',
                'Created sample system workflow designs to support transportation issue monitoring.',
                'Documented the entire concept and project design independently.'
            ],
            toolsHeading: 'Project Scope',
            tools: ['IoT Sensor Concept', 'Sample Design', 'Independent Documentation']
        },
        'suarakita-up': {
            id: 'suarakita-up',
            title: 'SuaraKita UP!',
            image: 'assets/images/SuaraKita UP! (2).jpg',
            images: [
                'assets/images/SuaraKita UP! (2).jpg',
                'assets/images/SuaraKita UP!.jpg'
            ],
            liveUrl: 'https://suaarakita-up.vercel.app/',
            liveLabel: 'Visit SuaraKita UP! Website',
            imageAlt: 'SuaraKita UP! project preview',
            categories: ['UI/UX Design', 'Human Computer Interaction'],
            role: 'Collaborative UI/UX Design & Prototyping',
            focus: 'Student Complaint & Aspiration Application',
            description: 'SuaraKita UP! is an application and web-based digital platform designed to make it easier for Paramadina University students to submit campus-related complaints, aspirations, critiques, and suggestions. The platform integrates complaint reporting services to the PPKPT Task Force (Task Force for the Prevention and Handling of Violence in Higher Education Environments) as well as aspiration and complaint submissions through SEMA (Student Union). Students can submit reports by issue category, such as complaints, aspirations, critiques and suggestions, and violence reports. In addition, an identity confidentiality option is available to give students a sense of safety and comfort when submitting reports.',
            highlights: [
                'Provided clear report categories: complaints, aspirations, critiques & suggestions, and harassment/violence reports.',
                'Included identity privacy options to help students feel safe when submitting reports.',
                'Designed with a Human-Computer Interaction approach as an interactive prototype in Figma.'
            ],
            toolsHeading: 'Technology & Tools',
            tools: ['Figma']
        }
    };

    const PROJECT_ORDER = [
        'jiwaplus',
        'photohunt',
        'mua-smart-suitcase',
        'iot-transjakarta',
        'suarakita-up'
    ];

    // DOM References
    const siteHeader = document.getElementById('siteHeader');
    const scrollProgress = document.getElementById('scrollProgress');
    const navToggle = document.getElementById('navToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const sections = document.querySelectorAll('main section[id]');

    const portraitImage = document.getElementById('portraitImage');
    const portraitPlaceholder = document.getElementById('portraitPlaceholder');

    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyEmailText = document.getElementById('copyEmailText');
    const toast = document.getElementById('toast');
    const backToTopBtn = document.getElementById('backToTopBtn');

    // Modal Elements
    const projectModal = document.getElementById('projectModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImage = document.getElementById('modalImage');
    const modalGalleryPrev = document.getElementById('modalGalleryPrev');
    const modalGalleryNext = document.getElementById('modalGalleryNext');
    const modalGalleryCounter = document.getElementById('modalGalleryCounter');
    const modalThumbs = document.getElementById('modalThumbs');
    const modalCategories = document.getElementById('modalCategories');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalRole = document.getElementById('modalRole');
    const modalFocus = document.getElementById('modalFocus');
    const modalHighlights = document.getElementById('modalHighlights');
    const modalToolsHeading = document.getElementById('modalToolsHeading');
    const modalTools = document.getElementById('modalTools');
    const modalLiveLinkBox = document.getElementById('modalLiveLinkBox');
    const modalLiveLinkBtn = document.getElementById('modalLiveLinkBtn');
    const modalPrevBtn = document.getElementById('modalPrevBtn');
    const modalNextBtn = document.getElementById('modalNextBtn');

    // Organization Photo Lightbox Elements
    const photoLightbox = document.getElementById('photoLightbox');
    const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
    const lightboxNextBtn = document.getElementById('lightboxNextBtn');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCounter = document.getElementById('lightboxCounter');

    // CV & Document Modal Elements
    const cvModal = document.getElementById('cvModal');
    const cvCloseBtn = document.getElementById('cvCloseBtn');
    const cvModalEyebrow = document.getElementById('cvModalEyebrow');
    const cvModalTitle = document.getElementById('cvModalTitle');
    const cvModalOpenTab = document.getElementById('cvModalOpenTab');
    const cvModalDownload = document.getElementById('cvModalDownload');
    const cvFrame = document.getElementById('cvFrame');
    const cvOpenButtons = document.querySelectorAll('[data-open-cv]');

    let lightboxItems = [];
    let lightboxTitleText = '';
    let lightboxIndex = 0;

    let activeFilter = 'all';
    let currentModalProjectId = null;
    let currentGalleryImages = [];
    let currentGalleryIndex = 0;
    let lastFocusedElement = null;
    let toastTimeout = null;

    /* ------------------------------------------------------------------------
       1. Profile Portrait Slot Handling
       ------------------------------------------------------------------------ */
    function initPortraitFallback() {
        if (!portraitImage || !portraitPlaceholder) return;

        const showImage = () => {
            portraitImage.classList.remove('is-hidden');
            portraitPlaceholder.classList.add('is-hidden');
        };

        const showPlaceholder = () => {
            portraitImage.classList.add('is-hidden');
            portraitPlaceholder.classList.remove('is-hidden');
        };

        portraitImage.addEventListener('load', () => {
            if (portraitImage.naturalWidth > 0) {
                showImage();
            } else {
                showPlaceholder();
            }
        });

        portraitImage.addEventListener('error', showPlaceholder);

        if (portraitImage.complete) {
            if (portraitImage.naturalWidth > 0) {
                showImage();
            } else {
                showPlaceholder();
            }
        }
    }

    /* ------------------------------------------------------------------------
       2. Header Scroll State, Progress Bar & Back to Top
       ------------------------------------------------------------------------ */
    function updateScrollUI() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight =
            document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

        if (scrollProgress) {
            scrollProgress.style.width = `${progress}%`;
        }

        if (siteHeader) {
            siteHeader.classList.toggle('scrolled', scrollTop > 16);
        }

        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', scrollTop > 420);
        }
    }

    /* ------------------------------------------------------------------------
       3. Active Section Indicator
       ------------------------------------------------------------------------ */
    function setActiveNav(sectionId) {
        navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === sectionId);
        });
        mobileNavLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === sectionId);
        });
    }

    function initActiveSectionObserver() {
        if (!sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveNav(entry.target.id);
                    }
                });
            }, {
                rootMargin: '-32% 0px -55% 0px',
                threshold: 0
            }
        );

        sections.forEach((section) => observer.observe(section));

        window.addEventListener(
            'scroll',
            () => {
                const atBottom =
                    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
                if (atBottom) {
                    setActiveNav('contact');
                }
            }, { passive: true }
        );
    }

    /* ------------------------------------------------------------------------
       4. Mobile Navigation Drawer
       ------------------------------------------------------------------------ */
    function toggleMobileMenu(forceOpen) {
        if (!navToggle || !mobileDrawer) return;
        const isOpen =
            typeof forceOpen === 'boolean' ?
            forceOpen :
            navToggle.getAttribute('aria-expanded') !== 'true';

        navToggle.setAttribute('aria-expanded', String(isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        mobileDrawer.classList.toggle('open', isOpen);
        mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    }

    if (navToggle) {
        navToggle.addEventListener('click', () => toggleMobileMenu());
    }

    mobileNavLinks.forEach((link) => {
        link.addEventListener('click', () => toggleMobileMenu(false));
    });

    document.addEventListener('click', (event) => {
        if (!mobileDrawer || !mobileDrawer.classList.contains('open')) return;
        if (siteHeader && !siteHeader.contains(event.target)) {
            toggleMobileMenu(false);
        }
    });

    /* ------------------------------------------------------------------------
       5. Bidirectional Scroll Reveal Animation (Swipe/Scroll Up & Down)
       ------------------------------------------------------------------------ */
    function initScrollReveal() {
        const revealEls = document.querySelectorAll('.reveal');
        if (!revealEls.length) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced || !('IntersectionObserver' in window)) {
            revealEls.forEach((el) => el.classList.add('in-view'));
            return;
        }

        const revealTimers = new WeakMap();
        const seenOnce = new WeakSet();

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const el = entry.target;
                    const prevTimer = revealTimers.get(el);
                    if (prevTimer) {
                        window.clearTimeout(prevTimer);
                        revealTimers.delete(el);
                    }

                    if (entry.isIntersecting) {
                        const baseDelay = Number(el.dataset.delay || 0);
                        const delay = seenOnce.has(el) ? Math.min(baseDelay, 120) : baseDelay;
                        seenOnce.add(el);

                        const timer = window.setTimeout(() => {
                            el.classList.add('in-view');
                            revealTimers.delete(el);
                        }, delay);
                        revealTimers.set(el, timer);
                    } else {
                        el.classList.remove('in-view');
                        if (entry.boundingClientRect.top < 0) {
                            el.classList.add('reveal-from-top');
                        } else {
                            el.classList.remove('reveal-from-top');
                        }
                    }
                });
            }, {
                threshold: 0.08,
                rootMargin: '0px 0px -24px 0px'
            }
        );

        revealEls.forEach((el) => observer.observe(el));
    }

    /* ------------------------------------------------------------------------
       5b. Interactive Ambient Background (Scroll + Pointer + Touch Parallax)
       ------------------------------------------------------------------------ */
    function initInteractiveBackground() {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const ambientCursor = document.getElementById('ambientCursor');
        const parallaxNodes = document.querySelectorAll('[data-parallax]');
        const heroGrid = document.querySelector('.hero-decor-grid');

        let targetX = window.innerWidth * 0.5;
        let targetY = window.innerHeight * 0.35;
        let currentX = targetX;
        let currentY = targetY;
        let cursorVisible = false;

        const updatePointer = (clientX, clientY) => {
            targetX = clientX;
            targetY = clientY;
            if (!cursorVisible && ambientCursor) {
                cursorVisible = true;
                ambientCursor.classList.add('active');
            }
        };

        window.addEventListener(
            'mousemove',
            (event) => updatePointer(event.clientX, event.clientY), { passive: true }
        );

        window.addEventListener(
            'touchmove',
            (event) => {
                if (event.touches && event.touches[0]) {
                    updatePointer(event.touches[0].clientX, event.touches[0].clientY);
                }
            }, { passive: true }
        );

        document.addEventListener('mouseleave', () => {
            cursorVisible = false;
            if (ambientCursor) ambientCursor.classList.remove('active');
        });

        function tick() {
            currentX += (targetX - currentX) * 0.08;
            currentY += (targetY - currentY) * 0.08;

            const normX = (currentX / Math.max(window.innerWidth, 1) - 0.5) * 2;
            const normY = (currentY / Math.max(window.innerHeight, 1) - 0.5) * 2;
            const scrollY = window.scrollY || document.documentElement.scrollTop;

            if (ambientCursor) {
                ambientCursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate3d(-50%, -50%, 0)`;
            }

            parallaxNodes.forEach((node, idx) => {
                const speed = Number(node.dataset.parallax || 0.1);
                const scrollWaveY = Math.sin(scrollY * 0.0022 + idx * 1.35) * (Math.abs(speed) * 380);
                const scrollWaveX = Math.cos(scrollY * 0.0018 + idx * 1.1) * (speed * 260);
                const shiftY = scrollWaveY + normY * speed * 130;
                const shiftX = scrollWaveX + normX * speed * 150;
                node.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0)`;
            });

            if (heroGrid) {
                heroGrid.style.transform = `translate3d(${(normX * -12).toFixed(1)}px, ${(Math.sin(scrollY * 0.003) * 18 + normY * -12).toFixed(1)}px, 0)`;
            }

            window.requestAnimationFrame(tick);
        }

        window.requestAnimationFrame(tick);
    }

    /* ------------------------------------------------------------------------
       6. Project Filtering
       ------------------------------------------------------------------------ */
    function applyProjectFilter(category) {
        activeFilter = category;

        filterButtons.forEach((btn) => {
            const isActive = btn.dataset.filter === category;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', String(isActive));
        });

        projectCards.forEach((card) => {
            const cats = (card.dataset.category || '').split(/\s+/).filter(Boolean);
            const matches = category === 'all' || cats.includes(category);
            card.classList.toggle('is-hidden', !matches);
            if (matches) {
                card.classList.add('in-view');
            }
        });
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            applyProjectFilter(btn.dataset.filter || 'all');
        });
    });

    /* ------------------------------------------------------------------------
       7. Project Detail Modal
       ------------------------------------------------------------------------ */
    function getVisibleProjectIds() {
        if (activeFilter === 'all') return PROJECT_ORDER;
        return PROJECT_ORDER.filter((id) => {
            const card = document.querySelector(`.project-card[data-project-id="${id}"]`);
            const cats = card && card.dataset.category ? card.dataset.category.split(/\s+/).filter(Boolean) : [];
            return cats.includes(activeFilter);
        });
    }

    function resolveProjectGallery(projectId, project) {
        const card = document.querySelector(`.project-card[data-project-id="${projectId}"]`);
        const galleryAttr = card && card.dataset.gallery ? card.dataset.gallery.trim() : '';
        if (galleryAttr) {
            const parsed = galleryAttr
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean);
            if (parsed.length) return parsed;
        }

        if (Array.isArray(project.images) && project.images.length) {
            return project.images;
        }

        const cardImg = card ? card.querySelector('.project-thumb img') : null;
        const fallbackSrc =
            cardImg && cardImg.getAttribute('src') ? cardImg.getAttribute('src') : project.image;
        return [fallbackSrc];
    }

    function updateModalGallerySlide(index) {
        if (!currentGalleryImages.length) return;
        currentGalleryIndex =
            (index + currentGalleryImages.length) % currentGalleryImages.length;

        modalImage.src = currentGalleryImages[currentGalleryIndex];

        const hasMultiple = currentGalleryImages.length > 1;
        if (modalGalleryCounter) {
            modalGalleryCounter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryImages.length}`;
            modalGalleryCounter.classList.toggle('is-hidden', !hasMultiple);
        }
        if (modalGalleryPrev) {
            modalGalleryPrev.classList.toggle('is-hidden', !hasMultiple);
        }
        if (modalGalleryNext) {
            modalGalleryNext.classList.toggle('is-hidden', !hasMultiple);
        }

        if (modalThumbs) {
            const thumbButtons = modalThumbs.querySelectorAll('.modal-thumb-btn');
            thumbButtons.forEach((btn, idx) => {
                btn.classList.toggle('active', idx === currentGalleryIndex);
            });
        }
    }

    function renderProjectModal(projectId) {
        const project = PROJECTS_DATA[projectId];
        if (!project) return;

        currentModalProjectId = projectId;
        currentGalleryImages = resolveProjectGallery(projectId, project);
        currentGalleryIndex = 0;

        modalImage.alt = project.imageAlt;

        if (modalThumbs) {
            modalThumbs.innerHTML = '';
            const hasMultiple = currentGalleryImages.length > 1;
            modalThumbs.classList.toggle('is-hidden', !hasMultiple);

            if (hasMultiple) {
                currentGalleryImages.forEach((src, idx) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'modal-thumb-btn';
                    btn.setAttribute('aria-label', `Show photo ${idx + 1} for ${project.title}`);

                    const img = document.createElement('img');
                    img.src = src;
                    img.alt = `${project.title} - Photo ${idx + 1}`;
                    btn.appendChild(img);

                    btn.addEventListener('click', () => updateModalGallerySlide(idx));
                    modalThumbs.appendChild(btn);
                });
            }
        }

        updateModalGallerySlide(0);
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalRole.textContent = project.role;
        modalFocus.textContent = project.focus;
        modalToolsHeading.textContent = project.toolsHeading;

        modalCategories.innerHTML = '';
        project.categories.forEach((cat, idx) => {
            const span = document.createElement('span');
            span.className = idx === 0 ? 'category-pill' : 'category-pill category-pill-soft';
            span.textContent = cat;
            modalCategories.appendChild(span);
        });

        modalHighlights.innerHTML = '';
        project.highlights.forEach((item) => {
            const li = document.createElement('li');
            li.textContent = item;
            modalHighlights.appendChild(li);
        });

        modalTools.innerHTML = '';
        project.tools.forEach((tool) => {
            const span = document.createElement('span');
            span.className = 'tool-tag';
            span.textContent = tool;
            modalTools.appendChild(span);
        });

        if (modalLiveLinkBox && modalLiveLinkBtn) {
            if (project.liveUrl) {
                modalLiveLinkBtn.href = project.liveUrl;
                const labelSpan = modalLiveLinkBtn.querySelector('span');
                if (labelSpan) {
                    labelSpan.textContent = project.liveLabel || 'Visit Website';
                }
                modalLiveLinkBox.classList.remove('is-hidden');
            } else {
                modalLiveLinkBox.classList.add('is-hidden');
            }
        }

        const visibleIds = getVisibleProjectIds();
        const showNav = visibleIds.length > 1;
        modalPrevBtn.style.visibility = showNav ? 'visible' : 'hidden';
        modalNextBtn.style.visibility = showNav ? 'visible' : 'hidden';
    }

    function openProjectModal(projectId) {
        if (!projectModal || !PROJECTS_DATA[projectId]) return;
        lastFocusedElement = document.activeElement;
        renderProjectModal(projectId);
        projectModal.classList.add('open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        modalCloseBtn.focus();
    }

    function closeProjectModal() {
        if (!projectModal || !projectModal.classList.contains('open')) return;
        projectModal.classList.remove('open');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        currentModalProjectId = null;

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    function stepModalProject(direction) {
        if (!currentModalProjectId) return;
        const list = getVisibleProjectIds();
        if (list.length <= 1) return;
        const idx = list.indexOf(currentModalProjectId);
        const nextIdx = (idx + direction + list.length) % list.length;
        renderProjectModal(list[nextIdx]);
        const dialog = projectModal.querySelector('.modal-dialog');
        if (dialog) dialog.scrollTop = 0;
    }

    projectCards.forEach((card) => {
        const projectId = card.dataset.projectId;
        const thumb = card.querySelector('.project-thumb');
        const detailBtn = card.querySelector('[data-open-project]');

        if (thumb && projectId) {
            thumb.addEventListener('click', () => openProjectModal(projectId));
        }

        if (detailBtn && projectId) {
            detailBtn.addEventListener('click', () => openProjectModal(projectId));
        }
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeProjectModal);
    }

    if (modalPrevBtn) {
        modalPrevBtn.addEventListener('click', () => stepModalProject(-1));
    }

    if (modalNextBtn) {
        modalNextBtn.addEventListener('click', () => stepModalProject(1));
    }

    if (modalGalleryPrev) {
        modalGalleryPrev.addEventListener('click', () => updateModalGallerySlide(currentGalleryIndex - 1));
    }

    if (modalGalleryNext) {
        modalGalleryNext.addEventListener('click', () => updateModalGallerySlide(currentGalleryIndex + 1));
    }

    if (projectModal) {
        projectModal.addEventListener('click', (event) => {
            if (event.target === projectModal) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (cvModal && cvModal.classList.contains('open')) {
                closeCvModal();
            } else if (photoLightbox && photoLightbox.classList.contains('open')) {
                closePhotoLightbox();
            } else if (projectModal && projectModal.classList.contains('open')) {
                closeProjectModal();
            } else if (mobileDrawer && mobileDrawer.classList.contains('open')) {
                toggleMobileMenu(false);
            }
        }

        if (photoLightbox && photoLightbox.classList.contains('open')) {
            if (event.key === 'ArrowLeft') {
                updateLightboxSlide(lightboxIndex - 1);
            } else if (event.key === 'ArrowRight') {
                updateLightboxSlide(lightboxIndex + 1);
            }
            return;
        }

        if (projectModal && projectModal.classList.contains('open')) {
            if (event.key === 'ArrowLeft') {
                stepModalProject(-1);
            } else if (event.key === 'ArrowRight') {
                stepModalProject(1);
            }
        }
    });

    /* ------------------------------------------------------------------------
       7b. Organization Photo Lightbox
       ------------------------------------------------------------------------ */
    function updateLightboxSlide(index) {
        if (!lightboxItems.length) return;
        lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
        const item = lightboxItems[lightboxIndex];

        lightboxImage.src = item.src;
        lightboxImage.alt = item.alt;
        lightboxTitle.textContent = lightboxTitleText;
        lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;

        const hasMultiple = lightboxItems.length > 1;
        if (lightboxPrevBtn) lightboxPrevBtn.classList.toggle('is-hidden', !hasMultiple);
        if (lightboxNextBtn) lightboxNextBtn.classList.toggle('is-hidden', !hasMultiple);
    }

    function openPhotoLightbox(title, items, startIndex) {
        if (!photoLightbox || !items.length) return;
        lastFocusedElement = document.activeElement;
        lightboxTitleText = title;
        lightboxItems = items;
        updateLightboxSlide(startIndex || 0);
        photoLightbox.classList.add('open');
        photoLightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        if (lightboxCloseBtn) lightboxCloseBtn.focus();
    }

    function closePhotoLightbox() {
        if (!photoLightbox || !photoLightbox.classList.contains('open')) return;
        photoLightbox.classList.remove('open');
        photoLightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    document.querySelectorAll('.timeline-gallery').forEach((gallery) => {
        const title = gallery.dataset.orgGallery || 'Organization Documentation';
        const buttons = gallery.querySelectorAll('.timeline-photo-btn');
        const items = Array.from(buttons).map((btn) => {
            const img = btn.querySelector('img');
            return {
                src: img ? img.getAttribute('src') : '',
                alt: img ? img.getAttribute('alt') : title
            };
        });

        buttons.forEach((btn, idx) => {
            btn.addEventListener('click', () => openPhotoLightbox(title, items, idx));
        });
    });

    if (lightboxCloseBtn) {
        lightboxCloseBtn.addEventListener('click', closePhotoLightbox);
    }

    if (lightboxPrevBtn) {
        lightboxPrevBtn.addEventListener('click', () => updateLightboxSlide(lightboxIndex - 1));
    }

    if (lightboxNextBtn) {
        lightboxNextBtn.addEventListener('click', () => updateLightboxSlide(lightboxIndex + 1));
    }

    if (photoLightbox) {
        photoLightbox.addEventListener('click', (event) => {
            if (event.target === photoLightbox) {
                closePhotoLightbox();
            }
        });
    }

    /* ------------------------------------------------------------------------
       7c. CV & Certificate Document Preview Modal
       ------------------------------------------------------------------------ */
    function openCvModal(trigger) {
        if (!cvModal) return;

        const docSrc = (trigger && trigger.dataset.docSrc) || 'assets/docs/CV-Haya-Damayanti.pdf';
        const docEyebrow = (trigger && trigger.dataset.docEyebrow) || 'Curriculum Vitae';
        const docTitle = (trigger && trigger.dataset.docTitle) || 'Haya Damayanti — CV (PDF)';
        const docDownload = (trigger && trigger.dataset.docDownload) || 'CV-Haya-Damayanti.pdf';

        if (cvModalEyebrow) cvModalEyebrow.textContent = docEyebrow;
        if (cvModalTitle) cvModalTitle.textContent = docTitle;
        if (cvModalOpenTab) cvModalOpenTab.href = docSrc;
        if (cvModalDownload) {
            cvModalDownload.href = docSrc;
            cvModalDownload.setAttribute('download', docDownload);
        }
        if (cvFrame) {
            const targetFrameSrc = `${docSrc}#view=FitH`;
            if (cvFrame.getAttribute('src') !== targetFrameSrc) {
                cvFrame.setAttribute('src', targetFrameSrc);
            }
            cvFrame.title = docTitle;
        }

        lastFocusedElement = document.activeElement;
        cvModal.classList.add('open');
        cvModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        if (cvCloseBtn) cvCloseBtn.focus();
    }

    function closeCvModal() {
        if (!cvModal || !cvModal.classList.contains('open')) return;
        cvModal.classList.remove('open');
        cvModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    cvOpenButtons.forEach((btn) => {
        btn.addEventListener('click', () => openCvModal(btn));
    });

    if (cvCloseBtn) {
        cvCloseBtn.addEventListener('click', closeCvModal);
    }

    if (cvModal) {
        cvModal.addEventListener('click', (event) => {
            if (event.target === cvModal) {
                closeCvModal();
            }
        });
    }

    /* ------------------------------------------------------------------------
       8. Organization Card Read More / Show Less Toggle
       ------------------------------------------------------------------------ */
    document.querySelectorAll('.btn-org-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.org-card');
            const desc = card ? card.querySelector('.org-desc') : null;
            if (!desc) return;
            const expanded = desc.classList.toggle('is-expanded');
            btn.setAttribute('aria-expanded', String(expanded));
            btn.textContent = expanded ? 'Show less' : 'Read more';
        });
    });

    /* ------------------------------------------------------------------------
       9. Copy Email & Toast Feedback
       ------------------------------------------------------------------------ */
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('visible');
        toast.setAttribute('aria-hidden', 'false');

        if (toastTimeout) {
            window.clearTimeout(toastTimeout);
        }

        toastTimeout = window.setTimeout(() => {
            toast.classList.remove('visible');
            toast.setAttribute('aria-hidden', 'true');
        }, 2600);
    }

    async function copyEmail() {
        const email = 'hayadamayanti3108@gmail.com';
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(email);
            } else {
                const helper = document.createElement('textarea');
                helper.value = email;
                helper.setAttribute('readonly', '');
                helper.style.position = 'absolute';
                helper.style.left = '-9999px';
                document.body.appendChild(helper);
                helper.select();
                document.execCommand('copy');
                document.body.removeChild(helper);
            }

            if (copyEmailText) {
                copyEmailText.textContent = 'Copied!';
                window.setTimeout(() => {
                    copyEmailText.textContent = 'Copy Email';
                }, 2000);
            }
            showToast('Email hayadamayanti3108@gmail.com copied to clipboard');
        } catch {
            showToast('Please copy manually: hayadamayanti3108@gmail.com');
        }
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', copyEmail);
    }

    /* ------------------------------------------------------------------------
       10. Interactive Small Butterflies (Hero & Contact Banner)
       ------------------------------------------------------------------------ */
    function createButterflySystem(canvasId, options) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const host = canvas.parentElement;
        if (!host) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let pointer = { x: -9999, y: -9999, active: false };

        function resize() {
            const rect = host.getBoundingClientRect();
            width = Math.max(rect.width, 1);
            height = Math.max(rect.height, 1);
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resize();
        window.addEventListener('resize', resize, { passive: true });

        const butterflies = Array.from({ length: options.count }, (_, idx) => {
            const angle = Math.random() * Math.PI * 2;
            const speed = options.speedMin + Math.random() * (options.speedMax - options.speedMin);
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                baseSpeed: speed,
                size: options.sizeMin + Math.random() * (options.sizeMax - options.sizeMin),
                flapPhase: Math.random() * Math.PI * 2,
                flapSpeed: 0.14 + Math.random() * 0.09,
                turnSeed: Math.random() * 100,
                color: options.colors[idx % options.colors.length],
                alpha: options.alphaMin + Math.random() * (options.alphaMax - options.alphaMin)
            };
        });

        const trackPointer = (clientX, clientY) => {
            const rect = host.getBoundingClientRect();
            const inside =
                clientX >= rect.left &&
                clientX <= rect.right &&
                clientY >= rect.top &&
                clientY <= rect.bottom;
            pointer.active = inside;
            if (inside) {
                pointer.x = clientX - rect.left;
                pointer.y = clientY - rect.top;
            }
        };

        window.addEventListener(
            'mousemove',
            (e) => trackPointer(e.clientX, e.clientY), { passive: true }
        );
        window.addEventListener(
            'touchmove',
            (e) => {
                if (e.touches && e.touches[0]) {
                    trackPointer(e.touches[0].clientX, e.touches[0].clientY);
                }
            }, { passive: true }
        );

        function drawButterfly(b) {
            const wingSpread = 0.25 + 0.75 * Math.abs(Math.sin(b.flapPhase));
            const heading = Math.atan2(b.vy, b.vx) + Math.PI / 2;
            const s = b.size;

            ctx.save();
            ctx.translate(b.x, b.y);
            ctx.rotate(heading);
            ctx.globalAlpha = b.alpha;
            ctx.fillStyle = b.color;

            // Left & right upper forewings
            ctx.save();
            ctx.scale(wingSpread, 1);
            ctx.beginPath();
            ctx.moveTo(0, -s * 0.15);
            ctx.bezierCurveTo(-s * 0.9, -s * 1.05, -s * 1.45, -s * 0.1, -s * 0.35, s * 0.22);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(0, -s * 0.15);
            ctx.bezierCurveTo(s * 0.9, -s * 1.05, s * 1.45, -s * 0.1, s * 0.35, s * 0.22);
            ctx.closePath();
            ctx.fill();

            // Left & right lower hindwings
            ctx.beginPath();
            ctx.moveTo(0, s * 0.08);
            ctx.bezierCurveTo(-s * 1.05, s * 0.18, -s * 0.85, s * 1.02, -s * 0.12, s * 0.45);
            ctx.closePath();
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(0, s * 0.08);
            ctx.bezierCurveTo(s * 1.05, s * 0.18, s * 0.85, s * 1.02, s * 0.12, s * 0.45);
            ctx.closePath();
            ctx.fill();
            ctx.restore();

            // Delicate body line
            ctx.strokeStyle = b.color;
            ctx.lineWidth = Math.max(0.8, s * 0.1);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(0, -s * 0.36);
            ctx.lineTo(0, s * 0.42);
            ctx.stroke();

            ctx.restore();
        }

        function renderFrame(time) {
            ctx.clearRect(0, 0, width, height);

            butterflies.forEach((b) => {
                if (!prefersReduced) {
                    const wander = Math.sin(time * 0.0012 + b.turnSeed) * 0.032;
                    const cos = Math.cos(wander);
                    const sin = Math.sin(wander);
                    const nvx = b.vx * cos - b.vy * sin;
                    const nvy = b.vx * sin + b.vy * cos;
                    b.vx = nvx;
                    b.vy = nvy;

                    let extraFlap = 0;
                    if (pointer.active) {
                        const dx = b.x - pointer.x;
                        const dy = b.y - pointer.y;
                        const dist = Math.hypot(dx, dy);
                        if (dist > 1 && dist < 130) {
                            const push = ((130 - dist) / 130) * 0.09;
                            b.vx += (dx / dist) * push;
                            b.vy += (dy / dist) * push;
                            extraFlap = 0.08;
                        }
                    }

                    // Normalize velocity gently toward baseSpeed
                    const mag = Math.hypot(b.vx, b.vy) || 1;
                    const targetSpeed = b.baseSpeed + extraFlap * 4;
                    const smoothSpeed = mag + (targetSpeed - mag) * 0.05;
                    b.vx = (b.vx / mag) * smoothSpeed;
                    b.vy = (b.vy / mag) * smoothSpeed;

                    b.x += b.vx;
                    b.y += b.vy;
                    b.flapPhase += b.flapSpeed + extraFlap;

                    const pad = 24;
                    if (b.x < -pad) b.x = width + pad;
                    if (b.x > width + pad) b.x = -pad;
                    if (b.y < -pad) b.y = height + pad;
                    if (b.y > height + pad) b.y = -pad;
                }

                drawButterfly(b);
            });

            if (!prefersReduced) {
                window.requestAnimationFrame(renderFrame);
            }
        }

        if (prefersReduced) {
            renderFrame(0);
        } else {
            window.requestAnimationFrame(renderFrame);
        }
    }

    function initButterflies() {
        createButterflySystem('heroButterflyCanvas', {
            count: 30,
            sizeMin: 5.5,
            sizeMax: 10,
            speedMin: 0.45,
            speedMax: 1.05,
            alphaMin: 0.38,
            alphaMax: 0.68,
            colors: ['#821616', '#A63A3A', '#D6B77A', '#C47D76']
        });

        createButterflySystem('contactButterflyCanvas', {
            count: 22,
            sizeMin: 4.8,
            sizeMax: 8.2,
            speedMin: 0.4,
            speedMax: 0.85,
            alphaMin: 0.34,
            alphaMax: 0.62,
            colors: ['#F7EFE8', '#D6B77A', '#E8B7B0']
        });
    }

    /* ------------------------------------------------------------------------
       10b. Home–About Interactive Ribbon Strip
       ------------------------------------------------------------------------ */
    function initHomeAboutRibbon() {
        const ribbon = document.getElementById('homeAboutRibbon');
        if (!ribbon) return;

        ribbon.addEventListener(
            'mousemove',
            (event) => {
                const rect = ribbon.getBoundingClientRect();
                if (rect.width > 0) {
                    const pct = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
                    ribbon.style.setProperty('--glow-x', `${pct.toFixed(1)}%`);
                }
            },
            { passive: true }
        );

        ribbon.querySelectorAll('.ribbon-chip').forEach((chip) => {
            chip.addEventListener('click', () => {
                const filter = chip.dataset.ribbonFilter;
                if (filter) {
                    applyProjectFilter(filter);
                }

                const targetSelector = chip.dataset.ribbonTarget;
                const targetEl = targetSelector ? document.querySelector(targetSelector) : null;
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    /* ------------------------------------------------------------------------
       10c. Portrait 3D Tilt & Card Gold Spotlight
       ------------------------------------------------------------------------ */
    function initPortraitTilt() {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const wrapper = document.querySelector('.portrait-wrapper');
        const card = document.getElementById('portraitCard');
        const badge = wrapper ? wrapper.querySelector('.portrait-badge') : null;
        if (prefersReduced || !wrapper || !card) return;

        wrapper.addEventListener('mousemove', (event) => {
            const rect = wrapper.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const normX = (event.clientX - rect.left) / rect.width - 0.5;
            const normY = (event.clientY - rect.top) / rect.height - 0.5;

            const rotateY = (normX * 11).toFixed(2);
            const rotateX = (-normY * 11).toFixed(2);
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
            card.style.setProperty('--sheen-x', `${((normX + 0.5) * 100).toFixed(1)}%`);
            card.style.setProperty('--sheen-y', `${((normY + 0.5) * 100).toFixed(1)}%`);

            if (badge) {
                badge.style.transform = `translate3d(${(-normX * 10).toFixed(1)}px, ${(-normY * 8).toFixed(1)}px, 0)`;
            }
        });

        wrapper.addEventListener('mouseleave', () => {
            card.style.transform = '';
            if (badge) {
                badge.style.transform = '';
            }
        });
    }

    function initCardSpotlights() {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) return;

        const cards = document.querySelectorAll('.project-card, .cert-card, .org-card');
        cards.forEach((card) => {
            card.addEventListener(
                'mousemove',
                (event) => {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty('--spot-x', `${(event.clientX - rect.left).toFixed(1)}px`);
                    card.style.setProperty('--spot-y', `${(event.clientY - rect.top).toFixed(1)}px`);
                },
                { passive: true }
            );
        });
    }

    /* ------------------------------------------------------------------------
       11. Back to Top
       ------------------------------------------------------------------------ */
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ------------------------------------------------------------------------
       Initialize
       ------------------------------------------------------------------------ */
    initPortraitFallback();
    initActiveSectionObserver();
    initScrollReveal();
    initInteractiveBackground();
    initButterflies();
    initHomeAboutRibbon();
    initPortraitTilt();
    initCardSpotlights();
    updateScrollUI();
    window.addEventListener('scroll', updateScrollUI, { passive: true });
})();