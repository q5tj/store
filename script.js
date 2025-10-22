// ===== تهيئة التطبيق =====
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  setupNavigation();
  setupScrollAnimations();
  setupFormHandler();
  setupScrollToTop();
  updateYear();
  setupSmoothScroll();
  setupHeaderScroll();
  
  // تشغيل التأثيرات المتقدمة على الشاشات الكبيرة فقط
  if (window.innerWidth > 768) {
    setupAdvancedEffects();
  }
  
  optimizePerformance();
}

// ===== إعداد التنقل =====
function setupNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // فتح/إغلاق القائمة على الموبايل
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // إغلاق القائمة عند النقر على رابط
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
        
        // تحديث الرابط النشط
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
      });
    });

    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(e) {
      if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // تحديث الرابط النشط عند السكرول
  window.addEventListener('scroll', updateActiveLink);
}

// تحديث الرابط النشط بناءً على موضع السكرول
function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let currentSection = '';
  const scrollPosition = window.pageYOffset + 200;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// ===== تأثيرات السكرول المتقدمة =====
function setupScrollAnimations() {
  // Intersection Observer للعناصر المتحركة
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // إضافة تأخير تدريجي للعناصر المتعددة
        const children = entry.target.querySelectorAll('.feature-card, .policy-card');
        children.forEach((child, index) => {
          setTimeout(() => {
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
          }, index * 100);
        });
      }
    });
  }, observerOptions);

  // مراقبة جميع الأقسام
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
  });

  // تأثيرات إضافية للبطاقات العائمة
  animateFloatingCards();
  
  // تأثيرات للأرقام
  animateCounters();
}

// تحريك البطاقات العائمة بشكل ديناميكي
function animateFloatingCards() {
  const cards = document.querySelectorAll('.floating-card');
  
  cards.forEach((card, index) => {
    // حركة عشوائية خفيفة
    setInterval(() => {
      const randomX = Math.random() * 10 - 5;
      const randomY = Math.random() * 10 - 5;
      card.style.transform = `translate(${randomX}px, ${randomY}px)`;
    }, 2000 + index * 500);
  });

  // تفاعل مع حركة الماوس (للشاشات الكبيرة فقط)
//   if (window.innerWidth > 768) {
//     document.addEventListener('mousemove', function(e) {
//       const mouseX = e.clientX / window.innerWidth;
//       const mouseY = e.clientY / window.innerHeight;
      
//       cards.forEach((card, index) => {
//         const speed = (index + 1) * 20;
//         const x = (mouseX - 0.5) * speed;
//         const y = (mouseY - 0.5) * speed;
        
//         card.style.transform = `translate(${x}px, ${y}px)`;
//       });
//     });
//   }
}

// تحريك الأرقام بشكل تصاعدي
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number, .about-stat-number, .trust-number');

  const observerOptions = {
    threshold: 0.5
  };

  const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        const target = entry.target;
        const text = target.textContent;
        const number = parseInt(text.replace(/\D/g, ''));
        
        if (!isNaN(number)) {
          target.classList.add('counted');
          animateValue(target, 0, number, 1500, text);
        }
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

function animateValue(element, start, end, duration, originalText) {
  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    
    // الحفاظ على التنسيق الأصلي
    if (originalText.includes('%')) {
      element.textContent = Math.floor(current) + '%';
    } else if (originalText.includes('+')) {
      element.textContent = Math.floor(current) + '+';
    } else if (originalText.includes('/')) {
      element.textContent = originalText.replace(/\d+/, Math.floor(current));
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// ===== معالج النموذج =====
function setupFormHandler() {
  const form = document.getElementById('orderForm');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // جمع البيانات
      const formData = {
        make: this.make.value.trim(),
        model: this.model.value.trim(),
        year: this.year.value.trim(),
        part: this.part.value.trim(),
        notes: this.notes.value.trim()
      };

      // التحقق من البيانات
      if (!validateForm(formData)) {
        return;
      }

      // تحضير رسالة واتساب
      sendWhatsAppMessage(formData);
    });

    // تحسين تجربة المستخدم - إزالة رسائل الخطأ عند الكتابة
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
      input.addEventListener('input', function() {
        this.classList.remove('error');
      });

      // تأثيرات بصرية عند التركيز
      input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
      });

      input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
      });
    });
  }
}

