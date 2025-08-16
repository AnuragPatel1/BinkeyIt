import { Resend } from 'resend';
import  "dotenv/config"

if(!process.env.RESEND_API){
    console.log("Provide RESEND_API in side the .env file")
}

const resend = new Resend(process.env.RESEND_API);

const sendEmail = async({sendTo, subject, html}) => {
    try {
        const { data, error } = await resend.emails.send({
            from: 'Blinkeyit <onboarding@resend.dev>',
            to: sendTo,
            subject: subject,
            html: html,
        });

        if(error){
            return console.error("Error by sending email: ", error);
        }
 
        return data;

    } catch (error) {
        console.log("Error in sendEmail part: ", error);
    }
}

export default sendEmail