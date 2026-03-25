import { User } from "../models/user.model.js";

// User Registration (POST)
const registerUser = async (req, res) => {
    try {
        const { username, email, password}  = req.body;       

        // Missing input fields
        if (!username || !email || !password) {
            return res.status(400).json({ message: "Missing input field/s" });
        }

        // User exists already
        const existingEmail = await User.findOne({ email: email.toLowerCase() });
        if (existingEmail) {
            return res.status(400).json({ message: "Email already taken" });
        }
        
        const existingUsername = await User.findOne({ username: username })
        if (existingUsername) {
            return res.status(400).json({ message: "Username already taken" })
        }

        // Create a user after validation
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password_hash: password,
            loggedIn: false,
        })

        return res.status(201).json({ 
            message: "User registered",
            user: {
                id: user._id,
                email: user.email,
                username: user.username,
            }
        });
    } catch(error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

// User Login (POST)
const loginUser = async (req, res) => {
    try {
        // Check if the user exists
        const { email, password } = req.body;
        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(400).json({ message: "Incorrect username or password" });
        }

        // Comparing passwords
        const isMatching = await user.comparePassword(password);
        if (!isMatching) {
            return res.status(400).json({ message: "Incorrect username or password" })
        }

        res.status(200).json({
            message: "User logged in",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });
    } catch(error) {
        res.status(500).json({ message: "Internal server error", error: error.message })
    }
}

// User Logout (POST)
const logoutUser = async (req, res) => {
    try {
        const { email } = req.body;

        // Finding the user in the database
        const user = await User.findOne({ email: email.toLowerCase() });

        if (!user) {
            res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "Logout Successful" });
    } catch(error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
}

export {
    registerUser,
    loginUser,
    logoutUser
}
