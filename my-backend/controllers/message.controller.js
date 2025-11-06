// controllers/message.controller.js
import Message from '../models/message.model.js';

export const getMessages = async (req, res) => {
  try {
    const chatRoom = req.query.chatRoom;
    const messages = await Message.find({ chatRoom }).sort({ time: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const postMessage = async (req, res) => {
  try {
    const message = new Message({
      chatRoom: req.body.chatRoom,
      from: req.body.from,
      text: req.body.text,
      time: new Date().toISOString(),
      self: req.body.self
    });
    await message.save();
    res.status(201).json(message);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
