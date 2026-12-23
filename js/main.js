/* ONLINE-BUCHUNG: Sobald es ein Buchungssystem gibt, hier den Link eintragen,
   z. B. 'https://...'. Der Button führt dann dorthin und die Terminanfrage verschwindet. */
const BUCHUNG_URL = '';

const WHATSAPP = '4367764260171';
const MAIL = 'ordination@dr-sonnleitner.at';

const form = document.getElementById('termin');
const error = document.getElementById('request-error');

if (BUCHUNG_URL) {
  document.getElementById('booking-link').href = BUCHUNG_URL;
  document.getElementById('booking-title').textContent = 'Termin online buchen';
  document.getElementById('booking-detail').textContent = 'Freie Zeiten ansehen';
  form.hidden = true;
}

/* Zeigt den ersten fehlenden Eintrag an und meldet, ob alles ausgefüllt ist */
function validate() {
  const required = [
    [form.elements.name, 'Bitte tragen Sie noch Ihren Namen ein.'],
    [form.elements.wunschtag, 'Bitte tragen Sie noch Ihren Wunschtag ein.'],
  ];
  required.forEach(([input]) => input.removeAttribute('aria-invalid'));

  const missing = required.find(([input]) => !input.value.trim());
  error.textContent = missing ? missing[1] : '';
  if (!missing) return true;

  missing[0].setAttribute('aria-invalid', 'true');
  missing[0].focus();
  return false;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validate()) return;

  const data = new FormData(form);
  const name = data.get('name').trim();
  const day = data.get('wunschtag').trim();
  const text = [
    'Grüß Gott Herr Dr. Sonnleitner,',
    '',
    'ich hätte gerne einen Termin.',
    `Wunschtag: ${day}, ${data.get('tageszeit')}`,
    '',
    'Vielen Dank und freundliche Grüße',
    name,
  ];

  /* Enter im Textfeld löst den ersten Button aus, also WhatsApp */
  window.location.href = event.submitter?.value === 'mail'
    ? `mailto:${MAIL}?subject=${encodeURIComponent(`Terminanfrage ${name}`)}&body=${encodeURIComponent(text.join('\r\n'))}`
    : `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text.join('\n'))}`;
});
