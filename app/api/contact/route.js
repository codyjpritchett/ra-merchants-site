import nodemailer from "nodemailer";

// POST /api/contact
export async function POST(request) {
  try {
    const data = await request.json();

    const { name, contact, message } = data;

    if (!name || !contact || !message) {
      return new Response(
        JSON.stringify({ success: false, message: "Missing required fields" }),
        { status: 400 }
      );
    }

    // SMTP configuration from environment variables
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT
      ? parseInt(process.env.SMTP_PORT, 10)
      : undefined;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const recipients = process.env.CONTACT_RECIPIENTS || "info@ramerchants.com";

    if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "SMTP not configured on server",
        }),
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: `${name} <${smtpUser}>`,
      to: recipients,
      subject: `Website Contact: ${name}`,
      text: `Name: ${name}\nContact: ${contact}\n\nMessage:\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Contact:</strong> ${contact}</p><hr/><p>${message.replace(
        /\n/g,
        "<br/>"
      )}</p>`,
    };

    await transporter.sendMail(mailOptions);

    return new Response(
      JSON.stringify({ success: true, message: "Message sent" }),
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return new Response(
      JSON.stringify({ success: false, message: "Server error" }),
      { status: 500 }
    );
  }
}
