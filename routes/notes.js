import { Router } from 'express';
import { Post } from '../models/index.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const posts = await Post.find({}).sort({ createdAt: -1 });
    res.json(posts);
  } catch (e) {
    next(e);
  }
});

router.get('/:id', async (req, res, next) => {
  const { id } = req.params;
  try {
    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({ message: 'Post tidak ditemukan' });
    }

    res.json(post);
  } catch (e) {
    next(e);
  }
});

router.post('/', async (req, res, next) => {
  const { author, title, content } = req.body;

  if (!author || !title || !content) {
    return res.status(400).json({ message: 'Author, title, dan content harus diisi' });
  }

  try {
    const post = await Post.create({ author, title, content });
    res.status(201).json(post);
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', async (req, res, next) => {
  const { id } = req.params;

  try {
    const deletedPost = await Post.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({ message: 'Post tidak ditemukan' });
    }

    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

export default router;