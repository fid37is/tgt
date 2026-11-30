import nodemailer from 'nodemailer'
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false })
  const { name, email, phone, topic, when, message, website } = req.body || {}
  if (website) return res.status(200).json({ ok: true }) // honeypot
  const digits = String(phone || '').replace(/\D/g, '')
  if (!name || !/^\S+@\S+\.\S+$/.test(email || '') || digits.length < 7 || digits.length > 15 || !message)
    return res.status(400).json({ ok: false, error: 'Name, valid email, phone number and message are required.' })
  const t = nodemailer.createTransport({ host: 'smtp.zoho.com', port: 465, secure: true,
    auth: { user: process.env.ZOHO_USER, pass: process.env.ZOHO_APP_PASSWORD } })
  try {
    await t.sendMail({ from: `"TG Tours website" <${process.env.ZOHO_USER}>`,
      to: process.env.CONTACT_TO || process.env.ZOHO_USER, replyTo: `${name} <${email}>`,
      subject: `[Website] ${topic || 'Enquiry'} from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\nTopic: ${topic}\nPreferred call time: ${when || '-'}\n\n${message}` })
    res.status(200).json({ ok: true })
  } catch (e) { res.status(500).json({ ok: false, error: 'Could not send. Please try again.' }) }
}