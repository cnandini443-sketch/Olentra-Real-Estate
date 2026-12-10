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
        return { success: false, message: "Please fill all required fields." };
      }

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.SMTP_USER,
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

      return {
        success: true,
        message: "Your enquiry was sent successfully!",
      };
    } catch (error) {
      console.error("Email error:", error);
      set.status = 500;
      return { success: false, message: "Unable to send enquiry." };
    }
  })
  .listen(Number(process.env.PORT) || 3001);

console.log("Aurelia backend running at http://localhost:3001");