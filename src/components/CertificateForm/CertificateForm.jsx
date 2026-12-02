import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Turnstile } from '@marsidev/react-turnstile';
import './CertificateForm.css';

const CERT_TYPES = [
  'Concepto técnico de bomberos',
  'Certificado de permiso de funcionamiento',
  'Concepto técnico para eventos',
];

const INITIAL = {
  nombre:       '',
  cedula:       '',
  telefono:     '',
  correo:       '',
  tipo:         '',
  direccion:    '',
  observaciones:'',
};

export default function CertificateForm() {
  const [fields, setFields]       = useState(INITIAL);
  const [status, setStatus]       = useState('idle'); // idle | sending | success | error
  const [errors, setErrors]       = useState({});
  const [captchaToken, setCaptchaToken] = useState(null);
  const formRef                   = useRef(null);

  const validate = () => {
    const e = {};
    if (!fields.nombre.trim())    e.nombre    = 'Requerido';
    if (!fields.cedula.trim())    e.cedula    = 'Requerido';
    if (!fields.telefono.trim())  e.telefono  = 'Requerido';
    if (!fields.correo.trim())    e.correo    = 'Requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.correo))
                                  e.correo    = 'Correo inválido';
    if (!fields.tipo)             e.tipo      = 'Seleccione un tipo';
    if (!fields.direccion.trim()) e.direccion = 'Requerido';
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
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          nombre:        fields.nombre,
          cedula:        fields.cedula,
          telefono:      fields.telefono,
          correo:        fields.correo,
          tipo:          fields.tipo,
          direccion:     fields.direccion,
          observaciones: fields.observaciones || '—',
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
      <div className="cert-form-result cert-form-result--success" role="alert">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
        <div>
          <p className="cert-form-result__title">Solicitud enviada</p>
          <p className="cert-form-result__desc">Hemos recibido su solicitud. Un funcionario se comunicará con usted para confirmar la visita de inspección.</p>
        </div>
        <button className="btn btn--outline btn--sm" onClick={() => setStatus('idle')}>Enviar otra solicitud</button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className="cert-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de solicitud de certificado"
    >
      <div className="cert-form__grid">
        {/* Nombre */}
        <div className="cert-form__field">
          <label htmlFor="cf-nombre" className="cert-form__label">Nombre completo <span aria-hidden="true">*</span></label>
          <input
            id="cf-nombre" name="nombre" type="text"
            className={`cert-form__input${errors.nombre ? ' cert-form__input--error' : ''}`}
            value={fields.nombre} onChange={handleChange}
            placeholder="Nombre y apellidos"
            autoComplete="name"
          />
          {errors.nombre && <span className="cert-form__error" role="alert">{errors.nombre}</span>}
        </div>

        {/* Cédula */}
        <div className="cert-form__field">
          <label htmlFor="cf-cedula" className="cert-form__label">Número de cédula <span aria-hidden="true">*</span></label>
          <input
            id="cf-cedula" name="cedula" type="text"
            className={`cert-form__input${errors.cedula ? ' cert-form__input--error' : ''}`}
            value={fields.cedula} onChange={handleChange}
            placeholder="Ej: 1234567890"
            inputMode="numeric"
          />
          {errors.cedula && <span className="cert-form__error" role="alert">{errors.cedula}</span>}
        </div>

        {/* Teléfono */}
        <div className="cert-form__field">
          <label htmlFor="cf-telefono" className="cert-form__label">Teléfono de contacto <span aria-hidden="true">*</span></label>
          <input
            id="cf-telefono" name="telefono" type="tel"
            className={`cert-form__input${errors.telefono ? ' cert-form__input--error' : ''}`}
            value={fields.telefono} onChange={handleChange}
            placeholder="Ej: 314 462 4952"
            autoComplete="tel"
          />
          {errors.telefono && <span className="cert-form__error" role="alert">{errors.telefono}</span>}
        </div>

        {/* Correo */}
        <div className="cert-form__field">
          <label htmlFor="cf-correo" className="cert-form__label">Correo electrónico <span aria-hidden="true">*</span></label>
          <input
            id="cf-correo" name="correo" type="email"
            className={`cert-form__input${errors.correo ? ' cert-form__input--error' : ''}`}
            value={fields.correo} onChange={handleChange}
            placeholder="ejemplo@correo.com"
            autoComplete="email"
          />
          {errors.correo && <span className="cert-form__error" role="alert">{errors.correo}</span>}
        </div>

        {/* Tipo de certificado */}
        <div className="cert-form__field cert-form__field--full">
          <label htmlFor="cf-tipo" className="cert-form__label">Tipo de certificado <span aria-hidden="true">*</span></label>
          <select
            id="cf-tipo" name="tipo"
            className={`cert-form__input cert-form__select${errors.tipo ? ' cert-form__input--error' : ''}`}
            value={fields.tipo} onChange={handleChange}
          >
            <option value="">Seleccione el tipo de certificado...</option>
            {CERT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.tipo && <span className="cert-form__error" role="alert">{errors.tipo}</span>}
        </div>

        {/* Dirección */}
        <div className="cert-form__field cert-form__field--full">
          <label htmlFor="cf-direccion" className="cert-form__label">Dirección del establecimiento / predio <span aria-hidden="true">*</span></label>
          <input
            id="cf-direccion" name="direccion" type="text"
            className={`cert-form__input${errors.direccion ? ' cert-form__input--error' : ''}`}
            value={fields.direccion} onChange={handleChange}
            placeholder="Ej: Calle 10 # 8 - 25, Local 3, Chiquinquirá"
          />
          {errors.direccion && <span className="cert-form__error" role="alert">{errors.direccion}</span>}
        </div>

        {/* Observaciones */}
        <div className="cert-form__field cert-form__field--full">
          <label htmlFor="cf-obs" className="cert-form__label">Motivo / observaciones adicionales</label>
          <textarea
            id="cf-obs" name="observaciones"
            className="cert-form__input cert-form__textarea"
            value={fields.observaciones} onChange={handleChange}
            placeholder="Describa brevemente el motivo de la solicitud u observaciones relevantes..."
            rows={4}
          />
        </div>
      </div>

      {status === 'error' && (
        <p className="cert-form__send-error" role="alert">
          Ocurrió un error al enviar.
          {errors._server && <code style={{fontSize:'0.75rem', display:'block', marginTop:'4px', wordBreak:'break-all'}}>{errors._server}</code>}
        </p>
      )}

      {import.meta.env.VITE_TURNSTILE_SITE_KEY ? (
        <div className="cert-form__captcha">
          <Turnstile
            siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
            onSuccess={token => { setCaptchaToken(token); setErrors(prev => ({ ...prev, captcha: undefined })); }}
            onExpire={() => setCaptchaToken(null)}
            onError={() => setCaptchaToken(null)}
          />
          {errors.captcha && <span className="cert-form__error" role="alert">{errors.captcha}</span>}
        </div>
      ) : null}

      <div className="cert-form__footer">
        <p className="cert-form__required-note"><span aria-hidden="true">*</span> Campos obligatorios</p>
        <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando...' : 'Enviar solicitud'}
        </button>
      </div>
    </form>
  );
}
