import { connectToDatabase } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";



connectToDatabase();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { username, email, password } = reqBody;
        if (!username || !email || !password) {
            return NextResponse.json({ message: "Please provide all required fields" }, { status: 400 });
          
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ message: "User with this email already exists" }, { status: 400 });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

       const savedUser = await newUser.save();

       //Send verification email.
     await sendEmail({email, emailType : "VERIFY" , userId : savedUser._id});

        return NextResponse.json({ message: "User created successfully", success :true , user: savedUser  }, { status: 201 });

    } catch (error : any ) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

