import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// ── email HTML template ────────────────────────────────────────────────────
function buildOrderEmail(data: {
  fname: string
  lname: string
  email: string
  phone: string
  cakeType: string
  date: string
  message: string
}) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Order Confirmation | Take It Easy</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #0d0a0b; font-family: 'Inter', sans-serif; }
  </style>
</head>
<body style="background:#0d0a0b; padding:40px 20px; font-family:'Inter',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:620px; margin:0 auto;">

    <!-- header -->
    <tr>
      <td style="background:linear-gradient(135deg,#1a0a10 0%,#2d0f1a 100%); border-radius:24px 24px 0 0; padding:48px 48px 40px; text-align:center; position:relative;">
        <div style="display:inline-block; background:rgba(244,165,176,0.12); border:1px solid rgba(244,165,176,0.25); border-radius:100px; padding:6px 20px; margin-bottom:20px;">
          <span style="font-size:11px; letter-spacing:0.35em; text-transform:uppercase; color:rgba(244,165,176,0.9); font-family:'Inter',sans-serif; font-weight:500;">Order Received</span>
        </div>
        <div style="font-size:56px; margin-bottom:16px;">🎂</div>
        <h1 style="font-family:'Playfair Display',Georgia,serif; font-size:36px; font-weight:700; color:#fdf6f0; line-height:1.1; margin-bottom:6px;">Take It Easy</h1>
        <p style="font-size:13px; letter-spacing:0.25em; text-transform:uppercase; color:rgba(253,246,240,0.4); font-weight:300;">Artisan Patisserie</p>
        <div style="width:60px; height:2px; background:linear-gradient(90deg,#f4a5b0,#d4884a,#f0c060); border-radius:2px; margin:28px auto 0;"></div>
      </td>
    </tr>

    <!-- greeting -->
    <tr>
      <td style="background:#120810; padding:40px 48px 0;">
        <h2 style="font-family:'Playfair Display',Georgia,serif; font-size:26px; font-weight:600; color:#fdf6f0; margin-bottom:12px; line-height:1.3;">
          Hello, ${data.fname}! <span style="font-style:italic; color:#f4a5b0;">Your sweet order is in.</span>
        </h2>
        <p style="font-size:15px; color:rgba(253,246,240,0.6); line-height:1.8;">
          We've received your order request and our bakers are already dreaming up something magical for you. We'll confirm the details and send you a quote within <strong style="color:#f0c060;">2 working hours</strong>.<br><br>
          <strong style="color:#f4a5b0;">Please note:</strong> Each cake takes at least 6 hours to prepare. Please plan your pickup or delivery accordingly!
        </p>
      </td>
    </tr>

    <!-- divider -->
    <tr>
      <td style="background:#120810; padding:32px 48px 0;">
        <div style="height:1px; background:linear-gradient(90deg,transparent,rgba(244,165,176,0.2),transparent);"></div>
      </td>
    </tr>

    <!-- order details -->
    <tr>
      <td style="background:#120810; padding:28px 48px 0;">
        <p style="font-size:11px; letter-spacing:0.3em; text-transform:uppercase; color:rgba(253,246,240,0.35); font-weight:500; margin-bottom:20px;">Order Details</p>
        <table width="100%" cellpadding="0" cellspacing="0">
          ${[
            ['Full Name', `${data.fname} ${data.lname}`],
            ['Email', data.email],
            ['Phone', data.phone || 'Not provided'],
            ['Cake Type', data.cakeType],
            ['Event Date', data.date || 'Not provided'],
          ].map(([label, value]) => `
          <tr>
            <td style="padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.04);">
              <span style="font-size:12px; color:rgba(253,246,240,0.4); text-transform:uppercase; letter-spacing:0.1em;">${label}</span>
            </td>
            <td style="padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.04); text-align:right;">
              <span style="font-size:14px; font-weight:500; color:#fdf6f0;">${value}</span>
            </td>
          </tr>`).join('')}
        </table>
      </td>
    </tr>

    <!-- special notes -->
    ${data.message ? `
    <tr>
      <td style="background:#120810; padding:24px 48px 0;">
        <div style="background:rgba(244,165,176,0.06); border:1px solid rgba(244,165,176,0.15); border-radius:16px; padding:20px 24px;">
          <p style="font-size:11px; letter-spacing:0.2em; text-transform:uppercase; color:rgba(244,165,176,0.7); margin-bottom:10px; font-weight:500;">✦ Your Notes</p>
          <p style="font-size:14px; color:rgba(253,246,240,0.7); line-height:1.7; font-style:italic;">"${data.message}"</p>
        </div>
      </td>
    </tr>` : ''}

    <!-- what happens next -->
    <tr>
      <td style="background:#120810; padding:32px 48px 0;">
        <div style="height:1px; background:linear-gradient(90deg,transparent,rgba(244,165,176,0.2),transparent); margin-bottom:28px;"></div>
        <p style="font-size:11px; letter-spacing:0.3em; text-transform:uppercase; color:rgba(253,246,240,0.35); font-weight:500; margin-bottom:20px;">What Happens Next</p>
        <table width="100%" cellpadding="0" cellspacing="0">
          ${[
            ['✦', '2 Hours', 'Our team reviews your request and confirms availability.'],
            ['✦', '24 Hours', 'We send you a detailed quote and design consultation.'],
            ['✦', '48 Hours', 'Design is finalised and baking begins.'],
          ].map(([icon, time, text]) => `
          <tr>
            <td style="padding:12px 0; vertical-align:top; width:28px;">
              <span style="font-size:10px; color:#f4a5b0;">${icon}</span>
            </td>
            <td style="padding:12px 12px 12px 0; vertical-align:top; width:80px;">
              <span style="font-size:12px; font-weight:600; color:#f0c060; white-space:nowrap;">${time}</span>
            </td>
            <td style="padding:12px 0; vertical-align:top;">
              <span style="font-size:13px; color:rgba(253,246,240,0.6); line-height:1.6;">${text}</span>
            </td>
          </tr>`).join('')}
        </table>
      </td>
    </tr>

    <!-- CTA -->
    <tr>
      <td style="background:#120810; padding:36px 48px;">
        <div style="text-align:center;">
          <a href="https://takeiteasycakes.com/menu"
             style="display:inline-block; background:linear-gradient(135deg,#e8647a,#d4884a); color:white; text-decoration:none; border-radius:100px; padding:14px 40px; font-size:13px; font-weight:600; letter-spacing:0.15em; text-transform:uppercase;">
            Browse Our Full Menu ✦
          </a>
        </div>
      </td>
    </tr>

    <!-- footer -->
    <tr>
      <td style="background:linear-gradient(135deg,#0a060a 0%,#0d0a0b 100%); border-radius:0 0 24px 24px; padding:32px 48px; text-align:center; border-top:1px solid rgba(255,255,255,0.04);">
        <p style="font-family:'Playfair Display',Georgia,serif; font-size:20px; color:#fdf6f0; margin-bottom:8px;">Take It Easy</p>
        <p style="font-size:12px; color:rgba(253,246,240,0.3); line-height:1.7; margin-bottom:16px;">
          42 Pâtisserie Lane · Mon–Sat 9am–7pm<br/>
          <a href="mailto:hello@takeiteasycakes.com" style="color:rgba(244,165,176,0.6); text-decoration:none;">hello@takeiteasycakes.com</a>
        </p>
        <p style="font-size:11px; color:rgba(253,246,240,0.2);">
          © ${new Date().getFullYear()} Take It Easy Patisserie. Baked with love.
        </p>
      </td>
    </tr>

  </table>
