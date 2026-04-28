import nodemailer from "nodemailer"

export const sendmail = async (to, otp) => {
    try {
        const transpoter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD
            }
        });

        const mailOption = {
            from: `Personal Project OTP Verification <${process.env.EMAIL}>`,
            to: to,
            subject: "Official OTP for PulesRoom Registration",
            text: `Your onetime login opt: ${otp}`,
            html: `<h1>${`Your onetime login opt: ${otp}`}</h1>`
        };

        const info = await transpoter.sendMail(mailOption);
    } catch (error) {
        throw new Error(error.message);
    }
}