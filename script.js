const quotes = [
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Success is the sum of small efforts repeated day in and day out.",
        author: "Robert Collier"
    },
    {
        text: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Great things never come from comfort zones.",
        author: "Unknown"
    }
];

let previousIndex = -1;

function generateQuote() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === previousIndex);

    previousIndex = randomIndex;

    document.getElementById("quote").textContent =
        quotes[randomIndex].text;

    document.getElementById("author").textContent =
        "- " + quotes[randomIndex].author;
}

function copyQuote() {
    const quote = document.getElementById("quote").textContent;
    const author = document.getElementById("author").textContent;

    navigator.clipboard.writeText(quote + " " + author)
        .then(() => alert("Quote copied successfully!"))
        .catch(() => alert("Unable to copy. Please try again."));
}

generateQuote();