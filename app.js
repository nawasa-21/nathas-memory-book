
// NATHA'S MEMORY BOOK
// Main application interactions

document.addEventListener("DOMContentLoaded", function () {

  const homePage = document.getElementById("homePage");
  const scrapbookPage = document.getElementById("scrapbookPage");

  // Navigate between menus
  document.querySelectorAll("[data-menu]").forEach(function (button) {

    button.addEventListener("click", function () {

      const menu = button.dataset.menu;

      if (menu === "Scrapbook") {
        homePage.classList.add("hidden");
        scrapbookPage.classList.remove("hidden");
        window.scrollTo(0, 0);
        return;
      }

      showMessage(menu + " feature is coming soon ♡");
    });

  });

  // Back to Home
  document.getElementById("backHome").addEventListener("click", function () {

    scrapbookPage.classList.add("hidden");
    homePage.classList.remove("hidden");

    window.scrollTo(0, 0);

  });

  // Create new scrapbook
  document.getElementById("createScrapbook").addEventListener("click", function () {

    showMessage("Create New Scrapbook — coming soon ♡");

  });

  // Open My First Year
  document.getElementById("openFirstYear").addEventListener("click", function () {

    showMessage("My First Year — Scrapbook Editor is coming soon ♡");

  });

  // Register service worker
  if ("serviceWorker" in navigator) {

    window.addEventListener("load", function () {

      navigator.serviceWorker.register("./sw.js")
        .then(function (registration) {
          console.log("Service Worker registered:", registration.scope);
        })
        .catch(function (error) {
          console.error("Service Worker registration failed:", error);
        });

    });

  }

});

// Temporary message
function showMessage(message) {
  alert(message);
}
