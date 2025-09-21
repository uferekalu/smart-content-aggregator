import { Request, Response } from 'express';
import Article from '../models/article';
import { SummarizationService } from '../services/summarizationService';

const summarizationService = new SummarizationService();

export const createArticle = async (req: Request, res: Response) => {
  try {
    const { title, content, author, summary } = req.body;
    if (!title || !content || !author) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const finalSummary = summary || (await summarizationService.summarize(content));
    const article = new Article({ title, content, author, summary: finalSummary });
    await article.save();
    res.status(201).json(article);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create article' });
  }
};

export const getArticles = async (req: Request, res: Response) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;
    const skip = (page - 1) * limit;

    const articles = await Article.find().skip(skip).limit(limit);
    const total = await Article.countDocuments();

    res.json({ articles, total, page, limit });
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve articles' });
  }
};

export const getArticleById = async (req: Request, res: Response) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json(article);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve article' });
  }
};