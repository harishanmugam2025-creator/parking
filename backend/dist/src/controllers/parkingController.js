"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateParking = exports.addParking = exports.getById = exports.getNearby = void 0;
// Placeholder in-memory store for parking spaces
const parkingSpaces = [];
const getNearby = (req, res) => {
    // In a real implementation, you'd query based on lat/lng and radius
    const { latitude, longitude, radius } = req.query;
    // For now, return all
    return res.json({ parkingSpaces });
};
exports.getNearby = getNearby;
const getById = (req, res) => {
    const { id } = req.params;
    const space = parkingSpaces.find(p => p.id === id);
    if (!space) {
        return res.status(404).json({ message: 'Parking space not found' });
    }
    return res.json(space);
};
exports.getById = getById;
const addParking = (req, res) => {
    const newSpace = { id: Date.now().toString(), ...req.body };
    parkingSpaces.push(newSpace);
    return res.status(201).json(newSpace);
};
exports.addParking = addParking;
const updateParking = (req, res) => {
    const { id } = req.params;
    const index = parkingSpaces.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Parking space not found' });
    }
    const updated = { ...parkingSpaces[index], ...req.body };
    parkingSpaces[index] = updated;
    return res.json(updated);
};
exports.updateParking = updateParking;
