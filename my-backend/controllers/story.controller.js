import Story from '../models/story.model.js';

export const getStories = async (req, res) => {
  const stories = await Story.find();
  res.json(stories);
};

export const createStory = async (req, res) => {
  const story = new Story(req.body);
  await story.save();
  res.status(201).json(story);
};
