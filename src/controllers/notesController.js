export function getAllNotes(req,res){
    //send the notes 
    res.status(200).send("You just fetched the notes");
};

export function createNote(req, res) {
    //create a new note
    res.status(201).send("Note created successfully");
};

export function updateNote(req, res) {
    //create a new note
    res.status(200).send("Note updated successfully");
};

export function deleteNote(req, res) {
    //create a new note
    res.status(201).send("Note deleted successfully");
};

