const form = document.getElementById('bookingForm');
const submitBtn = document.getElementById('bookingSubmit');
let isSubmitting = false;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Защита от повторной отправки
  if (isSubmitting) return;
  isSubmitting = true;

  // Honeypot protection: если поле заполнено — это бот, отменяем
  const website = form.elements['website'];
  if (website && website.value.trim() !== '') {
    isSubmitting = false;
    return;
  }

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  // TODO: Здесь будет интеграция с Telegram ботом
  // Отправка данных: data.name, data.phone, data.service, data.comment

  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Заявка отправлена';
  submitBtn.style.background = 'var(--accent)';
  submitBtn.style.borderColor = 'var(--accent)';
  submitBtn.disabled = true;

  setTimeout(() => {
    submitBtn.textContent = originalText;
    submitBtn.style.background = '';
    submitBtn.style.borderColor = '';
    submitBtn.disabled = false;
    isSubmitting = false;
    form.reset();
    alert('Спасибо! Мы перезвоним в течение 10 минут.');
  }, 1200);
});
