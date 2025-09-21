import express from 'express';
import { createArticle, getArticles, getArticleById, getRecommendations } from '../controllers/articleController';

const router = express.Router();

router.post('/', createArticle);
router.get('/', getArticles);
router.get('/:id', getArticleById);
router.get('/recommendations/:user_id', getRecommendations);

export default router;