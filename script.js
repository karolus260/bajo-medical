
// =====================================
// BAJO MEDICAL WEBSITE
// =====================================

const whatsappNumber = "6285738304853";

let currentLanguage = "en";
let currentFilter = "all";


// =====================================
// SERVICE DATA
// =====================================

const services = [
    {
        name: "Bali Belly",
        image: "images/bali-belly.jpeg",
        category: "iv",
        descriptionEn: "Contact our team for information about this service.",
        descriptionId: "Hubungi tim kami untuk informasi mengenai layanan ini."
    },
    {
        name: "Hangover",
        image: "images/hangover.jpeg",
        category: "iv",
        descriptionEn: "Ask our team about available service options.",
        descriptionId: "Tanyakan kepada tim kami mengenai pilihan layanan yang tersedia."
    },
    {
        name: "Food Poisoning",
        image: "images/food-poisoning.jpeg",
        category: "iv",
        descriptionEn: "Contact our medical team for service information.",
        descriptionId: "Hubungi tim medis kami untuk mendapatkan informasi layanan."
    },
    {
        name: "Immune Booster",
        image: "images/immune-booster.jpeg",
        category: "iv",
        descriptionEn: "Discover available wellness service options.",
        descriptionId: "Kenali pilihan layanan wellness yang tersedia."
    },
    {
        name: "Hydration",
        image: "images/hydration.jpeg",
        category: "iv",
        descriptionEn: "Contact our team for details and availability.",
        descriptionId: "Hubungi tim kami untuk informasi dan ketersediaan."
    },
    {
        name: "Flu / Cough",
        image: "images/flu-cough.jpeg",
        category: "iv",
        descriptionEn: "Ask our medical team about this service.",
        descriptionId: "Tanyakan kepada tim medis kami mengenai layanan ini."
    },
    {
        name: "Jet Lag",
        image: "images/jet-lag.jpeg",
        category: "iv",
        descriptionEn: "Contact us to learn about available options.",
        descriptionId: "Hubungi kami untuk mengetahui pilihan yang tersedia."
    },
    {
        name: "Fitness",
        image: "images/fitness.jpeg",
        category: "iv",
        descriptionEn: "Explore our available wellness service options.",
        descriptionId: "Jelajahi pilihan layanan wellness kami."
    },
    {
        name: "Dengue Fever Recovery",
        image: "images/dengue-recovery.jpeg",
        category: "iv",
        descriptionEn: "Requires professional medical assessment. Contact our team.",
        descriptionId: "Memerlukan penilaian medis profesional. Hubungi tim kami."
    },
    {
        name: "Stomach Acid Therapy",
        image: "images/stomach-acid.jpeg",
        category: "iv",
        descriptionEn: "Contact our medical team for further information.",
        descriptionId: "Hubungi tim medis kami untuk informasi lebih lanjut."
    },
    {
        name: "Brain Health",
        image: "images/brain-health.jpeg",
        category: "iv",
        descriptionEn: "Ask our team about service details and availability.",
        descriptionId: "Tanyakan kepada tim kami mengenai detail dan ketersediaan layanan."
    },
    {
        name: "Iron Juice",
        image: "images/iron-juice.jpeg",
        category: "iv",
        descriptionEn: "Contact our team for more information.",
        descriptionId: "Hubungi tim kami untuk informasi lebih lanjut."
    },
    {
        name: "Allergic",
        image: "images/allergic.jpeg",
        category: "iv",
        descriptionEn: "Professional medical assessment is required.",
        descriptionId: "Memerlukan penilaian medis profesional."
    },
    {
        name: "Her Monthly",
        image: "images/her-monthly.jpeg",
        category: "iv",
        descriptionEn: "Contact our team for available service information.",
        descriptionId: "Hubungi tim kami untuk informasi layanan yang tersedia."
    },
    {
        name: "Pain Relief",
        image: "images/pain-relief.jpeg",
        category: "iv",
        descriptionEn: "Ask our medical team for further details.",
        descriptionId: "Tanyakan kepada tim medis kami untuk detail lebih lanjut."
    },
    {
        name: "Fever Reducer",
        image: "images/fever-reducer.jpeg",
        category: "iv",
        descriptionEn: "Contact our team for service information.",
        descriptionId: "Hubungi tim kami untuk informasi layanan."
    }
];


// =====================================
// HELPER FUNCTIONS
// =====================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


function getServiceDescription(service) {
    return currentLanguage === "en"
        ? service.descriptionEn
        : service.descriptionId;
}


function getPriceText() {
    return currentLanguage === "en"
        ? "Contact for price"
        : "Hubungi untuk harga";
}


