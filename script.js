let notes = JSON.parse(localStorage.getItem("notes")) || [];

// LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user && pass) {
        document.getElementById("login-section").style.display = "none";
        document.getElementById("app-section").style.display = "block";
        displayNotes();
    } else {
        alert("Enter login details");
    }
}

// LOGOUT
function logout() {
    location.reload();
}

// ADD NOTE
function addNote() {
    let title = document.getElementById("noteTitle").value;
    let content = document.getElementById("noteContent").value;

    if (!title || !content) {
        alert("Fill all fields");
        return;
    }

    notes.push({ title, content });
    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";

    displayNotes();
}

// DISPLAY NOTES
function displayNotes() {
    let container = document.getElementById("notesContainer");
    container.innerHTML = "";

    if (notes.length === 0) {
        container.innerHTML = "<p>No notes available</p>";
        return;
    }

    notes.forEach((note, index) => {
        let div = document.createElement("div");
        div.classList.add("note");

        div.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>

            <button onclick="editNote(${index})">✏️</button>
            <button onclick="deleteNote(${index})">❌</button>
        `;

        container.appendChild(div);
    });
}

// DELETE
function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}

// EDIT
function editNote(index) {
    let newTitle = prompt("Edit title:", notes[index].title);
    let newContent = prompt("Edit content:", notes[index].content);

    if (newTitle && newContent) {
        notes[index].title = newTitle;
        notes[index].content = newContent;
        localStorage.setItem("notes", JSON.stringify(notes));
        displayNotes();
    }
}

// SEARCH
function searchNotes() {
    let search = document.getElementById("search").value.toLowerCase();
    let notesDiv = document.querySelectorAll(".note");

    notesDiv.forEach(note => {
        note.style.display = note.innerText.toLowerCase().includes(search)
            ? "block"
            : "none";
    });
}