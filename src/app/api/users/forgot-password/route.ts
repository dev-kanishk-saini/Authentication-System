import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connectToDatabase} from "@/dbConfig/dbConfig";
import { sendEmail } from "@/helpers/mailer";

connectToDatabase();


export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    const user = await User.findOne({ email });

    // Important: do NOT reveal if email exists
    if (!user) {
      return NextResponse.json(
        { message: "If the email exists, a reset link has been sent." },
        { status: 200 }
      );
    }

    await sendEmail({
      email,
      emailType: "RESET",
      userId: user._id
    });

    return NextResponse.json(
      { message: "If the email exists, a reset link has been sent." },
      { status: 200 }
    );

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}