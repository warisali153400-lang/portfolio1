function createNote() {
    document.getElementById("textNote").style.display= "block";
    document.getElementById("savebtn").style.display= "inline-block";
    document.getElementById("textNote").value="";
    document.getElementById("message").innerHTML="";
}

function saveNote(){
    let noteContent= document.getElementById("textNote").value;
    if(noteContent.trim() === ""){
        alert("Please enter some task before saving");
        return;
    }

    localStorage.setItem("savednote", noteContent);
    document.getElementById("message").innerHTML= "Note saved successfully";
}