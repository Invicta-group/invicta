'use server'

import nodemailer from 'nodemailer'

export interface ContactFormState {
  success: boolean
  message: string
  errors?: {
    name?: string
    email?: string
    phone?: string
    message?: string
  }
}

const serviceLabel: Record<string, string> = {
  nationaal: 'Nationaal transport',
  internationaal: 'Internationaal transport',
  distributie: 'Distributie & logistiek',
  spoed: 'Spoedtransport',
  anders: 'Anders',
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Honeypot check
  const honeypot = formData.get('website')
  if (honeypot) {
    return { success: false, message: 'Spam detected' }
  }

  const name = (formData.get('name') as string ?? '').trim()
  const email = (formData.get('email') as string ?? '').trim()
  const phone = (formData.get('phone') as string ?? '').trim()
  const company = (formData.get('company') as string ?? '').trim()
  const service = (formData.get('service') as string ?? '').trim()
  const message = (formData.get('message') as string ?? '').trim()

  // Validation
  const errors: ContactFormState['errors'] = {}

  if (!name || name.length < 2) {
    errors.name = 'Vul uw naam in (minimaal 2 karakters)'
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Vul een geldig e-mailadres in'
  }

  if (phone && !/^[\d\s\-+()]{6,}$/.test(phone)) {
    errors.phone = 'Vul een geldig telefoonnummer in'
  }

  if (!message || message.length < 10) {
    errors.message = 'Uw bericht moet minimaal 10 karakters bevatten'
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, message: 'Controleer de gemarkeerde velden', errors }
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_FROM, CONTACT_TO } = process.env

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD || !SMTP_FROM || !CONTACT_TO) {
    console.error('Contact form: missing SMTP environment variables')
    return {
      success: false,
      message:
        'Er is iets misgegaan met het verzenden. Probeer het later opnieuw of stuur uw bericht naar info@invicta-group.nl.',
    }
  }

  const port = Number(SMTP_PORT)
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  })

  const subject = `Nieuw contactformulier bericht — ${name}`

  const textLines = [
    `Nieuw bericht via contactformulier invicta-group.nl`,
    ``,
    `Naam:     ${name}`,
    `E-mail:   ${email}`,
    phone ? `Telefoon: ${phone}` : null,
    company ? `Bedrijf:  ${company}` : null,
    service ? `Dienst:   ${serviceLabel[service] ?? service}` : null,
    ``,
    `Bericht:`,
    message,
  ].filter((l): l is string => l !== null)
  const text = textLines.join('\n')

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:auto;color:#0f172a">
      <h2 style="color:#d4a017;margin:0 0 16px">Nieuw bericht via contactformulier</h2>
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:8px 12px 8px 0;color:#64748b;width:120px">Naam</td><td style="padding:8px 0">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:8px 12px 8px 0;color:#64748b">E-mail</td><td style="padding:8px 0"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        ${phone ? `<tr><td style="padding:8px 12px 8px 0;color:#64748b">Telefoon</td><td style="padding:8px 0">${escapeHtml(phone)}</td></tr>` : ''}
        ${company ? `<tr><td style="padding:8px 12px 8px 0;color:#64748b">Bedrijf</td><td style="padding:8px 0">${escapeHtml(company)}</td></tr>` : ''}
        ${service ? `<tr><td style="padding:8px 12px 8px 0;color:#64748b">Dienst</td><td style="padding:8px 0">${escapeHtml(serviceLabel[service] ?? service)}</td></tr>` : ''}
      </table>
      <h3 style="margin:24px 0 8px">Bericht</h3>
      <p style="white-space:pre-wrap;background:#f8fafc;padding:16px;border-radius:8px;border:1px solid #e2e8f0;margin:0">${escapeHtml(message)}</p>
    </div>
  `

  try {
    await transporter.sendMail({
      from: `"Invicta Group website" <${SMTP_FROM}>`,
      to: CONTACT_TO,
      replyTo: email,
      subject,
      text,
      html,
    })

    return {
      success: true,
      message: 'Bedankt voor uw bericht! Wij nemen zo spoedig mogelijk contact met u op.',
    }
  } catch (error) {
    console.error('Contact form email error:', error)
    return {
      success: false,
      message:
        'Er is iets misgegaan met het verzenden. Probeer het later opnieuw of stuur uw bericht naar info@invicta-group.nl.',
    }
  }
}
