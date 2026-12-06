
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const {
    addUser,
    getUserByEmail
} = require('../data/userData');

const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Validate required fields
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            typeof role !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password.trim() ||
            !role.trim()
        ) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }

        // Validate role
        if (!['organizer', 'attendee'].includes(role)) {
            return res.status(400).json({
                message: 'Invalid role'
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters long'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Invalid email'
            });
        }

        // Check duplicate email
        if (getUserByEmail(normalizedEmail)) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = {
            id: require('crypto').randomUUID(),
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role
        };

        addUser(user);

        const { password: _, ...safeUser } = user;

        return res.status(201).json({
            message: 'User registered successfully',
            user: safeUser
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = getUserByEmail(normalizedEmail);

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            message: 'Login successful',
            token
        });

    } catch (error) {
     console.error('Login error:', error);

    return res.status(500).json({
        message: 'Internal server error'
    });
    }
};

module.exports = {
    registerUser,
    loginUser
};
