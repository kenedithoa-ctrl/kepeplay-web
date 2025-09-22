// ===== Debug visible en pantalla para móvil =====
(function(){
  // Crear zona de debug en la página (si no existe)
  function ensureDebugArea(){
    if (document.getElementById('kpp-debug')) return;
    const dbg = document.createElement('div');
    dbg.id = 'kpp-debug';
    Object.assign(dbg.style, {
      position: 'fixed',
      left: '10px',
      bottom: '10px',
      maxWidth: '45%',
      maxHeight: '38%',
      overflow: 'auto',
      background: 'rgba(0,0,0,0.7)',
      color: '#fff',
      padding: '8px',
      fontSize: '12px',
      zIndex: 99999,
      borderRadius: '8px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.6)'
    });
    dbg.innerHTML = '<b>KePePlay Debug</b><br>';
    document.body.appendChild(dbg);
  }

  ensureDebugArea();

  // Re-direccionar console.log para que también escriba en pantalla
  const origLog = console.log.bind(console);
  console.log = function(...args){
    try {
      ensureDebugArea();
      const dbg = document.getElementById('kpp-debug');
      const msg = args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ');
      const p = document.createElement('div');
      p.textContent = '> ' + msg;
      p.style.marginTop = '6px';
      dbg.appendChild(p);
      // mantener scroll abajo
      dbg.scrollTop = dbg.scrollHeight;
    } catch(e){}
    origLog(...args);
  };
})();
// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Interactive button functionality
    const interactiveBtn = document.getElementById('interactive-btn');
    const messages = [
        '¡Hola! ¿Cómo estás?',
        '¡Bienvenido a mi sitio web!',
        '¡Gracias por hacer clic!',
        '¡JavaScript es genial!',
        '¡Espero que te guste la página!',
        '¡Sigue explorando!'
    ];
    
    let clickCount = 0;
    
    interactiveBtn.addEventListener('click', function() {
        clickCount++;
        const messageIndex = (clickCount - 1) % messages.length;
        
        // Change button text
        this.textContent = messages[messageIndex];
        
        // Add animation class
        this.classList.add('clicked');
        
        // Remove animation class after animation completes
        setTimeout(() => {
            this.classList.remove('clicked');
        }, 300);
        
        // Create floating message
        createFloatingMessage(messages[messageIndex]);
    });

    // Function to create floating messages
    function createFloatingMessage(message) {
        const floatingMsg = document.createElement('div');
        floatingMsg.textContent = message;
        floatingMsg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 107, 107, 0.9);
            color: white;
            padding: 10px 20px;
            border-radius: 20px;
            font-size: 1rem;
            font-weight: bold;
            z-index: 10000;
            pointer-events: none;
            animation: floatUp 2s ease-out forwards;
        `;
        
        document.body.appendChild(floatingMsg);
        
        // Remove the message after animation
        setTimeout(() => {
            document.body.removeChild(floatingMsg);
        }, 2000);
    }

    // Contact form functionality
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !message) {
            showFormMessage('Por favor, completa todos los campos.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Por favor, ingresa un email válido.', 'error');
            return;
        }
        
        // Simulate form submission
        showFormMessage('Enviando mensaje...', 'success');
        
        setTimeout(() => {
            showFormMessage(`¡Gracias ${name}! Tu mensaje ha sido enviado correctamente.`, 'success');
            contactForm.reset();
        }, 1500);
    });
    
    function showFormMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }

    // Header background change on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(102, 126, 234, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            header.style.backdropFilter = 'none';
        }
    });

    // Feature cards hover effect with JavaScript
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-content h2');
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 1000);
    
    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    });

});

// Add CSS animation for clicked button
const style = document.createElement('style');
style.textContent = `
    .cta-button.clicked {
        transform: translateY(-2px) scale(1.1);
        box-shadow: 0 8px 25px rgba(255, 107, 107, 0.6);
    }
    
    @keyframes floatUp {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) translateY(20px);
        }
        20% {
            opacity: 1;
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) translateY(-50px);
        }
    }