</body>
</html>
  `.trim()
}

// ── admin notification email ────────────────────────────────────────────────
function buildAdminEmail(data: {
  fname: string; lname: string; email: string
  phone: string; cakeType: string; date: string; message: string
}) {
  return `
<!DOCTYPE html>
<html>
<body style="background:#1a0a10;font-family:'Inter',sans-serif;padding:32px;">
  <div style="max-width:540px;margin:0 auto;background:#0d0a0b;border-radius:16px;padding:32px;border:1px solid rgba(244,165,176,0.2);">
    <h2 style="color:#f4a5b0;font-family:'Playfair Display',serif;margin-bottom:20px;">🎂 New Order | Take It Easy</h2>
    <table width="100%" cellpadding="0" cellspacing="8">
      ${[
        ['Name', `${data.fname} ${data.lname}`],
        ['Email', data.email],
        ['Phone', data.phone || 'Not provided'],
        ['Cake Type', data.cakeType],
        ['Event Date', data.date || 'Not provided'],
        ['Message', data.message || 'Not provided'],
      ].map(([k, v]) => `
        <tr>
          <td style="color:rgba(253,246,240,0.4);font-size:12px;text-transform:uppercase;letter-spacing:0.1em;padding:8px 0;width:100px;">${k}</td>
          <td style="color:#fdf6f0;font-size:14px;padding:8px 0;">${v}</td>
        </tr>`).join('')}
    </table>
  </div>
</body>
</html>`.trim()
}

// ── route handler ──────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { fname, lname, email, phone, cakeType, date, message } = body

    if (!fname || !email || !cakeType) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    // Create transporter using env vars (falls back gracefully in dev)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.ethereal.email',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const emailData = { fname, lname, email, phone, cakeType, date, message }

    // Send confirmation to customer
    await transporter.sendMail({
      from: `"Take It Easy Patisserie" <${process.env.SMTP_FROM || 'hello@takeiteasycakes.com'}>`,
      to: email,
      subject: `🎂 Your order request is in, ${fname}! | Take It Easy`,
      html: buildOrderEmail(emailData),
    })

    // Notify admin
    if (process.env.ADMIN_EMAIL) {
      await transporter.sendMail({
        from: `"Take It Easy Orders" <${process.env.SMTP_FROM || 'orders@takeiteasycakes.com'}>`,
        to: process.env.ADMIN_EMAIL,
        subject: `New Order: ${cakeType} | ${fname} ${lname}`,
        html: buildAdminEmail(emailData),
      })
    }

    return NextResponse.json({ success: true, message: 'Order submitted successfully!' })
  } catch (err) {
    console.error('[order/route] Error:', err)
    return NextResponse.json({ error: 'Failed to send email. Please try again.' }, { status: 500 })
  }
}
