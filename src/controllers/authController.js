const knex = require('../config/db'); // You'll need to create a db.js export for knex
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        await knex('users').insert({ username, password: hashedPassword });
        res.status(201).json({ message: 'User created' });
    } catch (err) {
        // Change 500 to 400 for duplicate users
        res.status(400).json({ error: 'User already exists' });
    }
};
exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await knex('users').where({ username }).first();
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ userId: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch (err) {
        res.status(500).json({ error: 'Login failed' });
    }
};