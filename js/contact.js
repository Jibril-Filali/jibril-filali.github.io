/* ═══════════════════════════════════════════════════════
   PORTFOLIO 4.2 — CONTACT.JS (Formspree handler)
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const form    = document.getElementById('contactForm');
  const msgOk   = document.getElementById('formSuccess');
  const msgErr  = document.getElementById('formError');
  const submitBtn = form ? form.querySelector('.submit-btn') : null;

  if (!form) return;

  // Textes selon la langue de la page (version anglaise dans /en/)
  const t = (fr, en) => (document.documentElement.lang === 'en' ? en : fr);

  function validate(data) {
    const nom     = (data.get('Nom') || '').trim();
    const email   = (data.get('Email') || '').trim();
    const sujet   = (data.get('Sujet') || '').trim();
    const message = (data.get('Message') || '').trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nom.length < 2)       return t('Le nom doit contenir au moins 2 caractères.', 'Your name must be at least 2 characters long.');
    if (!emailRe.test(email)) return t('Adresse email invalide.', 'Invalid email address.');
    if (sujet.length < 3)     return t('Le sujet doit contenir au moins 3 caractères.', 'The subject must be at least 3 characters long.');
    if (message.length < 10)  return t('Le message doit contenir au moins 10 caractères.', 'Your message must be at least 10 characters long.');
    return null;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset messages
    if (msgOk) { msgOk.classList.remove('success'); msgOk.style.display = 'none'; }
    if (msgErr) { msgErr.classList.remove('error');  msgErr.style.display = 'none'; }

    const validationError = validate(new FormData(form));
    if (validationError) {
      if (msgErr) {
        msgErr.textContent = '⚠ ' + validationError;
        msgErr.classList.add('error');
        msgErr.style.display = 'block';
        msgErr.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = t('[ Envoi en cours... ]', '[ Sending... ]');
    }

    try {
      const data     = new FormData(form);
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.reset();
        if (msgOk) {
          msgOk.textContent = t('✅ Message envoyé ! Je vous réponds sous 24h.', '✅ Message sent! I will reply within 24 hours.');
          msgOk.classList.add('success');
          msgOk.style.display = 'block';
          msgOk.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      } else {
        throw new Error('Server error');
      }
    } catch {
      if (msgErr) {
        msgErr.textContent = t('❌ Une erreur est survenue. Réessayez ou contactez-moi directement.', '❌ Something went wrong. Please try again or email me directly.');
        msgErr.classList.add('error');
        msgErr.style.display = 'block';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = t('[ Envoyer le message ]', '[ Send message ]');
      }
    }
  });
});
