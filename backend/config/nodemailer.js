import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
    service:'allBlue7329@gmail.com',
    port:587,
    auth:{
         user: process.env.SMTP_USER,
         pass: process.env.SMTP_PASS,
    }
});

export default transporter;