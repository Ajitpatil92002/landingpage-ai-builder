import { Router } from 'express';
import { createStream } from '../services/ai.js';

const router = Router();

router.post('/generate', async (req, res) => {
  const { prompt, currentHtml } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    res.status(400).json({ error: 'prompt is required' });
    return;
  }

  try {
    const result = createStream(prompt, currentHtml);
    result.pipeTextStreamToResponse(res);
  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({ error: 'Failed to generate' });
  }
});

export default router;
