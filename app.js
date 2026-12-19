
// NATHA'S MEMORY BOOK
// Scrapbook Editor - Initial Version

document.addEventListener("DOMContentLoaded", function () {

  const homePage = document.getElementById("homePage");
  const scrapbookPage = document.getElementById("scrapbookPage");
  const editorPage = document.getElementById("editorPage");

  let pages = [
    {
      title: "My First Year",
      story: "",
      photos: []
    }
  ];

let currentPage = 0;
let currentDesign = "classic";

// Memuat desain dan isi halaman yang pernah disimpan
const savedBook = JSON.parse(
  localStorage.getItem("nathaFirstYearDraft") || "null"
);

if (savedBook) {
  currentDesign = savedBook.design || "classic";

  if (Array.isArray(savedBook.pages) && savedBook.pages.length > 0) {
    pages = savedBook.pages.map(function (page) {
      return {
        title: page.title || "A New Memory",
        story: page.story || "",
        photos: []
      };
    });
  }
}

  // NAVIGATION

  function showPage(page) {
    [homePage, scrapbookPage, editorPage].forEach(function (item) {
      if (item) item.classList.add("hidden");
    });

    page.classList.remove("hidden");
    window.scrollTo(0, 0);
  }

 
  // NAVIGATION MENU

  const BRIDGE_URL =
    "https://script.google.com/macros/s/AKfycbx4inXeuQ1r_1Ejmxr8_ZA2RhzJ3ftYLzXINjN2dcOw5sLAerv2Pb7gzCJOnbcxQIAgZA/exec?mode=bridge";

  document.querySelectorAll("[data-menu]").forEach(function (button) {
    button.addEventListener("click", function () {

      const menu = button.dataset.menu;

      if (menu === "Scrapbook") {
        showPage(scrapbookPage);

      } else if (menu === "Foto" || menu === "Upload") {
        window.location.href = BRIDGE_URL + "#photo";

      } else if (menu === "Gallery") {
        window.location.href = BRIDGE_URL + "#gallery";

      } else {
        showMessage(menu + " feature is coming soon ♡");
      }

    });
  });


  document.getElementById("backHome").addEventListener("click", function () {
    showPage(homePage);
  });

  document.getElementById("backToLibrary").addEventListener("click", function () {
    showPage(scrapbookPage);
  });

  // OPEN SCRAPBOOK EDITOR

  document.getElementById("openFirstYear").addEventListener("click", function () {

    currentPage = 0;
    renderPage();
    showPage(editorPage);

  });

  // CREATE NEW SCRAPBOOK

  document.getElementById("createScrapbook").addEventListener("click", function () {
    showMessage("Fitur membuat buku baru akan kita bangun berikutnya ♡");
  });

  // RENDER PAGE

  function renderPage() {

    const page = pages[currentPage];

    document.getElementById("pageTitle").value = page.title;
    document.getElementById("pageStory").value = page.story;

    document.getElementById("currentPageLabel").textContent =
      "Page " + (currentPage + 1);

    document.getElementById("totalPageLabel").textContent =
      pages.length + (pages.length === 1 ? " page" : " pages");

    const photoArea = document.getElementById("photoArea");
    photoArea.innerHTML = "";

    page.photos.forEach(function (photo, index) {

      const imageBox = document.createElement("div");
      imageBox.className = "editor-photo";

      const image = document.createElement("img");
      image.src = photo;
      image.alt = "Scrapbook memory";

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.textContent = "×";
      removeButton.className = "remove-photo";
      removeButton.addEventListener("click", function () {
        page.photos.splice(index, 1);
        renderPage();
      });

      imageBox.appendChild(image);
      imageBox.appendChild(removeButton);
      photoArea.appendChild(imageBox);

    });

    const addLabel = document.createElement("label");
    addLabel.className = "photo-placeholder";

    addLabel.innerHTML = `
      <span>＋</span>
      <strong>Add a photo</strong>
      <small>Choose a memory from your device</small>
    `;

    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.multiple = true;
    fileInput.className = "photo-input";

    fileInput.addEventListener("change", function (event) {

      const files = Array.from(event.target.files);

      files.forEach(function (file) {

        if (!file.type.startsWith("image/")) return;

        const reader = new FileReader();

        reader.onload = function (e) {
          page.photos.push(e.target.result);
          renderPage();
        };

        reader.readAsDataURL(file);

      });

    });

    addLabel.appendChild(fileInput);
    photoArea.appendChild(addLabel);

    document.getElementById("scrapbookCanvas").className =
      "scrapbook-canvas design-" + currentDesign;

  }

  // SAVE TEXT EDITS BEFORE NAVIGATION

  function saveCurrentPage() {

    pages[currentPage].title =
      document.getElementById("pageTitle").value;

    pages[currentPage].story =
      document.getElementById("pageStory").value;

  }

  document.getElementById("pageTitle").addEventListener("input", saveCurrentPage);
  document.getElementById("pageStory").addEventListener("input", saveCurrentPage);

  // ADD PAGE

  document.getElementById("addPage").addEventListener("click", function () {

    saveCurrentPage();

    pages.push({
      title: "A New Memory",
      story: "",
      photos: []
    });

    currentPage = pages.length - 1;
    renderPage();

  });

  // PREVIOUS PAGE

  document.getElementById("previousPage").addEventListener("click", function () {

    saveCurrentPage();

    if (currentPage > 0) {
      currentPage--;
      renderPage();
    } else {
      showMessage("You are already on the first page ♡");
    }

  });

  // NEXT PAGE

  document.getElementById("nextPage").addEventListener("click", function () {

    saveCurrentPage();

    if (currentPage < pages.length - 1) {
      currentPage++;
      renderPage();
    } else {
      showMessage("This is the last page. Add another page to continue ♡");
    }

  });

  // DESIGN OPTIONS

  document.getElementById("changeDesign").addEventListener("click", function () {

    document.getElementById("designOptions").classList.toggle("hidden");

  });

  document.querySelectorAll("[data-design]").forEach(function (button) {

    button.addEventListener("click", function () {

      currentDesign = button.dataset.design;
      renderPage();

      document.getElementById("designOptions").classList.add("hidden");

    });

  });

  // SAVE

  document.getElementById("saveScrapbook").addEventListener("click", function () {

    saveCurrentPage();

    const bookData = {
      title: "My First Year",
      design: currentDesign,
      pages: pages.map(function (page) {
        return {
          title: page.title,
          story: page.story
        };
      })
    };

    localStorage.setItem("nathaFirstYearDraft", JSON.stringify(bookData));

    showMessage("Your scrapbook text and page settings have been saved on this device ♡");

  });

  // SERVICE WORKER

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

// MESSAGE

function showMessage(message) {
  alert(message);
}
