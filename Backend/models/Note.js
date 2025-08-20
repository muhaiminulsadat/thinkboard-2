import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    // Add more fields as needed
  },
  {timestamps: true}
);

const Note = mongoose.model("Note", noteSchema);

export default Note;
