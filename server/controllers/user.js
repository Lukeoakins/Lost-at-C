const bcrypt = require('bcrypt');
const User = require('../models/User');
const jwt = require('jsonwebtoken')


async function register (req,res) {
    try {
        const data = req.body;

        const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT_ROUNDS))

        data["password"] = await bcrypt.hash(data.password, salt);
        console.log(data)
        const result = await User.create(data);

        res.status(201).send(result);

    } catch (err) {
        
        res.status(400).json({ error: err.message });
    }
}

async function login(req, res) {
    const data = req.body;

    if (!data.username || !data.password){
        return res.status(400).json({
            error: 'Username and password are required'
        })
    }
    try {
        const user = await User.getOneByUsername(data.username);
        console.log('User returned:', user);

        if (!user) {
            return res.status(401).json({
                error: 'Invalid username or password'
            });
        }

        const match = await bcrypt.compare(data.password, user.password);
        console.log('Password match:', match);

        if (!match) {
            return res.status(401).json({
                error: 'Invalid username or password'
            });
        }

        if (match) {
            const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" })
            res.status(200).json({
                token,
                success: true,
                message: 'User authenticated successfully',
                user: { id: user.id, username: user.username }
            });
            console.log("user logged in");
        } else {
            throw new Error('User could not be authenticated');
        }
    } catch (err) {
        console.log('Login error:', err);

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
}

async function getUserId(req, res) {
    try {
        const { username } = req.params;

        const user = await User.getOneByUsername(username);
        if (!user) return res.status(404).json({ error: "User not found" });

        res.status(200).json({
            user_id: user.id
        });

    } catch (err) {
        res.status(404).json({ error: err.message });
    }
}


async function createUserPreference(req, res) {
    try {
        const { userId } = req.params;
        const preferences = req.body;

        const result = await User.createUserPreference(userId, preferences);

        res.status(201).json(result);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

async function updateUserPreference(req, res) {
    try {
        const { userId } = req.params;
        const preferences = req.body;

        const result = await User.updateUserPreference(userId, preferences);

        res.status(200).json(result);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}
async function me(req, res) {
    try {
        const user = await User.getOneById(req.user.id);
        res.status(200).json({ user: { id: user.id, username: user.username } });
    } catch (err) {
        res.status(404).json({ error: "User not found" });
    }
}
async function getAllUserPreferences(req, res) {
    try {
        const result = await User.getAllUserPreferences();

        res.status(200).json(result);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


module.exports = {
    register, login,getUserId,createUserPreference,updateUserPreference,me,getAllUserPreferences
} 