let habitCount = 0;

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

function scrollToDashboard() {
  document.getElementById("dashboard").scrollIntoView({ behavior: "smooth" });
}

function addHabit() {
  let input = document.getElementById("habitInput");
  let habitText = input.value.trim();

  if (habitText === "") return;

  let li = document.createElement("li");
  li.innerHTML = `
    ${habitText}
    <button onclick="toggleHabit(this)">✔</button>
  `;

  document.getElementById("habitList").appendChild(li);

  input.value = "";
}

function toggleHabit(btn) {
  let li = btn.parentElement;
  li.classList.toggle("complete");

  if (li.classList.contains("complete")) {
    habitCount++;
  } else {
    habitCount--;
  }

  document.getElementById("habitCount").innerText = habitCount;
  document.getElementById("progressPercent").innerText = (habitCount * 10) + "%";
}
