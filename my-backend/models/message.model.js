// models/message.model.js
import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  chatRoom: { type: String, required: true },
  from: { type: String, required: true },
  text: { type: String, required: true },
  time: { type: String, required: true },
  self: { type: Boolean, required: true }
});

export default mongoose.model('Message', messageSchema);
