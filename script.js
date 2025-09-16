// Welcome message when page loads
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header");
  const msg = document.createElement("p");
  msg.textContent = "✨ Welcome! Click a game card below to start playing offline!";
  msg.style.fontSize = "1.1rem";
  msg.style.color = "#333";
  msg.style.marginTop = "10px";
  header.appendChild(msg);
});

// Add click animation to game cards
const cards = document.querySelectorAll(".game-card");
cards.forEach(card => {
  card.addEventListener("click", (e) => {
    card.style.transform = "scale(0.95)";
    setTimeout(() => {
      card.style.transform = "scale(1)";
    }, 150);
  });
});

// Optional: Search games by name
const searchBox = document.createElement("input");
searchBox.type = "text";
searchBox.placeholder = "🔍 Search games...";
searchBox.style.padding = "10px";
searchBox.style.margin = "20px auto";
searchBox.style.width = "60%";
searchBox.style.fontSize = "1rem";
searchBox.style.border = "2px solid #007BFF";
searchBox.style.borderRadius = "5px";
searchBox.style.display = "block";

document.body.insertBefore(searchBox, document.querySelector(".game-list"));

searchBox.addEventListener("input", () => {
  const term = searchBox.value.toLowerCase();
  cards.forEach(card => {
    if (card.textContent.toLowerCase().includes(term)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
