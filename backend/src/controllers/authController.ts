// src/controllers/authController.ts
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import prisma from '../config/db';

const generateTokens = (user: any) => {
  const payload = { id: user.id, email: user.email, role: user.role };
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET || 'refresh_secret', { expiresIn: '7d' });
  return { accessToken, refreshToken };
};

export const registerDriver = async (req: Request, res: Response): Promise<any> => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { phone }] }
    });

    if (existingUser) {
      return res.status(409).json({ message: 'Email or phone already in use' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        passwordHash,
        role: 'DRIVER',
        accountStatus: 'ACTIVE'
      }
    });

    const tokens = generateTokens(user);
    return res.status(201).json({ ...tokens, userRole: user.role });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error', error });
  }
};

export const registerOwner = async (req: Request, res: Response): Promise<any> => {
  try {
    const { name, email, phone, password, businessName, parkingAddress } = req.body;
    // In a real app, you would also handle file uploads (ID proof, parking proof) here
    // e.g., using multer and saving file URLs to the OwnerDocument table

    if (!name || !email || !phone || !password || !businessName || !parkingAddress) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { phone }] }
    });

    if (existingUser) {
      return res.status(409).json({ message: 'Email or phone already in use' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        passwordHash,
        role: 'OWNER',
        accountStatus: 'PENDING_APPROVAL'
      }
    });

    // Dummy entries for documents and parking space
    await prisma.ownerDocument.create({
      data: { ownerId: user.id, documentType: 'ID_PROOF', documentUrl: 'dummy_url' }
    });
    
    await prisma.parkingSpace.create({
      data: {
        ownerId: user.id,
        name: businessName,
        address: parkingAddress,
        city: 'Unknown',
        latitude: 0,
        longitude: 0,
        totalSlots: 0,
        pricePerHour: 0
      }
    });

    return res.status(201).json({ message: 'Registration submitted. Awaiting admin approval.', userRole: user.role });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error', error });
  }
};

export const login = async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, phone, password } = req.body;
    if ((!email && !phone) || !password) {
      return res.status(400).json({ message: 'Email/phone and password are required' });
    }

    const user = await prisma.user.findFirst({
      where: { OR: [{ email: email || '' }, { phone: phone || '' }] }
    });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (user.role === 'OWNER' && user.accountStatus !== 'ACTIVE') {
      return res.status(403).json({ message: 'Your account is under admin review' });
    }

    if (user.accountStatus === 'BLOCKED') {
      return res.status(403).json({ message: 'Your account has been blocked' });
    }

    const tokens = generateTokens(user);
    return res.json({ ...tokens, userRole: user.role });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error', error });
  }
};

export const adminLogin = async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    
    if (!user || user.role !== 'ADMIN') {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const tokens = generateTokens(user);
    return res.json({ ...tokens, userRole: user.role });
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error', error });
  }
};

export const forgotPassword = async (req: Request, res: Response): Promise<any> => {
  const { email } = req.body;
  // Send OTP or reset link via email service
  return res.json({ message: `Password reset instructions sent to ${email}` });
};
