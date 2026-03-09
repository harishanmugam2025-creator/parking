// src/controllers/parkingController.ts
import { Request, Response } from 'express';

// Placeholder in-memory store for parking spaces
const parkingSpaces: any[] = [];

export const getNearby = (req: Request, res: Response) => {
  // In a real implementation, you'd query based on lat/lng and radius
  const { latitude, longitude, radius } = req.query;
  // For now, return all
  return res.json({ parkingSpaces });
};

export const getById = (req: Request, res: Response) => {
  const { id } = req.params;
  const space = parkingSpaces.find(p => p.id === id);
  if (!space) {
    return res.status(404).json({ message: 'Parking space not found' });
  }
  return res.json(space);
};

export const addParking = (req: Request, res: Response) => {
  const newSpace = { id: Date.now().toString(), ...req.body };
  parkingSpaces.push(newSpace);
  return res.status(201).json(newSpace);
};

export const updateParking = (req: Request, res: Response) => {
  const { id } = req.params;
  const index = parkingSpaces.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Parking space not found' });
  }
  const updated = { ...parkingSpaces[index], ...req.body };
  parkingSpaces[index] = updated;
  return res.json(updated);
};
