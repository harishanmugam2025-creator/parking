"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.forgotPassword = exports.adminLogin = exports.login = exports.registerOwner = exports.registerDriver = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = __importDefault(require("../config/db"));
const generateTokens = (user) => {
    const payload = { id: user.id, email: user.email, role: user.role };
    const accessToken = jsonwebtoken_1.default.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
    const refreshToken = jsonwebtoken_1.default.sign(payload, process.env.JWT_REFRESH_SECRET || 'refresh_secret', { expiresIn: '7d' });
    return { accessToken, refreshToken };
};
const registerDriver = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;
        if (!name || !email || !phone || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const existingUser = await db_1.default.user.findFirst({
            where: { OR: [{ email }, { phone }] }
        });
        if (existingUser) {
            return res.status(409).json({ message: 'Email or phone already in use' });
        }
        const passwordHash = await bcryptjs_1.default.hash(password, 10);
        const user = await db_1.default.user.create({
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
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error', error });
    }
};
exports.registerDriver = registerDriver;
const registerOwner = async (req, res) => {
    try {
        const { name, email, phone, password, businessName, parkingAddress } = req.body;
        // In a real app, you would also handle file uploads (ID proof, parking proof) here
        // e.g., using multer and saving file URLs to the OwnerDocument table
        if (!name || !email || !phone || !password || !businessName || !parkingAddress) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        const existingUser = await db_1.default.user.findFirst({
            where: { OR: [{ email }, { phone }] }
        });
        if (existingUser) {
            return res.status(409).json({ message: 'Email or phone already in use' });
        }
        const passwordHash = await bcryptjs_1.default.hash(password, 10);
        const user = await db_1.default.user.create({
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
        await db_1.default.ownerDocument.create({
            data: { ownerId: user.id, documentType: 'ID_PROOF', documentUrl: 'dummy_url' }
        });
        await db_1.default.parkingSpace.create({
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
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error', error });
    }
};
exports.registerOwner = registerOwner;
const login = async (req, res) => {
    try {
        const { email, phone, password } = req.body;
        if ((!email && !phone) || !password) {
            return res.status(400).json({ message: 'Email/phone and password are required' });
        }
        const user = await db_1.default.user.findFirst({
            where: { OR: [{ email: email || '' }, { phone: phone || '' }] }
        });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.passwordHash);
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
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error', error });
    }
};
exports.login = login;
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }
        const user = await db_1.default.user.findUnique({ where: { email } });
        if (!user || user.role !== 'ADMIN') {
            return res.status(401).json({ message: 'Invalid admin credentials' });
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid admin credentials' });
        }
        const tokens = generateTokens(user);
        return res.json({ ...tokens, userRole: user.role });
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error', error });
    }
};
exports.adminLogin = adminLogin;
const forgotPassword = async (req, res) => {
    const { email } = req.body;
    // Send OTP or reset link via email service
    return res.json({ message: `Password reset instructions sent to ${email}` });
};
exports.forgotPassword = forgotPassword;