// التحقق من صحة البيانات
function validateForm(data) {
  const requiredFields = ['make', 'model', 'year', 'part'];
  let isValid = true;
  const form = document.getElementById('orderForm');

  requiredFields.forEach(field => {
    const input = form[field];
    
    if (!data[field]) {
      input.classList.add('error');
      isValid = false;
      
      // إضافة تأثير اهتزاز
      input.style.animation = 'shake 0.5s';
      setTimeout(() => {
        input.style.animation = '';
      }, 500);
    }
  });

  if (!isValid) {
    showNotification('الرجاء تعبئة جميع الحقول المطلوبة', 'error');
  }

  // التحقق من السنة
  if (data.year) {
    const year = parseInt(data.year);
    const currentYear = new Date().getFullYear();
    
    if (year < 1990 || year > currentYear + 1) {
      form.year.classList.add('error');
      showNotification('الرجاء إدخال سنة صحيحة', 'error');
      isValid = false;
    }
  }

  return isValid;
}

// إرسال رسالة واتساب
function sendWhatsAppMessage(data) {
  const phoneNumber = '966501770834'; // رقم الواتساب المستلم
  const message = `
 *طلب قطعة مستعملة*
━━━━━━━━━━━━━━━
 *اسم السيارة:* ${data.make}
 *الموديل:* ${data.model}
 *السنة:* ${data.year}
 *القطعة المطلوبة:* ${data.part}
${data.notes ? `\n *ملاحظات:* ${data.notes}` : ''}
━━━━━━━━━━━━━━━
 تم الإرسال: ${new Date().toLocaleString('ar-SA')}
  `.trim();

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  const submitBtn = document.querySelector('.btn-submit');
  if (submitBtn) {
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>جاري الإرسال...</span>';

    // فتح الرابط مباشرة بعد 500ms لإظهار الرسالة
    setTimeout(() => {
      window.location.href = whatsappUrl; // أفضل للجوال
      // إذا أردت فتحه في تبويب جديد بدل نفس الصفحة، استخدم:
      window.open(whatsappUrl, '_blank');
      
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      document.getElementById('orderForm').reset();
      showNotification('تم فتح واتساب بنجاح! أكمل إرسال الرسالة من التطبيق', 'success');
    }, 500);
  }
}


