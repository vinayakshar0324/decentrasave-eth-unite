import { Request, Response } from 'express';
import User from '../models/User';

export async function createUser(req: Request, res: Response) {
  try {
    const { auth0Id, walletAddress } = req.body;
    const user = await User.findOneAndUpdate(
      { auth0Id },
      { walletAddress },
      { upsert: true, new: true }
    );
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while creating/updating the user.' });
  }
}
