import mongoose, { Schema } from "mongoose";

// This is the model you will be modifying
const noteSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  // add a field to our note schema to relate it to a user
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

const Note = mongoose.model("Note", noteSchema);

export default Note;
