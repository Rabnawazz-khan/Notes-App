function showToast(message, type = "error") {
  let toast = document.getElementById("toast");
  toast.innerText = message;

  if (type === "success") {
    toast.style.background = "#10b981";
  } else {
    toast.style.background = "#ef4444"; 
  }

  toast.className = "show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}

function addNote() {
  let noteText = document.getElementById("noteInput").value.trim();
  if (noteText === "") {
    showToast("⚠️ Please write something!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    <span>${noteText}</span>
    <div>
      <button class="edit-btn" onclick="editNote(this)">✏️ Edit</button>
      <button class="delete-btn" onclick="deleteNote(this)">🗑 Delete</button>
    </div>
  `;

  document.getElementById("noteList").appendChild(li);

  document.getElementById("noteInput").value = "";
  showToast("✅ Note added successfully!", "success");
}

function deleteNote(btn) {
  btn.parentElement.parentElement.remove();
  showToast("🗑 Note deleted!", "success");
}

function editNote(btn) {
  let li = btn.parentElement.parentElement;
  let span = li.querySelector("span");
  let newText = prompt("Edit your note:", span.innerText);

  if (newText !== null && newText.trim() !== "") {
    span.innerText = newText;
    showToast("✏️ Note updated!", "success");
  }
}

function searchNotes() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let notes = document.querySelectorAll("#noteList li");

  notes.forEach(note => {
    let text = note.querySelector("span").innerText.toLowerCase();
    note.style.display = text.includes(input) ? "flex" : "none";
  });
}

function clearAllNotes() {
  let confirmClear = confirm("⚠️ Are you sure you want to delete all notes?");
  if (confirmClear) {
    document.getElementById("noteList").innerHTML = "";
    showToast("🧹 All notes cleared!", "success");
  }
}

function downloadNotes() {
  let notes = document.querySelectorAll("#noteList li span");
  if (notes.length === 0) {
    showToast("⚠️ No notes to download!");
    return;
  }

  let noteTexts = [];
  notes.forEach(note => noteTexts.push(note.innerText));

  let blob = new Blob([noteTexts.join("\n")], { type: "text/plain" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "my_notes.txt";
  link.click();

  showToast("📥 Notes downloaded!", "success");
}


function toggleTheme() {
  let body = document.body;
  let btn = document.getElementById("themeToggle");

  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    btn.innerText = "☀️";
  } else {
    btn.innerText = "🌙";
  }
}
