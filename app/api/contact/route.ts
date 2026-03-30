// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company, service, budget, message, heard } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== 'false',
      },
    })

    await transporter.sendMail({
      from: `"BQL Contact Form" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL!,
      replyTo: email,
      subject: `New project inquiry from ${name}`,
      html: `
        <div style="font-family: monospace; background: #080810; color: #F0F0FA; padding: 32px; border-radius: 12px; max-width: 600px;">
          <div style="color: #00D9FF; font-size: 12px; letter-spacing: 0.1em; margin-bottom: 24px; text-transform: uppercase;">
            BQL — New Project Inquiry
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            ${[
              ['Name', name],
              ['Email', email],
              ['Company', company || '—'],
              ['Service', service || '—'],
              ['Budget', budget || '—'],
              ['Heard via', heard || '—'],
            ].map(([k, v]) => `
              <tr style="border-bottom: 1px solid #252540;">
                <td style="padding: 10px 0; color: #9090B8; font-size: 12px; width: 120px;">${k}</td>
                <td style="padding: 10px 0; color: #F0F0FA; font-size: 13px;">${v}</td>
              </tr>
            `).join('')}
          </table>
          <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #252540;">
            <div style="color: #9090B8; font-size: 12px; margin-bottom: 8px;">Message</div>
            <div style="color: #F0F0FA; font-size: 14px; line-height: 1.7; white-space: pre-wrap;">${message}</div>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
  }
}
