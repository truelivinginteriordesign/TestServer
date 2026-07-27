import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const EMPTY_FORM = { full_name: '', email: '', phone: '', subject: '', message: '' }

const FIELDS = [
  { name: 'full_name', label: 'Full name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'subject', label: 'Subject', type: 'text' },
]

function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus(null)
    try {
      const res = await fetch(`${API_URL}/api/submissions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed')
      setStatus({ ok: true, message: 'Submitted! Saved to the database.' })
      setForm(EMPTY_FORM)
    } catch (err) {
      setStatus({ ok: false, message: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md flex flex-col gap-3 bg-slate-800 rounded-lg p-6"
    >
      <h2 className="text-xl font-semibold mb-1">Contact form</h2>

      {FIELDS.map(({ name, label, type }) => (
        <div key={name} className="flex flex-col gap-1 text-left">
          <label htmlFor={name} className="text-sm text-slate-400">
            {label}
          </label>
          <input
            id={name}
            name={name}
            type={type}
            required
            value={form[name]}
            onChange={handleChange}
            className="rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      ))}

      <div className="flex flex-col gap-1 text-left">
        <label htmlFor="message" className="text-sm text-slate-400">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={handleChange}
          className="rounded-md bg-slate-900 border border-slate-700 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 transition-colors font-medium"
      >
        {submitting ? 'Submitting...' : 'Submit'}
      </button>

      {status && (
        <p className={`text-sm ${status.ok ? 'text-emerald-400' : 'text-red-400'}`}>
          {status.message}
        </p>
      )}
    </form>
  )
}

export default ContactForm