`;
document.head.appendChild(style);
/* ===== KePePlay: comportamiento básico tipo feed de videos ===== */
document.addEventListener('DOMContentLoaded', () => {
  const videos = Array.from(document.querySelectorAll('.video-grid video'));
  const likeKeyPrefix = 'kp_likes_';

  // Si no hay videos, no hace nada
  if (!videos.length) {
    console.log('KePePlay: no se encontraron videos (.video-grid video)');
    return;
  }

  // Envolver cada video en un contenedor .video-item y añadir botón like
  videos.forEach((video, idx) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'video-item';
    wrapper.style.position = 'relative';
    wrapper.style.display = 'block';
    wrapper.style.overflow = 'hidden';
    video.parentNode.insertBefore(wrapper, video);
    wrapper.appendChild(video);

    // estilo rápido para video (si no está en CSS)
    video.style.width = '100%';
    video.style.display = 'block';
    video.setAttribute('playsinline', '');
    video.preload = 'metadata';
    video.controls = false;

    // Crear botón like en esquina inferior derecha
    const likeBtn = document.createElement('button');
    likeBtn.className = 'kpp-like-btn';
    likeBtn.innerHTML = '❤ <span class="likes-count">0</span>';
    wrapper.appendChild(likeBtn);

    // Cargar contador desde localStorage (temporal)
    const storageKey = likeKeyPrefix + (video.getAttribute('src') || idx);
    const stored = parseInt(localStorage.getItem(storageKey) || '0', 10);
    likeBtn.querySelector('.likes-count').textContent = stored;

    likeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      let n = parseInt(localStorage.getItem(storageKey) || '0', 10);
      n++;
      localStorage.setItem(storageKey, n);
      likeBtn.querySelector('.likes-count').textContent = n;
      animateLike(wrapper);
    });

    // Doble toque (touch) para like en móvil
    let lastTap = 0;
    wrapper.addEventListener('touchend', (ev) => {
      const cur = Date.now();
      if (cur - lastTap < 300) {
        likeBtn.click();
      }
      lastTap = cur;
    });

    // Click en el contenedor abre reproductor modal
    wrapper.addEventListener('click', () => openPlayer(video));
  });

  // Intersección: autoplay cuando el video está mayormente visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const vid = entry.target;
      if (entry.intersectionRatio >= 0.6) {
        vid.play().catch(()=>{});
      } else {
        vid.pause();
      }
    });
  }, { threshold: [0.6] });

  videos.forEach(v => observer.observe(v));

  // Crear modal reproductor grande
  const modal = document.createElement('div');
  modal.id = 'kpp-modal';
  Object.assign(modal.style, {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    display: 'none', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(0,0,0,0.95)', zIndex: 3000
  });
  const modalVideo = document.createElement('video');
  modalVideo.controls = true;
  modalVideo.style.maxWidth = '100%';
  modalVideo.style.maxHeight = '100%';
  modalVideo.setAttribute('playsinline', '');
  modal.appendChild(modalVideo);

  const closeBtn = document.createElement('button');
  closeBtn.textContent = 'Cerrar';
  Object.assign(closeBtn.style, {
    position: 'absolute', top: '18px', right: '18px',
    zIndex: 3010, padding: '10px 14px', borderRadius: '8px',
    border: 'none', background: '#ff0050', color: '#fff', fontWeight: '700'
  });
  modal.appendChild(closeBtn);

  document.body.appendChild(modal);

  function openPlayer(video) {
    // Pausar todos
    videos.forEach(v => { try { v.pause(); } catch(e){} });
    modalVideo.src = video.currentSrc || video.src;
    modal.style.display = 'flex';
    try { modalVideo.currentTime = video.currentTime || 0; } catch(e){}
    modalVideo.play().catch(()=>{});
  }
  closeBtn.addEventListener('click', () => {
    modalVideo.pause();
    modal.style.display = 'none';
    modalVideo.src = '';
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) { closeBtn.click(); }
  });

  // Navegación simple con teclado (arriba/abajo) y swipe vertical en mobile
  let currentIndex = 0;
  function focusVideoAt(i) {
    if (i < 0) i = 0;
    if (i >= videos.length) i = videos.length - 1;
    currentIndex = i;
    videos[i].scrollIntoView({behavior: 'smooth', block: 'center'});
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') focusVideoAt(currentIndex + 1);
    if (e.key === 'ArrowUp') focusVideoAt(currentIndex - 1);
  });

  let touchStartY = 0;
  document.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length === 1) touchStartY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const y = (e.changedTouches && e.changedTouches[0] && e.changedTouches[0].clientY) || 0;
    const diff = touchStartY - y;
    if (Math.abs(diff) > 60) {
      if (diff > 0) focusVideoAt(currentIndex + 1);
      else focusVideoAt(currentIndex - 1);
    }
  }, { passive: true });

  // Pequeña animación de corazón al dar like
  function animateLike(wrapper) {
    const heart = document.createElement('div');
    heart.textContent = '❤';
    Object.assign(heart.style, {
      position: 'absolute', left: '50%', top: '45%', transform: 'translate(-50%,-50%) scale(1)',
      fontSize: '48px', color: '#ff2d55', opacity: '1', zIndex: 3050,
      transition: 'transform 600ms ease, opacity 600ms ease'
    });
    wrapper.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = 'translate(-50%,-130%) scale(2)';
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 700);
  }

  console.log('KePePlay: scripts cargados. Videos detectados:', videos.length);
});
// ===== Diagnóstico visual para vídeos (KePePlay) =====
(function(){
  const dbg = document.getElementById('kpp-debug');
  function addMsg(t){
    if(dbg){
      const p = document.createElement('div');
      p.textContent = '> ' + t;
      p.style.marginTop = '6px';
      dbg.appendChild(p);
      dbg.scrollTop = dbg.scrollHeight;
    }
    console.log('DBG: ' + t);
  }

  const grid = document.querySelector('.video-grid');
  if(!grid){
    addMsg('No se encontró .video-grid en la página. Revisa tu index.html.');
    return;
  }
  addMsg('.video-grid encontrada');
  const vids = Array.from(grid.querySelectorAll('video'));
  addMsg('Número de <video> encontrados: ' + vids.length);

  vids.forEach((v,i) => {
    // Crear caja informativa antes del video
    const info = document.createElement('div');
    info.style.border = '2px dashed rgba(255,255,255,0.15)';
    info.style.padding = '8px';
    info.style.margin = '8px 0';
    info.style.background = 'rgba(0,0,0,0.45)';
    info.style.color = '#fff';
    info.innerHTML = `<strong>Video ${i+1}</strong><br>src: ${(v.currentSrc || v.src || v.getAttribute('src')) || 'NO SRC'}`;

    // Botón para abrir el video en pestaña nueva (útil para probar)
    const btn = document.createElement('button');
    btn.textContent = 'Abrir en nueva pestaña';
    btn.style.display = 'inline-block';
    btn.style.marginTop = '6px';
    btn.onclick = () => {
      const url = v.currentSrc || v.src || v.getAttribute('src');
      if(url) window.open(url, '_blank');
      else alert('No hay URL asignada al video');
    };
    info.appendChild(btn);

    grid.insertBefore(info, v);

    // Forzar que el video sea visible
    v.style.display = 'block';
    v.style.visibility = 'visible';
    v.style.maxWidth = '480px';
    v.style.width = '100%';

    v.addEventListener('loadedmetadata', () => {
      addMsg('Video ' + (i+1) + ' metadata cargada. Duración: ' + Math.round(v.duration) + 's');
    });
    v.addEventListener('error', (e) => {
      addMsg('Error cargando video ' + (i+1) + '. Prueba abrir en nueva pestaña.');
    });
  });
})();