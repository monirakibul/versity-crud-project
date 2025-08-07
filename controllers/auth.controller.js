const db = require('../config/db');

exports.Login = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username and password are required' });
        }
        const query = 'SELECT * FROM teachers WHERE username = ? AND password = ?';
        const [result] = await db.query(query, [username, password]);
        if (result.length > 0) {
            return res.json({ success: true, message: 'Login successful', user: result });
        } else {
            return res.json({ success: false, message: 'Invalid username or password' });
        }
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

exports.Register = async (req, res) => {
    try {
        const { name, email, username, password } = req.body;
        if (!name || !email || !username || !password) {
            return res.json({ success: false, message: 'All fields are required' });
        }
        const query = 'INSERT INTO teachers (name, email, username, password) VALUES (?, ?, ?, ?)';
        const result = await db.query(query, [name, email, username, password]);
        if (result.affectedRows === 0) {
            return res.json({ success: false, message: 'Registration failed' });
        }
        res.json({ success: true, message: 'Registration successful' });
    } catch (error) {
        console.error('Error during registration:', error);
        res.json({ success: false, message: 'Internal server error' });
    }
}