const { User } = require("../dist/classes/User");
const { Student } = require("../dist/classes/Student"); 
const { Tutor } = require("../dist/classes/Tutor");     
console.log("DEBUG: What is User?", User);
console.log("DEBUG: Does it have create?", typeof User.create);

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const newUser = await User.create(name, email, password, role);
    res.status(201).json(newUser);
  } catch (err) {
    console.error(err); // This will log the specific "Invalid role" error if validation fails
    res.status(500).json({ error: err.message });
  }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // 1. Get the result from the database
        const result = await User.findByEmail(email); 

        // 2. Check if result exists
        if (!result) {
            return res.status(401).json({ error: "Invalid email or password." });
        }

        // 3. Extract the user object from the result
        const user = result.user; // <-- THIS IS THE MISSING PIECE!
        
        // Now your check will work:
        let currentUser;
        if (user.role === "Tutor") { // Ensure this matches the property in your User class
            currentUser = new Tutor(user.user_id, user.name, user.email, "Tutor");
        } else {
            currentUser = new Student(user.user_id, user.name, user.email, "Student");
        }

        res.status(200).json({ message: "Login successful", user: currentUser });
    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ error: "Login server error." });
    }
};

module.exports = { registerUser, loginUser };
