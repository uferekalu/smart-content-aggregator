import { Request, Response } from 'express';
import Interaction from '../models/interaction';

export const createInteraction = async (req: Request, res: Response) => {
    try {
        const { userId, articleId, interactionType } = req.body;
        if (!userId || !articleId || !interactionType) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const interaction = new Interaction({ userId, articleId, interactionType });
        await interaction.save();
        res.status(201).json(interaction);
    } catch (error) {
        res.status(500).json({ error: 'Failed to record interaction' });
    }
};