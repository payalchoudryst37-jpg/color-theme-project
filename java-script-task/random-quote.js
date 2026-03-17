const quotes = [
    "The best way to get started is to quit talking and begin doing. – Walt Disney",
    "Don’t let yesterday take up too much of today. – Will Rogers",
    "It’s not whether you get knocked down, it’s whether you get up. – Vince Lombardi",
    "Success is not in what you have, but who you are. – Bo Bennett",
    "Hardships often prepare ordinary people for an extraordinary destiny. – C.S. Lewis",
    "Believe you can and you’re halfway there. – Theodore Roosevelt"
];

const quoteText = document.getElementById('quote');
const newQuoteBtn = document.getElementById('new-quote');
const body = document.body;

const backgrounds = [
    'linear-gradient(to right, #fbc2eb, #a6c1ee)',
    'linear-gradient(to right, #a1c4fd, #c2e9fb)',
    'linear-gradient(to right, #fcd3ad, #ffafbd)',
    'linear-gradient(to right, #84fab0, #8fd3f4)',
    'linear-gradient(to right, #fccb90, #d57eeb)'
];

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.style.opacity = 0; 
    setTimeout(() => {
        quoteText.textContent = quotes[randomIndex];
        quoteText.style.animation = 'fadeIn 0.8s forwards';
    }, 100);

   
    const bgIndex = Math.floor(Math.random() * backgrounds.length);
    body.style.background = backgrounds[bgIndex];
}

newQuoteBtn.addEventListener('click', getRandomQuote);