// إظهار إشعار
function showNotification(message, type = 'info') {
  // إزالة الإشعارات السابقة
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // إنشاء إشعار جديد
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-icon">${getNotificationIcon(type)}</span>
      <span class="notification-message">${message}</span>
    </div>
    <button class="notification-close" onclick="this.parentElement.remove()">✕</button>
  `;

  // إضافة الأنماط
  Object.assign(notification.style, {
    position: 'fixed',
    top: '100px',
    right: '20px',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    zIndex: '10000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    minWidth: '300px',
    maxWidth: '500px',
    animation: 'slideInRight 0.4s ease-out',
    backgroundColor: type === 'error' ? '#ef4444' : type === 'success' ? '#22c55e' : '#3b82f6',
    color: 'white',
    fontWeight: '600',
    fontSize: '0.95rem'
  });

  document.body.appendChild(notification);

  // إزالة تلقائياً بعد 5 ثوان
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.4s ease-out';
    setTimeout(() => notification.remove(), 400);
  }, 5000);
}

function getNotificationIcon(type) {
  const icons = {
    error: '❌',
    success: '✅',
    info: 'ℹ️',
    warning: '⚠️'
  };
  return icons[type] || icons.info;
}

// ===== زر العودة للأعلى =====
function setupScrollToTop() {
  const scrollToTopBtn = document.getElementById('scrollToTop');
  
  if (scrollToTopBtn) {
    // إظهار/إخفاء الزر حسب موضع السكرول
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
      } else {
        scrollToTopBtn.classList.remove('visible');
      }
    });

    // العودة للأعلى عند النقر
    scrollToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ===== تحديث السنة في الفوتر =====
function updateYear() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ===== تمرير سلس =====
function setupSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // تجاهل الروابط الفارغة
      if (href === '#' || href === '#!') {
        e.preventDefault();
        return;
      }

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        e.preventDefault();
        
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ===== تأثير الهيدر عند السكرول =====
function setupHeaderScroll() {
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // إخفاء الهيدر عند السكرول للأسفل
    if (currentScroll > lastScroll && currentScroll > 500) {
      header.style.transform = 'translateY(-100%)';
    } else {
      header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  });
}

// ===== تأثيرات الماوس المتقدمة =====
// function setupAdvancedEffects() {
//   // تأثير المؤشر المخصص
//   createCustomCursor();
  
//   // تأثير الجسيمات
//   createParticles();
  
//   // تأثيرات البطاقات ثلاثية الأبعاد
//   setup3DCardEffect();
// }

// إنشاء مؤشر مخصص
function createCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid #2563eb;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.2s ease, opacity 0.2s ease;
    opacity: 0;
    mix-blend-mode: difference;
  `;
  document.body.appendChild(cursor);

  const cursorDot = document.createElement('div');
  cursorDot.className = 'custom-cursor-dot';
  cursorDot.style.cssText = `
    width: 6px;
    height: 6px;
    background: #2563eb;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
    opacity: 0;
  `;
  document.body.appendChild(cursorDot);

  document.addEventListener('mousemove', function(e) {
    cursor.style.opacity = '1';
    cursorDot.style.opacity = '1';
    
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
    
    cursorDot.style.left = e.clientX - 3 + 'px';
    cursorDot.style.top = e.clientY - 3 + 'px';
  });

  // تأثير عند التمرير على العناصر القابلة للنقر
  const clickables = document.querySelectorAll('a, button, .btn, .nav-link');
  clickables.forEach(el => {
    el.addEventListener('mouseenter', function() {
      cursor.style.transform = 'scale(1.5)';
      cursorDot.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', function() {
      cursor.style.transform = 'scale(1)';
      cursorDot.style.transform = 'scale(1)';
    });
  });
}

// إنشاء جسيمات متحركة
function createParticles() {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;

  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'particles-container';
  particlesContainer.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
  `;
  hero.appendChild(particlesContainer);

  // إنشاء 30 جسيم
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 5 + 2;
    const startX = Math.random() * 100;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, rgba(37,99,235,0.8), transparent);
      border-radius: 50%;
      left: ${startX}%;
      bottom: -10%;
      animation: floatUp ${duration}s ${delay}s infinite ease-in-out;
      opacity: ${Math.random() * 0.5 + 0.3};
    `;
    
    particlesContainer.appendChild(particle);
  }

  // إضافة أنيميشن CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatUp {
      0% {
        transform: translateY(0) translateX(0) rotate(0deg);
        opacity: 0;
      }
      10% {
        opacity: 1;
      }
      90% {
        opacity: 1;
      }
      100% {
        transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px) rotate(360deg);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// تأثير ثلاثي الأبعاد للبطاقات
function setup3DCardEffect() {
  const cards = document.querySelectorAll('.feature-card, .policy-card, .floating-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}

// ===== تحسينات الأداء =====
function optimizePerformance() {
  // Lazy loading للصور
  const images = document.querySelectorAll('img[data-src]');
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));

  // تحسين أداء السكرول
  let ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
}

function handleScroll() {
  // دوال السكرول المحسنة
  updateActiveLink();
}

