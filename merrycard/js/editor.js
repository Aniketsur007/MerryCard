const editorTemplates = [
    // EXISTING DESIGNS
    ["winter-elegance", "Winter Elegance", "SEASON'S GREETINGS", "Winter\nWonderland", "Wishing you warmth and wonder.", "#14251f", "#f5ead7", "#c9aa72"],
    ["golden-christmas", "Golden Christmas", "A TIME TO CELEBRATE", "Merry\nChristmas", "May your days be merry and bright.", "#302116", "#f8e9c9", "#d9b56e"],
    ["holly-and-ivy", "Holly & Ivy", "WITH LOVE", "Joy to\nthe World", "Sending love and happiness your way.", "#173b2c", "#f4ead8", "#d7b77d"],
    ["evergreen-wishes", "Evergreen Wishes", "CHRISTMAS COLLECTION", "Peace &\nJoy", "May peace and joy find their way to you.", "#20362b", "#f0e7d4", "#b6c59b"],
    ["red-ribbon", "Red Ribbon", "A LITTLE CHRISTMAS MAGIC", "Merry\nEverything", "Wishing you all the magic of the season.", "#54242a", "#fff0dc", "#e4c38c"],
    ["midnight-gold", "Midnight Gold", "DECEMBER 25", "The Magic\nof Christmas", "May your heart be full of light.", "#101a2c", "#f5e9cb", "#d5b36c"],
    ["modern-merry", "Modern Merry", "HELLO, DECEMBER", "MERRY\n& BRIGHT.", "Good vibes. Warm hearts. Christmas magic.", "#d7e2d3", "#18382d", "#b15b48"],
    ["christmas-pop", "Christmas Pop", "THE MOST WONDERFUL TIME", "LET IT\nSNOW!", "Make memories. Spread happiness.", "#b83c40", "#fff5e7", "#f3d18b"],
    ["festive-type", "Festive Type", "DECEMBER EDITION", "CHRISTMAS\nIS HERE.", "A little sparkle goes a long way.", "#f0dcb8", "#733c30", "#a24d3e"],
    ["green-mood", "Green Mood", "HOLIDAY MODE: ON", "FEEL THE\nJOY.", "Here's to love, laughter and good times.", "#244c3a", "#f4f0d9", "#e0bd77"],
    ["candy-cane", "Candy Cane", "SWEET HOLIDAY WISHES", "SWEET\nSEASON!", "Hope your Christmas is extra sweet.", "#f2e8d9", "#a6333b", "#317354"],
    ["holiday-club", "Holiday Club", "EST. DECEMBER 25", "THE\nHOLIDAY\nCLUB", "You are officially invited to celebrate.", "#26334b", "#f5e9d3", "#d6a86e"],
    ["quiet-christmas", "Quiet Christmas", "DECEMBER 25", "A quiet\nkind of joy", "Wishing you warmth, peace and togetherness.", "#e8e1d3", "#34463b", "#9c7955"],

    // HOMEPAGE MINIMAL TEMPLATE
    ["minimal", "Christmas Minimal", "WITH WARMTH", "Merry\nChristmas.", "All my love, this holiday season.", "#eee8dd", "#694b3b", "#a68a68"],

    ["snowfall", "Soft Snowfall", "A WINTER WISH", "Let it\nsnow", "May the little things bring you joy.", "#dce6e7", "#334b57", "#879eaa"],
    ["cream-and-pine", "Cream & Pine", "SEASON OF GIVING", "Peace.\nLove.\nJoy.", "The best gifts are the ones we share.", "#e7e2d2", "#36513e", "#a88c5e"],
    ["little-star", "Little Star", "A SPECIAL WISH", "Shine on,\nlittle star.", "May your holidays be full of light.", "#182438", "#f0e8d7", "#d7bd83"],
    ["warm-moments", "Warm Moments", "FROM MY HEART", "Warm\nmoments.", "Here's to the memories that matter most.", "#e6d2c0", "#694638", "#b17b5d"],
    ["santa-is-coming", "Santa Is Coming", "NORTH POLE EXPRESS", "Santa is\ncoming!", "Hope your Christmas is full of surprises.", "#812f35", "#fff1d8", "#e6c783"],
    ["enchanted-forest", "Enchanted Forest", "A WINTER FAIRYTALE", "Into the\nEnchanted\nForest", "Where every little light tells a story.", "#142d26", "#f1e8d1", "#c7a66d"],
    ["christmas-lights", "Christmas Lights", "LIGHT UP THE SEASON", "Sparkle\nall the way", "May your world glow with happiness.", "#1b263c", "#fff0d5", "#e6b86d"],
    ["gingerbread", "Gingerbread House", "BAKED WITH LOVE", "A Sweet\nChristmas", "Sending you a little extra sweetness.", "#67412f", "#f8e8d0", "#e5bd86"],
    ["holly-night", "Holly Night", "UNDER THE STARS", "A Very\nMerry Night", "May your night be magical and bright.", "#25213d", "#f5e8d5", "#c6a7cf"],
    ["holiday-cheer", "Holiday Cheer", "SPREAD THE CHEER", "Cheers to\nChristmas!", "Celebrate the joy of being together.", "#9a4a38", "#fff2dc", "#f0d18b"],

    // NEW DESIGNS
    ["burgundy-snowflake", "Burgundy Snowflake", "SEASON'S GREETINGS", "A Season\nof Joy", "Best wishes for a beautiful Christmas and a wonderful year ahead.", "#852b3b", "#fff7ed", "#e6d4bd"],
    ["vintage-postcard", "Vintage Christmas Postcard", "MERRY", "Christmas", "And happy New Year. Sending you warm wishes from the holidays.", "#064b37", "#f7efd9", "#d9b66e"],

    // HOMEPAGE CLASSIC TEMPLATE
    ["classic", "Classic Christmas", "MERRY", "Christmas", "Wishing you joy, peace and love this Christmas.", "#f5eee5", "#8f1722", "#c5a16a"],

    ["midnight-christmas", "Midnight Christmas", "MERRY CHRISTMAS", "A Forest\nof Wishes", "May your holidays sparkle with happiness and wonder.", "#101d3a", "#f8edda", "#d9bd7a"],
    ["vintage-holly", "Vintage Holly", "MERRY", "Christmas", "And happy New Year. May your home be filled with love.", "#a62e32", "#fff1df", "#d9b37a"],

    // HOMEPAGE WINTER TEMPLATE
    ["winter", "Winter Wonderland", "WINTER GREETINGS", "Merry\nChristmas", "Wishing you a peaceful Christmas filled with little joys.", "#dcebf0", "#9b2830", "#315d83"],

    ["christmas-snowglobe", "Christmas Snow Globe", "A LITTLE WINTER MAGIC", "Merry\nChristmas", "May your world be filled with warmth, wonder and joy.", "#123b4a", "#fff0d4", "#e4ad55"]
].map(([id, name, kicker, title, subtitle, bg, text, accent]) => ({
    id, name, kicker, title, subtitle, bg, text, accent
}));

