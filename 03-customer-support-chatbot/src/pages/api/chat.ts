import type { NextApiRequest, NextApiResponse } from 'next';
import { askQuestion } from '../../lib/agent';
import { evaluateGroundedness } from '../../lib/evaluator';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { question } = req.body;
    
    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    // 1. Ask the agent
    const { answer, context } = await askQuestion(question);

    // 2. Evaluate the answer
    const evaluation = await evaluateGroundedness(question, context, answer);

    res.status(200).json({ answer, score: evaluation.score, reasoning: evaluation.reasoning });
  } catch (error: any) {
    console.error("API Error:", error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
