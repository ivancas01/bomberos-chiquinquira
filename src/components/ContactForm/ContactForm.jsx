import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Turnstile } from '@marsidev/react-turnstile';
import './ContactForm.css';

const PQRS_TYPES = ['Petición', 'Queja', 'Reclamo', 'Sugerencia', 'Denuncia'];

const INITIAL = {
  nombre:      '',
  cedula:      '',
  telefono:    '',
  correo:      '',
  tipo:        '',
  asunto:      '',
  descripcion: '',
};

export default function ContactForm() {
  const [fields, setFields]           = useState(INITIAL);
  const [status, setStatus]           = useState('idle');
  const [errors, setErrors]           = useState({});
  const [captchaToken, setCaptchaToken] = useState(null);

  const validate = () => {
    const e = {};
    if (!fields.nombre.trim())      e.nombre      = 'Requerido';
    if (!fields.cedula.trim())      e.cedula      = 'Requerido';
    if (!fields.telefono.trim())    e.telefono    = 'Requerido';
    if (!fields.correo.trim())      e.correo      = 'Requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.correo))
                                    e.correo      = 'Correo inválido';
    if (!fields.tipo)               e.tipo        = 'Seleccione un tipo';
    if (!fields.asunto.trim())      e.asunto      = 'Requerido';
    if (!fields.descripcion.trim()) e.descripcion = 'Requerido';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (import.meta.env.VITE_TURNSTILE_SITE_KEY && !captchaToken)
      errs.captcha = 'Complete la verificación de seguridad';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('sending');
    const templateId = import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID
      || import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        templateId,
        {
          nombre:      fields.nombre,
          cedula:      fields.cedula,
          telefono:    fields.telefono,
          correo:      fields.correo,
          tipo:        fields.tipo,
          asunto:      fields.asunto,
          descripcion: fields.descripcion,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus('success');
      setFields(INITIAL);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setErrors({ _server: err?.text || err?.message || JSON.stringify(err) });
    }
  };

  if (status === 'success') {
    return (
      <div className="contact-form-result contact-form-result--success" role="alert">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
        <div>
          <p className="contact-form-result__title">Solicitud enviada</p>
          <p className="contact-form-result__desc">Hemos recibido su PQRS. Un funcionario se comunicará con usted dentro de los términos legales establecidos.</p>
        </div>
        <button className="btn btn--outline btn--sm" onClick={() => setStatus('idle')}>Enviar otra solicitud</button>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de contacto PQRS"
    >
      <div className="contact-form__grid">
        {/* Nombre */}
        <div className="contact-form__field">
          <label htmlFor="pqrs-nombre" className="contact-form__label">Nombre completo <span aria-hidden="true">*</span></label>
          <input
            id="pqrs-nombre" name="nombre" type="text"
            className={`contact-form__input${errors.nombre ? ' contact-form__input--error' : ''}`}
            value={fields.nombre} onChange={handleChange}
            placeholder="Nombre y apellidos"
            autoComplete="name"
          />
          {errors.nombre && <span className="contact-form__error" role="alert">{errors.nombre}</span>}
        </div>

        {/* Cédula */}
        <div className="contact-form__field">
          <label htmlFor="pqrs-cedula" className="contact-form__label">Número de cédula <span aria-hidden="true">*</span></label>
          <input
            id="pqrs-cedula" name="cedula" type="text"
            className={`contact-form__input${errors.cedula ? ' contact-form__input--error' : ''}`}
            value={fields.cedula} onChange={handleChange}
            placeholder="Ej: 1234567890"
            inputMode="numeric"
          />
          {errors.cedula && <span className="contact-form__error" role="alert">{errors.cedula}</span>}
        </div>

        {/* Teléfono */}
        <div className="contact-form__field">
          <label htmlFor="pqrs-telefono" className="contact-form__label">Teléfono de contacto <span aria-hidden="true">*</span></label>
          <input
            id="pqrs-telefono" name="telefono" type="tel"
            className={`contact-form__input${errors.telefono ? ' contact-form__input--error' : ''}`}
            value={fields.telefono} onChange={handleChange}
            placeholder="Ej: 314 462 4952"
            autoComplete="tel"
          />
          {errors.telefono && <span className="contact-form__error" role="alert">{errors.telefono}</span>}
        </div>

        {/* Correo */}
        <div className="contact-form__field">
          <label htmlFor="pqrs-correo" className="contact-form__label">Correo electrónico <span aria-hidden="true">*</span></label>
          <input
            id="pqrs-correo" name="correo" type="email"
            className={`contact-form__input${errors.correo ? ' contact-form__input--error' : ''}`}
            value={fields.correo} onChange={handleChange}
            placeholder="ejemplo@correo.com"
            autoComplete="email"
          />
          {errors.correo && <span className="contact-form__error" role="alert">{errors.correo}</span>}
        </div>

        {/* Tipo de solicitud */}
        <div className="contact-form__field contact-form__field--full">
          <label htmlFor="pqrs-tipo" className="contact-form__label">Tipo de solicitud <span aria-hidden="true">*</span></label>
          <select
            id="pqrs-tipo" name="tipo"
            className={`contact-form__input contact-form__select${errors.tipo ? ' contact-form__input--error' : ''}`}
            value={fields.tipo} onChange={handleChange}
          >
            <option value="">Seleccione el tipo de solicitud...</option>
            {PQRS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.tipo && <span className="contact-form__error" role="alert">{errors.tipo}</span>}
        </div>

        {/* Asunto */}
        <div className="contact-form__field contact-form__field--full">
          <label htmlFor="pqrs-asunto" className="contact-form__label">Asunto <span aria-hidden="true">*</span></label>
          <input
            id="pqrs-asunto" name="asunto" type="text"
            className={`contact-form__input${errors.asunto ? ' contact-form__input--error' : ''}`}
            value={fields.asunto} onChange={handleChange}
            placeholder="Resumen breve de su solicitud"
          />
          {errors.asunto && <span className="contact-form__error" role="alert">{errors.asunto}</span>}
        </div>

        {/* Descripción */}
        <div className="contact-form__field contact-form__field--full">
          <label htmlFor="pqrs-descripcion" className="contact-form__label">Descripción detallada <span aria-hidden="true">*</span></label>
          <textarea
            id="pqrs-descripcion" name="descripcion"
            className={`contact-form__input contact-form__textarea${errors.descripcion ? ' contact-form__input--error' : ''}`}
            value={fields.descripcion} onChange={handleChange}
            placeholder="Describa detalladamente su solicitud, queja, reclamo o sugerencia..."
            rows={5}
          />
          {errors.descripcion && <span className="contact-form__error" role="alert">{errors.descripcion}</span>}
        </div>
      </div>

      {status === 'error' && (
        <p className="contact-form__send-error" role="alert">
          Ocurrió un error al enviar.
          {errors._server && <code style={{ fontSize: '0.75rem', display: 'block', marginTop: '4px', wordBreak: 'break-all' }}>{errors._server}</code>}
        </p>
      )}

      {import.meta.env.VITE_TURNSTILE_SITE_KEY ? (
        <div className="contact-form__captcha">
          <Turnstile
            siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
            onSuccess={token => { setCaptchaToken(token); setErrors(prev => ({ ...prev, captcha: undefined })); }}
            onExpire={() => setCaptchaToken(null)}
            onError={() => setCaptchaToken(null)}
          />
          {errors.captcha && <span className="contact-form__error" role="alert">{errors.captcha}</span>}
        </div>
      ) : null}

      <div className="contact-form__footer">
        <p className="contact-form__required-note"><span aria-hidden="true">*</span> Campos obligatorios</p>
        <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando...' : 'Enviar PQRS'}
        </button>
      </div>
    </form>
  );
}
