import mongoose from 'mongoose';

const storySchema = new mongoose.Schema({
  quote: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  role: {
    type: String
  },
  imageUrl: {
    type: String
  }
});

const Story = mongoose.model('Story', storySchema);
export default Story;