function createWhatsAppLink(serviceName, packageName = null) {
    let message;

    if (currentLanguage === "en") {
        message = packageName
            ? `Hello Bajo Medical, I am interested in ${serviceName}, Package ${packageName}. Could you provide the package details, inclusions and price?`
            : `Hello Bajo Medical, I would like to book or ask about ${serviceName}. Could you provide information about the service, available options and pricing?`;
    } else {
        message = packageName
            ? `Halo Bajo Medical, saya tertarik dengan layanan ${serviceName}, Paket ${packageName}. Bisa informasikan detail, isi paket, dan harganya?`
            : `Halo Bajo Medical, saya ingin memesan atau bertanya mengenai layanan ${serviceName}. Bisa berikan informasi mengenai layanan, pilihan yang tersedia, dan harganya?`;
    }

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}


// =====================================
// RENDER SERVICE CARDS
// =====================================

function renderServices() {
    const serviceGrid = document.getElementById("serviceGrid");

    if (!serviceGrid) return;

    const filteredServices = services.filter(service => {
        return currentFilter === "all" ||
            service.category === currentFilter;
    });

    const labels = currentLanguage === "en"
        ? {
            iv: "IV DRIP",
            injection: "INJECTION",
            book: "Book Now",
            details: "See Details"
        }
        : {
            iv: "IV DRIP",
            injection: "INJEKSI",
            book: "Pesan Sekarang",
            details: "Lihat Detail"
        };

    serviceGrid.innerHTML = filteredServices.map(service => {
        const serviceIndex = services.indexOf(service);

        const safeName = escapeHTML(service.name);
        const safeImage = escapeHTML(service.image);
        const safeDescription = escapeHTML(getServiceDescription(service));

        const categoryLabel = service.category === "injection"
            ? labels.injection
            : labels.iv;

        return `
            <article class="service-card">

                <div class="service-image-wrap">
                    <img
                        class="service-photo"
                        src="${safeImage}"
                        alt="${safeName}"
                        loading="lazy"
                    >
                </div>

                <div class="service-card-content">

                    <span class="service-category">
                        ${categoryLabel}
                    </span>

                    <h3>${safeName}</h3>

                    <p>${safeDescription}</p>

                    <div class="service-card-bottom">

                        <span class="price-label">
                            ${getPriceText()}
                        </span>

                        <div class="service-card-actions">

                            <a
                                class="service-action-btn book-service-btn"
                                href="${createWhatsAppLink(service.name)}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                ${labels.book}
                            </a>

                            <button
                                class="service-action-btn details-service-btn"
                                type="button"
                                data-service-index="${serviceIndex}"
                            >
                                ${labels.details}
                            </button>

                        </div>

                    </div>

                </div>

            </article>
        `;
    }).join("");

    // Handle missing images
    serviceGrid.querySelectorAll(".service-photo").forEach(image => {
        image.addEventListener("error", function () {
            const wrapper = this.closest(".service-image-wrap");

            if (wrapper) {
                wrapper.classList.add("image-failed");
            }

            this.remove();
        }, { once: true });
    });
}


// =====================================
// CREATE SERVICE DETAIL MODAL
// =====================================

function ensureServiceModal() {
    if (document.getElementById("serviceDetailModal")) return;

    const modal = document.createElement("div");

    modal.className = "service-modal";
    modal.id = "serviceDetailModal";
    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `
        <div
            class="service-modal-backdrop"
            data-close-modal
        ></div>

        <section
            class="service-modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="serviceModalTitle"
        >

            <button
                class="service-modal-close"
                type="button"
                aria-label="Close details"
                data-close-modal
            >
                &times;
            </button>

            <div class="service-modal-image-wrap">

                <img
                    id="serviceModalImage"
                    src=""
                    alt=""
                >

            </div>

            <div class="service-modal-content">

                <span
                    class="service-category"
                    id="serviceModalCategory"
                ></span>

                <h2 id="serviceModalTitle"></h2>

                <p
                    class="service-modal-price"
                    id="serviceModalPrice"
                ></p>

                <p
                    class="service-modal-description"
                    id="serviceModalDescription"
                ></p>

                <div class="service-modal-info">

                    <h3 id="serviceModalOptionsTitle"></h3>

                    <p id="serviceModalOptionsText"></p>

                </div>

                <div class="package-section">

                    <h3 id="packageSectionTitle"></h3>

                    <p id="packageSectionDescription"></p>

                    <div
                        class="package-grid"
                        id="packageGrid"
                    ></div>

                </div>

                <p
                    class="service-modal-medical-note"
                    id="serviceModalMedicalNote"
                ></p>

            </div>

        </section>
    `;

    document.body.appendChild(modal);

    modal.querySelectorAll("[data-close-modal]").forEach(element => {
        element.addEventListener("click", closeServiceModal);
    });
}


// =====================================
// OPEN SERVICE DETAIL MODAL
// =====================================

