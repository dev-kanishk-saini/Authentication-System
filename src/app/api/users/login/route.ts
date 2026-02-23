import { connectToDatabase } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


connectToDatabase();

export async function POST(request: NextRequest) {

    try {
        const reqBody = await request.json();
        const { email, password } = reqBody;
        console.log("Login request received with email:", reqBody);
        if (!email || !password) {
            console.log("Missing email or password in login request");
            return NextResponse.json({ message: "Please provide all required fields" }, { status: 400 });
        }

        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            console.log("No user found with email:", email);
            return NextResponse.json({ message: "Invalid email or user does not exist" }, { status: 400 });
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            console.log("Invalid password attempt for user:", existingUser.email);
            return NextResponse.json({ message: "Invalid password" }, { status: 400 });
        }

        //create token data

         const tokenData = {
            id : existingUser._id,
            email : existingUser.email,
            username : existingUser.username
         };

         //create token
         const token = jwt.sign(tokenData, process.env.TOKEN_SECRET! , { expiresIn: "1d" });

         const response  = NextResponse.json({message : "Login Successful" , success : true , });
         response.cookies.set("token",token,{httpOnly:true});




        return response;



    } catch (error) {
        return NextResponse.json({ message: "Something went wrong while logging in" }, { status: 500 });
    }
}

   