import { Request, Response } from 'express';
import Article from '../models/article';
import User from '../models/user';
import Interaction from '../models/interaction';
import { SummarizationService } from '../services/summarizationService';

const summarizationService = new SummarizationService();

export const createArticle = async (req: Request, res: Response) => {
  try {
    const { title, content, author, summary, tags } = req.body;
    if (!title || !content || !author) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    let finalSummary = summary;
    if (!summary) {
      finalSummary = await summarizationService.summarize(content);
      if (!finalSummary) {
        console.warn('Summarization failed, proceeding without summary');
        finalSummary = 'Summary unavailable';
      }
    }

    const article = new Article({ title, content, author, summary: finalSummary, tags: tags || [] });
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

export const getRecommendations = async (req: Request, res: Response) => {
  try {
    const userId = req.params.user_id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Get articles the user has already interacted with
    const userInteractions = await Interaction.find({ userId }).select('articleId');
    const interactedArticleIds = userInteractions.map((i) => i.articleId);

    // Recommendation logic:
    // 1. Prioritize articles matching user interests
    // 2. Fallback to popular articles (based on interaction count)
    const interestMatches = user.interests.length
      ? await Article.find({
        _id: { $nin: interactedArticleIds }, // Exclude interacted articles
        tags: { $in: user.interests }, // Match user interests
      }).limit(5)
      : [];

    // If fewer than 5 interest-based recommendations, supplement with popular articles
    const remainingSlots = 5 - interestMatches.length;
    let popularArticles = [];
    if (remainingSlots > 0) {
      popularArticles = await Article.aggregate([
        { $match: { _id: { $nin: interactedArticleIds } } },
        {
          $lookup: {
            from: 'interactions',
            localField: '_id',
            foreignField: 'articleId',
            as: 'interactions',
          },
        },
        { $addFields: { interactionCount: { $size: '$interactions' } } },
        { $sort: { interactionCount: -1 } },
        { $limit: remainingSlots },
        { $project: { interactions: 0, interactionCount: 0 } }, // Clean up output
      ]);
    }

    const recommendations = [...interestMatches, ...popularArticles];
    res.json({ recommendations });
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve recommendations' });
  }
};