// ===== إضافة أنيميشن CSS للأخطاء والإشعارات =====
const animations = document.createElement('style');
animations.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(100px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideOutRight {
    from {
      opacity: 1;
      transform: translateX(0);
    }
    to {
      opacity: 0;
      transform: translateX(100px);
    }
  }

  .form-input.error {
    border-color: #ef4444 !important;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
  }

  .form-group.focused .form-label {
    color: #2563eb;
    transform: translateY(-2px);
    transition: all 0.3s ease;
  }

  .notification-content {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .notification-icon {
    font-size: 1.25rem;
  }

  .notification-close {
    background: none;
    border: none;
    color: white;
    font-size: 1.25rem;
    cursor: pointer;
    padding: 0.25rem;
    line-height: 1;
    opacity: 0.8;
    transition: opacity 0.2s;
  }

  .notification-close:hover {
    opacity: 1;
  }

  /* تحسين التمرير على الشاشات الصغيرة */
  @media (max-width: 768px) {
    .custom-cursor,
    .custom-cursor-dot {
      display: none;
    }
    
    .notification {
      right: 10px !important;
      left: 10px !important;
      min-width: auto !important;
      max-width: none !important;
    }
  }

  /* تأثير للأزرار */
  .btn-submit.loading {
    pointer-events: none;
    opacity: 0.7;
  }

  /* تحسينات إضافية */
  .card-icon svg {
    width: 100%;
    height: 100%;
  }

  /* أنيميشن للبطاقات العائمة */
  @keyframes float {
    0%, 100% { 
      transform: translateY(0px);
    }
    50% { 
      transform: translateY(-20px);
    }
  }

  /* تأثير التمرير السلس */
  html {
    scroll-behavior: smooth;
  }

  /* تحسين الانتقالات */
  * {
    transition-property: transform, opacity, color, background-color, border-color;
    transition-timing-function: ease-in-out;
  }
`;
document.head.appendChild(animations);

// ===== إيقاف الأنيميشن عند تفضيلات المستخدم =====
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.setProperty('--transition-fast', '0s');
  document.documentElement.style.setProperty('--transition-normal', '0s');
  document.documentElement.style.setProperty('--transition-slow', '0s');
}

// ===== تسجيل أداء الموقع =====
if ('performance' in window) {
  window.addEventListener('load', function() {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`⚡ وقت تحميل الصفحة: ${pageLoadTime}ms`);
  });
}

// ===== رسالة للمطورين =====
console.log('%c🚗 متجر قطع السيارات المستعملة', 'font-size: 24px; font-weight: bold; color: #2563eb; text-shadow: 2px 2px 4px rgba(0,0,0,0.1);');
console.log('%cمرحباً بك في كود الموقع! 👋', 'font-size: 16px; color: #666; font-weight: 600;');
console.log('%cتم التطوير بواسطة: فريق متجر قطع السيارات', 'font-size: 14px; color: #999;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #2563eb;');
console.log('%cالمميزات:', 'font-size: 14px; font-weight: bold; color: #7c3aed;');
console.log('  ✓ تصميم متجاوب 100%');
console.log('  ✓ أنيميشن احترافي');
console.log('  ✓ تأثيرات 3D');
console.log('  ✓ جسيمات متحركة');
console.log('  ✓ مؤشر ماوس مخصص');
console.log('  ✓ تحسين الأداء');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #2563eb;');

// ===== معالجة الأخطاء العامة =====
window.addEventListener('error', function(e) {
  console.error('⚠️ حدث خطأ:', e.error);
});

// ===== تصدير الدوال للاستخدام الخارجي =====
window.autoPartsShop = {
  showNotification,
  sendWhatsAppMessage,
  validateForm,
  animateValue
};

// ===== تأثيرات إضافية للتفاعلية =====
// تأثير الريبل للأزرار
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
    const btn = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple 0.6s ease-out;
      pointer-events: none;
    `;
    
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }
});

// أنيميشن الريبل
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(rippleStyle);

// ===== تتبع التفاعلات (Analytics) =====
function trackEvent(category, action, label) {
  // يمكن دمجها مع Google Analytics أو أي أداة تحليل أخرى
  console.log(`📊 Event: ${category} | ${action} | ${label}`);
}

// تتبع النقرات على الأزرار
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function() {
    trackEvent('Button', 'Click', this.textContent.trim());
  });
});

// تتبع إرسال النموذج
document.getElementById('orderForm')?.addEventListener('submit', function() {
  trackEvent('Form', 'Submit', 'Order Form');
});

// ===== إشعار بالاتصال =====
window.addEventListener('online', function() {
  showNotification('تم الاتصال بالإنترنت', 'success');
});

window.addEventListener('offline', function() {
  showNotification('تم قطع الاتصال بالإنترنت', 'warning');
});

// ===== تحميل كامل =====
console.log('%c✅ تم تحميل جميع السكريبتات بنجاح', 'font-size: 14px; color: #22c55e; font-weight: bold;');