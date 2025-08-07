const db = require('../config/db');

exports.getAllStudents = async (req, res) => {
    try {
        const { teacher_id } = req.query;
        if (!teacher_id) {
            return res.status(400).json({ success: false, message: 'Teacher ID is required' });
        }
        const query = 'SELECT * FROM students WHERE teacher_id = ?';
        const result = await db.query(query, [teacher_id]);
        if (result[0].length > 0) {
            return res.json({ success: true, students: result[0] });
        }
        return res.json({ success: false, message: 'No students found', students: [] });

    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

exports.addStudent = async (req, res) => {
    try {
        const { name, age, address, dept, teacher_id } = req.body;
        if (!name || !age || !address || !dept || !teacher_id) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }
        const query = 'INSERT INTO students (name, age, address, dept, teacher_id) VALUES (?, ?, ?, ? , ?)';
        const result = await db.query(query, [name, age, address, dept, teacher_id]);
        if (result.affectedRows === 0) {
            return res.json({ success: false, message: 'Registration failed' });
        }
        res.json({ success: true, message: 'Registration successful' });
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
}

exports.updateStudent = async (req, res) => {
    try {
        const { id, name, age, address, dept } = req.body;
        if (!id || !name || !age || !address || !dept) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }
        const query = 'UPDATE students SET name = ?, age = ?, address = ?, dept = ? WHERE id = ?';
        const result = await db.query(query, [name, age, address, dept, id]);
        if (result.affectedRows === 0) {
            return res.json({ success: false, message: 'Update failed' });
        }
        res.json({ success: true, message: 'Update successful' });
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
}

exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.body;
        if (!id) {
            return res.status(400).json({ success: false, message: 'Student ID is required' });
        }
        const query = 'DELETE FROM students WHERE id = ?';
        const result = await db.query(query, [id]);
        if (result.affectedRows === 0) {
            return res.json({ success: false, message: 'Delete failed' });
        }
        res.json({ success: true, message: 'Delete successful' });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
}