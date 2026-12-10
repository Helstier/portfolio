import { useState } from 'react'
import { Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import SocialLinks from './SocialLinks'

const emptyForm = { name: '', email: '', message: '' }

function validate({ name, email, message }) {
  const errors = {}
  if (name.trim() === '') errors.name = 'Please enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email address.'
  if (message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

export default function Contact({ profile }) {
  const { email, socials } = profile
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: undefined })
    setSent(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // No backend: hand the message to the visitor's email app, addressed to me.
    const subject = encodeURIComponent(`Portfolio message from ${form.name.trim()}`)
    const body = encodeURIComponent(`${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setForm(emptyForm)
    setSent(true)
  }

  const input = 'w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 dark:border-zinc-700 dark:bg-zinc-900'
  const error = 'mt-1 text-sm font-medium text-red-600 dark:text-red-400'

  return (
    <section id="contact" className="scroll-mt-20 bg-zinc-50 px-4 py-20 dark:bg-zinc-900/40">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Contact" title="Let's work together" subtitle="Have a project, an internship opportunity or a question? Send me a message." />
          <p className="mb-4 text-zinc-700 dark:text-zinc-300">
            Email: <a href={`mailto:${email}`} className="font-medium text-brand-700 hover:underline dark:text-brand-300">{email}</a>
          </p>
          <SocialLinks socials={socials} />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <label htmlFor="c-name" className="mb-1 block text-sm font-semibold">Name</label>
            <input id="c-name" name="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} className={input} />
            {errors.name && <p className={error} role="alert">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="c-email" className="mb-1 block text-sm font-semibold">Email</label>
            <input id="c-email" name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} className={input} />
            {errors.email && <p className={error} role="alert">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="c-message" className="mb-1 block text-sm font-semibold">Message</label>
            <textarea id="c-message" name="message" rows={5} value={form.message} onChange={handleChange} aria-invalid={Boolean(errors.message)} className={input} />
            {errors.message && <p className={error} role="alert">{errors.message}</p>}
          </div>
          <button className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700">
            <Send size={16} /> Send message
          </button>
          {sent && (
            <p className="text-sm text-brand-700 dark:text-brand-300" role="status">
              Your email app should open with the message ready to send. If nothing happens, email {email} directly.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
