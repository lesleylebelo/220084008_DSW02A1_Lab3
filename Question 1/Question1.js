//When the "Execute!" button is clicked, the sentence from the text-box is displayed
document.getElementById("Execute").addEventListener("click", function () {

  //This is the first step where the user input is asked. User must enter their choice of words
  let sentence = document.getElementById("sentence").value;

  // Split the sentence into words using spaces
  let Words = sentence.split(" ");

  //Here, the empty strings and special characters are filtered out
  let cleanWords = [];

  for (let i = 0; i < Words.length; i++) {
    let word = Words[i];

    //This code removes special characters from the word so that only letters and numbers can remain
    let cleaned = word.replace(/[^a-zA-Z0-9]/g, "");

    //If there are letters remaining after removing special characters from the word, then they must be added
    if (cleaned.length > 0) {
      cleanWords.push(word); // The code here displays the original word, not he cleaned one
    }
  }

  // Show the word count in the "sent-count" input box
  document.getElementById("sent-count").value = cleanWords.length;

  // Displays words underlined
  let wordsDiv = document.getElementById("words");

  // Clear any previously displayed words first
  wordsDiv.innerHTML = "";

  for (let j = 0; j < cleanWords.length; j++) {
    // Create a <span> for each word
    var span = document.createElement("span");
    span.textContent = cleanWords[j];
    span.className = "word"; // CSS underlines the word

    // Add the span to the words div
    wordsDiv.appendChild(span);
  }

});