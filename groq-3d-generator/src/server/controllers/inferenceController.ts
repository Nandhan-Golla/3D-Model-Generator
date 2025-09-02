import { Request, Response } from 'express';
import { generate3DModel } from '../services/groqClient';

export const inferenceController = {
    generateModel: async (req: Request, res: Response) => {
        try {
            const modelData = req.body;
            const generatedModel = await generate3DModel(modelData);
            res.status(200).json(generatedModel);
        } catch (error) {
            console.error('Error generating model:', error);
            res.status(500).json({ error: 'Failed to generate model' });
        }
    }
};