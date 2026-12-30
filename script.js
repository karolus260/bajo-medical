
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
        name: "Testosterone Injection",
        image: "images/testosterone.jpeg",
        category: "injection",
        descriptionEn: "Contact our medical team for professional assessment and information.",
        descriptionId: "Hubungi tim medis kami untuk penilaian profesional dan informasi."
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
// HELPER: HTML ESCAPE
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


// =====================================
// WHATSAPP MESSAGE
// =====================================

function createWhatsAppLink(serviceName) {

    const message = currentLanguage === "en"
        ? `Hello Bajo Medical, I would like to ask about ${serviceName}. Could you provide information about the service and pricing?`
        : `Halo Bajo Medical, saya ingin bertanya mengenai layanan ${serviceName}. Bisa berikan informasi mengenai layanan dan harganya?`;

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

    if (filteredServices.length === 0) {
        serviceGrid.innerHTML = "";
        return;
    }

    serviceGrid.innerHTML = filteredServices.map(service => {

        const description = currentLanguage === "en"
            ? service.descriptionEn
            : service.descriptionId;

        const categoryLabel = service.category === "injection"
            ? (currentLanguage === "en" ? "INJECTION" : "INJEKSI")
            : "IV DRIP";

        const contactText = currentLanguage === "en"
            ? "Contact Us ↗"
            : "Hubungi Kami ↗";

        const priceText = currentLanguage === "en"
            ? "Contact for price"
            : "Hubungi untuk harga";

        const safeName = escapeHTML(service.name);
        const safeImage = escapeHTML(service.image);
        const safeDescription = escapeHTML(description);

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
                            ${priceText}
                        </span>

                        <a
                            class="service-link"
                            href="${createWhatsAppLink(service.name)}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            ${contactText}
                        </a>

                    </div>

                </div>

            </article>
        `;

    }).join("");


    // HANDLE MISSING IMAGES

    serviceGrid.querySelectorAll(".service-photo").forEach(image => {

        image.addEventListener("error", function () {

            const imageWrapper = this.closest(".service-image-wrap");

            if (imageWrapper) {
                imageWrapper.classList.add("image-failed");
            }

            this.remove();

        }, { once: true });

    });

}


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

    renderServices();

}


if (languageToggle) {

    languageToggle.addEventListener("click", () => {

        currentLanguage = currentLanguage === "en"
            ? "id"
            : "en";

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


    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE

    document.addEventListener("click", event => {

        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navMenu.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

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

document.addEventListener("DOMContentLoaded", () => {

    renderServices();

    updateLanguage();

});
