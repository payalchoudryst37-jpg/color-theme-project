const quotes = [
  "Believe in yourself.",
  "Stay positive, work hard, make it happen.",
  "Don't watch the clock; do what it does. Keep going.",
  "The best time to start was yesterday. The next best time is now.",
  "Dream it. Wish it. Do it.",
  "Success is not for the lazy.",
  "Push yourself, because no one else is going to do it for you."
];

const quoteEl = document.getElementById("quote");
const btn = document.getElementById("newQuoteBtn");

btn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteEl.textContent = quotes[randomIndex];
});




