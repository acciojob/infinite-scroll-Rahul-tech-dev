//your code here!
const list = document.getElementById("infi-list");

let count = 0;

function addItems(n) {
  for (let i = 0; i < n; i++) {
    count++;
    const li = document.createElement("li");
    li.textContent = `Item ${count}`;
    list.appendChild(li);
  }
}

// 10 items by default
addItems(10);

// When the user reaches the end of the list, add 2 more
list.addEventListener("scroll", () => {
  // the -1 allows for fractional scroll positions on some screens
  if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1) {
    addItems(2);
  }
});
