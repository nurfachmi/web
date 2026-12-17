/* ==========================================================================
   Nurfachmi Institute — Landing Page Interactions
   - Ganti bahasa (ID / EN) & simpan di localStorage
   - Header sticky saat digulir
   - Menu mobile (sheet)
   - Tema gelap mengikuti prefers-color-scheme
   - Tautan WhatsApp dinamis
   ========================================================================== */

(function () {
    'use strict';

    var contact = {
        email: 'halo@nurfachmi.id',
        whatsapp: '6281234567890',
    };

    var id = {
        meta: {
            title: 'Ilmu yang Menerangi',
            description:
                'Nurfachmi Institute — akademi keterampilan yang memadukan ilmu, adab, dan karya nyata.',
        },
        nav: {
            about: 'Tentang',
            programs: 'Program',
            values: 'Nilai',
            journey: 'Perjalanan',
            contact: 'Kontak',
            join: 'Bergabung',
            menu: 'Buka menu',
            language: 'Bahasa',
        },
        hero: {
            eyebrow: 'Sebuah cita-cita yang sedang dirajut',
            titleLead: 'Ilmu yang',
            titleAccent: 'Menerangi',
            subtitle:
                'Nurfachmi Institute adalah akademi keterampilan yang ingin melahirkan insan berilmu, beradab, dan bermanfaat — siap berkarya untuk umat dan zaman.',
            primaryCta: 'Kenali Visi Kami',
            secondaryCta: 'Lihat Program',
            nameLine: {
                nur: 'cahaya',
                fahmi: 'pemahamanku',
                link: 'Baca makna nama',
            },
        },
        meaning: {
            eyebrow: 'Makna Nama',
            title: 'Makna di balik nama',
            subtitle:
                'Nurfachmi tersusun dari dua kata Arab. Masing-masing bermakna dalam, dan bersama-sama menjadi arah bagi institusi ini.',
            words: [
                {
                    gloss: 'Cahaya',
                    description:
                        'Cahaya yang menuntun langkah dan menyingkap kegelapan — perumpamaan bagi ilmu yang sejati.',
                },
                {
                    gloss: 'Pemahamanku',
                    description:
                        'Dari kata fahm (pemahaman) dan akhiran -ī (-ku): pemahaman yang tumbuh dan menjadi milik diri sendiri.',
                    note: 'Ditulis dengan ejaan “Fachmi”.',
                },
            ],
            combinedLabel: 'Bila disatukan',
            combined: 'Cahaya Pemahamanku',
            philosophy:
                'Ilmu baru benar-benar menerangi ketika ia dipahami — bukan sekadar dihafal atau dikumpulkan. Karena itu Nurfachmi Institute mengutamakan pemahaman: belajar sampai mengerti, lalu mengamalkan dan membagikannya, agar pemahaman itu menjadi cahaya bagi diri sendiri dan orang lain.',
            verse: {
                translation:
                    'Maka Kami memberikan pemahaman (tentang hukum yang lebih tepat) kepada Sulaiman.',
                source: 'QS. Al-Anbiya [21]: 79',
                reflection:
                    'Pemahaman adalah karunia dari Allah — maka ia diusahakan dengan sungguh-sungguh, dan dimohonkan dengan rendah hati.',
            },
        },
        about: {
            eyebrow: 'Tentang Kami',
            title: 'Berawal dari sebuah nama, tumbuh menjadi sebuah amanah',
            paragraphs: [
                'Nama “Nurfachmi” diambil dari nama pendirinya. Di dalamnya ada dua kata: nur — cahaya, dan fahmi — pemahamanku. Dari situlah lahir keyakinan sederhana: ilmu yang dipahami adalah cahaya yang menuntun, bukan sekadar kumpulan informasi.',
                'Nurfachmi Institute dicita-citakan sebagai tempat belajar keterampilan yang relevan dengan zaman, tanpa melepaskan akhlak dan nilai. Tempat orang datang untuk belajar, lalu pulang membawa kemampuan untuk memberi manfaat.',
            ],
            quote: 'Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lainnya.',
            quoteSource: 'HR. Ahmad',
            founderNote: 'Catatan pendiri',
            founderName: 'Reza Nurfachmi',
            founderRole: 'Penggagas Nurfachmi Institute',
        },
        vision: {
            eyebrow: 'Visi & Misi',
            vision: 'Menjadi institusi pendidikan keterampilan yang menerangi — melahirkan insan berilmu, beradab, dan bermanfaat bagi umat.',
            missionLabel: 'Misi',
            missions: [
                'Menyelenggarakan pelatihan keterampilan yang aplikatif dan relevan dengan kebutuhan zaman.',
                'Menanamkan adab dan nilai-nilai Islam dalam setiap proses belajar.',
                'Membangun komunitas pembelajar yang saling menguatkan dan berbagi.',
                'Menjembatani lulusan menuju karya, karier, dan usaha yang berkah.',
            ],
        },
        programs: {
            eyebrow: 'Program',
            title: 'Bidang keterampilan yang kami siapkan',
            subtitle:
                'Program dirancang bertahap — dari dasar hingga mahir — dengan proyek nyata di setiap tingkatnya.',
            soon: 'Segera hadir',
            items: [
                {
                    seed: 'Sudah berjalan · BE Learn',
                    title: 'Teknologi & Digital',
                    description:
                        'Pemrograman, desain digital, dan literasi teknologi untuk berkarya di era digital.',
                    topics: [
                        'Backend Engineering',
                        'Desain grafis',
                        'Literasi AI',
                    ],
                },
                {
                    title: 'Bahasa',
                    description:
                        'Bahasa Arab dan Inggris sebagai kunci membuka khazanah ilmu dan peluang global.',
                    topics: [
                        'Bahasa Arab',
                        'Bahasa Inggris',
                        'Public speaking',
                    ],
                },
                {
                    title: 'Kepemimpinan & Adab',
                    description:
                        'Membentuk karakter pemimpin yang amanah, rendah hati, dan berwawasan luas.',
                    topics: [
                        'Adab penuntut ilmu',
                        'Kepemimpinan',
                        'Manajemen diri',
                    ],
                },
                {
                    title: 'Kewirausahaan',
                    description:
                        'Merintis usaha yang jujur dan berkelanjutan, dari ide hingga produk pertama.',
                    topics: [
                        'Ide & validasi',
                        'Pemasaran digital',
                        'Muamalah',
                    ],
                },
            ],
        },
        seed: {
            eyebrow: 'Benih Pertama',
            title: 'Dari bangku kuliah, untuk rekan seperjuangan',
            intro: 'Program Teknologi & Digital bukan sekadar rencana — benihnya sudah tumbuh lebih dulu.',
            steps: [
                {
                    title: 'Rasa ingin membantu',
                    description:
                        'Berawal dari keinginan membantu rekan-rekan mahasiswa belajar Backend Engineering lebih dalam.',
                },
                {
                    title: 'Lahirnya UKM',
                    description:
                        'Keinginan itu tumbuh menjadi Unit Kegiatan Mahasiswa Backend Engineering di Universitas Yarsi Pratama.',
                },
                {
                    title: 'Hadirnya BE Learn',
                    description:
                        'Banyak yang ingin ikut, tetapi terbentur jadwal. Maka hadirlah BE Learn — platform belajar untuk siapa saja, kapan saja.',
                },
            ],
            closing:
                'Inilah benih program Teknologi & Digital Nurfachmi Institute — kecil, tapi nyata dan terus bertumbuh.',
            beLearn: {
                taglineLines: ['Belajar Keras.', 'Tampil Beda.'],
                subtitle:
                    'Platform belajar dari UKM Backend Engineering — untuk siapa saja, kapan saja',
                coursesLabel: 'Course yang sudah berjalan',
                courses: [
                    'Git & GitHub',
                    'Setup PHP & MySQL',
                    'Markdown untuk Pemula',
                    'Struktur Data & Algoritma',
                    'PlantUML untuk Pemula',
                ],
                features: [
                    'Materi terstruktur, bisa diakses kapan saja',
                    'Tugas yang dinilai langsung oleh pengajar',
                    'Diskusi privat bersama pengajar',
                ],
                cta: 'Kunjungi BE Learn',
            },
        },
        values: {
            eyebrow: 'Nilai Inti',
            title: 'Empat cahaya yang kami pegang',
            items: [
                {
                    title: 'Ilmu',
                    description:
                        'Belajar dengan sungguh-sungguh dan terus bertumbuh sepanjang hayat.',
                },
                {
                    title: 'Amanah',
                    description:
                        'Jujur dan bertanggung jawab atas setiap ilmu dan kepercayaan.',
                },
                {
                    title: 'Ihsan',
                    description:
                        'Mengerjakan segala sesuatu dengan sebaik-baiknya, seolah dilihat-Nya.',
                },
                {
                    title: 'Manfaat',
                    description:
                        'Ilmu yang diamalkan dan dibagikan agar berbuah kebaikan bagi sesama.',
                },
            ],
        },
        journey: {
            eyebrow: 'Perjalanan Mimpi',
            title: 'Langkah demi langkah menuju institut',
            subtitle:
                'Mimpi besar dimulai dari langkah kecil. Inilah peta jalan yang sedang kami tempuh.',
            status: {
                done: 'Tercapai',
                current: 'Sedang berjalan',
                next: 'Akan datang',
            },
            milestones: [
                {
                    title: 'Gagasan',
                    description:
                        'Cita-cita dirumuskan: visi, nilai, dan arah Nurfachmi Institute.',
                },
                {
                    title: 'UKM Backend Engineering',
                    description:
                        'Dari rasa ingin membantu rekan mahasiswa, lahir Unit Kegiatan Mahasiswa di Universitas Yarsi Pratama.',
                },
                {
                    title: 'BE Learn Hadir',
                    description:
                        'Agar yang terbentur jadwal tetap bisa belajar — platform untuk siapa saja, kapan saja.',
                },
                {
                    title: 'Membuka Bidang Lain',
                    description:
                        'Menyiapkan program Bahasa, Kepemimpinan & Adab, dan Kewirausahaan.',
                },
                {
                    title: 'Pusat Belajar',
                    description:
                        'Ruang belajar fisik pertama, tempat bertemu, berlatih, dan berkarya.',
                },
                {
                    title: 'Nurfachmi Institute',
                    description:
                        'Institusi pendidikan keterampilan yang utuh, berdampak, dan berkelanjutan.',
                },
            ],
        },
        cta: {
            title: 'Jadilah bagian dari perjalanan ini',
            subtitle:
                'Ingin belajar, mengajar, atau mendukung? Kami senang mendengar kabar dari Anda.',
            whatsapp: 'Chat WhatsApp',
            email: 'Kirim Email',
            whatsappMessage:
                'Assalamu’alaikum, saya tertarik dengan Nurfachmi Institute.',
        },
        footer: {
            tagline: 'Ilmu yang menerangi, adab yang meninggikan.',
            prayer: 'Rabbi zidni ‘ilma — Ya Rabb, tambahkanlah ilmu kepadaku.',
            rights: 'Seluruh hak cipta dilindungi.',
            login: 'Masuk',
            dashboard: 'Dasbor',
        },
    };

    var en = {
        meta: {
            title: 'Knowledge that Illuminates',
            description:
                'Nurfachmi Institute — a skills academy uniting knowledge, character, and real-world work.',
        },
        nav: {
            about: 'About',
            programs: 'Programs',
            values: 'Values',
            journey: 'Journey',
            contact: 'Contact',
            join: 'Join Us',
            menu: 'Open menu',
            language: 'Language',
        },
        hero: {
            eyebrow: 'A dream being woven into reality',
            titleLead: 'Knowledge that',
            titleAccent: 'Illuminates',
            subtitle:
                'Nurfachmi Institute is a skills academy nurturing people who are knowledgeable, well-mannered, and beneficial — ready to contribute to their community and their time.',
            primaryCta: 'Discover Our Vision',
            secondaryCta: 'See Programs',
            nameLine: {
                nur: 'light',
                fahmi: 'my understanding',
                link: 'Read the meaning of the name',
            },
        },
        meaning: {
            eyebrow: 'The Name',
            title: 'The meaning behind the name',
            subtitle:
                'Nurfachmi is made of two Arabic words. Each carries deep meaning, and together they set the direction of this institution.',
            words: [
                {
                    gloss: 'Light',
                    description:
                        'A light that guides one’s steps and dispels darkness — a metaphor for true knowledge.',
                },
                {
                    gloss: 'My understanding',
                    description:
                        'From fahm (understanding) and the suffix -ī (my): understanding that grows and becomes truly one’s own.',
                    note: 'Spelled “Fachmi” in the name.',
                },
            ],
            combinedLabel: 'Together',
            combined: 'The Light of My Understanding',
            philosophy:
                'Knowledge only truly illuminates once it is understood — not merely memorised or collected. That is why Nurfachmi Institute puts understanding first: learning until it makes sense, then practising and sharing it, so that understanding becomes a light for oneself and for others.',
            verse: {
                translation:
                    'And We gave Solomon understanding of it (the right judgement).',
                source: 'Qur’an, Al-Anbiya [21]: 79',
                reflection:
                    'Understanding is a gift from Allah — so it is pursued with earnest effort, and asked for with humility.',
            },
        },
        about: {
            eyebrow: 'About Us',
            title: 'It began with a name, and grew into a trust',
            paragraphs: [
                'The name “Nurfachmi” comes from its founder’s name. Within it live two words: nur — light, and fahmi — my understanding. From there grew a simple conviction: knowledge that is understood is a light that guides, not merely a collection of information.',
                'Nurfachmi Institute is envisioned as a place to learn skills that matter today, without letting go of character and values. A place where people come to learn, and leave equipped to be of benefit.',
            ],
            quote: 'The best of people are those who are most beneficial to others.',
            quoteSource: 'Narrated by Ahmad',
            founderNote: 'Founder’s note',
            founderName: 'Reza Nurfachmi',
            founderRole: 'Founder of Nurfachmi Institute',
        },
        vision: {
            eyebrow: 'Vision & Mission',
            vision: 'To be a skills education institution that illuminates — nurturing people who are knowledgeable, well-mannered, and of benefit to the community.',
            missionLabel: 'Mission',
            missions: [
                'Deliver practical skills training that is relevant to the needs of our time.',
                'Instil good character and Islamic values throughout the learning process.',
                'Build a community of learners who strengthen and share with one another.',
                'Bridge graduates toward meaningful work, careers, and blessed ventures.',
            ],
        },
        programs: {
            eyebrow: 'Programs',
            title: 'The skill areas we are preparing',
            subtitle:
                'Programs are designed in stages — from fundamentals to mastery — with real projects at every level.',
            soon: 'Coming soon',
            items: [
                {
                    seed: 'Already running · BE Learn',
                    title: 'Technology & Digital',
                    description:
                        'Programming, digital design, and tech literacy to create in the digital age.',
                    topics: [
                        'Backend Engineering',
                        'Graphic design',
                        'AI literacy',
                    ],
                },
                {
                    title: 'Languages',
                    description:
                        'Arabic and English as keys to a world of knowledge and global opportunity.',
                    topics: ['Arabic', 'English', 'Public speaking'],
                },
                {
                    title: 'Leadership & Character',
                    description:
                        'Shaping leaders who are trustworthy, humble, and broad-minded.',
                    topics: [
                        'Etiquette of learning',
                        'Leadership',
                        'Self-management',
                    ],
                },
                {
                    title: 'Entrepreneurship',
                    description:
                        'Building honest, sustainable ventures — from idea to first product.',
                    topics: [
                        'Ideas & validation',
                        'Digital marketing',
                        'Ethical trade',
                    ],
                },
            ],
        },
        seed: {
            eyebrow: 'The First Seed',
            title: 'From the lecture hall, for fellow students',
            intro: 'The Technology & Digital program is more than a plan — its seed has already taken root.',
            steps: [
                {
                    title: 'A wish to help',
                    description:
                        'It began with a wish to help fellow university students learn Backend Engineering in more depth.',
                },
                {
                    title: 'A student club is born',
                    description:
                        'That wish grew into the Backend Engineering student activity unit (UKM) at Universitas Yarsi Pratama.',
                },
                {
                    title: 'BE Learn arrives',
                    description:
                        'Many wanted to join but couldn’t fit the schedule. So BE Learn was built — a learning platform for anyone, any time.',
                },
            ],
            closing:
                'This is the seed of Nurfachmi Institute’s Technology & Digital program — small, but real and still growing.',
            beLearn: {
                taglineLines: ['Belajar Keras.', 'Tampil Beda.'],
                subtitle:
                    'The learning platform of the Backend Engineering student club — for anyone, any time',
                coursesLabel: 'Courses already running',
                courses: [
                    'Git & GitHub',
                    'PHP & MySQL Setup',
                    'Markdown for Beginners',
                    'Data Structures & Algorithms',
                    'PlantUML for Beginners',
                ],
                features: [
                    'Structured lessons, available any time',
                    'Assignments graded by instructors',
                    'Private discussions with instructors',
                ],
                cta: 'Visit BE Learn',
            },
        },
        values: {
            eyebrow: 'Core Values',
            title: 'Four lights we hold on to',
            items: [
                {
                    title: 'Ilmu · Knowledge',
                    description:
                        'Learning earnestly and continuing to grow throughout life.',
                },
                {
                    title: 'Amanah · Trust',
                    description:
                        'Honest and accountable for every piece of knowledge and trust given.',
                },
                {
                    title: 'Ihsan · Excellence',
                    description:
                        'Doing everything at its very best, as though being seen by Him.',
                },
                {
                    title: 'Manfaat · Benefit',
                    description:
                        'Knowledge practised and shared so that it bears fruit for others.',
                },
            ],
        },
        journey: {
            eyebrow: 'The Journey',
            title: 'Step by step toward an institute',
            subtitle:
                'Big dreams begin with small steps. Here is the road we are walking.',
            status: {
                done: 'Achieved',
                current: 'In progress',
                next: 'Upcoming',
            },
            milestones: [
                {
                    title: 'The Idea',
                    description:
                        'The dream takes shape: the vision, values, and direction of Nurfachmi Institute.',
                },
                {
                    title: 'Backend Engineering Student Club',
                    description:
                        'A wish to help fellow students grew into a student activity unit (UKM) at Universitas Yarsi Pratama.',
                },
                {
                    title: 'BE Learn Launches',
                    description:
                        'So those with clashing schedules can still learn — a platform for anyone, any time.',
                },
                {
                    title: 'Opening New Fields',
                    description:
                        'Preparing programs in Languages, Leadership & Character, and Entrepreneurship.',
                },
                {
                    title: 'Learning Center',
                    description:
                        'A first physical space to meet, practise, and create together.',
                },
                {
                    title: 'Nurfachmi Institute',
                    description:
                        'A complete, impactful, and sustainable skills education institution.',
                },
            ],
        },
        cta: {
            title: 'Be part of this journey',
            subtitle:
                'Want to learn, teach, or support? We would love to hear from you.',
            whatsapp: 'Chat on WhatsApp',
            email: 'Send an Email',
            whatsappMessage:
                'Assalamu’alaikum, I am interested in Nurfachmi Institute.',
        },
        footer: {
            tagline: 'Knowledge that illuminates, character that elevates.',
            prayer: 'Rabbi zidni ‘ilma — My Lord, increase me in knowledge.',
            rights: 'All rights reserved.',
            login: 'Log in',
            dashboard: 'Dashboard',
        },
    };

    var content = { id: id, en: en };
    var supportedLocales = ['id', 'en'];
    var currentLocale = 'id';

    function readStoredLocale() {
        try {
            var stored = window.localStorage.getItem('locale');

            return supportedLocales.indexOf(stored) !== -1 ? stored : 'id';
        } catch (e) {
            return 'id';
        }
    }

    function lookup(dictionary, path) {
        return path.split('.').reduce(function (value, key) {
            return value == null ? undefined : value[key];
        }, dictionary);
    }

    function applyLocale(locale) {
        var dictionary = content[locale] || content.id;
        currentLocale = locale;
        document.documentElement.lang = locale;

        document.querySelectorAll('[data-i18n]').forEach(function (element) {
            var value = lookup(dictionary, element.getAttribute('data-i18n'));

            if (typeof value === 'string') {
                element.textContent = value;
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(function (element) {
            var value = lookup(dictionary, element.getAttribute('data-i18n-aria'));

            if (typeof value === 'string') {
                element.setAttribute('aria-label', value);
            }
        });

        document.querySelectorAll('[data-i18n-content]').forEach(function (element) {
            var value = lookup(dictionary, element.getAttribute('data-i18n-content'));

            if (typeof value === 'string') {
                element.setAttribute('content', value);
            }
        });

        if (dictionary.meta && dictionary.meta.title) {
            document.title = dictionary.meta.title;
        }

        document.querySelectorAll('.lang-btn').forEach(function (button) {
            button.setAttribute(
                'aria-pressed',
                button.getAttribute('data-locale') === locale ? 'true' : 'false',
            );
        });

        var whatsapp = document.getElementById('whatsappCta');

        if (whatsapp) {
            whatsapp.href =
                'https://wa.me/' +
                contact.whatsapp +
                '?text=' +
                encodeURIComponent(dictionary.cta.whatsappMessage);
        }
    }

    function setLocale(locale) {
        if (supportedLocales.indexOf(locale) === -1) {
            return;
        }

        try {
            window.localStorage.setItem('locale', locale);
        } catch (e) {
            // Penyimpanan tidak tersedia — tetap terapkan untuk sesi ini.
        }

        applyLocale(locale);
    }

    /* ------------------------------------------------------------ Theme -- */

    function applyTheme() {
        var appearance = 'system';

        try {
            appearance = window.localStorage.getItem('appearance') || 'system';
        } catch (e) {}

        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var isDark =
            appearance === 'dark' || (appearance === 'system' && prefersDark);

        document.documentElement.classList.toggle('dark', isDark);
        document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    }

    /* ----------------------------------------------------------- Navbar -- */

    var header = document.getElementById('siteHeader');

    function onScroll() {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 12);
        }
    }

    /* ------------------------------------------------------- Mobile menu -- */

    var sheet = document.getElementById('mobileMenu');
    var sheetOverlay = document.getElementById('sheetOverlay');
    var menuOpen = document.getElementById('menuOpen');
    var menuClose = document.getElementById('menuClose');
    var lastFocused = null;

    function isMenuOpen() {
        return sheet && sheet.classList.contains('open');
    }

    function openMenu() {
        if (!sheet || !sheetOverlay || !menuOpen) {
            return;
        }

        lastFocused = document.activeElement;
        sheet.classList.add('open');
        sheetOverlay.classList.add('open');
        sheet.setAttribute('aria-hidden', 'false');
        menuOpen.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
        sheet.focus();
    }

    function closeMenu(restoreFocus) {
        if (!sheet || !sheetOverlay || !menuOpen) {
            return;
        }

        sheet.classList.remove('open');
        sheetOverlay.classList.remove('open');
        sheet.setAttribute('aria-hidden', 'true');
        menuOpen.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');

        if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }

        lastFocused = null;
    }

    function trapFocus(event) {
        if (event.key !== 'Tab' || !isMenuOpen()) {
            return;
        }

        var focusable = sheet.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

        if (!focusable.length) {
            return;
        }

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (event.shiftKey && (document.activeElement === first || document.activeElement === sheet)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    /* ------------------------------------------------------------- Init -- */

    function init() {
        // Tahun hak cipta
        var year = document.getElementById('year');

        if (year) {
            year.textContent = String(new Date().getFullYear());
        }

        // Bahasa
        currentLocale = readStoredLocale();
        applyLocale(currentLocale);

        document.querySelectorAll('.lang-btn').forEach(function (button) {
            button.addEventListener('click', function () {
                setLocale(button.getAttribute('data-locale'));
            });
        });

        // Tema
        applyTheme();

        var mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        if (typeof mediaQuery.addEventListener === 'function') {
            mediaQuery.addEventListener('change', applyTheme);
        } else if (typeof mediaQuery.addListener === 'function') {
            mediaQuery.addListener(applyTheme);
        }

        // Header saat digulir
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        // Menu mobile
        if (menuOpen) {
            menuOpen.addEventListener('click', openMenu);
        }

        if (menuClose) {
            menuClose.addEventListener('click', function () {
                closeMenu(true);
            });
        }

        if (sheetOverlay) {
            sheetOverlay.addEventListener('click', function () {
                closeMenu(true);
            });
        }

        if (sheet) {
            sheet.querySelectorAll('[data-sheet-close]').forEach(function (link) {
                link.addEventListener('click', function () {
                    closeMenu(false);
                });
            });
        }

        document.addEventListener('keydown', function (event) {
            if (!isMenuOpen()) {
                return;
            }

            if (event.key === 'Escape') {
                event.preventDefault();
                closeMenu(true);

                return;
            }

            trapFocus(event);
        });

        if (typeof window.matchMedia === 'function') {
            var desktop = window.matchMedia('(min-width: 1024px)');

            var onBreakpointChange = function (event) {
                if (event.matches) {
                    closeMenu(false);
                }
            };

            if (typeof desktop.addEventListener === 'function') {
                desktop.addEventListener('change', onBreakpointChange);
            } else if (typeof desktop.addListener === 'function') {
                desktop.addListener(onBreakpointChange);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
