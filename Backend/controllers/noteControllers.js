import mongoose from "mongoose";
import Note from "../models/Note.js";

// =========================== Getting ===========================

const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({createdAt: -1}); // Newest first
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({message: "Error fetching notes"});
  }
};

export const getNoteById = async (req, res) => {
  try {
    const {id} = req.params;
    const notes = await Note.findById(id);
    if (!notes) {
      return res.status(404).json({message: "Note not found"});
    }
    res.status(200).json(notes);
  } catch (error) {
    res.status(500).json({message: "Error fetching note by id"});
  }
};
// =========================== Creating ===========================

const createNote = async (req, res) => {
  try {
    const newNote = new Note(req.body);
    await newNote.save();
    res.status(201).json({
      message: "Note created successfully",
      note: newNote,
    });
  } catch (error) {
    console.error("Error creating note:", error);
    res
      .status(500)
      .json({message: "Error creating note", error: error.message});
  }
};

// =========================== Updating ===========================

const updateNote = async (req, res) => {
  try {
    const {id} = req.params;

    // ✅ validate id before querying
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({message: "Invalid note ID"});
    }

    const updatedNote = await Note.findByIdAndUpdate(id, req.body, {new: true});

    if (!updatedNote) {
      return res.status(404).json({message: "Note not found"});
    }

    res.status(200).json({
      message: "Note updated successfully",
      note: updatedNote,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Error updating note"});
  }
};

// =========================== Deleting ===========================

const deleteNote = async (req, res) => {
  try {
    const {id} = req.params;
    const deletedNote = await Note.findByIdAndDelete(id);
    if (!deletedNote) {
      return res.status(404).json({message: "Note not found"});
    }
    res.status(200).json({message: "Note deleted successfully"});
  } catch (error) {
    res.status(500).json({message: "Error deleting note"});
  }
};

export {getAllNotes, createNote, updateNote, deleteNote};
