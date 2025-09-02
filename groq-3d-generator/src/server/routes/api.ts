import express from 'express';
import { generateModel } from '../controllers/inferenceController';

const router = express.Router();

router.post('/generate', generateModel);

export default router;