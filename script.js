/* ============================================
   NOVA SOUND — JavaScript
   ============================================ */

// ---------- Мобильное меню ----------
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('active');
}

// ---------- Плавающие частицы ----------
function createParticles() {
  const container = document.getElementById('particles');
  const particleCount = 25;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Случайные параметры
    const size = Math.random() * 4 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;
    const opacity = Math.random() * 0.4 + 0.1;
    
    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: ${opacity};
      background: ${Math.random() > 0.5 ? '#ff3366' : '#7c3aed'};
    `;
    
    container.appendChild(particle);
  }
}

// Запускаем частицы при загрузке
createParticles();

// ---------- Проверка URL-параметров (после редиректа с formsubmit.co) ----------
function checkUrlParams() {
  const params = new URLSearchParams(window.location.search);
  
  if (params.has('submitted')) {
    showResponse(
      '🔥 Заявка отправлена! Мы получили твоё демо. Менеджер свяжется с тобой в течение часа.',
      'success'
    );
    document.getElementById('submit').scrollIntoView({ behavior: 'smooth' });
    // Убираем параметр из URL
    window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);
  }
}

// Запускаем проверку при загрузке
checkUrlParams();

// ---------- Обработка формы (fallback если JS перехватывает) ----------
function handleSubmit(event) {
  // formsubmit.co обрабатывает отправку сам, но оставляем для совместимости
  event.preventDefault();
  
  const artistName = document.getElementById('artistName').value.trim();
  const telegram = document.getElementById('telegram').value.trim();
  const genre = document.getElementById('genre').value;
  const about = document.getElementById('about').value.trim();
  
  if (!artistName || !telegram || !genre || !about) {
    showResponse('Заполни все обязательные поля, пожалуйста.', 'error');
    return;
  }
  
  // Если форма не отправилась автоматически — отправляем вручную
  event.target.submit();
}

function showResponse(text, type) {
  const responseDiv = document.getElementById('form-response');
  responseDiv.className = 'form-response ' + type;
  responseDiv.textContent = text;
  responseDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ---------- Плавное появление элементов при скролле ----------
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Применяем ко всем карточкам и секциям
document.querySelectorAll('.step-card, .stat, .submit-form').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ---------- Консоль-приветствие ----------
console.log('%c🎵 NOVA SOUND', 'font-size: 24px; font-weight: 800; color: #ff3366;');
console.log('%cТы открыл консоль? Значит, тебе интересно, как работает сайт. Хороший знак. 🖤', 'color: #8a8aa3; font-size: 12px;');
