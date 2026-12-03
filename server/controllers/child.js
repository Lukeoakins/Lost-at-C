
const Child = require('../models/Child');

async function createChild(req, res) {
    try {
        const { userId } = req.params;

        const data = {
            ...req.body,
            user_id: userId
        };

        const result = await Child.create(data);

        res.status(201).json(result);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

async function createChildPreference(req, res) {
    try {
        const { childId } = req.params;
        const preferences = req.body;

        const result = await Child.createChildPreference(childId, preferences);

        res.status(201).json(result);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

async function updateChildPreference(req, res) {
    try {
        const { childId } = req.params;
        const preferences = req.body;

        const result = await Child.updateChildPreference(childId, preferences);

        res.status(200).json(result);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

module.exports = {createChild, createChildPreference, updateChildPreference
};
