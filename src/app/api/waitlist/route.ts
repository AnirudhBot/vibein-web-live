import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface WaitlistRequest {
  email: string;
}

export async function POST(request: Request) {
  try {
    const { email } = (await request.json()) as WaitlistRequest;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.MAILGUN_SMTP_HOST;
    const smtpPort = process.env.MAILGUN_SMTP_PORT || "587";
    const smtpUser = process.env.MAILGUN_SMTP_USER;
    const smtpPass = process.env.MAILGUN_SMTP_PASS;
    const fromEmail = process.env.MAILGUN_FROM_EMAIL || "support@yourorganization.com";
    const toEmail = process.env.NOTIFICATION_EMAIL;

    if (!smtpHost || !smtpUser || !smtpPass || !toEmail) {
      console.error("Missing Mailgun configuration");
      return NextResponse.json(
        { error: "Server configuration error. Please try again later." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort, 10),
      secure: false,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `Vibein Waitlist <${fromEmail}>`,
      to: toEmail,
      subject: `New Waitlist Signup: ${email}`,
      html: `
        <!DOCTYPE html>
        <html>
          <body style="font-family: 'Inter', system-ui, sans-serif; padding: 20px; background: #FAF8F2;">
            <div style="max-width: 500px; margin: 0 auto; background: white; border-radius: 16px; padding: 32px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
              <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 24px;">
                <div style="width: 48px; height: 48px; background: linear-gradient(135deg, #F25929 0%, #2E2166 100%); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                    <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
                  </svg>
                </div>
                <h1 style="font-size: 24px; font-weight: 700; color: #1F1F1F; margin: 0;">New Waitlist Signup</h1>
              </div>
              
              <p style="color: #737373; font-size: 16px; margin-bottom: 24px;">
                Someone just joined the Vibein waitlist!
              </p>
              
              <div style="background: #FAF8F2; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                <p style="color: #737373; font-size: 14px; margin: 0 0 8px 0; text-transform: uppercase; letter-spacing: 0.5px;">Email</p>
                <p style="color: #1F1F1F; font-size: 18px; font-weight: 600; margin: 0;">${email}</p>
              </div>
              
              <p style="color: #737373; font-size: 14px;">
                Time: ${new Date().toLocaleString()}
              </p>
            </div>
          </body>
        </html>
      `,
    });

    return NextResponse.json(
      { message: "Successfully joined the waitlist!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Waitlist signup error:", error);
    return NextResponse.json(
      { error: "Failed to join waitlist. Please try again." },
      { status: 500 }
    );
  }
}
