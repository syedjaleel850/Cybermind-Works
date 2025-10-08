import { Router } from 'express';
import Item from '../models/Item.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { title, description, image } = req.body;
    const item = await Item.create({ title, description, image });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: 'Failed to create item' });
  }
});

export default router;


