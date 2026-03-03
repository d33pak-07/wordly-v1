let dictionary = {};
let wordsArray = [];

async function loadCSV() {
  try {
    const response = await fetch("dict.csv");
    const data = await response.text();

    const rows = data.split("\n");

    rows.forEach(row => {
      const [word, definition] = row.split(",");

      if (word && definition) {
        const cleanWord = word.trim().toLowerCase();
        dictionary[cleanWord] = definition.trim();
        wordsArray.push(cleanWord);
      }
    });

    setWordOfTheDay();

  } catch (error) {
    console.error("Error loading CSV:", error);
  }
}

function setWordOfTheDay(random = false) {
  if (wordsArray.length === 0) return;

  let word;

  if (random) {
    const randomIndex = Math.floor(Math.random() * wordsArray.length);
    word = wordsArray[randomIndex];
  } else {
    const today = new Date().getDate();
    word = wordsArray[today % wordsArray.length];
  }

  const wordElement = document.getElementById("wodWord");
  const meaningElement = document.getElementById("wodMeaning");

  wordElement.style.opacity = 0;
  meaningElement.style.opacity = 0;

  setTimeout(() => {
    wordElement.textContent = word;
    meaningElement.textContent = dictionary[word];

    wordElement.style.opacity = 1;
    meaningElement.style.opacity = 1;
  }, 200);
}

const refreshBtn = document.getElementById("refreshBtn");

refreshBtn.addEventListener("click", () => {
  setWordOfTheDay(true);
});

function searchWord() {
  const input = document.getElementById("searchInput").value.trim().toLowerCase();
  const resultDiv = document.getElementById("result");

  if (!input) {
    resultDiv.innerHTML = "<p>Please enter a word.</p>";
    return;
  }

  if (dictionary[input]) {
    resultDiv.innerHTML = `
      <h2>${input}</h2>
      <p>${dictionary[input]}</p>
    `;
  } else {
    resultDiv.innerHTML = "<p>Word not found ❌</p>";
  }
}

const searchBtn = document.getElementById("searchBtn");
const overlay = document.getElementById("searchOverlay");

searchBtn.addEventListener("click", () => {
  overlay.style.display = "flex";
  document.getElementById("searchInput").focus();
});

function closeSearch() {
  overlay.style.display = "none";
}

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) {
    closeSearch();
  }
});

const toggleBtn = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "🌙";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "/" && overlay.style.display !== "flex") {
    e.preventDefault();
    overlay.style.display = "flex";
    document.getElementById("searchInput").focus();
  }

  if (e.key === "Escape") {
    closeSearch();
  }

  if (e.key === "Enter" && overlay.style.display === "flex") {
    searchWord();
  }
});

loadCSV();