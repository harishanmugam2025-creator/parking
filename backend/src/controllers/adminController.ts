import { Request, Response } from 'express';

export const getUsers = (req: Request, res: Response) => {
  return res.json([{ id: '1', name: 'John Doe', role: 'driver' }]);
};

export const getBookings = (req: Request, res: Response) => {
  return res.json([]);
};

export const getReports = (req: Request, res: Response) => {
  return res.json({ totalRevenue: 1500, totalUsers: 34 });
};
