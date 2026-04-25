// Load article data from JSON file
let articlesData = {};

async function loadArticleData() {
  try {
    const response = await fetch("articles.json");
    if (!response.ok) {
      throw new Error("Failed to load articles data");
    }
    articlesData = await response.json();
  } catch (error) {
    console.error("Error loading articles:", error);
  }
}

// Load and display article content
function loadArticle(articleType) {
  if (!articlesData.articles || !articlesData.articles[articleType]) {
    console.error("Article not found");
    return;
  }

  const article = articlesData.articles[articleType];

  // Update page title
  document.title = `${article.title} - Programming Articles`;

  // Update article header
  const titleElement = document.getElementById("articleTitle");
  const authorElement = document.getElementById("articleAuthor");
  const dateElement = document.getElementById("articleDate");
  const categoryElement = document.getElementById("articleCategory");
  const contentElement = document.getElementById("articleContent");

  if (titleElement) titleElement.textContent = article.title;
  if (authorElement) authorElement.textContent = article.author;
  if (dateElement) dateElement.textContent = article.date;
  if (categoryElement) categoryElement.textContent = article.category;
  if (contentElement) contentElement.innerHTML = article.content;
}

// Load requirements from localStorage
function loadRequirements(articleType) {
  const requirementsInput = document.getElementById("requirementsInput");
  if (!requirementsInput) return;

  // Try to load from localStorage first
  const storedRequirements = localStorage.getItem(
    `requirements_${articleType}`,
  );
  if (storedRequirements) {
    requirementsInput.value = storedRequirements;
  } else if (articlesData.articles && articlesData.articles[articleType]) {
    // Fall back to JSON data
    const requirements =
      articlesData.articles[articleType]["inputed-requirments"];
    if (requirements) {
      requirementsInput.value = requirements;
    }
  }
}

// Save requirements
async function saveRequirements(articleType) {
  const requirementsInput = document.getElementById("requirementsInput");
  const saveMessage = document.getElementById("saveMessage");

  if (!requirementsInput) return;

  const requirements = requirementsInput.value;

  try {
    // Save to localStorage first (always works in browser)
    localStorage.setItem(`requirements_${articleType}`, requirements);

    // Try to send to server for JSON file update
    const response = await fetch("save-requirements", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        articleType: articleType,
        requirements: requirements,
      }),
    });

    if (saveMessage) {
      saveMessage.className = "save-message success";
      saveMessage.textContent = "✓ Requirements saved successfully!";
      setTimeout(() => {
        saveMessage.textContent = "";
        saveMessage.className = "save-message";
      }, 3000);
    }
  } catch (error) {
    console.warn(
      "Could not save to server, but localStorage saved successfully:",
      error,
    );
    if (saveMessage) {
      saveMessage.className = "save-message success";
      saveMessage.textContent =
        "✓ Saved locally in your browser (Note: Refresh will load from server)";
      setTimeout(() => {
        saveMessage.textContent = "";
        saveMessage.className = "save-message";
      }, 4000);
    }
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  loadArticleData();
});
