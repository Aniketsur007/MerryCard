
const templateGrid = document.getElementById("template-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const templateCount = document.getElementById("template-count");

/* SVG artwork for the seven reference-inspired designs */
function getArtwork(id) {
  const artwork = {
    "burgundy-snowflake": `
      <svg viewBox="0 0 400 480" aria-hidden="true">
        <g fill="none" stroke="#f8eee1" stroke-width="3" stroke-linecap="round">
          <path d="M200 65 V245 M122 110 L278 200 M122 200 L278 110"/>
          <path d="M200 65 l-13 22 m13 -22 l13 22 M200 245 l-13 -22 m13 22 l13 -22"/>
          <path d="M122 110 l25 2 m-25 -2 l7 23 M278 200 l-25 -2 m25 2 l-7 -23"/>
          <path d="M122 200 l25 -2 m-25 2 l7 -23 M278 110 l-25 2 m25 -2 l-7 23"/>
          <path d="M200 115 l-18 18 m18 -18 l18 18 M155 145 l2 25 m-2 -25 l-23 7 M245 145 l-2 25 m2 -25 l23 7"/>
        </g>
        <g fill="#d7b879">
          <circle cx="200" cy="155" r="5"/>
          <circle cx="90" cy="300" r="3"/>
          <circle cx="315" cy="95" r="4"/>
          <circle cx="300" cy="340" r="3"/>
        </g>
        <g fill="none" stroke="#d7b879" opacity=".6">
          <circle cx="200" cy="155" r="105"/>
          <circle cx="200" cy="155" r="115"/>
        </g>
      </svg>`,

    "vintage-postcard": `
      <svg viewBox="0 0 400 480" aria-hidden="true">
        <path d="M200 80 L95 285 H305 Z" fill="#244b39" stroke="#d7bd82" stroke-width="2"/>
        <path d="M200 120 L120 270 H280 Z" fill="#315d43"/>
        <path d="M200 160 L145 255 H255 Z" fill="#3e6b4c"/>
        <path d="M200 80 V310" stroke="#d8c28e" stroke-width="4"/>
        <path d="M200 75 l-9 15 h18z" fill="#e2c27a"/>
        <g fill="#d8c28e">
          <circle cx="170" cy="190" r="5"/><circle cx="230" cy="220" r="5"/>
          <circle cx="190" cy="255" r="5"/><circle cx="215" cy="165" r="4"/>
          <circle cx="150" cy="245" r="4"/><circle cx="250" cy="265" r="4"/>
        </g>
        <path d="M70 325 H330" stroke="#d8c28e" stroke-width="1" opacity=".6"/>
        <g fill="#d8c28e">
          <circle cx="75" cy="85" r="3"/><circle cx="320" cy="110" r="3"/>
          <circle cx="305" cy="300" r="3"/><circle cx="90" cy="285" r="3"/>
        </g>
      </svg>`,

    "classic-christmas": `
      <svg viewBox="0 0 400 480" aria-hidden="true">
        <path d="M280 55 C230 110 260 180 315 210 C275 235 270 290 320 330"
          fill="none" stroke="#355d3c" stroke-width="18"/>
        <path d="M280 55 C230 110 260 180 315 210 C275 235 270 290 320 330"
          fill="none" stroke="#52764a" stroke-width="3"/>
        <g fill="#b72e32">
          <circle cx="280" cy="90" r="9"/><circle cx="300" cy="170" r="8"/>
          <circle cx="290" cy="250" r="9"/><circle cx="310" cy="315" r="8"/>
        </g>
        <g fill="#315d3c">
          <path d="M80 300 Q110 240 140 300 Q110 290 80 300Z"/>
          <path d="M95 330 Q125 270 155 330 Q125 320 95 330Z"/>
          <path d="M110 360 Q140 300 170 360 Q140 350 110 360Z"/>
        </g>
        <path d="M130 300 Q165 260 200 300 Q165 290 130 300Z" fill="#456e45"/>
        <g fill="#c8a15f">
          <circle cx="130" cy="300" r="4"/><circle cx="155" cy="325" r="4"/>
          <circle cx="110" cy="350" r="4"/>
        </g>
      </svg>`,

    "midnight-christmas": `
      <svg viewBox="0 0 400 480" aria-hidden="true">
        <g fill="none" stroke="#d6b979" stroke-width="2">
          <path d="M200 85 L105 285 H295 Z"/>
          <path d="M200 130 L125 270 H275 Z"/>
          <path d="M200 175 L145 255 H255 Z"/>
        </g>
        <g fill="#d6b979">
          <circle cx="200" cy="80" r="8"/>
          <circle cx="165" cy="190" r="7"/><circle cx="230" cy="220" r="8"/>
          <circle cx="190" cy="255" r="7"/><circle cx="250" cy="270" r="5"/>
          <circle cx="145" cy="270" r="5"/>
        </g>
        <g fill="#e8e0ca">
          <circle cx="85" cy="110" r="2"/><circle cx="315" cy="140" r="3"/>
          <circle cx="95" cy="230" r="2"/><circle cx="300" cy="80" r="2"/>
          <circle cx="270" cy="330" r="2"/><circle cx="125" cy="350" r="3"/>
        </g>
        <path d="M200 285 V320" stroke="#d6b979" stroke-width="8"/>
      </svg>`,

    "vintage-holly": `
      <svg viewBox="0 0 400 480" aria-hidden="true">
        <g fill="#315b3c" stroke="#24452f" stroke-width="2">
          <path d="M65 150 Q95 100 125 135 Q145 95 160 145 Q195 145 175 180 Q190 210 145 205 Q120 240 100 205 Q65 215 80 180Z"/>
          <path d="M335 300 Q305 250 275 285 Q255 245 240 295 Q205 295 225 330 Q210 360 255 355 Q280 390 300 355 Q335 365 320 330Z"/>
        </g>
        <g fill="#b52f35">
          <circle cx="130" cy="170" r="13"/><circle cx="155" cy="185" r="12"/>
          <circle cx="110" cy="190" r="11"/>
          <circle cx="270" cy="330" r="13"/><circle cx="295" cy="345" r="12"/>
          <circle cx="250" cy="350" r="11"/>
        </g>
        <g fill="none" stroke="#d8bd83" stroke-width="3">
          <path d="M120 145 Q135 120 150 145"/>
          <path d="M260 305 Q275 280 290 305"/>
        </g>
      </svg>`,

    "winter-wonderland": `
      <svg viewBox="0 0 400 480" aria-hidden="true">
        <circle cx="300" cy="100" r="34" fill="#f0dfbd" opacity=".9"/>
        <path d="M0 300 L95 180 L180 300 L260 165 L400 315 V480 H0Z" fill="#456d83"/>
        <path d="M0 330 L105 230 L180 330 L270 215 L400 345 V480 H0Z" fill="#31576d"/>
        <path d="M0 380 Q90 315 180 375 T400 360 V480 H0Z" fill="#e5e9e5"/>
        <g fill="#f4f2e9">
          <path d="M95 180 l-22 30 h44z"/><path d="M260 165 l-30 40 h60z"/>
          <circle cx="70" cy="95" r="3"/><circle cx="180" cy="115" r="3"/>
          <circle cx="350" cy="190" r="3"/><circle cx="220" cy="65" r="2"/>
          <circle cx="125" cy="275" r="3"/><circle cx="330" cy="285" r="3"/>
        </g>
        <g stroke="#e8eee9" stroke-width="3" fill="none">
          <path d="M65 340 V270 M65 290 l-20 -15 M65 305 l20 -15"/>
          <path d="M345 365 V285 M345 310 l-22 -15 M345 330 l22 -15"/>
        </g>
      </svg>`,

    "christmas-snowglobe": `
      <svg viewBox="0 0 400 480" aria-hidden="true">
        <circle cx="200" cy="210" r="125" fill="#d8e6e6" fill-opacity=".12"
          stroke="#e4d6b8" stroke-width="5"/>
        <circle cx="200" cy="210" r="112" fill="#a8c8d1" fill-opacity=".12"
          stroke="#ffffff" stroke-opacity=".35"/>
        <path d="M100 255 Q200 220 300 255 V300 H100Z" fill="#e8e8dc"/>
        <path d="M200 125 L145 250 H255Z" fill="#326447"/>
        <path d="M200 160 L160 240 H240Z" fill="#477a52"/>
        <path d="M200 125 V270" stroke="#d8bd83" stroke-width="4"/>
        <path d="M200 118 l-10 16 h20z" fill="#e5c67e"/>
        <g fill="#e5c67e">
          <circle cx="180" cy="195" r="6"/><circle cx="220" cy="215" r="6"/>
          <circle cx="190" cy="245" r="6"/>
        </g>
        <g fill="#fff">
          <circle cx="135" cy="160" r="3"/><circle cx="260" cy="170" r="4"/>
          <circle cx="155" cy="225" r="3"/><circle cx="240" cy="140" r="3"/>
        </g>
        <path d="M145 335 H255 Q265 335 265 345 V365 H135 V345 Q135 335 145 335Z"
          fill="#b98b54" stroke="#e4d6b8" stroke-width="3"/>
        <path d="M130 365 H270" stroke="#e4d6b8" stroke-width="5"/>
      </svg>`
  };

  return artwork[id] || "";
}

function renderTemplates(category = "all") {
  if (!templateGrid) return;

  const filtered = category === "all"
    ? merryTemplates
    : merryTemplates.filter(template => template.category === category);

  templateGrid.innerHTML = "";

  if (templateCount) {
    templateCount.textContent =
      `${filtered.length} beautiful designs to explore`;
  }

  if (!filtered.length) {
    templateGrid.innerHTML =
      '<p class="gallery-empty">No designs found in this category.</p>';
    return;
  }

  filtered.forEach(template => {
    const card = document.createElement("article");
    card.className = "template-card";

    const art = document.createElement("div");
    art.className = `template-art style-${template.style}`;
    art.dataset.template = template.id;

    art.style.setProperty("--card-bg", template.bg);
    art.style.setProperty("--card-text", template.text);
    art.style.setProperty("--card-accent", template.accent);

    const illustration = getArtwork(template.id);

    if (illustration) {
      const artworkLayer = document.createElement("div");
      artworkLayer.className = "art-illustration";
      artworkLayer.innerHTML = illustration;
      art.appendChild(artworkLayer);
    }

    const content = document.createElement("div");
    content.className = "art-content";

    const kicker = document.createElement("span");
    kicker.className = "art-kicker";
    kicker.textContent = template.kicker;

    const ornament = document.createElement("div");
    ornament.className = "ornament";

    const title = document.createElement("h3");
    title.className = "art-title";
    title.textContent = template.title;

    const decoration = document.createElement("span");
    decoration.className = "art-decoration";

    const subtitle = document.createElement("p");
    subtitle.className = "art-subtitle";
    subtitle.textContent = template.subtitle;

    const year = document.createElement("span");
    year.className = "art-year";
    year.textContent = "MERRY CHRISTMAS";

    content.append(kicker, ornament, title, decoration, subtitle, year);
    art.appendChild(content);

    const info = document.createElement("div");
    info.className = "template-info";

    const details = document.createElement("div");

    const name = document.createElement("h3");
    name.textContent = template.name;

    const categoryLabel = document.createElement("p");
    categoryLabel.textContent = template.category;

    details.append(name, categoryLabel);

    const createButton = document.createElement("button");
    createButton.className = "template-create";
    createButton.textContent = "Personalize";

    createButton.addEventListener("click", () => {
      window.location.href =
        `editor.html?template=${encodeURIComponent(template.id)}`;
    });

    info.append(details, createButton);
    card.append(art, info);
    templateGrid.appendChild(card);
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    renderTemplates(button.dataset.filter);
  });
});

renderTemplates();
