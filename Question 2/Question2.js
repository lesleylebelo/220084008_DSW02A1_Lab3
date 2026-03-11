// here we track how many items have been removed
let removeCount = 0;

// here the code create a paragraph to show removed items, and appended directly to body
let removedDisplay = document.createElement("div");
document.body.appendChild(removedDisplay);

// create a paragraph to show the remove count, and appended directly to body
let countDisplay = document.createElement("p");
document.body.appendChild(countDisplay);

// ppdates background colours: white for odd positions, yellow for even
function updateColours() {
  let items = document.getElementById("list").getElementsByTagName("li");
  for (let i = 0; i < items.length; i++) {
    if (i % 2 === 0) {
      items[i].style.backgroundColor = "white";
    } else {
      items[i].style.backgroundColor = "yellow";
    }
  }
}

// add button
document.getElementById("add").addEventListener("click", function () {
  let inputBox = document.getElementById("item");
  let text = inputBox.value.trim();

  if (text !== "") {
    let li = document.createElement("li");
    li.textContent = text;
    document.getElementById("list").appendChild(li);
    updateColours();
  }

  // clear the input
  inputBox.value = "";
});

// remove
document.getElementById("remove").addEventListener("click", function () {
  let inputBox = document.getElementById("item");
  let text = inputBox.value.trim();

  let list = document.getElementById("list");
  let items = list.getElementsByTagName("li");

  for (let i = 0; i < items.length; i++) {
    // case-insensitive match
    if (items[i].textContent.toLowerCase() === text.toLowerCase()) {

      // show the removed item 
      let p = document.createElement("p");
      p.textContent = items[i].textContent;
      p.style.color = "red";
      p.style.fontWeight = "bold";
      removedDisplay.appendChild(p);

      // remove the item from the list
      list.removeChild(items[i]);

      // update the count and show it 
      removeCount = removeCount + 1;
      countDisplay.textContent = "(" + removeCount + ") " + (removeCount === 1 ? "item" : "items") + " removed";
      countDisplay.style.color = "green";
      countDisplay.style.fontWeight = "bold";

      // stop after the first match only
      break;
    }
  }

  updateColours();

  // clear the input
  inputBox.value = "";
});