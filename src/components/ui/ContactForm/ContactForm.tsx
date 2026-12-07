import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { contactTexts } from '@/data/personal';
import { ContactFormData, FormStatus } from '@/types';
import styles from './ContactForm.module.scss';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: contactTexts.subjects[0],
    message: '',
    honeypot: '',
  });

  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot spam check - silent rejection
    if (formData.honeypot) {
      setStatus('success');
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      setErrorMessage('Veuillez renseigner votre nom complet.');
      setStatus('error');
      return;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Veuillez renseigner une adresse e-mail valide.');
      setStatus('error');
      return;
    }

    if (!trimmedMessage) {
      setErrorMessage('Veuillez rédiger votre message avant l\'envoi.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    // Web3Forms API Integration
    // Access key can be configured via environment variable VITE_WEB3FORMS_KEY
    const apiKey =
      import.meta.env.VITE_WEB3FORMS_KEY?.trim() || 'PLACEHOLDER_KEY_WAITING_CONFIGURATION';

    if (apiKey === 'PLACEHOLDER_KEY_WAITING_CONFIGURATION') {
      // If no live key is set yet, provide clear informative status
      // instead of silent fake success
      setTimeout(() => {
        setStatus('error');
        setErrorMessage(
          'Service de réception en cours de configuration. En attendant l\'activation de la clé Web3Forms, vous pouvez me contacter directement via WhatsApp ou par e-mail.'
        );
      }, 400);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: apiKey,
          name: trimmedName,
          email: trimmedEmail,
          subject: `[Portfolio M.TOURE] ${formData.subject} - De ${trimmedName}`,
          message: trimmedMessage,
          from_name: trimmedName,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          subject: contactTexts.subjects[0],
          message: '',
          honeypot: '',
        });
      } else {
        setStatus('error');
        setErrorMessage(
          result.message ||
            'Une erreur est survenue lors de la transmission. Veuillez réessayer ou utiliser WhatsApp / e-mail.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Impossible d\'établir la connexion avec le serveur d\'envoi. Vérifiez votre connexion internet.'
      );
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {/* Invisible Honeypot Anti-Spam */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="botcheck">Ne pas remplir si humain</label>
        <input
          type="text"
          id="botcheck"
          name="honeypot"
          value={formData.honeypot}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={styles.fieldsGrid}>
        {/* Name Field */}
        <div className={styles.fieldGroup}>
          <label htmlFor="name" className={styles.label}>
            Votre nom complet <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="Ex : Dr. Barry Alpha"
            value={formData.name}
            onChange={handleChange}
            className={styles.input}
            disabled={status === 'submitting'}
          />
        </div>

        {/* Email Field */}
        <div className={styles.fieldGroup}>
          <label htmlFor="email" className={styles.label}>
            Adresse e-mail professionnelle <span className={styles.required}>*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="nom@entreprise.com"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            disabled={status === 'submitting'}
          />
        </div>
      </div>

      {/* Subject Field */}
      <div className={styles.fieldGroup}>
        <label htmlFor="subject" className={styles.label}>
          Objet de la prise de contact <span className={styles.required}>*</span>
        </label>
        <select
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={styles.select}
          disabled={status === 'submitting'}
        >
          {contactTexts.subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Message Field */}
      <div className={styles.fieldGroup}>
        <label htmlFor="message" className={styles.label}>
          Votre message <span className={styles.required}>*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Détaillez votre projet, proposition de collaboration ou opportunité..."
          value={formData.message}
          onChange={handleChange}
          className={styles.textarea}
          disabled={status === 'submitting'}
        />
      </div>

      {/* Success Notification Box (right above submit button for immediate visibility) */}
      {status === 'success' && (
        <div className={styles.successBanner} role="alert">
          <CheckCircle2 size={24} className={styles.successIcon} />
          <div className={styles.successText}>
            <h4>Message envoyé avec succès</h4>
            <p>
              Merci pour votre intérêt. J'ai bien reçu votre message et reviendrai vers vous dès que possible.
            </p>
          </div>
        </div>
      )}

      {/* Error Notification Box (right above submit button for immediate visibility) */}
      {status === 'error' && (
        <div className={styles.errorBanner} role="alert">
          <AlertCircle size={24} className={styles.errorIcon} />
          <div className={styles.errorText}>
            <h4>Erreur d'envoi</h4>
            <p>{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Submit Action */}
      <button
        type="submit"
        className={styles.submitBtn}
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={18} className={styles.spinner} />
            <span>Transmission en cours...</span>
          </>
        ) : (
          <>
            <span>Envoyer le message</span>
            <Send size={16} />
          </>
        )}
      </button>
    </form>
  );
};
