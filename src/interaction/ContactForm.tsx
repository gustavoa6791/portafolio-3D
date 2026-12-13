import { useState } from 'react'
import type { FormEvent } from 'react'

type Fields = { name: string; email: string; message: string }

const EMPTY: Fields = { name: '', email: '', message: '' }

function validate({ name, email, message }: Fields): Partial<Fields> {
  const errors: Partial<Fields> = {}
  if (!name.trim()) errors.name = 'Escribe tu nombre.'
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Escribe un correo válido.'
  if (!message.trim()) errors.message = 'Escribe tu mensaje.'
  return errors
}

// Formulario de contacto (HU-22). No hay servidor: con los datos validos arma
// un `mailto:` y el envio lo hace la app de correo del visitante.
export function ContactForm({ to }: { to: string }) {
  const [fields, setFields] = useState(EMPTY)
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [done, setDone] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    const subject = encodeURIComponent(`Portafolio: mensaje de ${fields.name.trim()}`)
    const body = encodeURIComponent(`${fields.message.trim()}\n\n${fields.name.trim()} <${fields.email.trim()}>`)
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
    setDone(true)
  }

  const field = (key: keyof Fields, label: string, type: 'text' | 'email' | 'textarea') => {
    const props = {
      value: fields[key],
      'aria-invalid': errors[key] !== undefined,
      onChange: (e: { target: { value: string } }) => {
        setFields({ ...fields, [key]: e.target.value })
        setDone(false)
      },
    }
    return (
      <label className="modal-field">
        {label}
        {type === 'textarea' ? <textarea rows={4} {...props} /> : <input type={type} {...props} />}
        {errors[key] && <span className="modal-error">{errors[key]}</span>}
      </label>
    )
  }

  return (
    <form className="modal-form" onSubmit={submit} noValidate>
      {field('name', 'Nombre', 'text')}
      {field('email', 'Tu correo', 'email')}
      {field('message', 'Mensaje', 'textarea')}
      <button type="submit">Enviar</button>
      {done && (
        <p className="modal-done" role="status">
          Mensaje preparado. Revísalo en tu app de correo y envíalo. Si no se abrió, escribe a {to}.
        </p>
      )}
    </form>
  )
}
