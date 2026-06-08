// notes.addEEventListener("save", function(e){
//     e.preventDefault();
// })
// function createNote() {
//     document.getElementById("textNote").style.display= "block";
//     document.getElementById("savebtn").style.display= "inline-block";
//     document.getElementById("textNote").value="";
//     document.getElementById("message").innerHTML="";
// }


// function saveNote(){
//     let noteContent= document.getElementById("textNote").value;
//     if(noteContent.trim() === ""){
//         alert("Please enter some task before saving");
//         return;
//     }

//     localStorage.setItem("savednote", noteContent);
//     document.getElementById("message").innerHTML += `

// <div contenteditable="true"
// style="
// border:1px solid black;
// width:300px;
// margin:10px;
// border-radius:5px;
// padding:10px;
// margin-top:10px;
// ">

// ${noteContent}

// </div>

// `;
// }

// const textNote = document.getElementById("textNote");
// const saveBtn = document.getElementById("savebtn");
// const notesContainer = document.getElementById("notesContainer");


// // Save Note
// saveBtn.addEventListener("click", saveNote);


// function saveNote() {

//     let noteContent = textNote.value;

//     if (noteContent.trim() === "") {

//         alert("Please enter a note");

//         return;
//     }

//     let notes =
//         JSON.parse(localStorage.getItem("savedNotes")) || [];

//     notes.push(noteContent);

//     localStorage.setItem(
//         "savedNotes",
//         JSON.stringify(notes)
//     );

//     textNote.value = "";

//     displayNotes();
// }


// // Show Notes
// function displayNotes() {

//     let notes =
//         JSON.parse(localStorage.getItem("savedNotes")) || [];

//     notesContainer.innerHTML = "";

//     notes.forEach((note, index) => {

//         notesContainer.innerHTML += `

//         <div class="note-card">

//             <div
//             contenteditable="true"
//             class="note-text"
//             onblur="updateNote(${index}, this.innerText)">
//                 ${note}
//             </div>

//             <button
//             onclick="deleteNote(${index})"
//             class="delete-btn">
//                 Delete
//             </button>

//         </div>

//         `;
//     });
// }


// // Update Note
// function updateNote(index, newText) {

//     let notes =
//         JSON.parse(localStorage.getItem("savedNotes")) || [];

//     notes[index] = newText;

//     localStorage.setItem(
//         "savedNotes",
//         JSON.stringify(notes)
//     );
// }


// // Delete Note
// function deleteNote(index) {

//     let notes =
//         JSON.parse(localStorage.getItem("savedNotes")) || [];

//     notes.splice(index, 1);

//     localStorage.setItem(
//         "savedNotes",
//         JSON.stringify(notes)
//     );

//     displayNotes();
// }


// // Load Notes on Refresh
// window.onload = function () {

//     displayNotes();

// };











// document.getElementById("text").value = "";

// function savebtn() {
//     let noteContent = document.getElementById("text").value;
//     if (noteContent.trim() === ""){
//         alert("Please enter the task");
//         return;
//     }

//     localStorage.setItem("savednote", noteContent);
//     document.getElementById("notesContainer").value += `
//     <div contenteditable="true"
//     style= "
//     border: 1px solid black;
//     width: 300px;
//     margin: 10px;
//     botder-radius: 5px;
//     padding: 10px;
//     margin-top: 10px;
//     ">
//     ${noteContent}
//     </div>
//     `;

// }











const text = document.getElementById("text");
const notesContainer = document.getElementById("notesContainer");

// Save button click
function savebtn() {

    let noteText = text.value;

    if (noteText.trim() === "") {
        alert("Please enter some text");
        return;
    }

    // old notes get karo
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    // new note add karo
    notes.push(noteText);

    // save again
    localStorage.setItem("notes", JSON.stringify(notes));

    // input clear
    text.value = "";

    // screen update
    displayNotes();
}


// Show notes on page
function displayNotes() {

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {

        notesContainer.innerHTML += `

        <div class="note-card">

            <p contenteditable="true"
            onblur="updateNote(${index}, this.innerText)">${note}</p>

            <button class="delete-btn" onclick="deleteNote(${index})">Delete </button>

        </div>

        `;
    });
}


// Update note (edit)
function updateNote(index, newText) {

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes[index] = newText;

    localStorage.setItem("notes", JSON.stringify(notes));
}


// Delete note
function deleteNote(index) {

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.splice(index, 1);

    localStorage.setItem("notes", JSON.stringify(notes));

    displayNotes();
}


// Load on page start
window.onload = function () {
    displayNotes();
};

