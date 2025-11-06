import Faq from '../models/faq.model.js';

export const getFaqs = async (req, res) => {
  const faqs = await Faq.find();
  res.json(faqs);
};

export const createFaq = async (req, res) => {
  const faq = new Faq(req.body);
  await faq.save();
  res.status(201).json(faq);
};
