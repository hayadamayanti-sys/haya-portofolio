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
            imageAlt: 'Pratinjau proyek Redesign Jiwa+',
            categories: ['UI/UX Design', 'Sistem Informasi Manajemen'],
            role: 'System Design & Documentation',
            focus: 'Perancangan Ulang Antarmuka & Dokumentasi Sistem',
            description: 'Perancangan ulang antarmuka dan dokumentasi sistem aplikasi Jiwa+ dengan fokus pada peningkatan pengalaman pengguna dalam proses pemesanan serta pemberian rating berdasarkan jenis layanan.',
            highlights: [
                'Menyederhanakan alur pemesanan agar pengguna dapat memilih dan memesan layanan dengan lebih jelas.',
                'Merancang mekanisme pemberian rating yang dibedakan berdasarkan jenis layanan yang digunakan.',
                'Menyusun dokumentasi sistem dan diagram alur untuk mendukung struktur Sistem Informasi Manajemen.'
            ],
            toolsHeading: 'Teknologi & Tools',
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
            imageAlt: 'Pratinjau proyek PhotoHunt',
            categories: ['UI/UX Design', 'Rekayasa Perangkat Lunak'],
            role: 'UI/UX Design dan perancangan fitur',
            focus: 'Aplikasi Pemesanan Photobooth & Photostudio',
            description: 'Perancangan aplikasi pemesanan photobooth dan photostudio yang membantu pengguna melakukan registrasi, reservasi, pembayaran, melihat riwayat pemesanan, pembatalan, berkomunikasi dengan Mitra, dan AI untuk mencari Photobooth dan Photostudio terdekat dari lokasi pengguna.',
            highlights: [
                'Merancang alur registrasi, pemilihan jadwal, dan reservasi photobooth maupun photostudio.',
                'Menyediakan tampilan proses pembayaran, riwayat pemesanan, dan fitur pembatalan yang terstruktur.',
                'Menghadirkan fitur komunikasi dengan Mitra serta dukungan AI untuk menemukan lokasi Photobooth dan Photostudio terdekat.'
            ],
            toolsHeading: 'Teknologi & Tools',
            tools: ['Figma']
        },
        'mua-smart-suitcase': {
            id: 'mua-smart-suitcase',
            title: 'MUA Booking Website & Smart Suitcase',
            image: 'assets/images/MUA Booking Website & Smart Suitcase.jpg',
            images: [
                'assets/images/MUA Booking Website & Smart Suitcase.jpg',
                'assets/images/MUA Booking Website & Smart Suitcase (2).jpg'
            ],
            liveUrl: 'https://nichanissamua.vercel.app/',
            liveLabel: 'Kunjungi Website MUA Booking',
            imageAlt: 'Pratinjau proyek MUA Booking Website dan Smart Suitcase',
            categories: ['Web Development', 'Innovation & Technology'],
            role: 'Web Development, Product & Prototype Development (Team Project)',
            focus: 'Website Jasa MUA & Prototipe Koper Pintar',
            description: 'Pengembangan website jasa Makeup Artist untuk memperkenalkan layanan, menampilkan portofolio hasil makeup, konsultasi, dan reservasi online yang terhubung dengan konsep serta prototipe koper pintar (Smart Suitcase) untuk pengalaman penggunaan yang lebih praktis.',
            highlights: [
                'Menyajikan informasi jasa Makeup Artist, galeri portofolio, serta alur konsultasi dan reservasi online.',
                'Mengembangkan konsep dan prototipe koper pintar (Smart Suitcase) yang saling terhubung untuk mendukung kepraktisan penggunaan.',
                'Dikembangkan bersama tim menggunakan HTML, CSS, JavaScript, GitHub, Visual Studio Code, dan AI Tools.'
            ],
            toolsHeading: 'Teknologi & Tools',
            tools: ['HTML', 'CSS', 'JavaScript', 'GitHub', 'Visual Studio Code', 'AI Tools']
        },
        'iot-transjakarta': {
            id: 'iot-transjakarta',
            title: 'IoT TransJakarta',
            image: 'assets/images/IoT TransJakarta.jpg',
            images: [
                'assets/images/IoT TransJakarta.jpg',
                'assets/images/IoT TransJakarta (2).jpg'
            ],
            imageAlt: 'Pratinjau proyek IoT TransJakarta',
            categories: ['Internet of Things'],
            role: 'Konsep, desain contoh, dan dokumentasi proyek secara mandiri',
            focus: 'Konsep Sensor Deteksi Jalan Berlubang',
            description: 'Pengembangan konsep pemanfaatan teknologi sensor untuk mendeteksi kondisi jalan berlubang dan mendukung pemantauan permasalahan transportasi.',
            highlights: [
                'Merancang konsep pemanfaatan sensor IoT untuk mengenali kondisi jalan berlubang di jalur transportasi.',
                'Menyusun desain contoh alur kerja sistem untuk mendukung pemantauan permasalahan transportasi.',
                'Mendokumentasikan keseluruhan konsep dan rancangan proyek secara mandiri.'
            ],
            toolsHeading: 'Ruang Lingkup Proyek',
            tools: ['Konsep Sensor IoT', 'Desain Contoh', 'Dokumentasi Mandiri']
        },
        'suarakita-up': {
            id: 'suarakita-up',
            title: 'SuaraKita UP!',
            image: 'assets/images/SuaraKita UP!.jpg',
            images: [
                'assets/images/SuaraKita UP!.jpg',
                'assets/images/SuaraKita UP! (2).jpg'
            ],
            liveUrl: 'https://suaarakita-up.vercel.app/',
            liveLabel: 'Kunjungi Website SuaraKita UP!',
            imageAlt: 'Pratinjau proyek SuaraKita UP!',
            categories: ['UI/UX Design', 'Human Computer Interaction'],
            role: 'UI/UX Design dan prototype bersama tim',
            focus: 'Aplikasi Pengaduan & Aspirasi Mahasiswa',
            description: 'Perancangan prototype aplikasi pengaduan dan aspirasi mahasiswa Universitas Paramadina yang menyediakan kategori pengaduan, aspirasi, kritik dan saran, serta pengaduan kekerasan dengan opsi privasi identitas.',
            highlights: [
                'Menyediakan kategori laporan yang jelas: pengaduan, aspirasi, kritik dan saran, serta pengaduan kekerasan.',
                'Menghadirkan opsi privasi identitas untuk menjaga rasa aman mahasiswa saat menyampaikan laporan.',
                'Dirancang dengan pendekatan Human Computer Interaction dalam bentuk prototype interaktif di Figma.'
            ],
            toolsHeading: 'Teknologi & Tools',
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

    const timelineTabs = document.querySelectorAll('.timeline-tab');
    const timelineItems = document.querySelectorAll('.timeline-item');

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

    // CV Modal Elements
    const cvModal = document.getElementById('cvModal');
    const cvCloseBtn = document.getElementById('cvCloseBtn');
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
        navToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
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
                    btn.setAttribute('aria-label', `Tampilkan foto ${idx + 1} untuk ${project.title}`);

                    const img = document.createElement('img');
                    img.src = src;
                    img.alt = `${project.title} - Foto ${idx + 1}`;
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
                    labelSpan.textContent = project.liveLabel || 'Kunjungi Website';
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
        const title = gallery.dataset.orgGallery || 'Dokumentasi Organisasi';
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
       7c. CV Preview Modal
       ------------------------------------------------------------------------ */
    function openCvModal() {
        if (!cvModal) return;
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
        btn.addEventListener('click', openCvModal);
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
       8. Timeline Tabs (Education & Organization)
       ------------------------------------------------------------------------ */
    timelineTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.timeline || 'all';

            timelineTabs.forEach((item) => {
                const isSelected = item === tab;
                item.classList.toggle('active', isSelected);
                item.setAttribute('aria-selected', String(isSelected));
            });

            timelineItems.forEach((entry) => {
                const show = target === 'all' || entry.dataset.type === target;
                entry.classList.toggle('is-hidden', !show);
                if (show) {
                    entry.classList.add('in-view');
                }
            });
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
                copyEmailText.textContent = 'Tersalin!';
                window.setTimeout(() => {
                    copyEmailText.textContent = 'Salin Email';
                }, 2000);
            }
            showToast('Email hayadamayanti3108@gmail.com berhasil disalin');
        } catch {
            showToast('Silakan salin manual: hayadamayanti3108@gmail.com');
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
            count: 16,
            sizeMin: 5.5,
            sizeMax: 9.5,
            speedMin: 0.45,
            speedMax: 1.05,
            alphaMin: 0.32,
            alphaMax: 0.62,
            colors: ['#821616', '#A63A3A', '#D6B77A', '#C47D76']
        });

        createButterflySystem('contactButterflyCanvas', {
            count: 11,
            sizeMin: 4.5,
            sizeMax: 7.5,
            speedMin: 0.4,
            speedMax: 0.85,
            alphaMin: 0.28,
            alphaMax: 0.55,
            colors: ['#F7EFE8', '#D6B77A', '#E8B7B0']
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
    updateScrollUI();
    window.addEventListener('scroll', updateScrollUI, { passive: true });
})();