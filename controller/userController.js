import User from "../model/usermodel.js";
import { hashPassword, comparePassword } from "../utills/hash.js";
import { generateToken } from "../utills/token.js";


//New account

export const register = async (req, res) => {
    try {
        const { fullName, address, email, phone, password } = req.body;

        // Validate required fields
        if (!fullName || !address || !email || !phone || !password) {
            return res
                .status(400)
                .json({ success: false, message: "Please fill all required fields" });
        }

        // Check if user already exists
        const existing = await User.findOne({ email });
        if (existing) {
            return res
                .status(409)
                .json({ success: false, message: "User already exists" });
        }

        // Hash password
        const hashed = await hashPassword(password);

        // Create new user
        const newUser = await User.create({
            fullName,
            address,
            phone,
            email,
            password: hashed,
        });

        res.status(200).json({
            success: true,
            message: "User created successfully",
            data: newUser,
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};


// login as a user

export  const login = async(req, res) => {
    try{
        const {email, password} = req.body;
        if(!email || !password)
            return res.status(400).json({success:false, message:"please fill the required fields"})

        // check if t2121he email and password are existing
        
        const user = await User.findOne({ email});
        if (!user)
            return res.status(401).json({ success: false, message: "user does not exist"});

        const isMatch = await comparePassword(password, user.password);
        if (!isMatch)
         return res
        .staus(401)
        .json({success: false, message: "user does not exist"});

        // generate Token

        const token = generateToken (user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 3 * 60 * 1000,
        });

        


        res
        .status(200)
        .json({success: true, message: "Login successful"});

       }catch (err) {
        res.status(500).json({success: false, message: err.message})
    }
 };
 
//  Profile or details of a user
export const profile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        if (!user)
            return res 
        .status(404)
        .json({success: false, message: "user not found"});

        res.status(200).json({
            succes: true,
            message: "profile fetched successfully",
            data: user
        });
    } catch (error) {
        res.status(500).json({ succes: false, message: error.message });
    }
};