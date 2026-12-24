
document.addEventListener("DOMContentLoaded", () => {
  const copyButton = document.getElementById("copyUpiButton");
  const upiIdElement = document.getElementById("upiId");
  const copyStatus = document.getElementById("copyStatus");

  if (copyButton && upiIdElement) {
    copyButton.addEventListener("click", async () => {
      const upiId = upiIdElement.textContent.trim();

      try {
        await navigator.clipboard.writeText(upiId);

        copyButton.querySelector("span").textContent = "Copied!";
        copyStatus.textContent = "UPI ID copied. Open your UPI app to continue.";

        setTimeout(() => {
          copyButton.querySelector("span").textContent = "Copy";
        }, 2000);
      } catch (error) {
        copyStatus.textContent = `Copy this UPI ID: ${upiId}`;
      }
    });
  }

  // Mobile navigation
  const menuButton = document.getElementById("mobileMenuButton");
  const mainNav = document.getElementById("mainNav");

  if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("active");
      menuButton.classList.toggle("active", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("active");
        menuButton.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }
});
