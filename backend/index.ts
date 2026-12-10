import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

const app = new Elysia()
  .use(cors())
  .get("/", () => "Aurelia Backend is Running!")

  .post("/contact", async ({ body, set }) => {
    try {
      const { name, email, phone, date, message } = body as {
        name: string;
        email: string;
        phone: string;
        date: string;
        message: string;
      };

      if (!name || !email || !phone || !message) {
        set.status = 400;
        return {
          success: false,
          message: "Please fill all required fields.",
        };
      }

      const smtpUser = process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;

      if (!smtpUser || !smtpPass) {
        console.error("SMTP credentials are missing.");
        set.status = 500;
        return {
          success: false,
          message: "Email configuration is missing.",
        };
      }

     const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
});

      await transporter.verify();
      console.log("Gmail SMTP connection verified.");

      await transporter.sendMail({
       from: "Aurelia Residences <chennaramnandini@gmail.com>",
        to: process.env.CONTACT_TO_EMAIL,
        replyTo: email,
        subject: "New Aurelia Residence Enquiry",
        text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Preferred Date: ${date || "Not specified"}
Message: ${message}
        `,
      });

      console.log("Enquiry email sent successfully.");

      return {
        success: true,
        message: "Your enquiry was sent successfully!",
      };
    } catch (error) {
      console.error("Email error:", error);
      set.status = 500;

      return {
        success: false,
        message: "Unable to send enquiry. Please try again.",
      };
    }
  })
  .listen(Number(process.env.PORT) || 3001);

console.log("Aurelia backend is running.");