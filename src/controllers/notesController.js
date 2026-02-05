import Note from '../models/Note.js';

export async function getAllNotes(req,res){
    try {
        const notes = await Note.find();
        res.status(200).json(notes);

    } catch (error) {
        console.log("Error in getAllNotes controller",error);
        res.status(500).json({message: "Internal server error"});
        
    }
};

export async function createNote(req, res) {
    try {
        
        res.status(201).send("Note created successfully");
    } catch (error) {
        
    }
};

export async function updateNote(req, res) {
    //create a new note
    res.status(200).send("Note updated successfully");
};

export async function deleteNote(req, res) {
    //create a new note
    res.status(201).send("Note deleted successfully");
};

