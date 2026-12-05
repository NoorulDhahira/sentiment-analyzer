// 1. Get the parts of the page we need
const textInput = document.getElementById("text-input");
const analyzeBtn = document.getElementById("analyze-btn");
const result = document.getElementById("result");

// 2. Word lists (you can add more words)
const positiveWords = ["good", "great", "excellent", "amazing", "love", "happy", "nice", "best", "awesome", "fast", "helpful", "wonderful"];
const negativeWords = ["bad", "poor", "terrible", "awful", "hate", "sad", "worst", "slow", "boring", "rude", "dirty", "disappointing"];

// 3. Count how many words match a list
function countMatches(words, list) {
  let count = 0;
  for (let i = 0; i < words.length; i++) {
    if (list.includes(words[i])) {
      count++;
    }
  }
  return count;
}

// 4. Analyze the text
function analyze() {
  const text = textInput.value.trim();
  if (text === "") {
    result.className = "neutral";
    result.textContent = "Please type something first.";
    return;
  }

  // lowercase, remove punctuation, split into words
  const words = text.toLowerCase().replace(/[^a-z ]/g, "").split(" ");

  const positiveCount = countMatches(words, positiveWords);
  const negativeCount = countMatches(words, negativeWords);

  let label = "Neutral";
  let style = "neutral";

  if (positiveCount > negativeCount) {
    label = "Positive";
    style = "positive";
  } else if (negativeCount > positiveCount) {
    label = "Negative";
    style = "negative";
  }

  result.className = style;
  result.textContent = label + " (positive words: " + positiveCount + ", negative words: " + negativeCount + ")";
}

// 5. Run when the button is clicked
analyzeBtn.addEventListener("click", analyze);