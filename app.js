// Select Elements
const msg = document.querySelector("#msg");
const charCount = document.querySelector("#charCount");
const wordCount = document.querySelector("#wordCount");
const remaining = document.querySelector("#remaining");
const percentage = document.querySelector("#percentage");
const progress = document.querySelector("#progress");
const progressBar = document.querySelector("#progressBar");
const message = document.querySelector("#message");
const clearBtn = document.querySelector("#clearBtn");

// Character Limit
const maxCharacters = 100;

// Update Counter Function
function updateCounter() {

    const text = msg.value;

    // Count Characters
    const characters = text.length;

    // Count Words
    const words = text.trim() === ""
        ? 0
        : text.trim().split(/\s+/).length;

    // Remaining Characters
    const remainingChars = maxCharacters - characters;

    // Calculate Percentage
    const percent = (characters / maxCharacters) * 100;

    // Update HTML
    charCount.textContent = characters;
    wordCount.textContent = words;
    remaining.textContent = remainingChars;
    percentage.textContent = Math.round(percent) + "%";

    // Update Progress Bar
    progress.style.width = percent + "%";

    progressBar.setAttribute("aria-valuenow", characters);

    // Warning Message
    if (characters >= maxCharacters) {

        message.textContent = "Character limit reached!";

        charCount.style.color = "#e74c3c";
        progress.style.background = "#e74c3c";

    } else if (characters >= 80) {

        message.textContent = "You are getting close to the limit.";

        charCount.style.color = "#e67e22";
        progress.style.background = "#e67e22";

    } else {

        message.textContent = "";

        charCount.style.color = "#667eea";
        progress.style.background =
            "linear-gradient(90deg, #667eea, #764ba2)";
    }

}

// Live Input Event
msg.addEventListener("input", updateCounter);

// Clear Button
clearBtn.addEventListener("click", function () {

    msg.value = "";

    updateCounter();

    msg.focus();

});

// Initial Counter
updateCounter();