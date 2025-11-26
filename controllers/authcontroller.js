const jwt = require('jsonwebtoken');

const loginUser = (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password required' });
        }

        // here we are comparing it with ENV test user
        if (email !== process.env.TEST_USER_EMAIL || password !== process.env.TEST_USER_PASSWORD) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Generating JWT token
        const token = jwt.sign(
            { email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ success: true, token });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

module.exports = { loginUser };