// --------------------------------------------------
// ELEMENTS AND TEMPLATE SELECTION
// --------------------------------------------------

const $ = id => document.getElementById(id);

const params = new URLSearchParams(window.location.search);
const requestedId = params.get("template");

const activeTemplate =
    editorTemplates.find(template => template.id === requestedId) ||
    editorTemplates[0];

const fields = {
    kicker: $("kickerInput"),
    title: $("titleInput"),
    subtitle: $("subtitleInput"),
    signature: $("signatureInput"),
    bg: $("backgroundInput"),
    text: $("textColorInput"),
    accent: $("accentInput"),
    size: $("fontSizeInput")
};

const card = $("christmasCard");

// --------------------------------------------------
// LOAD TEMPLATE
// --------------------------------------------------

function setFieldValues(template) {
    currentTemplate = template;

    fields.kicker.value = template.kicker;
    fields.title.value = template.title;
    fields.subtitle.value = template.subtitle;
    fields.signature.value = "Your Name";

    fields.bg.value = template.bg;
    fields.text.value = template.text;
    fields.accent.value = template.accent;
    fields.size.value = 42;

    updateCard();
}

let currentTemplate = activeTemplate;

// --------------------------------------------------
// LIVE CARD PREVIEW
// --------------------------------------------------

function updateCard() {
    $("cardKicker").textContent = fields.kicker.value || " ";
    $("cardTitle").textContent = fields.title.value || " ";
    $("cardSubtitle").textContent = fields.subtitle.value || " ";

    const senderName = fields.signature.value.trim();

    $("cardSignature").textContent = senderName
        ? `From — ${senderName}`
        : " ";

    card.style.setProperty("--card-bg", fields.bg.value);
    card.style.setProperty("--card-text", fields.text.value);
    card.style.setProperty("--card-accent", fields.accent.value);

    $("cardTitle").style.fontSize = `${fields.size.value}px`;
    $("fontSizeValue").textContent = `${fields.size.value}px`;

    $("backgroundValue").textContent = fields.bg.value.toUpperCase();
    $("textColorValue").textContent = fields.text.value.toUpperCase();
    $("accentValue").textContent = fields.accent.value.toUpperCase();

    card.dataset.design = currentTemplate.id;
}

