import { connectToDatabase } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse} from "next/server";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";


connectToDatabase();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { token , newpassword  } = reqBody;
      

        if (!token) {
            return NextResponse.json({ message: "Token is required" }, { status: 400 });
        }
        
        const user = await User.findOne({ forgotPasswordToken: token });

        if (!user) {
            return NextResponse.json({ error: "Invalid token" }, { status: 400 });
        }

        if (user.forgotPasswordTokenExpiry && user.forgotPasswordTokenExpiry < Date.now()) {
            return NextResponse.json({ error: "Token has expired" }, { status: 400 });
        }
        
      //  user.isVerified = true;

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(newpassword, salt);


                
        user.password = hashedPassword;
        user.forgotPasswordToken = undefined;
        user.forgotPasswordTokenExpiry = undefined;
        await user.save();

        return NextResponse.json({ message: "Password reset successfully", success: true });

    } catch (error: any) {
        return NextResponse.json({error: error.message}, {status: 500});
    }
}