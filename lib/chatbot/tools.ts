import { tool } from '@langchain/core/tools'
import { z } from 'zod'
import nodemailer from 'nodemailer'

const leadSchema = z.object({
  name: z.string().describe('The name of the lead'),
  email: z.string().describe('The email address of the lead'),
  company: z.string().nullable().optional().describe('The company of the lead'),
  phone: z.string().nullable().optional().describe('The phone number of the lead, including country code'),
  service: z.string().nullable().optional().describe('The service they are interested in'),
  budget: z.string().nullable().optional().describe('Their estimated budget'),
  message: z.string().describe('A summary of their inquiry or interests'),
})

export const captureLead = tool(
  async (input) => {
    try {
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
        from: `"BQL Chatbot Lead" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL!,
        replyTo: input.email,
        subject: `New Lead from Chatbot: ${input.name}`,
        html: `
          <div style="font-family: monospace; background: #080810; color: #F0F0FA; padding: 32px; border-radius: 12px; max-width: 600px;">
            <div style="color: #00D9FF; font-size: 12px; letter-spacing: 0.1em; margin-bottom: 24px; text-transform: uppercase;">
              BQL Chatbot — New Lead Capture
            </div>
            <table style="width: 100%; border-collapse: collapse;">
              ${[
                ['Name', input.name],
                ['Email', input.email],
                ['Phone', input.phone || '—'],
                ['Company', input.company || '—'],
                ['Service', input.service || '—'],
                ['Budget', input.budget || '—'],
              ].map(([k, v]) => `
                <tr style="border-bottom: 1px solid #252540;">
                  <td style="padding: 10px 0; color: #9090B8; font-size: 12px; width: 120px;">${k}</td>
                  <td style="padding: 10px 0; color: #F0F0FA; font-size: 13px;">${v}</td>
                </tr>
              `).join('')}
            </table>
            <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #252540;">
              <div style="color: #9090B8; font-size: 12px; margin-bottom: 8px;">Inquiry Summary</div>
              <div style="color: #F0F0FA; font-size: 14px; line-height: 1.7; white-space: pre-wrap;">${input.message}</div>
            </div>
          </div>
        `,
      })

      return 'Successfully captured lead and sent notification.'
    } catch (error) {
      console.error('Lead capture error:', error)
      return 'Failed to capture lead. Please try again or use the contact form.'
    }
  },
  {
    name: 'capture_lead',
    description: 'Call this tool when a user expresses interest in services and provides their contact info (name, email, etc.). It sends an email to the BQL team.',
    schema: leadSchema,
  }
)