// Update preview when fields change.
Object.values(fields).forEach(field => {
    if (field) {
        field.addEventListener("input", updateCard);
    }
});

// --------------------------------------------------
// RESET DESIGN
// --------------------------------------------------

$("resetButton").addEventListener("click", () => {
    setFieldValues(currentTemplate);
});

// --------------------------------------------------
// DOWNLOAD PNG
// --------------------------------------------------

$("downloadButton").addEventListener("click", async () => {
    const button = $("downloadButton");
    const status = $("exportStatus");

    if (!card) {
        status.textContent = "Card preview could not be found.";
        return;
    }

    if (typeof html2canvas !== "function") {
        status.textContent = "Image exporter failed to load. Please refresh.";
        return;
    }

    button.disabled = true;
    button.textContent = "Preparing your card...";
    status.textContent = "Please wait while we create your PNG.";

    let objectUrl = null;

    try {
        if (document.fonts?.ready) {
            await document.fonts.ready;
        }

        const images = [...card.querySelectorAll("img")];

        await Promise.all(
            images.map(img => {
                if (img.complete) return Promise.resolve();

                return new Promise(resolve => {
                    img.onload = resolve;
                    img.onerror = resolve;
                });
            })
        );

        const canvas = await html2canvas(card, {
            scale: 3,
            useCORS: true,
            allowTaint: false,
            backgroundColor: null,
            logging: false,
            imageTimeout: 15000,
            width: card.offsetWidth,
            height: card.offsetHeight,
            scrollX: 0,
            scrollY: 0
        });

        const blob = await new Promise((resolve, reject) => {
            canvas.toBlob(result => {
                if (result) resolve(result);
                else reject(new Error("PNG creation failed."));
            }, "image/png");
        });

        objectUrl = URL.createObjectURL(blob);

        const safeName = (currentTemplate.name || "merrycard")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        const link = document.createElement("a");

        link.href = objectUrl;
        link.download = `merrycard-${safeName}.png`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        status.textContent =
            "Your card is ready! Check your Downloads folder.";

    } catch (error) {
        console.error("MerryCard export error:", error);

        status.textContent =
            `Download failed: ${error.message || "Please try again."}`;

    } finally {
        if (objectUrl) {
            setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
        }

        button.disabled = false;

        button.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3V15M7 10L12 15L17 10M4 19H20"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"/>
            </svg>
            Download PNG
        `;
    }
});

// --------------------------------------------------
// FALLING SNOW
// --------------------------------------------------

const snow = $("snowContainer");

if (snow) {
    for (let i = 0; i < 34; i++) {
        const flake = document.createElement("span");

        flake.className = "snowflake";

        flake.style.setProperty("--snow-left", `${Math.random() * 100}%`);
        flake.style.setProperty("--snow-size", `${2 + Math.random() * 4}px`);
        flake.style.setProperty("--snow-opacity", `${0.25 + Math.random() * 0.55}`);
        flake.style.setProperty("--snow-duration", `${8 + Math.random() * 13}s`);
        flake.style.setProperty("--snow-delay", `${-Math.random() * 18}s`);

        snow.append(flake);
    }
}

// --------------------------------------------------
// MOBILE NAVIGATION
// --------------------------------------------------

const menuButton = $("mobileMenuButton");
const mainNav = $("mainNav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("is-open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}

// --------------------------------------------------
// INITIALIZE EDITOR
// --------------------------------------------------

setFieldValues(activeTemplate);
