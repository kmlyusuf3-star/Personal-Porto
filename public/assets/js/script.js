"use strict";
const detailedProjectContent = {
    serasi: {
        category: "Fashion-tech · Web App",
        description: "Serasi membantu pengguna menemukan paduan warna hijab dan outfit dari foto OOTD, lengkap dengan skor harmoni, rekomendasi, dan lemari digital.",
        paragraphs: [
            "Serasi adalah aplikasi web fashion-tech yang membantu pengguna menemukan paduan warna hijab dan outfit. Pengguna dapat mengambil foto OOTD dengan kamera atau memilih gambar dari galeri.",
            "Aplikasi mengekstrak warna utama dari foto menggunakan HTML Canvas dan algoritme warna buatan proyek, lalu menampilkan skor harmoni serta rekomendasi warna hijab dan bahan yang cocok.",
            "Hasil analisis dapat disimpan di Lemari OOTD agar mudah dilihat kembali. Serasi juga menyediakan login Google, kuota analisis gratis, fitur Premium, dan alur pembayaran melalui Midtrans Snap."
        ],
        features: [
            "Ambil foto OOTD langsung dengan kamera atau pilih gambar dari galeri.",
            "Ekstrak warna utama dan palet dari foto OOTD.",
            "Tampilkan skor harmoni warna dan rekomendasi padu padan.",
            "Rekomendasi warna hijab serta bahan yang cocok.",
            "Simpan dan lihat kembali hasil analisis di Lemari OOTD.",
            "Login Google dan kuota analisis gratis.",
            "Fitur Premium dengan alur pembayaran Midtrans Snap."
        ],
        stack: [
            "React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Node.js", "Express.js", "Supabase",
            "Midtrans Snap", "HTML Canvas", "Custom color algorithm", "Lucide React", "Fraunces",
            "Playfair Display", "Plus Jakarta Sans"
        ],
        gallery: [
            {
                src: "assets/img/serasi-preview.png",
                alt: "Pratinjau aplikasi Serasi untuk mengambil foto OOTD dan memilih gambar dari galeri.",
                caption: "Analisis warna OOTD · tampilan aplikasi",
                portrait: true
            }
        ]
    },
    jajanbuah: {
        category: "Operasional & Fulfillment Buah",
        description: "JajanBuah menyatukan pemesanan buah segar, pengelolaan produk, penimbangan, alokasi packer, pembayaran, dan pemantauan gudang dalam satu platform.",
        paragraphs: [
            "JajanBuah adalah aplikasi web untuk mengelola operasional pemesanan dan pemenuhan pesanan buah segar. Sistem ini menyatukan proses pesanan pelanggan, katalog dan harga, penimbangan di gudang, pembagian pekerjaan kepada packer, verifikasi pembayaran, hingga pemantauan status pesanan.",
            "Pesanan bergerak melalui workflow Kanban. Pelanggan dapat membuat pesanan dari portal online, sementara tim gudang mencatat berat aktual produk dan memperbarui progres pemrosesan. Admin dapat membagikan tautan pesanan dan label QR, mengirim informasi tagihan melalui WhatsApp, serta meninjau bukti pembayaran.",
            "Setiap peran memiliki tampilan kerja tersendiri: Super Admin, Admin Order, Packer, dan Monitor TV gudang. Antarmuka responsif dan mendukung pemasangan sebagai PWA pada perangkat yang kompatibel."
        ],
        features: [
            "Manajemen pesanan dengan alur status Kanban.",
            "Portal pelanggan untuk membuat pesanan dan mengunggah bukti pembayaran.",
            "Workspace packer untuk mencatat berat aktual dan progres penimbangan.",
            "Manajemen produk, stok, harga, riwayat harga, dan bundel buah.",
            "Akses dan tampilan kerja berdasarkan peran pengguna.",
            "Tautan pesanan dan label QR untuk berbagi informasi.",
            "Informasi tagihan dan konfirmasi pesanan melalui WhatsApp.",
            "Monitor TV gudang, notifikasi, dan log aktivitas.",
            "Laporan omzet dan volume penjualan, serta ekspor data."
        ],
        stack: [
            "React 19", "TypeScript", "Vite 8", "Tailwind CSS 4", "Node.js", "Express.js",
            "REST API", "SQLite · node:sqlite", "Web App Manifest", "Lucide React", "qrcode", "esbuild", "tsx"
        ],
        gallery: [
            {
                src: "assets/img/jajanbuah-dashboard.png",
                alt: "Dashboard JajanBuah dengan ringkasan operasional dan alur fulfillment Kanban.",
                caption: "Dashboard & Kanban fulfillment"
            },
            {
                src: "assets/img/jajanbuah-orders.png",
                alt: "Halaman manajemen order JajanBuah dengan tabel pesanan dan kontrol status.",
                caption: "Manajemen pesanan"
            },
            {
                src: "assets/img/jajanbuah-catalog.png",
                alt: "Katalog produk JajanBuah untuk buah tunggal dan paket bundling.",
                caption: "Katalog produk & bundling"
            },
            {
                src: "assets/img/jajanbuah-packer-mobile.png",
                alt: "Workspace packer JajanBuah pada layar ponsel.",
                caption: "Workspace packer · mobile",
                portrait: true
            }
        ]
    },
    kopiria: {
        category: "Cafe POS · Web Application",
        description: "Kopiria adalah aplikasi kasir kafe untuk mengelola pesanan, pembayaran tunai dan QRIS, transaksi, laporan, serta pengaturan operasional.",
        paragraphs: [
            "Kopiria POS adalah aplikasi kasir untuk operasional kafe dengan dashboard penjualan, daftar pesanan aktif, manajemen menu, dan riwayat transaksi.",
            "Kasir dapat membuat pesanan untuk pembayaran tunai atau QRIS melalui Midtrans Snap. Riwayat transaksi mendukung pencarian, filter status dan tanggal, detail pesanan, serta cetak ulang struk.",
            "Aplikasi menyediakan laporan harian, mingguan, bulanan, dan rentang tanggal, serta pengaturan printer, pajak, biaya layanan, pembayaran, kata sandi, identitas kafe, dan footer struk."
        ],
        features: [
            "Dashboard penjualan dan pemantauan pesanan aktif.",
            "Pembuatan pesanan dengan pembayaran tunai atau QRIS Midtrans Snap.",
            "Riwayat transaksi dengan pencarian, filter, detail, dan cetak ulang struk.",
            "Laporan penjualan berdasarkan hari, minggu, bulan, atau rentang tanggal.",
            "Pengaturan printer, pajak, biaya layanan, metode pembayaran, dan identitas kafe."
        ],
        stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "Context API", "Axios", "Zod", "Node.js", "Express", "JWT", "bcryptjs", "Prisma ORM", "PostgreSQL", "REST API", "Midtrans Snap"],
        gallery: [
            {
                src: "assets/img/kopiria-dashboard.jpg",
                alt: "Dashboard Kopiria dengan ringkasan penjualan dan pesanan aktif.",
                caption: "Dashboard kasir Kopiria"
            }
        ]
    },
    waArchive: {
        category: "Aplikasi Android · Produktivitas",
        description: "Aplikasi Android yang mengarsipkan teks pesan WhatsApp yang tampil di notifikasi agar dapat dibaca kembali di perangkat.",
        paragraphs: [
            "WA Notification Archive menyimpan teks yang benar-benar diterima Android melalui notifikasi WhatsApp. Arsip tetap dapat dibaca setelah notifikasi dihapus dari panel perangkat atau pesan sumber tidak lagi tersedia.",
            "Arsip disimpan secara lokal di database Room. Nama pengirim, isi pesan, dan nama grup dienkripsi dengan AES-GCM menggunakan kunci Android Keystore; aplikasi tidak meminta izin internet dan tidak mengirim pesan ke server.",
            "Pengguna dapat mencari dan menyaring arsip, mengimpor atau mengekspornya sebagai JSON, serta mengelola pengaturan dan akses notifikasi dari aplikasi. Pesan yang tidak pernah tampil pada notifikasi tidak dapat dipulihkan."
        ],
        features: [
            "Mencatat notifikasi WhatsApp dan WhatsApp Business yang didukung Android.",
            "Pencarian dan filter arsip berdasarkan sumber serta waktu.",
            "Enkripsi lokal dengan Android Keystore dan AES-GCM.",
            "Impor dan ekspor arsip dalam format JSON.",
            "Penyimpanan hanya di perangkat tanpa koneksi internet aplikasi."
        ],
        stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Kotlin Coroutines", "Flow", "DataStore", "Android Keystore", "AES-GCM", "KSP", "Gradle"],
        gallery: []
    },
    digitalInvitation: {
        category: "Undangan digital · Web Application",
        description: "Undangan pernikahan responsif dengan tautan nama tamu personal, informasi acara, galeri, RSVP, dan ucapan.",
        paragraphs: [
            "Undangan Digital adalah pengalaman undangan pernikahan mobile-first yang menampilkan nama tamu dari tautan khusus, lengkap dengan detail waktu dan lokasi acara, peta, kalender, serta galeri foto.",
            "Halaman undangan dilengkapi pembuka animatif, musik dan video, RSVP, serta kolom ucapan. RSVP dan ucapan divalidasi di browser dan server, lalu disimpan melalui Supabase; daftar ucapan terbaru dapat diperbarui secara realtime.",
            "Konten pasangan, acara, lokasi, dan aset dapat diubah melalui konfigurasi proyek sehingga templat dapat disesuaikan untuk acara lain."
        ],
        features: [
            "Tautan undangan dengan nama penerima yang dipersonalisasi.",
            "Detail acara, lokasi peta, dan kalender.",
            "Galeri foto, musik, dan video.",
            "Form RSVP dan ucapan dengan validasi klien serta server.",
            "Penyimpanan RSVP dan ucapan melalui Supabase."
        ],
        stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "React Hook Form", "Zod", "Framer Motion", "GSAP", "Lucide React"],
        gallery: [
            {
                src: "assets/img/undangan-digital-home.png",
                alt: "Halaman pembuka undangan pernikahan Mia dan Farid.",
                caption: "Halaman pembuka undangan"
            }
        ]
    },
    botemsMotor: {
        category: "Website bengkel · Web Application",
        description: "Website bengkel motor untuk menampilkan layanan, menghitung paket upgrade, mengecek work order, dan membuat booking servis.",
        paragraphs: [
            "Botems Motor menghadirkan katalog layanan bengkel, kalkulator upgrade motor, tracker work order, portofolio, dan formulir booking yang menghasilkan kode e-ticket.",
            "Backend REST API menyediakan penyimpanan booking dan work order menggunakan PostgreSQL. Frontend juga memuat contoh work order untuk memperlihatkan tahap pengerjaan servis secara jelas.",
            "Pelanggan dapat mengisi data motor, tanggal, layanan, dan catatan booking. Staf bengkel dapat menggunakan kode tiket untuk mencari booking dan mengelola informasi work order melalui API."
        ],
        features: [
            "Katalog servis dan paket upgrade motor.",
            "Kalkulator estimasi paket dan pilihan perawatan.",
            "Tracker status work order berdasarkan kode servis.",
            "Form booking dengan kode e-ticket.",
            "REST API untuk booking dan work order dengan penyimpanan PostgreSQL."
        ],
        stack: ["React 19", "TypeScript", "Vite 8", "Tailwind CSS 4", "Motion", "Node.js", "Express", "Prisma ORM 7", "PostgreSQL", "REST API"],
        gallery: [
            {
                src: "assets/img/botems-motor-home.png",
                alt: "Halaman utama website layanan Botems Motor.",
                caption: "Halaman utama Botems Motor"
            }
        ]
    }
};
document.addEventListener("DOMContentLoaded", () => {
    const isImageInteractionTarget = (target) => target instanceof Element && Boolean(target.closest("img, .art-photo"));
    document.querySelectorAll("img").forEach((image) => {
        image.draggable = false;
    });
    document.addEventListener("contextmenu", (event) => {
        if (isImageInteractionTarget(event.target))
            event.preventDefault();
    });
    document.addEventListener("dragstart", (event) => {
        if (isImageInteractionTarget(event.target))
            event.preventDefault();
    });
    const languageSelect = document.getElementById("languageSelect");
    let currentLocale = "id";
    try {
        const storedLocale = localStorage.getItem("portfolio_language");
        if (storedLocale && portfolioI18n.locales.includes(storedLocale))
            currentLocale = storedLocale;
    }
    catch (_a) { /* Storage may be unavailable in a restricted browser context. */ }
    let activeProjectTrigger = null;
    let refreshOpenProject = null;
    const aliasKeys = { filterLabel: "ariaFilterLabel", modalClose: "ariaModalClose" };
    const getCopy = (key) => {
        var _a, _b, _c, _d, _e;
        const dictionary = (_a = portfolioI18n.ui[currentLocale]) !== null && _a !== void 0 ? _a : portfolioI18n.ui.id;
        return (_e = (_d = (_c = (_b = dictionary[key]) !== null && _b !== void 0 ? _b : dictionary[aliasKeys[key]]) !== null && _c !== void 0 ? _c : portfolioI18n.ui.id[key]) !== null && _d !== void 0 ? _d : portfolioI18n.ui.id[aliasKeys[key]]) !== null && _e !== void 0 ? _e : key;
    };
    const applyLanguage = (locale) => {
        currentLocale = locale;
        document.documentElement.lang = locale;
        document.title = getCopy("pageTitle");
        const descriptionMeta = document.querySelector('meta[name="description"]');
        if (descriptionMeta)
            descriptionMeta.content = getCopy("pageDescription");
        document.querySelectorAll("[data-i18n]").forEach((element) => {
            const key = element.dataset.i18n;
            if (!key)
                return;
            if (element.dataset.i18nHtml === "true")
                element.innerHTML = getCopy(key);
            else
                element.textContent = getCopy(key);
        });
        document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
            const key = element.dataset.i18nAria;
            if (key)
                element.setAttribute("aria-label", getCopy(key));
        });
        document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
            const key = element.dataset.i18nAlt;
            if (key)
                element.setAttribute("alt", getCopy(key));
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
            const key = element.dataset.i18nPlaceholder;
            if (key)
                element.placeholder = getCopy(key);
        });
        if (languageSelect)
            languageSelect.value = locale;
        const visibleProjects = document.querySelectorAll(".project-item:not(.d-none)").length;
        updateProjectCount(visibleProjects);
        refreshOpenProject === null || refreshOpenProject === void 0 ? void 0 : refreshOpenProject();
    };
    const navLinks = document.querySelectorAll(".nav-link");
    const navCollapse = document.getElementById("navbarNav");
    const navbar = document.querySelector(".navbar");
    const sections = document.querySelectorAll(".section-anchor");
    const updateNavigation = () => {
        let currentSection = "home";
        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= 150) {
                currentSection = section.id;
            }
        });
        navLinks.forEach((link) => {
            link.classList.toggle("active-link", link.hash === "#" + currentSection);
        });
        navbar === null || navbar === void 0 ? void 0 : navbar.classList.toggle("scrolled", window.scrollY > 8);
    };
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            var _a;
            if (navCollapse === null || navCollapse === void 0 ? void 0 : navCollapse.classList.contains("show")) {
                (_a = document.querySelector(".navbar-toggler")) === null || _a === void 0 ? void 0 : _a.click();
            }
        });
    });
    window.addEventListener("scroll", updateNavigation, { passive: true });
    updateNavigation();
    const projectItems = document.querySelectorAll(".project-item");
    const projectCards = document.querySelectorAll(".project-card");
    const filterButtons = document.querySelectorAll(".filter-button");
    const projectCount = document.getElementById("projectCount");
    const emptyFilter = document.getElementById("emptyFilter");
    const updateProjectCount = (count) => {
        if (!projectCount)
            return;
        if (currentLocale === "id")
            projectCount.textContent = `${count} proyek`;
        else if (currentLocale === "de")
            projectCount.textContent = `${count} ${count === 1 ? "Projekt" : "Projekte"}`;
        else if (currentLocale === "zh-CN")
            projectCount.textContent = `${count} 个项目`;
        else if (currentLocale === "ja")
            projectCount.textContent = `${count} 件のプロジェクト`;
        else if (currentLocale === "ru") {
            const plural = new Intl.PluralRules("ru").select(count);
            projectCount.textContent = `${count} ${plural === "one" ? "проект" : plural === "few" ? "проекта" : "проектов"}`;
        }
        else
            projectCount.textContent = `${count} ${count === 1 ? "project" : "projects"}`;
    };
    projectCards.forEach((card) => {
        card.addEventListener("click", (event) => {
            var _a;
            const target = event.target;
            if (target instanceof Element && target.closest(".project-open, .live-link"))
                return;
            (_a = card.querySelector(".project-open")) === null || _a === void 0 ? void 0 : _a.click();
        });
    });
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            var _a;
            const activeFilter = (_a = button.dataset.filter) !== null && _a !== void 0 ? _a : "all";
            let visibleCount = 0;
            filterButtons.forEach((item) => {
                const isActive = item === button;
                item.classList.toggle("is-active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });
            projectItems.forEach((project) => {
                const isVisible = activeFilter === "all" || project.dataset.category === activeFilter;
                project.classList.toggle("d-none", !isVisible);
                if (isVisible)
                    visibleCount += 1;
            });
            updateProjectCount(visibleCount);
            emptyFilter === null || emptyFilter === void 0 ? void 0 : emptyFilter.classList.toggle("d-none", visibleCount > 0);
        });
    });
    const renderProjectModal = (trigger) => {
        var _a;
        var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
        const title = document.getElementById("projectModalTitle");
        const category = document.getElementById("projectModalCategory");
        const description = document.getElementById("projectModalDescription");
        const detail = document.getElementById("projectModalDetail");
        const stack = document.getElementById("projectModalStack");
        const demoLink = document.getElementById("projectModalLink");
        const noDemoButton = document.getElementById("projectModalNoDemo");
        const featureSection = document.getElementById("projectModalFeaturesSection");
        const featureList = document.getElementById("projectModalFeatures");
        const gallery = document.getElementById("projectModalGallery");
        const dialog = document.getElementById("projectModalDialog");
        const projectId = (_b = trigger.dataset.projectId) !== null && _b !== void 0 ? _b : "";
        const details = detailedProjectContent[projectId];
        const localized = (_a = portfolioI18n.projectDetails[currentLocale]) === null || _a === void 0 ? void 0 : _a[projectId];
        const projectCopy = {
            serasi: { category: "categorySerasi", description: "cardSerasi", detail: "cardSerasi" },
            jajanbuah: { category: "categoryJajan", description: "cardJajan", detail: "cardJajan" },
            taskManager: { category: "categoryWeb", description: "cardTask", detail: "detailTask" },
            personalPortfolio: { category: "categoryWeb", description: "cardPortfolio", detail: "detailPortfolio" },
            ecommerceMini: { category: "categoryWeb", description: "cardCommerce", detail: "detailCommerce" },
            lunaLev: { category: "categoryLanding", description: "cardLuna", detail: "detailLuna" },
            kopiria: { category: "categoryKopiria", description: "cardKopiria", detail: "cardKopiria" },
            waArchive: { category: "categoryWaArchive", description: "cardWaArchive", detail: "cardWaArchive" },
            digitalInvitation: { category: "categoryInvitation", description: "cardInvitation", detail: "cardInvitation" },
            botemsMotor: { category: "categoryBotems", description: "cardBotems", detail: "cardBotems" }
        };
        const copyKeys = projectCopy[projectId];
        if (title)
            title.textContent = (_c = trigger.dataset.title) !== null && _c !== void 0 ? _c : "Proyek";
        if (category)
            category.textContent = (_d = localized === null || localized === void 0 ? void 0 : localized.category) !== null && _d !== void 0 ? _d : (details ? getCopy((_e = copyKeys === null || copyKeys === void 0 ? void 0 : copyKeys.category) !== null && _e !== void 0 ? _e : "") : getCopy("categoryWeb"));
        if (description)
            description.textContent = (_k = (_j = (_h = (_f = localized === null || localized === void 0 ? void 0 : localized.description) !== null && _f !== void 0 ? _f : getCopy((_g = copyKeys === null || copyKeys === void 0 ? void 0 : copyKeys.description) !== null && _g !== void 0 ? _g : "")) !== null && _h !== void 0 ? _h : details === null || details === void 0 ? void 0 : details.description) !== null && _j !== void 0 ? _j : trigger.dataset.description) !== null && _k !== void 0 ? _k : "";
        if (detail) {
            const paragraphs = (_m = (_l = localized === null || localized === void 0 ? void 0 : localized.paragraphs) !== null && _l !== void 0 ? _l : details === null || details === void 0 ? void 0 : details.paragraphs) !== null && _m !== void 0 ? _m : [getCopy((_o = copyKeys === null || copyKeys === void 0 ? void 0 : copyKeys.detail) !== null && _o !== void 0 ? _o : "")];
            detail.replaceChildren(...paragraphs.map((text) => {
                const paragraph = document.createElement("p");
                paragraph.textContent = text;
                return paragraph;
            }));
        }
        if (featureList && featureSection) {
            const features = (_q = (_p = localized === null || localized === void 0 ? void 0 : localized.features) !== null && _p !== void 0 ? _p : details === null || details === void 0 ? void 0 : details.features) !== null && _q !== void 0 ? _q : [];
            featureList.replaceChildren(...features.map((text) => {
                const item = document.createElement("li");
                item.textContent = text;
                return item;
            }));
            featureSection.classList.toggle("d-none", features.length === 0);
        }
        if (stack) {
            const stackItems = (_r = details === null || details === void 0 ? void 0 : details.stack) !== null && _r !== void 0 ? _r : ((_s = trigger.dataset.stack) !== null && _s !== void 0 ? _s : "").split("|").filter((tag) => tag.length > 0);
            const tags = stackItems
                .map((tag) => {
                const chip = document.createElement("span");
                chip.className = "skill-tag";
                chip.textContent = tag === "Custom color algorithm" ? getCopy("customAlgorithm") : tag;
                return chip;
            });
            stack.replaceChildren(...tags);
        }
        if (gallery) {
            const images = (_t = details === null || details === void 0 ? void 0 : details.gallery) !== null && _t !== void 0 ? _t : [];
            gallery.classList.toggle("d-none", images.length === 0);
            gallery.classList.toggle("project-modal-gallery--single", images.length === 1);
            gallery.replaceChildren(...images.map((item, index) => {
                var _a, _b;
                var _c, _d;
                const figure = document.createElement("figure");
                figure.className = "project-gallery-card" + (item.portrait ? " project-gallery-card--portrait" : "");
                const image = document.createElement("img");
                image.src = item.src;
                image.alt = (_c = (_a = localized === null || localized === void 0 ? void 0 : localized.galleryAlts) === null || _a === void 0 ? void 0 : _a[index]) !== null && _c !== void 0 ? _c : item.alt;
                image.loading = "lazy";
                const caption = document.createElement("figcaption");
                caption.textContent = (_d = (_b = localized === null || localized === void 0 ? void 0 : localized.galleryCaptions) === null || _b === void 0 ? void 0 : _b[index]) !== null && _d !== void 0 ? _d : item.caption;
                figure.append(image, caption);
                return figure;
            }));
        }
        dialog === null || dialog === void 0 ? void 0 : dialog.classList.toggle("modal-xl", Boolean(details));
        dialog === null || dialog === void 0 ? void 0 : dialog.classList.toggle("modal-lg", !details);
        const demoUrl = trigger.dataset.link;
        if (demoLink) {
            demoLink.classList.toggle("d-none", !demoUrl);
            if (demoUrl)
                demoLink.href = demoUrl;
        }
        noDemoButton === null || noDemoButton === void 0 ? void 0 : noDemoButton.classList.toggle("d-none", Boolean(demoUrl));
    };
    refreshOpenProject = () => {
        if (activeProjectTrigger)
            renderProjectModal(activeProjectTrigger);
    };
    const projectModal = document.getElementById("projectModal");
    projectModal === null || projectModal === void 0 ? void 0 : projectModal.addEventListener("show.bs.modal", (event) => {
        const trigger = event.relatedTarget;
        if (!trigger)
            return;
        activeProjectTrigger = trigger;
        renderProjectModal(trigger);
    });
    projectModal === null || projectModal === void 0 ? void 0 : projectModal.addEventListener("hidden.bs.modal", () => { activeProjectTrigger = null; });
    languageSelect === null || languageSelect === void 0 ? void 0 : languageSelect.addEventListener("change", () => {
        const locale = languageSelect.value;
        if (!portfolioI18n.locales.includes(locale))
            return;
        try {
            localStorage.setItem("portfolio_language", locale);
        }
        catch (_a) { /* Continue without persistence. */ }
        applyLanguage(locale);
    });
    const contactForm = document.getElementById("contactForm");
    contactForm === null || contactForm === void 0 ? void 0 : contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("senderName").value.trim();
        const email = document.getElementById("senderEmail").value.trim();
        const message = document.getElementById("senderMessage").value.trim();
        const text = getCopy("waGreeting") + " " + name + " (" + email + ").\n\n" + message;
        const whatsappUrl = "https://wa.me/6287753673821?text=" + encodeURIComponent(text);
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
        contactForm.reset();
    });
    const year = document.getElementById("currentYear");
    if (year)
        year.textContent = String(new Date().getFullYear());
    applyLanguage(currentLocale);
});
