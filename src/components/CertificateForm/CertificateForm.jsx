import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Turnstile } from '@marsidev/react-turnstile';
import './CertificateForm.css';

const CERT_TYPES = [
  'Certificado de seguridad humana bomberil',
  'Certificado de seguridad humana bomberil (eventos masivos)',
];

const INITIAL = {
  tipo:               '',
  establecimiento:    '',
  actividad:          '',
  representante:      '',
  cedula:             '',
  nit:                '',
  direccion:          '',
  ciudad:             '',
  telefonoPrincipal:  '',
  telefonoReferencia: '',
  correo:             '',
  descripcion:        '',
};

export default function CertificateForm() {
  const [fields, setFields]             = useState(INITIAL);
  const [status, setStatus]             = useState('idle');
  const [errors, setErrors]             = useState({});
  const [captchaToken, setCaptchaToken] = useState(null);

  const descPlaceholder = fields.tipo
    ? `Por medio de la presente me dirijo a usted con el fin de solicitarle me sea expedido el ${fields.tipo}.`
    : 'Por medio de la presente me dirijo a usted con el fin de solicitarle me sea expedido el [tipo de certificado].';

  const validate = () => {
    const e = {};
    if (!fields.tipo)                        e.tipo               = 'Seleccione un tipo';
    if (!fields.establecimiento.trim())      e.establecimiento    = 'Requerido';
    if (!fields.actividad.trim())            e.actividad          = 'Requerido';
    if (!fields.representante.trim())        e.representante      = 'Requerido';
    if (!fields.cedula.trim())               e.cedula             = 'Requerido';
    if (!fields.nit.trim())                  e.nit                = 'Requerido';
    if (!fields.direccion.trim())            e.direccion          = 'Requerido';
    if (!fields.ciudad.trim())               e.ciudad             = 'Requerido';
    if (!fields.telefonoPrincipal.trim())    e.telefonoPrincipal  = 'Requerido';
    if (!fields.telefonoReferencia.trim())   e.telefonoReferencia = 'Requerido';
    if (!fields.correo.trim())               e.correo             = 'Requerido';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.correo))
                                             e.correo             = 'Correo inválido';
    if (!fields.descripcion.trim())          e.descripcion        = 'Requerido';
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
      const fecha = new Date().toLocaleDateString('es-CO', {
        day: 'numeric', month: 'long', year: 'numeric',
      });

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          fecha,
          tipo:               fields.tipo,
          establecimiento:    fields.establecimiento,
          actividad:          fields.actividad,
          representante:      fields.representante,
          cedula:             fields.cedula,
          nit:                fields.nit,
          direccion:          fields.direccion,
          ciudad:             fields.ciudad,
          telefonoPrincipal:  fields.telefonoPrincipal,
          telefonoReferencia: fields.telefonoReferencia,
          correo:             fields.correo,
          descripcion:        fields.descripcion,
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
          <p className="cert-form-result__desc" style={{ marginTop: '10px' }}>
            <strong>Paso siguiente:</strong> Para continuar el proceso, envíe los siguientes documentos al correo{' '}
            <a href="mailto:bomberoschiquinquira@hotmail.com?subject=Documentos solicitud de certificado" style={{ color: 'inherit', fontWeight: 600 }}>
              bomberoschiquinquira@hotmail.com
            </a>:
          </p>
          <ul style={{ margin: '8px 0 0 16px', padding: 0, fontSize: '0.9rem', lineHeight: '1.7' }}>
            <li><strong>RUT</strong> (Registro Único Tributario)</li>
            <li><strong>Concepto de Uso de Suelo</strong></li>
          </ul>
        </div>
        <button className="btn btn--outline btn--sm" onClick={() => setStatus('idle')}>Enviar otra solicitud</button>
      </div>
    );
  }

  return (
    <form
      className="cert-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de solicitud de certificado"
    >
      <div className="cert-form__grid">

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

        {/* Nombre del establecimiento */}
        <div className="cert-form__field cert-form__field--full">
          <label htmlFor="cf-establecimiento" className="cert-form__label">Nombre del establecimiento <span aria-hidden="true">*</span></label>
          <input
            id="cf-establecimiento" name="establecimiento" type="text"
            className={`cert-form__input${errors.establecimiento ? ' cert-form__input--error' : ''}`}
            value={fields.establecimiento} onChange={handleChange}
            placeholder="Nombre comercial o razón social"
          />
          {errors.establecimiento && <span className="cert-form__error" role="alert">{errors.establecimiento}</span>}
        </div>

        {/* Actividad económica */}
        <div className="cert-form__field cert-form__field--full">
          <label htmlFor="cf-actividad" className="cert-form__label">Actividad económica <span aria-hidden="true">*</span></label>
          <input
            id="cf-actividad" name="actividad" type="text"
            className={`cert-form__input${errors.actividad ? ' cert-form__input--error' : ''}`}
            value={fields.actividad} onChange={handleChange}
            placeholder="Ej: Restaurante, comercio minorista, evento cultural..."
          />
          {errors.actividad && <span className="cert-form__error" role="alert">{errors.actividad}</span>}
        </div>

        {/* Representante legal */}
        <div className="cert-form__field">
          <label htmlFor="cf-representante" className="cert-form__label">Representante legal o administrador <span aria-hidden="true">*</span></label>
          <input
            id="cf-representante" name="representante" type="text"
            className={`cert-form__input${errors.representante ? ' cert-form__input--error' : ''}`}
            value={fields.representante} onChange={handleChange}
            placeholder="Nombre y apellidos"
            autoComplete="name"
          />
          {errors.representante && <span className="cert-form__error" role="alert">{errors.representante}</span>}
        </div>

        {/* Cédula */}
        <div className="cert-form__field">
          <label htmlFor="cf-cedula" className="cert-form__label">Cédula de ciudadanía <span aria-hidden="true">*</span></label>
          <input
            id="cf-cedula" name="cedula" type="text"
            className={`cert-form__input${errors.cedula ? ' cert-form__input--error' : ''}`}
            value={fields.cedula} onChange={handleChange}
            placeholder="Ej: 1234567890"
            inputMode="numeric"
          />
          {errors.cedula && <span className="cert-form__error" role="alert">{errors.cedula}</span>}
        </div>

        {/* NIT */}
        <div className="cert-form__field">
          <label htmlFor="cf-nit" className="cert-form__label">NIT del establecimiento <span aria-hidden="true">*</span></label>
          <input
            id="cf-nit" name="nit" type="text"
            className={`cert-form__input${errors.nit ? ' cert-form__input--error' : ''}`}
            value={fields.nit} onChange={handleChange}
            placeholder="Ej: 900.123.456-7"
            inputMode="numeric"
          />
          {errors.nit && <span className="cert-form__error" role="alert">{errors.nit}</span>}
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

        {/* Dirección */}
        <div className="cert-form__field">
          <label htmlFor="cf-direccion" className="cert-form__label">Dirección del establecimiento <span aria-hidden="true">*</span></label>
          <input
            id="cf-direccion" name="direccion" type="text"
            className={`cert-form__input${errors.direccion ? ' cert-form__input--error' : ''}`}
            value={fields.direccion} onChange={handleChange}
            placeholder="Ej: Calle 10 # 8-25, Local 3"
          />
          {errors.direccion && <span className="cert-form__error" role="alert">{errors.direccion}</span>}
        </div>

        {/* Ciudad */}
        <div className="cert-form__field">
          <label htmlFor="cf-ciudad" className="cert-form__label">Ciudad <span aria-hidden="true">*</span></label>
          <input
            id="cf-ciudad" name="ciudad" type="text"
            className={`cert-form__input${errors.ciudad ? ' cert-form__input--error' : ''}`}
            value={fields.ciudad} onChange={handleChange}
            placeholder="Ej: Chiquinquirá"
          />
          {errors.ciudad && <span className="cert-form__error" role="alert">{errors.ciudad}</span>}
        </div>

        {/* Teléfono principal */}
        <div className="cert-form__field">
          <label htmlFor="cf-tel-principal" className="cert-form__label">Teléfono principal <span aria-hidden="true">*</span></label>
          <input
            id="cf-tel-principal" name="telefonoPrincipal" type="tel"
            className={`cert-form__input${errors.telefonoPrincipal ? ' cert-form__input--error' : ''}`}
            value={fields.telefonoPrincipal} onChange={handleChange}
            placeholder="Ej: 314 462 4952"
            autoComplete="tel"
          />
          {errors.telefonoPrincipal && <span className="cert-form__error" role="alert">{errors.telefonoPrincipal}</span>}
        </div>

        {/* Teléfono de referencia */}
        <div className="cert-form__field">
          <label htmlFor="cf-tel-referencia" className="cert-form__label">Teléfono de referencia <span aria-hidden="true">*</span></label>
          <input
            id="cf-tel-referencia" name="telefonoReferencia" type="tel"
            className={`cert-form__input${errors.telefonoReferencia ? ' cert-form__input--error' : ''}`}
            value={fields.telefonoReferencia} onChange={handleChange}
            placeholder="Ej: 608 726 6419"
          />
          {errors.telefonoReferencia && <span className="cert-form__error" role="alert">{errors.telefonoReferencia}</span>}
        </div>

        {/* Descripción */}
        <div className="cert-form__field cert-form__field--full">
          <label htmlFor="cf-descripcion" className="cert-form__label">Descripción de la solicitud <span aria-hidden="true">*</span></label>
          <textarea
            id="cf-descripcion" name="descripcion"
            className={`cert-form__input cert-form__textarea${errors.descripcion ? ' cert-form__input--error' : ''}`}
            value={fields.descripcion} onChange={handleChange}
            placeholder={descPlaceholder}
            rows={5}
          />
          {errors.descripcion && <span className="cert-form__error" role="alert">{errors.descripcion}</span>}
        </div>

      </div>

      {status === 'error' && (
        <p className="cert-form__send-error" role="alert">
          Ocurrió un error al enviar.
          {errors._server && <code style={{ fontSize: '0.75rem', display: 'block', marginTop: '4px', wordBreak: 'break-all' }}>{errors._server}</code>}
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