function openServiceModal(serviceIndex) {
    const service = services[serviceIndex];

    if (!service) return;

    ensureServiceModal();

    const modal = document.getElementById("serviceDetailModal");

    const isEnglish = currentLanguage === "en";

    // Service image
    const image = document.getElementById("serviceModalImage");

    image.src = service.image;
    image.alt = service.name;

    // Service category
    document.getElementById("serviceModalCategory").textContent =
        service.category === "injection"
            ? (isEnglish ? "INJECTION" : "INJEKSI")
            : "IV DRIP";

    // Service name
    document.getElementById("serviceModalTitle").textContent =
        service.name;

    // Price
    document.getElementById("serviceModalPrice").textContent =
        getPriceText();

    // Description
    document.getElementById("serviceModalDescription").textContent =
        getServiceDescription(service);

    // Service information
    document.getElementById("serviceModalOptionsTitle").textContent =
        isEnglish
            ? "Service Information"
            : "Informasi Layanan";

    document.getElementById("serviceModalOptionsText").textContent =
        isEnglish
            ? "Contact our team to confirm the available service options and pricing."
            : "Hubungi tim kami untuk memastikan pilihan layanan dan harga yang tersedia.";

    // Package section
    document.getElementById("packageSectionTitle").textContent =
        isEnglish
            ? "Choose Your Package"
            : "Pilih Paket Anda";

    document.getElementById("packageSectionDescription").textContent =
        isEnglish
            ? "Select a package below to ask our team for details and pricing."
            : "Pilih salah satu paket di bawah untuk menanyakan detail dan harganya.";

    // Package A, B, C, D
    const packageGrid = document.getElementById("packageGrid");

    const packageNames = ["A", "B", "C", "D"];

    packageGrid.innerHTML = packageNames.map(packageName => {

        const packageTitle = isEnglish
            ? `Package ${packageName}`
            : `Paket ${packageName}`;

        const packageDescription = isEnglish
            ? "Ask for details & price"
            : "Tanyakan detail & harga";

        const whatsappLink = createWhatsAppLink(
            service.name,
            packageName
        );

        return `
            <a
                class="package-card"
                href="${whatsappLink}"
                target="_blank"
                rel="noopener noreferrer"
            >

                <span class="package-letter">
                    ${packageName}
                </span>

                <strong>
                    ${packageTitle}
                </strong>

                <small>
                    ${packageDescription}
                </small>

                <span class="package-arrow">
                    ↗
                </span>

            </a>
        `;

    }).join("");

    // Medical note
    document.getElementById("serviceModalMedicalNote").textContent =
        isEnglish
            ? "Service suitability and any treatment plan must be confirmed by a qualified medical professional following an assessment."
            : "Kesesuaian layanan dan rencana perawatan harus dikonfirmasi oleh tenaga medis yang kompeten setelah melakukan penilaian.";

    // Show modal
    modal.classList.add("is-open");

    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    const closeButton = modal.querySelector(".service-modal-close");

    if (closeButton) {
        closeButton.focus();
    }
}


// =====================================
// CLOSE SERVICE DETAIL MODAL
// =====================================

function closeServiceModal() {
    const modal = document.getElementById("serviceDetailModal");

    if (!modal) return;

    modal.classList.remove("is-open");

    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}


// =====================================
// DETAIL BUTTON EVENT
// =====================================

document.addEventListener("click", event => {

    const detailsButton = event.target.closest(".details-service-btn");

    if (detailsButton) {

        const serviceIndex = Number(
            detailsButton.dataset.serviceIndex
        );

        openServiceModal(serviceIndex);
    }

});


// =====================================
// CLOSE MODAL WITH ESCAPE
// =====================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeServiceModal();
    }

});


// =====================================
// SERVICE FILTER
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter || "all";

        renderServices();

    });

});


// =====================================
// LANGUAGE SWITCH
// =====================================

const languageToggle = document.getElementById("languageToggle");


function updateLanguage() {

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-en]").forEach(element => {

        const translatedText = currentLanguage === "en"
            ? element.dataset.en
            : element.dataset.id;

        if (translatedText !== undefined) {
            element.innerHTML = translatedText;
        }

    });

    // Update language button
    if (languageToggle) {

        languageToggle.textContent =
            currentLanguage === "en" ? "ID" : "EN";

        languageToggle.setAttribute(
            "aria-label",
            currentLanguage === "en"
                ? "Switch to Indonesian"
                : "Switch to English"
        );

    }

    // Refresh services
    renderServices();

    // Refresh modal if currently open
    const modal = document.getElementById("serviceDetailModal");

    if (modal && modal.classList.contains("is-open")) {

        const activeTitle =
            document.getElementById("serviceModalTitle").textContent;

        const activeIndex = services.findIndex(service => {
            return service.name === activeTitle;
        });

        if (activeIndex !== -1) {
            openServiceModal(activeIndex);
        }

    }

}


if (languageToggle) {

    languageToggle.addEventListener("click", () => {

        currentLanguage =
            currentLanguage === "en" ? "id" : "en";

        updateLanguage();

    });

}


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");


if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    // Close menu after clicking a navigation link
    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });


    // Close menu when clicking outside
    document.addEventListener("click", event => {

        const clickedInsideMenu = navMenu.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navMenu.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


// =====================================
// FOOTER YEAR
// =====================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// =====================================
// INITIALIZE WEBSITE
// =====================================

function initializeWebsite() {

    ensureServiceModal();

    renderServices();

    updateLanguage();

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}
