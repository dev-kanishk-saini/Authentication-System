import nodemailer from 'nodemailer';
import User from '@/models/userModel';
import bcrypt from 'bcryptjs';

export const sendEmail = async({email,emailType , userId}: any) => {
    try {
        const hashedToken = await bcrypt.hash(userId.toString(), 10);

        if(emailType === "VERIFY") {
              await User.findByIdAndUpdate(userId, {
            $set: {
                verifyToken: hashedToken,
                verifyTokenExpiry: Date.now() + 3600000 // 1 hour
            }
        });
        }
        else if(emailType === "RESET") {
              await User.findByIdAndUpdate(userId, {
            $set: {
                forgotPasswordToken: hashedToken,
                forgotPasswordTokenExpiry: Date.now() + 3600000 // 1 hour
            }
        });
        }


       const  transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: process.env.NODEMAILER_USER,
    pass: process.env.NODEMAILER_PASSWORD,
  }
});

  const mailOptions = {
    from: "kanishksaini123@gmail.com",
    to: email,
    subject: emailType === "VERIFY" ? "Verify Your Account" : "Reset Your Password",
    html: `<p>Click the link below to ${emailType === "VERIFY" ? "verify your account" : "reset your password"}:</p>
           <a href="${process.env.DOMAIN}/${emailType === "VERIFY" ? "verifyemail" : "reset-password"}?token=${hashedToken}">Click Here</a>`
  }

  const mailresponse = await transporter.sendMail(mailOptions);
  return mailresponse;

      
    } catch (error: any) {
          throw new Error(error.message);
       // console.log("Error in sendEmail:", error.message);
    }
}