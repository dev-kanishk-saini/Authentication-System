import { connectToDatabase } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse} from "next/server";
import User from "@/models/userModel";


connectToDatabase();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { token } = reqBody;

        if (!token) {
            return NextResponse.json({ message: "Token is required" }, { status: 400 });
        }
        
        const user = await User.findOne({ verifyToken: token });

        if (!user) {
            return NextResponse.json({ error: "Invalid token" }, { status: 400 });
        }

        if (user.verifyTokenExpiry && user.verifyTokenExpiry < Date.now()) {
            return NextResponse.json({ error: "Token has expired" }, { status: 400 });
        }

        user.isVerified = true;
        user.verifyToken = undefined;
        user.verifyTokenExpiry = undefined;
        await user.save();

        return NextResponse.json({ message: "Email verified successfully", success: true });

    } catch (error: any) {
        return NextResponse.json({error: error.message}, {status: 500});
    }
}