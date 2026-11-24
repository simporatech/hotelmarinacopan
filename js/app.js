/**
 * Hotel Marina Copán - Awwwards Interactive Engine & Global Lightbox System
 * 54 Habitaciones Oficiales, Mosaico Arquitectónico de Lujo, Lightbox Global & 60fps Kinetics
 * Catálogo Fotográfico 100% Optimizado en formato WebP de Alta Fidelidad
 */

// ==========================================================================
// STATE MANAGERS & I18N HELPERS
// ==========================================================================
function i18n(key, fallback) {
  return window.HMC_I18N ? window.HMC_I18N.t(key) : (fallback || key);
}
function getLang() {
  return window.HMC_I18N ? window.HMC_I18N.getLang() : 'es';
}

const bookingDateState = {
  checkIn: null,
  checkOut: null,
  viewMonth: new Date().getMonth(),
  viewYear: new Date().getFullYear(),
  selectingCheckOut: false,

  formatDisplay(date) {
    if (!date) return 'Seleccionar';
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  },

  get nights() {
    if (!this.checkIn || !this.checkOut) return 2;
    const diffTime = Math.abs(this.checkOut - this.checkIn);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
};

const guestState = {
  adults: 2,
  children: 0,
  get total() {
    return this.adults + this.children;
  },
  get label() {
    if (this.children === 0) {
      return `${this.adults} ${this.adults === 1 ? 'Adulto' : 'Adultos'}`;
    }
    return `${this.adults} ${this.adults === 1 ? 'Adulto' : 'Adultos'}, ${this.children} ${this.children === 1 ? 'Niño' : 'Niños'}`;
  }
};

let selectedRoomType = 'Habitación Colonial (37 disp.)';
let selectedEventType = 'Boda de Destino / Ceremonia';

// Room modal active image state
let activeModalRoom = null;
let activeModalImageIndex = 0;

// Global Lightbox State
const lightboxState = {
  isOpen: false,
  images: [],
  currentIndex: 0,
  title: ''
};

// ==========================================================================
// LIFECYCLE INITIALIZER
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initHeroVideo();
  initWeatherWidget();
  initLobbyMusic();
  initGlobalLightbox();
  initGlobalCrossfade();
  initNavbar();
  initFullscreenMenu();
  initCustomCalendar();
  initCustomDropdowns();
  initGuestPopover();
  initBookingBar();
  initRoomFilters();
  initModals();
  initGastronomyMenu();
  initEventQuoteForm();
  initExperiencesCarousel();
  initTestimonials();
  initScrollAnimations();
  initParallaxEffects();
  init3DTilt();
});

/* ==========================================================================
   1. HERO VIDEO AUTOPLAY
   ========================================================================== */
function initHeroVideo() {
  const video = document.getElementById('hero-bg-video');
  if (video) {
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        video.muted = true;
        document.addEventListener('click', () => { video.play(); }, { once: true });
      });
    }
  }
}

/* ==========================================================================
   2. CLIMA ACTUAL EN COPÁN RUINAS (Open-Meteo Realtime API)
   ========================================================================== */
async function initWeatherWidget() {
  const tempEl = document.getElementById('weather-temp');
  const iconEl = document.getElementById('weather-icon');

  try {
    const res = await fetch('https://api.open-meteo.com/v1/forecast?latitude=14.8389&longitude=-89.1558&current_weather=true');
    if (!res.ok) throw new Error('API Error');
    const data = await res.json();

    const temp = Math.round(data.current_weather.temperature);
    const code = data.current_weather.weathercode;

    let iconName = 'sun-medium';
    if (code === 0) {
      iconName = 'sun-medium';
    } else if (code >= 1 && code <= 3) {
      iconName = 'cloud-sun';
    } else if (code >= 51 && code <= 67) {
      iconName = 'cloud-drizzle';
    } else if (code >= 80) {
      iconName = 'cloud-rain';
    }

    if (tempEl) tempEl.textContent = `${temp}°C`;
    if (iconEl) {
      iconEl.setAttribute('data-lucide', iconName);
      if (window.lucide) lucide.createIcons();
    }
  } catch (err) {
    if (tempEl) tempEl.textContent = `26°C`;
  }
}

/* ==========================================================================
   3. MÚSICA INSTRUMENTAL DE LOBBY (HOTEL MARINA COPÁN)
   ========================================================================== */
let isLobbyMusicPlaying = false;
let lobbyAudio = null;

function initLobbyMusic() {
  lobbyAudio = document.getElementById('lobby-music-audio');
  const pillBtn = document.getElementById('floating-lobby-pill');

  if (!lobbyAudio) return;

  // Volumen de fondo cálido y ambiental (45%)
  lobbyAudio.volume = 0.45;

  if (pillBtn) {
    pillBtn.addEventListener('click', toggleLobbyMusic);
  }

  // Reproducción automática al ingresar a la web
  attemptAutoPlayLobbyMusic();
}

function attemptAutoPlayLobbyMusic() {
  if (!lobbyAudio) return;

  const playPromise = lobbyAudio.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      isLobbyMusicPlaying = true;
      updateLobbyMusicUI(true);
    }).catch(() => {
      // Si la política de autoplay estricta del navegador restringe el inicio sin interacción previa,
      // se activa al primer clic, toque o scroll del usuario
      isLobbyMusicPlaying = false;
      updateLobbyMusicUI(false);

      const unlockAudio = () => {
        if (!isLobbyMusicPlaying && lobbyAudio) {
          lobbyAudio.play().then(() => {
            isLobbyMusicPlaying = true;
            updateLobbyMusicUI(true);
          }).catch(() => {});
        }
        window.removeEventListener('pointerdown', unlockAudio);
        window.removeEventListener('click', unlockAudio);
        window.removeEventListener('touchstart', unlockAudio);
        window.removeEventListener('scroll', unlockAudio);
        window.removeEventListener('keydown', unlockAudio);
      };

      window.addEventListener('pointerdown', unlockAudio, { once: true, passive: true });
      window.addEventListener('click', unlockAudio, { once: true, passive: true });
      window.addEventListener('touchstart', unlockAudio, { once: true, passive: true });
      window.addEventListener('scroll', unlockAudio, { once: true, passive: true });
      window.addEventListener('keydown', unlockAudio, { once: true, passive: true });
    });
  }
}

function toggleLobbyMusic() {
  if (!lobbyAudio) return;
  const isEn = getLang() === 'en';

  if (!isLobbyMusicPlaying) {
    lobbyAudio.play().then(() => {
      isLobbyMusicPlaying = true;
      updateLobbyMusicUI(true);
      showToast(isEn ? '🎵 Playing: Instrumental Lobby Music' : '🎵 Reproduciendo: Música Instrumental de Lobby', 'success');
    }).catch(() => {});
  } else {
    lobbyAudio.pause();
    isLobbyMusicPlaying = false;
    updateLobbyMusicUI(false);
    showToast(isEn ? 'Lobby music paused' : 'Música de lobby en pausa', 'info');
  }
}

function updateLobbyMusicUI(playing) {
  const pillBtn = document.getElementById('floating-lobby-pill');
  const labelEl = document.getElementById('floating-lobby-label');
  const floatingWave = document.getElementById('floating-lobby-wave');
  const isEn = getLang() === 'en';

  if (playing) {
    if (pillBtn) pillBtn.classList.add('playing');
    if (labelEl) labelEl.textContent = isEn ? 'Lobby Music Active' : 'Música de Lobby Activa';
    if (floatingWave) floatingWave.classList.remove('sound-wave-paused');
  } else {
    if (pillBtn) pillBtn.classList.remove('playing');
    if (labelEl) labelEl.textContent = isEn ? 'Lobby Music' : 'Música de Lobby';
    if (floatingWave) floatingWave.classList.add('sound-wave-paused');
  }
}

window.addEventListener('hmc:languageChanged', () => {
  updateLobbyMusicUI(isLobbyMusicPlaying);
});

window.toggleLobbyMusic = toggleLobbyMusic;

/* ==========================================================================
   4. DYNAMIC GLOBAL CROSSFADE & KEN BURNS ENGINE
   ========================================================================== */
function initGlobalCrossfade(scope = document) {
  const frames = scope.querySelectorAll('.crossfade-frame');
  if (frames.length === 0) return;

  frames.forEach((frame) => {
    if (frame.dataset.crossfadeInit === 'true') return;
    frame.dataset.crossfadeInit = 'true';

    const layers = frame.querySelectorAll('.crossfade-layer');
    if (layers.length <= 1) return;

    const initialDelay = parseInt(frame.getAttribute('data-crossfade-delay'), 10) || 0;
    let currentIndex = 0;

    // Staggered interval to ensure frames do not transition simultaneously
    setTimeout(() => {
      setInterval(() => {
        const prevIndex = currentIndex;
        currentIndex = (currentIndex + 1) % layers.length;

        layers.forEach((layer, idx) => {
          if (idx === currentIndex) {
            layer.classList.remove('fading-out');
            layer.classList.add('active');
          } else if (idx === prevIndex) {
            layer.classList.remove('active');
            layer.classList.add('fading-out');
          } else {
            layer.classList.remove('active', 'fading-out');
          }
        });
      }, 5500);
    }, initialDelay);
  });
}

/* ==========================================================================
   5. GLOBAL LIGHTBOX MODAL ENGINE (Fullscreen High-Res Photo Viewer)
   ========================================================================== */
function initGlobalLightbox() {
  document.addEventListener('keydown', (e) => {
    if (!lightboxState.isOpen) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      prevLightboxImage();
    } else if (e.key === 'ArrowRight') {
      nextLightboxImage();
    }
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox-src]');
    if (trigger) {
      e.preventDefault();
      
      // Dynamic crossfade active image detection
      let src = trigger.getAttribute('data-lightbox-src');
      const activeLayer = trigger.querySelector('.crossfade-layer.active');
      if (activeLayer) {
        src = activeLayer.getAttribute('src');
      }
      if (!src) src = trigger.getAttribute('src');

      const title = trigger.getAttribute('data-lightbox-title') || trigger.getAttribute('alt') || 'Hotel Marina Copán';
      const galleryJson = trigger.getAttribute('data-lightbox-gallery');
      
      let gallery = [src];
      let initialIdx = 0;
      if (galleryJson) {
        try {
          gallery = JSON.parse(galleryJson);
          initialIdx = gallery.indexOf(src);
          if (initialIdx < 0) initialIdx = 0;
        } catch (err) {
          gallery = [src];
        }
      }
      openLightbox(gallery, initialIdx, title);
    }
  });
}

window.openLightbox = function(images, startIndex = 0, title = 'Hotel Marina Copán') {
  if (typeof images === 'string') {
    images = [images];
  }
  if (!images || images.length === 0) return;

  lightboxState.isOpen = true;
  lightboxState.images = images;
  lightboxState.currentIndex = Math.max(0, Math.min(startIndex, images.length - 1));
  lightboxState.title = title;

  renderLightboxDOM();
  document.body.style.overflow = 'hidden';
};

window.closeLightbox = function() {
  lightboxState.isOpen = false;
  const lb = document.getElementById('global-lightbox');
  if (lb) {
    lb.classList.remove('active');
    setTimeout(() => {
      lb.remove();
    }, 300);
  }
  document.body.style.overflow = 'auto';
};

window.changeLightboxImage = function(index) {
  if (!lightboxState.images || lightboxState.images.length === 0) return;
  if (index < 0) index = lightboxState.images.length - 1;
  if (index >= lightboxState.images.length) index = 0;

  lightboxState.currentIndex = index;
  const mainImg = document.getElementById('lightbox-main-img');
  const counter = document.getElementById('lightbox-counter');

  if (mainImg) {
    mainImg.style.opacity = '0.3';
    mainImg.style.transform = 'scale(0.97)';
    setTimeout(() => {
      mainImg.src = lightboxState.images[lightboxState.currentIndex];
      mainImg.style.opacity = '1';
      mainImg.style.transform = 'scale(1)';
    }, 150);
  }

  if (counter) {
    counter.textContent = `${lightboxState.currentIndex + 1} / ${lightboxState.images.length}`;
  }
};

window.prevLightboxImage = function() {
  window.changeLightboxImage(lightboxState.currentIndex - 1);
};

window.nextLightboxImage = function() {
  window.changeLightboxImage(lightboxState.currentIndex + 1);
};

function renderLightboxDOM() {
  let existing = document.getElementById('global-lightbox');
  if (existing) existing.remove();

  const total = lightboxState.images.length;
  const isMulti = total > 1;

  const lb = document.createElement('div');
  lb.id = 'global-lightbox';
  lb.className = 'fixed inset-0 z-[2000] bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 select-none font-ui-sans';

  lb.innerHTML = `
    <!-- Top Bar: Title & Close -->
    <div class="flex items-center justify-between text-white relative z-20">
      <div class="flex items-center gap-3">
        <span class="w-2.5 h-2.5 rounded-full bg-[#A81C53]"></span>
        <span id="lightbox-title-text" class="text-sm sm:text-base font-bold font-editorial-serif tracking-wide text-neutral-200">
          ${lightboxState.title}
        </span>
      </div>

      <div class="flex items-center gap-4">
        ${isMulti ? `
          <span id="lightbox-counter" class="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15">
            ${lightboxState.currentIndex + 1} / ${total}
          </span>
        ` : ''}
        <button type="button" onclick="closeLightbox()" class="w-10 h-10 rounded-full bg-white/10 hover:bg-[#A81C53] border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg" aria-label="Cerrar visor">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
    </div>

    <!-- Center Stage: Main Image & Navigation Arrows -->
    <div class="relative flex-1 flex items-center justify-center overflow-hidden my-4" onclick="if(event.target === this) closeLightbox();">
      ${isMulti ? `
        <button type="button" onclick="prevLightboxImage()" class="lightbox-nav-btn absolute left-2 sm:left-6 z-20" aria-label="Foto anterior">
          <i data-lucide="chevron-left" class="w-6 h-6"></i>
        </button>
      ` : ''}

      <div class="lightbox-content-box max-w-5xl max-h-[78vh] flex items-center justify-center p-2">
        <img id="lightbox-main-img" src="${lightboxState.images[lightboxState.currentIndex]}" alt="${lightboxState.title}" class="max-h-[76vh] max-w-[88vw] object-contain rounded-xl shadow-2xl transition-all duration-300" />
      </div>

      ${isMulti ? `
        <button type="button" onclick="nextLightboxImage()" class="lightbox-nav-btn absolute right-2 sm:right-6 z-20" aria-label="Foto siguiente">
          <i data-lucide="chevron-right" class="w-6 h-6"></i>
        </button>
      ` : ''}
    </div>

    <!-- Bottom Bar: Keyboard Hint & Branding -->
    <div class="flex items-center justify-between text-xs text-neutral-400 border-t border-white/10 pt-3 relative z-20">
      <div class="flex items-center gap-2">
        <span class="text-neutral-500 hidden sm:inline">Use las flechas</span>
        <kbd class="px-2 py-0.5 bg-white/10 rounded text-[10px] text-white border border-white/15">←</kbd>
        <kbd class="px-2 py-0.5 bg-white/10 rounded text-[10px] text-white border border-white/15">→</kbd>
        <span class="text-neutral-500 hidden sm:inline">para navegar • Presione</span>
        <kbd class="px-2 py-0.5 bg-white/10 rounded text-[10px] text-white border border-white/15">ESC</kbd>
        <span class="text-neutral-500 hidden sm:inline">para salir</span>
      </div>
      <span class="font-serif italic text-neutral-400 font-normal">Hotel Marina Copán • Archivo Fotográfico WebP</span>
    </div>
  `;

  document.body.appendChild(lb);
  if (window.lucide) lucide.createIcons();

  requestAnimationFrame(() => {
    lb.classList.add('active');
  });
}

/* ==========================================================================
   5. NAVBAR SCROLL
   ========================================================================== */
function initNavbar() {
  const navbar = document.getElementById('main-nav');
  if (!navbar) return;
  if (navbar.getAttribute('data-nav-theme') === 'accent' || navbar.classList.contains('nav-accent')) {
    return;
  }
  const navGradient = document.getElementById('hero-nav-overlay');
  const logoLight = document.getElementById('nav-logo-light');
  const logoDark = document.getElementById('nav-logo-dark');
  const menuText = document.getElementById('menu-trigger-text');
  const menuIcon = document.getElementById('menu-trigger-icon');
  const langContainer = document.getElementById('lang-toggle-container');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('glass-nav-scrolled', 'py-3');
      navbar.classList.remove('py-5', 'bg-transparent');
      if (navGradient) navGradient.classList.add('opacity-0');
      
      if (logoLight) logoLight.classList.add('hidden');
      if (logoDark) logoDark.classList.remove('hidden');

      if (menuText) {
        menuText.classList.remove('text-white');
        menuText.classList.add('text-neutral-800');
      }
      if (menuIcon) {
        menuIcon.classList.remove('text-white');
        menuIcon.classList.add('text-neutral-800');
      }
    } else {
      navbar.classList.remove('glass-nav-scrolled', 'py-3');
      navbar.classList.add('py-5', 'bg-transparent');
      if (navGradient) navGradient.classList.remove('opacity-0');
      
      if (logoLight) logoLight.classList.remove('hidden');
      if (logoDark) logoDark.classList.add('hidden');

      if (menuText) {
        menuText.classList.add('text-white');
        menuText.classList.remove('text-neutral-800');
      }
      if (menuIcon) {
        menuIcon.classList.add('text-white');
        menuIcon.classList.remove('text-neutral-800');
      }
    }
  }, { passive: true });
}

/* ==========================================================================
   6. FULLSCREEN LUXURY MENU (100vh)
   ========================================================================== */
function initFullscreenMenu() {
  const menuTrigger = document.getElementById('menu-trigger-btn');
  const menuClose = document.getElementById('fullscreen-menu-close');
  const menuOverlay = document.getElementById('fullscreen-menu-overlay');
  const menuLinks = document.querySelectorAll('.fullscreen-nav-link');

  if (menuTrigger && menuOverlay) {
    menuTrigger.addEventListener('click', () => {
      openFullscreenMenu();
    });
  }

  if (menuClose && menuOverlay) {
    menuClose.addEventListener('click', () => {
      closeFullscreenMenu();
    });
  }

  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeFullscreenMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeFullscreenMenu();
      closeAllPopovers();
      closeAllModals();
    }
  });
}

window.openFullscreenMenu = function() {
  const menuOverlay = document.getElementById('fullscreen-menu-overlay');
  if (menuOverlay) {
    menuOverlay.classList.remove('hidden');
    menuOverlay.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (window.lucide) lucide.createIcons();
  }
};

window.closeFullscreenMenu = function() {
  const menuOverlay = document.getElementById('fullscreen-menu-overlay');
  if (menuOverlay) {
    menuOverlay.classList.add('hidden');
    menuOverlay.classList.remove('flex');
    document.body.style.overflow = 'auto';
  }
};

/* ==========================================================================
   7. CUSTOM INTERACTIVE CALENDAR POPOVER
   ========================================================================== */
function initCustomCalendar() {
  const calendarPanel = document.getElementById('custom-calendar-panel');
  if (!calendarPanel) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const defaultOut = new Date(today);
  defaultOut.setDate(defaultOut.getDate() + 2);

  bookingDateState.checkIn = today;
  bookingDateState.checkOut = defaultOut;
  bookingDateState.viewMonth = today.getMonth();
  bookingDateState.viewYear = today.getFullYear();

  updateCalendarTriggerLabels();
  syncBookingInputs();

  const checkinTrigger = document.getElementById('custom-checkin-trigger');
  const checkoutTrigger = document.getElementById('custom-checkout-trigger');

  const prevMonthBtn = document.getElementById('cal-prev-month');
  const nextMonthBtn = document.getElementById('cal-next-month');

  if (checkinTrigger && calendarPanel) {
    checkinTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = calendarPanel.classList.contains('open');
      closeAllPopovers();
      if (!isOpen) {
        bookingDateState.selectingCheckOut = false;
        renderCalendarGrid();
        calendarPanel.classList.add('open');
      }
    });
  }

  if (checkoutTrigger && calendarPanel) {
    checkoutTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = calendarPanel.classList.contains('open');
      closeAllPopovers();
      if (!isOpen) {
        bookingDateState.selectingCheckOut = true;
        renderCalendarGrid();
        calendarPanel.classList.add('open');
      }
    });
  }

  if (prevMonthBtn) {
    prevMonthBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      bookingDateState.viewMonth--;
      if (bookingDateState.viewMonth < 0) {
        bookingDateState.viewMonth = 11;
        bookingDateState.viewYear--;
      }
      renderCalendarGrid();
    });
  }

  if (nextMonthBtn) {
    nextMonthBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      bookingDateState.viewMonth++;
      if (bookingDateState.viewMonth > 11) {
        bookingDateState.viewMonth = 0;
        bookingDateState.viewYear++;
      }
      renderCalendarGrid();
    });
  }

  const applyCalBtn = document.getElementById('apply-calendar-btn');
  if (applyCalBtn) {
    applyCalBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      calendarPanel.classList.remove('open');
    });
  }

  renderCalendarGrid();
}

function updateCalendarTriggerLabels() {
  const checkinLabel = document.getElementById('checkin-display-label');
  const checkoutLabel = document.getElementById('checkout-display-label');
  const nightsBadge = document.getElementById('nights-count-badge');

  if (checkinLabel) checkinLabel.textContent = bookingDateState.formatDisplay(bookingDateState.checkIn);
  if (checkoutLabel) checkoutLabel.textContent = bookingDateState.formatDisplay(bookingDateState.checkOut);
  if (nightsBadge) nightsBadge.textContent = `${bookingDateState.nights} Noches`;
}

function renderCalendarGrid() {
  const titleEl = document.getElementById('cal-month-title');
  const gridEl = document.getElementById('cal-days-grid');
  if (!gridEl) return;

  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  if (titleEl) {
    titleEl.textContent = `${monthNames[bookingDateState.viewMonth]} ${bookingDateState.viewYear}`;
  }

  gridEl.innerHTML = '';

  const firstDayIndex = new Date(bookingDateState.viewYear, bookingDateState.viewMonth, 1).getDay();
  const adjustedFirstDay = (firstDayIndex === 0) ? 6 : firstDayIndex - 1;
  const totalDays = new Date(bookingDateState.viewYear, bookingDateState.viewMonth + 1, 0).getDate();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < adjustedFirstDay; i++) {
    const blank = document.createElement('div');
    blank.className = 'w-9 h-9';
    gridEl.appendChild(blank);
  }

  for (let day = 1; day <= totalDays; day++) {
    const dateObj = new Date(bookingDateState.viewYear, bookingDateState.viewMonth, day);
    dateObj.setHours(0, 0, 0, 0);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'calendar-day-btn text-xs';
    btn.textContent = day;

    const isPast = dateObj < today;
    if (isPast) {
      btn.classList.add('disabled');
      btn.disabled = true;
    } else {
      const isCheckIn = bookingDateState.checkIn && dateObj.getTime() === bookingDateState.checkIn.getTime();
      const isCheckOut = bookingDateState.checkOut && dateObj.getTime() === bookingDateState.checkOut.getTime();
      const isInRange = bookingDateState.checkIn && bookingDateState.checkOut && dateObj > bookingDateState.checkIn && dateObj < bookingDateState.checkOut;

      if (isCheckIn) btn.classList.add('selected-checkin');
      if (isCheckOut) btn.classList.add('selected-checkout');
      if (isInRange) btn.classList.add('in-range');

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleDateSelection(dateObj);
      });
    }

    gridEl.appendChild(btn);
  }
}

function handleDateSelection(dateObj) {
  if (typeof hideBookingError === 'function') hideBookingError();

  if (!bookingDateState.checkIn || (bookingDateState.checkIn && bookingDateState.checkOut)) {
    bookingDateState.checkIn = dateObj;
    bookingDateState.checkOut = null;
    bookingDateState.selectingCheckOut = true;
  } else if (bookingDateState.checkIn && !bookingDateState.checkOut) {
    if (dateObj > bookingDateState.checkIn) {
      bookingDateState.checkOut = dateObj;
      bookingDateState.selectingCheckOut = false;
      setTimeout(() => {
        document.getElementById('custom-calendar-panel')?.classList.remove('open');
      }, 250);
    } else {
      bookingDateState.checkIn = dateObj;
      bookingDateState.checkOut = null;
    }
  }

  updateCalendarTriggerLabels();
  if (typeof syncBookingInputs === 'function') syncBookingInputs();
  renderCalendarGrid();
}

/* ==========================================================================
   8. CUSTOM LUXURY DROPDOWNS & CLICK-OUTSIDE
   ========================================================================== */
function initCustomDropdowns() {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-popover-container')) {
      closeAllPopovers();
    }
  });

  const roomTrigger = document.getElementById('custom-room-trigger');
  const roomPanel = document.getElementById('custom-room-panel');
  const roomOptions = document.querySelectorAll('.room-option-item');

  if (roomTrigger && roomPanel) {
    roomTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = roomPanel.classList.contains('open');
      closeAllPopovers();
      if (!isOpen) {
        roomPanel.classList.add('open');
      }
    });

    roomOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const value = opt.getAttribute('data-value');
        selectedRoomType = value;
        
        const label = document.getElementById('selected-room-label');
        if (label) label.textContent = value.split(' (')[0];

        roomOptions.forEach(o => {
          o.classList.remove('bg-neutral-50', 'text-[#A81C53]');
          o.querySelector('.check-icon')?.classList.add('opacity-0');
        });
        opt.classList.add('bg-neutral-50', 'text-[#A81C53]');
        opt.querySelector('.check-icon')?.classList.remove('opacity-0');

        roomPanel.classList.remove('open');
      });
    });
  }

  const eventTrigger = document.getElementById('custom-event-trigger');
  const eventPanel = document.getElementById('custom-event-panel');
  const eventOptions = document.querySelectorAll('.event-option-item');

  if (eventTrigger && eventPanel) {
    eventTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = eventPanel.classList.contains('open');
      closeAllPopovers();
      if (!isOpen) {
        eventPanel.classList.add('open');
      }
    });

    eventOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const value = opt.getAttribute('data-value');
        selectedEventType = value;

        const label = document.getElementById('selected-event-label');
        if (label) label.textContent = value;

        eventOptions.forEach(o => {
          o.classList.remove('bg-neutral-50', 'text-[#A81C53]');
          o.querySelector('.check-icon')?.classList.add('opacity-0');
        });
        opt.classList.add('bg-neutral-50', 'text-[#A81C53]');
        opt.querySelector('.check-icon')?.classList.remove('opacity-0');

        eventPanel.classList.remove('open');
      });
    });
  }
}

function initGuestPopover() {
  const guestTrigger = document.getElementById('custom-guests-trigger');
  const guestPanel = document.getElementById('custom-guests-panel');

  if (guestTrigger && guestPanel) {
    guestTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = guestPanel.classList.contains('open');
      closeAllPopovers();
      if (!isOpen) {
        guestPanel.classList.add('open');
      }
    });

    const adultsDec = document.getElementById('adults-decrement');
    const adultsInc = document.getElementById('adults-increment');
    const adultsVal = document.getElementById('adults-count');

    const childDec = document.getElementById('children-decrement');
    const childInc = document.getElementById('children-increment');
    const childVal = document.getElementById('children-count');

    const applyBtn = document.getElementById('apply-guests-btn');

    function updateGuestUI() {
      if (typeof hideBookingError === 'function') hideBookingError();

      if (adultsVal) adultsVal.textContent = guestState.adults;
      if (childVal) childVal.textContent = guestState.children;

      if (adultsDec) adultsDec.disabled = (guestState.adults <= 1);
      if (adultsInc) adultsInc.disabled = (guestState.adults >= 6);

      if (childDec) childDec.disabled = (guestState.children <= 0);
      if (childInc) childInc.disabled = (guestState.children >= 4);

      const label = document.getElementById('selected-guests-label');
      if (label) label.textContent = guestState.label;

      if (typeof syncBookingInputs === 'function') syncBookingInputs();
    }

    if (adultsDec && adultsInc) {
      adultsDec.addEventListener('click', (e) => {
        e.stopPropagation();
        if (guestState.adults > 1) {
          guestState.adults--;
          updateGuestUI();
        }
      });
      adultsInc.addEventListener('click', (e) => {
        e.stopPropagation();
        if (guestState.adults < 6) {
          guestState.adults++;
          updateGuestUI();
        }
      });
    }

    if (childDec && childInc) {
      childDec.addEventListener('click', (e) => {
        e.stopPropagation();
        if (guestState.children > 0) {
          guestState.children--;
          updateGuestUI();
        }
      });
      childInc.addEventListener('click', (e) => {
        e.stopPropagation();
        if (guestState.children < 4) {
          guestState.children++;
          updateGuestUI();
        }
      });
    }

    if (applyBtn) {
      applyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        guestPanel.classList.remove('open');
      });
    }

    updateGuestUI();
  }
}

function closeAllPopovers() {
  document.querySelectorAll('.custom-popover-panel').forEach(panel => {
    panel.classList.remove('open');
  });
}

/* ==========================================================================
   9. BOOKING BAR SUBMIT & NATIVE RESERVATION ENGINE INTEGRATION
   ========================================================================== */

function formatDateToYYYYMMDD(date) {
  if (!date) return '';
  if (typeof date === 'string') {
    if (/^\d{4}-\d{2}-\d{2}$/.test(date.trim())) return date.trim();
    const parsed = parseDateValue(date);
    if (parsed) date = parsed;
    else return date.trim();
  }
  if (!(date instanceof Date) || isNaN(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateValue(val) {
  if (!val) return null;
  if (val instanceof Date) {
    if (isNaN(val.getTime())) return null;
    const d = new Date(val.getTime());
    d.setHours(0, 0, 0, 0);
    return d;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return null;
    const parts = trimmed.split('-');
    if (parts.length === 3) {
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10) - 1;
      const d = parseInt(parts[2], 10);
      const date = new Date(y, m, d);
      date.setHours(0, 0, 0, 0);
      if (!isNaN(date.getTime())) return date;
    }
    const date = new Date(trimmed);
    if (!isNaN(date.getTime())) {
      date.setHours(0, 0, 0, 0);
      return date;
    }
  }
  return null;
}

function syncBookingInputs() {
  const checkinInput = document.getElementById('booking-checkin') || document.querySelector('input[name="FechaInicial"]');
  const checkoutInput = document.getElementById('booking-checkout') || document.querySelector('input[name="FechaFinal"]');
  const adultsInput = document.getElementById('booking-adults') || document.querySelector('input[name="Adultos"]');
  const childrenInput = document.getElementById('booking-children') || document.querySelector('input[name="Menores"]');

  if (checkinInput) {
    checkinInput.value = bookingDateState.checkIn ? formatDateToYYYYMMDD(bookingDateState.checkIn) : '';
  }
  if (checkoutInput) {
    checkoutInput.value = bookingDateState.checkOut ? formatDateToYYYYMMDD(bookingDateState.checkOut) : '';
  }
  if (adultsInput) {
    adultsInput.value = guestState.adults;
  }
  if (childrenInput) {
    childrenInput.value = guestState.children;
  }
}

function getBookingValues() {
  const checkinInput = document.getElementById('booking-checkin') || document.querySelector('input[name="FechaInicial"]');
  const checkoutInput = document.getElementById('booking-checkout') || document.querySelector('input[name="FechaFinal"]');
  const adultsInput = document.getElementById('booking-adults') || document.querySelector('input[name="Adultos"]');
  const childrenInput = document.getElementById('booking-children') || document.querySelector('input[name="Menores"]');

  let checkIn = bookingDateState.checkIn;
  let checkOut = bookingDateState.checkOut;
  let adults = guestState.adults;
  let children = guestState.children;

  if (checkinInput) {
    const val = String(checkinInput.value || '').trim();
    if (val === '') {
      checkIn = null;
    } else {
      const parsed = parseDateValue(val);
      if (parsed) checkIn = parsed;
    }
  }

  if (checkoutInput) {
    const val = String(checkoutInput.value || '').trim();
    if (val === '') {
      checkOut = null;
    } else {
      const parsed = parseDateValue(val);
      if (parsed) checkOut = parsed;
    }
  }

  if (adultsInput) {
    const val = String(adultsInput.value || '').trim();
    if (val !== '') {
      const parsedAdults = parseInt(val, 10);
      if (!isNaN(parsedAdults)) adults = parsedAdults;
    }
  }

  if (childrenInput) {
    const val = String(childrenInput.value || '').trim();
    if (val !== '') {
      const parsedChildren = parseInt(val, 10);
      if (!isNaN(parsedChildren)) children = parsedChildren;
    }
  }

  return { checkIn, checkOut, adults, children };
}

function showBookingError(message) {
  const errorContainer = document.getElementById('booking-error-container');
  const errorText = document.getElementById('booking-error-message');
  
  if (errorText) {
    errorText.textContent = message;
  }
  if (errorContainer) {
    errorContainer.classList.remove('hidden');
    if (typeof errorContainer.scrollIntoView === 'function') {
      errorContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  if (typeof showToast === 'function') {
    showToast(message, 'error');
  }
  if (window && window.lucide) lucide.createIcons();
}

function hideBookingError() {
  const errorContainer = document.getElementById('booking-error-container');
  if (errorContainer) {
    errorContainer.classList.add('hidden');
  }
}

window.showBookingError = showBookingError;
window.hideBookingError = hideBookingError;

function submitBookingToEngine(checkInDate, checkOutDate, adults, children) {
  // Construye dinámicamente en el DOM un elemento <form> oculto
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = 'https://booking-zugacloud.zugatech.com/?Cliente=marinacopan';
  form.target = '_blank';
  form.style.display = 'none';

  const numAdults = Math.max(1, parseInt(adults, 10) || 1);
  const numChildren = Math.max(0, parseInt(children, 10) || 0);

  // Inputs ocultos con los nombres exactos esperados por el motor
  const fields = {
    ID_Cliente: 'MARINACOPAN',
    ID_Propiedad: '1',
    FechaInicial: formatDateToYYYYMMDD(checkInDate),
    FechaFinal: formatDateToYYYYMMDD(checkOutDate),
    Adultos: String(numAdults),
    Juniors: '0',
    Menores: String(numChildren),
    MenoresNoPag: '0',
    Cupon: '',
    TipoRva: ''
  };

  for (const [key, value] of Object.entries(fields)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = key;
    input.value = value;
    form.appendChild(input);
  }

  // Adjunta el formulario al document.body, ejecuta .submit() y luego elimínalo del DOM
  document.body.appendChild(form);
  form.submit();
  if (typeof form.remove === 'function') {
    form.remove();
  } else if (form.parentNode) {
    form.parentNode.removeChild(form);
  }
}

function handleBookingSubmit(e) {
  if (e) e.preventDefault();

  const values = getBookingValues();
  const { checkIn, checkOut, adults, children } = values;

  // Si se seleccionaron fechas válidas, las transferimos como parámetros de consulta
  let queryParams = '';
  if (checkIn && checkOut) {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    if (!isNaN(checkInDate.getTime()) && !isNaN(checkOutDate.getTime()) && checkOutDate > checkInDate) {
      queryParams = `?FechaInicial=${formatDateToYYYYMMDD(checkInDate)}&FechaFinal=${formatDateToYYYYMMDD(checkOutDate)}&Adultos=${Math.max(1, parseInt(adults, 10) || 1)}&Menores=${Math.max(0, parseInt(children, 10) || 0)}`;
    }
  }

  // Navegación directa hacia /reservar
  const isFile = window.location.protocol === 'file:';
  window.location.href = isFile ? `reservar.html${queryParams}` : `/reservar${queryParams}`;
}

function initBookingBar() {
  const bookingForm = document.getElementById('hero-booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', handleBookingSubmit);
  }

  const checkinInput = document.getElementById('booking-checkin');
  const checkoutInput = document.getElementById('booking-checkout');
  if (checkinInput) {
    checkinInput.addEventListener('change', hideBookingError);
  }
  if (checkoutInput) {
    checkoutInput.addEventListener('change', hideBookingError);
  }

  syncBookingInputs();
}

window.handleBookingSubmit = handleBookingSubmit;
window.submitBookingToEngine = submitBookingToEngine;

/* ==========================================================================
   10. ROOMS DATA (54 Estancias Oficiales & WebP Optimizado)
   ========================================================================== */
const roomsData = [
  {
    id: 'hab-colonial',
    category: 'colonial',
    title: 'Habitación Colonial Clásica',
    count: '37 Habitaciones Disponibles',
    tag: 'Arquitectura & Tradición',
    price: '$125',
    currency: 'USD / noche',
    capacity: '2 - 4 Huéspedes',
    bed: '1 Cama King o 2 Matrimoniales',
    size: '31 - 32 m²',
    image: 'assets/fotografias/habitaciones/coloniales/colonial-standard (1).webp',
    gallery: [
      'assets/fotografias/habitaciones/coloniales/colonial-standard (1).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (2).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (5).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (6).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (7).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (8).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (9).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (10).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (11).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (12).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (13).webp',
      'assets/fotografias/habitaciones/coloniales/colonial-standard (14).webp'
    ],
    description: '37 estancias con estilo colonial auténtico, muebles artesanales locales, ventanas insonorizadas, paredes de adobe anchas y obras de arte regional. Incluye desayuno diario.',
    amenities: ['Desayuno buffet incluido', 'Ventanas insonorizadas', 'Wi-Fi de alta velocidad', 'Smart TV 42"', 'Caja de seguridad & secador'],
    en: {
      title: 'Classic Colonial Room',
      count: '37 Rooms Available',
      tag: 'Architecture & Tradition',
      capacity: '2 - 4 Guests',
      bed: '1 King Bed or 2 Double Beds',
      description: '37 rooms with authentic colonial style, handcrafted local furniture, soundproof windows, thick adobe walls, and regional artwork. Includes daily breakfast.',
      amenities: ['Buffet breakfast included', 'Soundproof windows', 'High-speed Wi-Fi', '42" Smart TV', 'Safety box & hairdryer']
    }
  },
  {
    id: 'hab-premium',
    category: 'premium',
    title: 'Habitación Premium Deluxe',
    count: '12 Habitaciones Disponibles',
    tag: 'Jacuzzi & Balcón',
    price: '$150 - $165',
    currency: 'USD / noche',
    capacity: '2 - 4 Huéspedes',
    bed: '1 Cama King Size o 2 Queen',
    size: '37 - 43 m²',
    image: 'assets/fotografias/habitaciones/premium/PREMIUM (24).webp',
    gallery: [
      'assets/fotografias/habitaciones/premium/PREMIUM (24).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (25).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (26).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (32).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (34).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (36).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (50).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (51).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (60).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (63).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (64).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (67).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (68).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (70).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (71).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (74).webp',
      'assets/fotografias/habitaciones/premium/PREMIUM (75).webp'
    ],
    description: '12 espaciosas estancias frente a la piscina o con vistas a la montaña. Cuentan con jacuzzi privado, cocineta equipada, escritorio ejecutivo y finos acabados en maderas nobles.',
    amenities: ['Jacuzzi privado de relajación', 'Cocineta equipada', 'Desayuno buffet incluido', 'Escritorio ejecutivo & Wi-Fi', 'Balcón o terraza colonial'],
    en: {
      title: 'Premium Deluxe Room',
      count: '12 Rooms Available',
      tag: 'Jacuzzi & Balcony',
      capacity: '2 - 4 Guests',
      bed: '1 King Bed or 2 Queen Beds',
      description: '12 spacious rooms facing the pool or with mountain views. Featuring a private jacuzzi, equipped kitchenette, executive desk, and fine hardwood finishes.',
      amenities: ['Private relaxation jacuzzi', 'Equipped kitchenette', 'Buffet breakfast included', 'Executive desk & Wi-Fi', 'Colonial balcony or terrace']
    }
  },
  {
    id: 'suite-ejecutiva',
    category: 'suites',
    title: 'Suite Ejecutiva Copán',
    count: '2 Suites Disponibles',
    tag: 'Distinción Directiva',
    price: '$200',
    currency: 'USD / noche',
    capacity: 'Hasta 4 Huéspedes',
    bed: '2 Camas Queen Size',
    size: '68 m²',
    image: 'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (1).webp',
    gallery: [
      'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (1).webp',
      'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (2).webp',
      'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (6).webp',
      'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (10).webp',
      'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (27).webp',
      'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (28).webp',
      'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (30).webp',
      'assets/fotografias/habitaciones/suites-ejecutivas/SUITE EJECUTIVA (37).webp'
    ],
    description: '2 suites exclusivas en la tercera planta con balcón privado y vistas panorámicas al sur del valle. Incluyen amplia sala de estar independiente, cocineta y ambiente idóneo para directivos.',
    amenities: ['68 m² en 3ª planta con vistas al sur', 'Sala de estar & cocineta', 'Balcón privado panorámico', 'Desayuno buffet incluido', 'Escritorio corporativo & Wi-Fi'],
    en: {
      title: 'Copán Executive Suite',
      count: '2 Suites Available',
      tag: 'Executive Distinction',
      capacity: 'Up to 4 Guests',
      bed: '2 Queen Size Beds',
      description: '2 exclusive suites on the third floor with private balcony and panoramic views of the southern valley. Includes a spacious separate living room, kitchenette, and executive workspace.',
      amenities: ['68 m² on 3rd floor with southern views', 'Living room & kitchenette', 'Private panoramic balcony', 'Buffet breakfast included', 'Executive desk & Wi-Fi']
    }
  },
  {
    id: 'suite-familiar',
    category: 'suites',
    title: 'Suite Familiar Colonial',
    count: '1 Suite Disponible',
    tag: 'Amplitud Familiar',
    price: '$173',
    currency: 'USD / noche',
    capacity: 'Hasta 5 Huéspedes',
    bed: '1 Queen + 1 Matrimonial + 1 Futón',
    size: '55 m²',
    image: 'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (9).webp',
    gallery: [
      'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (9).webp',
      'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (10).webp',
      'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (11).webp',
      'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (12).webp',
      'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (13).webp',
      'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (14).webp',
      'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (15).webp',
      'assets/fotografias/habitaciones/suite-familiar/SUITE FAMILIAR (16).webp'
    ],
    description: '1 suite de 55 m² con cocineta equipada, acogedora sala de estar y capacidad para 5 personas. Perfecta para familias y comitivas asistentes a congresos y bodas.',
    amenities: ['55 m² con capacidad para 5 pax', 'Cocineta y comedor privado', 'Sala de estar integrada', 'Desayuno buffet incluido', 'Wi-Fi de alta velocidad'],
    en: {
      title: 'Colonial Family Suite',
      count: '1 Suite Available',
      tag: 'Family Spaciousness',
      capacity: 'Up to 5 Guests',
      bed: '1 Queen + 1 Double + 1 Futon',
      description: '1 55 m² suite with equipped kitchenette, cozy living area, and capacity for 5 guests. Ideal for families and delegations attending congresses and weddings.',
      amenities: ['55 m² with capacity for 5 guests', 'Kitchenette & private dining area', 'Integrated living room', 'Buffet breakfast included', 'High-speed Wi-Fi']
    }
  },
  {
    id: 'suite-luna-miel',
    category: 'suites',
    title: 'Suite Luna de Miel (Nupcial)',
    count: '1 Suite Disponible',
    tag: 'Máximo Romance',
    price: '$200',
    currency: 'USD / noche',
    capacity: '2 Huéspedes',
    bed: '1 Cama King Size',
    size: '54 m²',
    image: 'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (3).webp',
    gallery: [
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (3).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (4).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (8).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (9).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (11).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (16).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (17).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (18).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (19).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (22).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (23).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (24).webp',
      'assets/fotografias/habitaciones/suite-nupcial/SUITE HONEYMOON (26).webp'
    ],
    description: '1 suite nupcial en planta baja con patio privado contiguo a la piscina colonial, jacuzzi de relajación profunda, cama King y acceso directo a los jardines interiores botánicos.',
    amenities: ['Patio privado junto a la piscina', 'Jacuzzi de relajación profunda', 'Acceso directo a jardines botánicos', 'Desayuno buffet incluido', 'Amenidades VIP de bienvenida'],
    en: {
      title: 'Honeymoon Suite (Bridal)',
      count: '1 Suite Available',
      tag: 'Ultimate Romance',
      capacity: '2 Guests',
      bed: '1 King Size Bed',
      description: '1 ground-floor bridal suite with a private patio adjacent to the colonial pool, deep-soaking jacuzzi, King bed, and direct access to the interior botanical gardens.',
      amenities: ['Private patio beside the pool', 'Deep-soaking jacuzzi', 'Direct botanical garden access', 'Buffet breakfast included', 'VIP welcome amenities']
    }
  },
  {
    id: 'suite-presidencial',
    category: 'suites',
    title: 'Gran Suite Presidencial (Suite 259)',
    count: '1 Suite Única',
    tag: 'Cúspide del Lujo',
    price: '$173 - $220',
    currency: 'USD / noche',
    capacity: 'Hasta 4 Huéspedes',
    bed: '1 Cama King + Sala Imperial',
    size: '96 m²',
    image: 'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (15).webp',
    gallery: [
      'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (15).webp',
      'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (17).webp',
      'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (19).webp',
      'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (20).webp',
      'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (21).webp',
      'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (22).webp',
      'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (26).webp',
      'assets/fotografias/habitaciones/suite-presidencial/SUITE PRESIDENCIAL (34).webp'
    ],
    description: 'La estancia más emblemática del hotel, anfitriona de la princesa Sayako de Japón y John F. Kennedy Jr. 96 m² con amplia sala de reuniones privadas, techos altos con vigas maestras y vistas ininterrumpidas a la montaña.',
    amenities: ['96 m² de estancia imperial', 'Sala amplia para reuniones privadas', 'Anfitriona de dignatarios internacionales', 'Vistas panorámicas a la montaña', 'Desayuno buffet incluido'],
    en: {
      title: 'Grand Presidential Suite (Suite 259)',
      count: '1 Unique Suite',
      tag: 'Pinnacle of Luxury',
      capacity: 'Up to 4 Guests',
      bed: '1 King Bed + Imperial Lounge',
      description: 'The hotel’s most iconic suite, host to Princess Sayako of Japan and John F. Kennedy Jr. 96 m² with a spacious private meeting lounge, high beamed ceilings, and uninterrupted mountain views.',
      amenities: ['96 m² imperial suite', 'Spacious private meeting lounge', 'Host to international dignitaries', 'Panoramic mountain views', 'Buffet breakfast included']
    }
  }
];

let roomCrossfadeIntervals = [];

function clearRoomCrossfadeTimers() {
  roomCrossfadeIntervals.forEach(timer => {
    clearTimeout(timer);
    clearInterval(timer);
  });
  roomCrossfadeIntervals = [];
}

function initRoomCardsCrossfade(container) {
  clearRoomCrossfadeTimers();
  const roomContainers = container.querySelectorAll('.room-crossfade-container');

  roomContainers.forEach((box, cardIdx) => {
    const roomId = box.getAttribute('data-room-id');
    const room = roomsData.find(r => r.id === roomId);
    if (!room || !room.gallery || room.gallery.length <= 1) return;

    const layers = box.querySelectorAll('.room-crossfade-layer');
    if (layers.length < 2) return;

    let currentLayer = layers[0];
    let nextLayer = layers[1];
    let currentPhotoIdx = 0;

    const staggerDelay = (cardIdx * 1100) % 5500 + 800;

    const timeoutId = setTimeout(() => {
      const intervalId = setInterval(() => {
        const nextPhotoIdx = (currentPhotoIdx + 1) % room.gallery.length;
        const nextSrc = room.gallery[nextPhotoIdx];

        // Prepare incoming layer
        nextLayer.src = nextSrc;
        box.dataset.activePhotoIndex = nextPhotoIdx;

        // Trigger transition
        nextLayer.className = 'room-crossfade-layer fading-in';
        currentLayer.className = 'room-crossfade-layer fading-out';

        setTimeout(() => {
          currentPhotoIdx = nextPhotoIdx;
          nextLayer.className = 'room-crossfade-layer current';
          currentLayer.className = 'room-crossfade-layer next';

          // Swap references
          const temp = currentLayer;
          currentLayer = nextLayer;
          nextLayer = temp;
        }, 1600);
      }, 6500);

      roomCrossfadeIntervals.push(intervalId);
    }, staggerDelay);

    roomCrossfadeIntervals.push(timeoutId);
  });
}

function getLocalizedRoom(room) {
  if (getLang() === 'en' && room.en) {
    return { ...room, ...room.en };
  }
  return room;
}

window.openRoomLightbox = function(roomId) {
  const rawRoom = roomsData.find(r => r.id === roomId);
  if (!rawRoom) return;
  const room = getLocalizedRoom(rawRoom);
  const container = document.querySelector(`.room-crossfade-container[data-room-id="${roomId}"]`);
  const activeIndex = container ? parseInt(container.dataset.activePhotoIndex || '0', 10) : 0;
  openLightbox(room.gallery, activeIndex, room.title);
};

function initRoomFilters() {
  const container = document.getElementById('rooms-grid');
  const filterTabs = document.querySelectorAll('.filter-tab-btn');
  const pillIndicator = document.getElementById('filter-pill');

  if (!container) return;

  function updatePill(activeBtn) {
    if (!pillIndicator || !activeBtn) return;
    pillIndicator.style.width = `${activeBtn.offsetWidth}px`;
    pillIndicator.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
  }

  function renderRooms(filter = 'all') {
    container.innerHTML = '';
    const filtered = filter === 'all' 
      ? roomsData 
      : roomsData.filter(r => r.category === filter);

    filtered.forEach((rawRoom, index) => {
      const room = getLocalizedRoom(rawRoom);
      const staggerIndex = (index % 3) + 1;
      const card = document.createElement('div');
      card.className = `room-card group bg-white rounded-2xl overflow-hidden border border-neutral-200/80 shadow-luxury-card flex flex-col justify-between reveal-stagger stagger-delay-${staggerIndex}`;
      
      card.innerHTML = `
        <div>
          <div class="reveal-image stagger-delay-${staggerIndex} relative h-64 overflow-hidden cursor-pointer"
               onclick="openRoomLightbox('${room.id}')">
            
            <div class="room-crossfade-container" data-room-id="${room.id}" data-active-photo-index="0">
              <img src="${room.gallery[0]}" alt="${room.title}" class="room-crossfade-layer current" loading="lazy" decoding="async" />
              <img src="${room.gallery[1] || room.gallery[0]}" alt="${room.title}" class="room-crossfade-layer next" loading="lazy" decoding="async" />
            </div>

            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15 pointer-events-none z-10"></div>
            
            <div class="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-neutral-800 font-ui-sans shadow-sm z-20">
              ${room.tag}
            </div>

            <div class="absolute top-3.5 right-3.5 flex items-center gap-1.5 bg-black/50 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-ui-sans shadow-sm z-20">
              <i data-lucide="maximize-2" class="w-3 h-3 text-pink-300"></i>
              <span>${room.gallery.length} ${i18n('room_photos_expand', 'fotos (Ampliar)')}</span>
            </div>

            <div class="absolute bottom-3.5 left-4 right-4 flex justify-between items-end text-white pointer-events-none z-20">
              <div class="flex items-center gap-1.5 text-xs bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-white font-ui-sans">
                <i data-lucide="users" class="w-3.5 h-3.5 text-[#B8966C]"></i>
                <span class="text-[11px] font-medium">${room.capacity}</span>
              </div>
              <div class="flex items-center gap-1.5 text-xs bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-white font-ui-sans">
                <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-[#B8966C]"></i>
                <span class="text-[11px] font-medium">${room.size}</span>
              </div>
            </div>
          </div>

          <div class="p-6 pb-4">
            <h3 class="text-xl font-bold font-editorial-serif text-neutral-900 mb-2 group-hover:text-[#A81C53] transition-colors leading-snug cursor-pointer" onclick="openRoomModal('${room.id}')">
              ${room.title}
            </h3>
            <p class="text-xs text-[#535559] leading-relaxed line-clamp-2 mb-4 font-ui-sans">
              ${room.description}
            </p>

            <div class="flex flex-wrap gap-1.5 mb-2 font-ui-sans">
              ${room.amenities.slice(0, 2).map(a => `
                <span class="text-[10px] bg-neutral-100 text-neutral-700 font-medium px-2 py-0.5 rounded flex items-center gap-1">
                  <i data-lucide="check" class="w-3 h-3 text-[#A81C53]"></i> ${a}
                </span>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="p-6 pt-0 flex items-center gap-3 font-ui-sans">
          <button onclick="openRoomModal('${room.id}')" class="flex-1 text-center py-2.5 px-3 rounded-xl border border-neutral-300 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 hover:border-neutral-400 transition-colors cursor-pointer flex items-center justify-center gap-1.5">
            <i data-lucide="info" class="w-3.5 h-3.5 text-[#A81C53]"></i>
            <span>${i18n('room_details_btn', 'Ver Detalles')}</span>
          </button>
          <button onclick="openBookingFromRoom('${room.title}')" class="btn-shimmer flex-1 text-center py-2.5 px-3 rounded-xl bg-[#A81C53] hover:bg-[#871440] text-xs font-semibold text-white transition-all shadow-sm hover:shadow-md cursor-pointer">
            ${i18n('room_book_btn', 'Reservar')}
          </button>
        </div>
      `;

      container.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();
    initScrollAnimations();
    initRoomCardsCrossfade(container);
  }

  renderRooms('all');

  const initialActive = document.querySelector('.filter-tab-btn.active');
  if (initialActive) updatePill(initialActive);

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      updatePill(tab);
      const filter = tab.getAttribute('data-filter');
      renderRooms(filter);
    });
  });

  window.addEventListener('hmc:languageChanged', () => {
    const currentActive = document.querySelector('.filter-tab-btn.active');
    const activeFilter = currentActive ? currentActive.getAttribute('data-filter') : 'all';
    renderRooms(activeFilter);
    if (currentActive) updatePill(currentActive);
  });

  window.addEventListener('resize', () => {
    const currentActive = document.querySelector('.filter-tab-btn.active');
    if (currentActive) updatePill(currentActive);
  });
}

/* ==========================================================================
   11. EXPERIENCIAS & ENTORNO CAROUSEL
   ========================================================================== */
function initExperiencesCarousel() {
  const track = document.getElementById('experiences-track');
  const prevBtn = document.getElementById('prev-experience-btn');
  const nextBtn = document.getElementById('next-experience-btn');
  const progressBar = document.getElementById('experiences-progress-thumb');

  if (!track) return;

  function updateProgressBar() {
    if (!progressBar) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) {
      progressBar.style.width = '100%';
      return;
    }
    const currentScroll = track.scrollLeft;
    const percentage = Math.min(100, Math.max(15, (currentScroll / maxScroll) * 100));
    progressBar.style.width = `${percentage}%`;
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: 390, behavior: 'smooth' });
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -390, behavior: 'smooth' });
    });
  }

  track.addEventListener('scroll', updateProgressBar, { passive: true });
  updateProgressBar();
}

const conciergeTopicsEn = {
  'Parque Arqueológico Copán Ruinas': 'Copán Ruinas Archaeological Park',
  'Parque de Aves Macaw Mountain': 'Macaw Mountain Bird Park',
  'Tour de Café Finca Santa Isabel': 'Finca Santa Isabel Coffee Tour',
  'Aguas Termales Luna Jaguar': 'Luna Jaguar Hot Springs',
  'Senderismo en Los Sapos & Las Sepulturas': 'Los Sapos & Las Sepulturas Hiking',
  'Itinerario de Incentivos': 'Incentive Tour Itinerary',
  'Itinerario de Experiencias': 'Experiences Itinerary'
};

window.openConciergeModal = function(topic = 'Itinerario de Experiencias') {
  const backdrop = document.getElementById('modal-backdrop');
  const modalContainer = document.getElementById('room-detail-modal');
  const displayTopic = (getLang() === 'en' && conciergeTopicsEn[topic]) ? conciergeTopicsEn[topic] : topic;

  modalContainer.innerHTML = `
    <div class="relative bg-white rounded-2xl max-w-lg w-full shadow-luxury-floating p-6 md:p-8 animate-modal-appear border border-neutral-100 font-ui-sans">
      <button onclick="closeAllModals()" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 transition-colors cursor-pointer">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>

      <div class="text-center mb-6">
        <span class="kicker-tag block mb-1">${i18n('concierge_kicker', 'Servicio de Concierge Exclusivo')}</span>
        <h3 class="text-2xl font-bold font-editorial-serif text-neutral-900">${i18n('concierge_title', 'Planifique su Experiencia')}</h3>
        <p class="text-xs text-[#535559] mt-1">${i18n('concierge_sub', 'Guías bilingües certificados, entradas VIP a parques y transporte privado.')}</p>
      </div>

      <div class="bg-brand-pearl p-4 rounded-xl border border-neutral-200/60 mb-5 text-xs">
        <span class="text-neutral-500 block text-[11px]">${i18n('concierge_selected', 'Interés Seleccionado:')}</span>
        <span class="font-bold text-neutral-900 text-sm flex items-center gap-1.5 mt-0.5">
          <i data-lucide="compass" class="w-4 h-4 text-[#A81C53]"></i>
          ${displayTopic}
        </span>
      </div>

      <form id="concierge-form" class="space-y-3" onsubmit="handleConciergeSubmit(event, '${displayTopic.replace(/'/g, "\\'")}')">
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-1">${i18n('concierge_name', 'Nombre Completo')}</label>
          <input type="text" required placeholder="${i18n('concierge_name_ph', 'Ej. Roberto Sánchez')}" class="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 focus:border-[#A81C53] focus:ring-1 focus:ring-[#A81C53] outline-none text-xs font-sans" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-1">${i18n('concierge_wa', 'WhatsApp de Contacto')}</label>
            <input type="tel" required placeholder="+504 9979-8531" class="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 focus:border-[#A81C53] focus:ring-1 focus:ring-[#A81C53] outline-none text-xs font-sans" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-1">${i18n('concierge_date', 'Fecha Estimada')}</label>
            <input type="text" required placeholder="${i18n('concierge_date_ph', 'Ej. Noviembre 2026')}" class="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 focus:border-[#A81C53] focus:ring-1 focus:ring-[#A81C53] outline-none text-xs font-sans" />
          </div>
        </div>

        <button type="submit" class="btn-shimmer w-full py-3 px-4 rounded-lg bg-[#A81C53] hover:bg-[#871440] text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg mt-3 flex items-center justify-center gap-2 cursor-pointer">
          <i data-lucide="send" class="w-4 h-4"></i>
          <span>${i18n('concierge_submit', 'Coordinar con Concierge Marina (+504 9979-8531)')}</span>
        </button>
      </form>
    </div>
  `;

  backdrop.classList.remove('hidden');
  backdrop.classList.add('flex');
  modalContainer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  if (window.lucide) lucide.createIcons();
};

window.handleConciergeSubmit = function(e, topic) {
  e.preventDefault();
  closeAllModals();
  const msg = getLang() === 'en'
    ? `Request for "${topic}" coordinated. Our concierge will contact you shortly.`
    : `Solicitud para "${topic}" coordinada. Nuestro concierge le contactará enseguida.`;
  showToast(msg, 'success');
};

/* ==========================================================================
   12. MODALS & POPUPS CON SLIDER/GALERÍA FOTOGRÁFICA INTERACTIVA
   ========================================================================== */
function initModals() {
  const backdrop = document.getElementById('modal-backdrop');
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeAllModals();
      }
    });
  }
}

function closeAllModals() {
  const backdrop = document.getElementById('modal-backdrop');
  if (backdrop) {
    backdrop.classList.add('hidden');
    backdrop.classList.remove('flex');
  }
  document.querySelectorAll('.app-modal').forEach(modal => {
    modal.classList.add('hidden');
  });
  document.body.style.overflow = 'auto';
}

window.openRoomModal = function(roomId) {
  const rawRoom = roomsData.find(r => r.id === roomId);
  if (!rawRoom) return;
  const room = getLocalizedRoom(rawRoom);

  activeModalRoom = room;
  activeModalImageIndex = 0;

  const backdrop = document.getElementById('modal-backdrop');
  const modalContainer = document.getElementById('room-detail-modal');

  modalContainer.innerHTML = `
    <div class="relative bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-luxury-floating p-6 md:p-8 animate-modal-appear border border-neutral-100 font-ui-sans">
      <button onclick="closeAllModals()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors z-20 cursor-pointer shadow-md" aria-label="${i18n('legal_close_aria', 'Cerrar modal')}">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <!-- Carrusel / Slider Principal de Fotos -->
      <div class="relative rounded-2xl overflow-hidden mb-6 bg-neutral-900 shadow-lg">
        <div class="relative h-72 sm:h-96 w-full flex items-center justify-center overflow-hidden cursor-zoom-in" onclick="openLightbox(${JSON.stringify(room.gallery).replace(/"/g, '&quot;')}, activeModalImageIndex, '${room.title}')">
          <img id="room-modal-main-img" src="${room.gallery[0]}" alt="${room.title}" class="w-full h-full object-cover transition-opacity duration-300" loading="lazy" decoding="async" />
          
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none"></div>

          <!-- Botones de Navegación de Fotos -->
          <button type="button" onclick="event.stopPropagation(); prevRoomModalImage();" class="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-brand-primary text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-md z-10">
            <i data-lucide="chevron-left" class="w-5 h-5"></i>
          </button>
          
          <button type="button" onclick="event.stopPropagation(); nextRoomModalImage();" class="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-brand-primary text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-md z-10">
            <i data-lucide="chevron-right" class="w-5 h-5"></i>
          </button>

          <!-- Badges de Encabezado sobre la Foto -->
          <div class="absolute top-4 left-4 flex items-center gap-2 z-10">
            <span class="inline-block bg-[#A81C53] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white shadow-md">
              ${room.tag}
            </span>
          </div>

          <!-- Contador de Fotos en Vivo & Lupa -->
          <div class="absolute top-4 right-16 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white/90 z-10 flex items-center gap-1.5 border border-white/20">
            <i data-lucide="zoom-in" class="w-3.5 h-3.5 text-pink-300"></i>
            <span><strong id="room-modal-img-index">1</strong> / ${room.gallery.length} ${i18n('room_modal_expand', '(Ampliar)')}</span>
          </div>

          <!-- Información Inferior de la Tarjeta -->
          <div class="absolute bottom-4 left-5 right-5 text-white flex justify-between items-end z-10 pointer-events-none">
            <div>
              <h2 class="text-2xl md:text-3xl font-bold font-editorial-serif leading-tight">${room.title}</h2>
              <div class="flex items-center gap-3 text-xs text-neutral-200 mt-1">
                <span><i data-lucide="maximize-2" class="w-3.5 h-3.5 inline mr-1 text-pink-300"></i>${room.size}</span>
                <span><i data-lucide="users" class="w-3.5 h-3.5 inline mr-1 text-pink-300"></i>${room.capacity}</span>
                <span><i data-lucide="bed-double" class="w-3.5 h-3.5 inline mr-1 text-pink-300"></i>${room.bed}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Tira de Miniaturas (Filmstrip Thumbnails) -->
        <div id="room-modal-thumbs-track" class="flex gap-2 p-3 bg-neutral-950 overflow-x-auto scrollbar-none border-t border-neutral-800">
          ${room.gallery.map((img, idx) => `
            <button type="button" onclick="changeRoomModalImage(${idx})" class="room-thumb-btn w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${idx === 0 ? 'border-brand-primary opacity-100 scale-105' : 'border-transparent opacity-60 hover:opacity-100'}" data-index="${idx}">
              <img src="${img}" alt="${idx + 1}" class="w-full h-full object-cover" loading="lazy" decoding="async" />
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Descripción & Amenidades -->
      <div class="space-y-5">
        <div>
          <span class="kicker-tag block mb-1">${i18n('room_modal_inv_label', 'Inventario Oficial')}</span>
          <p class="text-xs font-semibold text-neutral-800">${room.count} ${i18n('room_modal_inv_suffix', 'en nuestro complejo colonial de 54 estancias')}</p>
        </div>

        <div>
          <span class="kicker-tag block mb-1">${i18n('room_modal_desc_label', 'Descripción de la Estancia')}</span>
          <p class="text-[#535559] text-sm leading-relaxed">${room.description}</p>
        </div>

        <div>
          <span class="kicker-tag block mb-2.5">${i18n('room_modal_amen_label', 'Amenidades Corporativas & de Lujo')}</span>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${room.amenities.map(amenity => `
              <div class="flex items-center gap-2.5 p-2.5 bg-[#F8F9FA] rounded-xl border border-neutral-100 text-xs font-medium text-neutral-700">
                <i data-lucide="check" class="w-3.5 h-3.5 text-[#A81C53] shrink-0"></i>
                <span>${amenity}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row items-center gap-3">
          <button onclick="closeAllModals()" class="w-full sm:w-1/3 py-3 rounded-xl border border-neutral-300 font-semibold text-xs text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer">
            ${i18n('room_modal_close', 'Cerrar')}
          </button>
          <button onclick="openBookingFromRoom('${room.title}')" class="btn-shimmer w-full sm:w-2/3 py-3 rounded-xl bg-[#A81C53] hover:bg-[#871440] text-white font-semibold text-xs tracking-wide transition-colors shadow flex items-center justify-center gap-2 cursor-pointer">
            <i data-lucide="calendar-check" class="w-4 h-4"></i>
            <span>${i18n('room_modal_confirm', 'Confirmar Selección y Reservar')}</span>
          </button>
        </div>
      </div>
    </div>
  `;

  backdrop.classList.remove('hidden');
  backdrop.classList.add('flex');
  modalContainer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  if (window.lucide) lucide.createIcons();
};

window.changeRoomModalImage = function(index) {
  if (!activeModalRoom || !activeModalRoom.gallery) return;
  if (index < 0) index = activeModalRoom.gallery.length - 1;
  if (index >= activeModalRoom.gallery.length) index = 0;

  activeModalImageIndex = index;
  const mainImg = document.getElementById('room-modal-main-img');
  const indexDisplay = document.getElementById('room-modal-img-index');

  if (mainImg) {
    mainImg.style.opacity = '0.4';
    setTimeout(() => {
      mainImg.src = activeModalRoom.gallery[activeModalImageIndex];
      mainImg.style.opacity = '1';
    }, 120);
  }

  if (indexDisplay) {
    indexDisplay.textContent = activeModalImageIndex + 1;
  }

  document.querySelectorAll('.room-thumb-btn').forEach((btn, idx) => {
    if (idx === activeModalImageIndex) {
      btn.classList.add('border-brand-primary', 'opacity-100', 'scale-105');
      btn.classList.remove('border-transparent', 'opacity-60');
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    } else {
      btn.classList.remove('border-brand-primary', 'opacity-100', 'scale-105');
      btn.classList.add('border-transparent', 'opacity-60');
    }
  });
};

window.prevRoomModalImage = function() {
  window.changeRoomModalImage(activeModalImageIndex - 1);
};

window.nextRoomModalImage = function() {
  window.changeRoomModalImage(activeModalImageIndex + 1);
};

window.openBookingFromRoom = function(roomTitle, price) {
  closeAllModals();
  const isFile = window.location.protocol === 'file:';
  window.location.href = isFile ? 'reservar.html' : '/reservar';
};

function openAvailabilityModal(data) {
  const backdrop = document.getElementById('modal-backdrop');
  const modalContainer = document.getElementById('room-detail-modal');

  modalContainer.innerHTML = `
    <div class="relative bg-white rounded-2xl max-w-lg w-full shadow-luxury-floating p-6 md:p-8 animate-modal-appear border border-neutral-100 font-ui-sans">
      <button onclick="closeAllModals()" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-500 transition-colors cursor-pointer">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>

      <div class="text-center mb-6">
        <span class="kicker-tag block mb-1">Disponibilidad Garantizada</span>
        <h3 class="text-2xl font-bold font-editorial-serif text-neutral-900">Reserva Directa Preferencial</h3>
        <p class="text-xs text-[#535559] mt-1">Mejor tarifa oficial garantizada y desayuno buffet incluido en Restaurante Glifos.</p>
      </div>

      <div class="bg-[#F8F9FA] p-4 rounded-xl border border-neutral-200/60 space-y-2 mb-5 text-xs">
        <div class="flex justify-between items-center text-neutral-600">
          <span class="flex items-center gap-1.5"><i data-lucide="calendar" class="w-3.5 h-3.5 text-[#A81C53]"></i> Llegada / Salida:</span>
          <span class="font-semibold text-neutral-900">${data.checkin} al ${data.checkout}</span>
        </div>
        <div class="flex justify-between items-center text-neutral-600">
          <span class="flex items-center gap-1.5"><i data-lucide="users" class="w-3.5 h-3.5 text-[#A81C53]"></i> Huéspedes:</span>
          <span class="font-semibold text-neutral-900">${data.guests || guestState.label}</span>
        </div>
        <div class="flex justify-between items-center text-neutral-600">
          <span class="flex items-center gap-1.5"><i data-lucide="bed" class="w-3.5 h-3.5 text-[#A81C53]"></i> Estancia:</span>
          <span class="font-semibold text-[#A81C53]">${data.roomType || selectedRoomType}</span>
        </div>
      </div>

      <form id="direct-booking-form" class="space-y-3" onsubmit="handleDirectBookingSubmit(event)">
        <div>
          <label class="block text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-1">Nombre Completo</label>
          <input type="text" required placeholder="Ej. Lic. Carlos Martínez" class="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 focus:border-[#A81C53] focus:ring-1 focus:ring-[#A81C53] outline-none text-xs font-sans" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-1">Correo Electrónico</label>
            <input type="email" required placeholder="ejecutivo@empresa.com" class="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 focus:border-[#A81C53] focus:ring-1 focus:ring-[#A81C53] outline-none text-xs font-sans" />
          </div>
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-wider text-neutral-600 mb-1">WhatsApp / Teléfono</label>
            <input type="tel" required placeholder="+504 9979-8531" class="w-full px-3.5 py-2.5 rounded-lg border border-neutral-200 focus:border-[#A81C53] focus:ring-1 focus:ring-[#A81C53] outline-none text-xs font-sans" />
          </div>
        </div>

        <button type="submit" class="btn-shimmer w-full py-3 px-4 rounded-lg bg-[#A81C53] hover:bg-[#871440] text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg mt-3 flex items-center justify-center gap-2 cursor-pointer">
          <i data-lucide="check" class="w-4 h-4"></i>
          <span>Confirmar Solicitud de Reserva</span>
        </button>
      </form>
    </div>
  `;

  backdrop.classList.remove('hidden');
  backdrop.classList.add('flex');
  modalContainer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  if (window.lucide) lucide.createIcons();
}

window.handleDirectBookingSubmit = function(e) {
  e.preventDefault();
  closeAllModals();
  showToast('Solicitud de reserva recibida con éxito. Nuestro equipo de recepción le contactará en breve.', 'success');
};

/* ==========================================================================
   13. GASTRONOMY & MENU MODAL
   ========================================================================== */
const menuData = {
  desayunos: [
    { name: 'Desayuno Buffet Glifos (6:00 a.m. - 10:00 a.m.)', desc: 'El desayuno más celebrado de Copán: huevos al gusto, frijoles refritos artesanales, plátano maduro, quesos y embutidos regionales, frutas frescas del valle y pan horneado.', price: 'Incluido / $12.00', enName: 'Glifos Buffet Breakfast (6:00 a.m. - 10:00 a.m.)', enDesc: 'Copán’s most celebrated breakfast: made-to-order eggs, artisan refried beans, sweet plantains, regional cheeses and cold cuts, fresh valley fruits, and freshly baked bread.', enPrice: 'Included / $12.00' },
    { name: 'Desayuno Típico Copaneco', desc: 'Huevos de campo, frijoles refritos, plátano maduro frito, queso fresco de hacienda, mantequilla crema y tortillas de maíz hechas a mano.', price: '$9.50', enName: 'Traditional Copán Breakfast', enDesc: 'Farm-fresh eggs, refried beans, fried sweet plantain, ranch fresh cheese, crema butter, and handmade corn tortillas.', enPrice: '$9.50' },
    { name: 'Tostadas Francesas con Frutas del Bosque', desc: 'Pan brioche artesanal dorado a la mantequilla con miel de abeja de altura y frutas silvestres.', price: '$8.50', enName: 'Brioche French Toast with Wild Berries', enDesc: 'Artisan butter-toasted brioche bread served with highland honey and wild berries.', enPrice: '$8.50' }
  ],
  platos: [
    { name: 'Tradicional Cazuela de Cerdo Copaneca', desc: 'Platillo insignia de la casa: carne de cerdo tierna cocida a fuego lento en reducción aromática de especias locales, hierbas silvestres y maíz criollo.', price: '$22.00', enName: 'Traditional Copán Pork Cazuela', enDesc: 'Our signature dish: tender pork slow-cooked in an aromatic reduction of local spices, wild herbs, and heritage corn.', enPrice: '$22.00' },
    { name: 'Cortes Finos a la Parrilla de Leña', desc: 'Selección de lomo y cortes de res madurados a la brasa con guarnición de vegetales asados y puré rústico.', price: '$26.00', enName: 'Wood-Fired Prime Cuts', enDesc: 'Curated tenderloin and aged beef cuts grilled over wood embers, served with roasted vegetables and rustic mash.', enPrice: '$26.00' },
    { name: 'Filete Glifos en Reducción de Café Welchez & Cacao', desc: 'Medallón a la parrilla salseado con demi-glace de café arábica de Finca Santa Isabel y notas de cacao fino de aroma.', price: '$24.50', enName: 'Glifos Fillet in Welchez Coffee & Cacao Reduction', enDesc: 'Grilled beef medallion glazed with Finca Santa Isabel Arabica coffee demi-glace and fine aroma cacao notes.', enPrice: '$24.50' },
    { name: 'Pechuga Colonial en Salsa de Loroco', desc: 'Pechuga de pastoreo rellena en salsa aterciopelada de flor de loroco fresca cosechada en el occidente.', price: '$18.50', enName: 'Colonial Chicken Breast in Loroco Sauce', enDesc: 'Free-range stuffed chicken breast in a velvety sauce of fresh loroco blossoms harvested in western Honduras.', enPrice: '$18.50' }
  ],
  cafe: [
    { name: 'Café de Finca Santa Isabel (San Jerónimo)', desc: 'Cultivado bajo sombra a 1,000 - 1,300 msnm por la familia Welchez desde 1950. Taza balanceada con notas a chocolate y acidez brillante.', price: '$4.50', enName: 'Finca Santa Isabel Coffee (San Jerónimo)', enDesc: 'Shade-grown at 1,000 - 1,300 masl by the Welchez family since 1950. Balanced cup with chocolate notes and bright acidity.', enPrice: '$4.50' },
    { name: 'Espresso Doble Jaguar', desc: 'Extracción balanceada 100% arábica con crema densa color avellana y retrogusto prolongado.', price: '$3.50', enName: 'Double Jaguar Espresso', enDesc: 'Balanced 100% Arabica extraction with rich hazelnut crema and a lingering finish.', enPrice: '$3.50' },
    { name: 'Delirio de Chocolate (Sin Azúcar / Sin Gluten)', desc: 'Especialidad saludable de Welchez Cafe elaborada con cacao puro maya y base de nueces.', price: '$6.50', enName: 'Chocolate Delirium (Sugar-Free / Gluten-Free)', enDesc: 'Healthy Welchez Cafe specialty crafted with pure Mayan cacao and a nut base.', enPrice: '$6.50' },
    { name: 'Pastel de Galleta Oreo & Flan de Coco Artesanal', desc: 'Clásicos de la repostería fina artesanal de Welchez Cafe frente al Parque Central.', price: '$5.50', enName: 'Oreo Cookie Cake & Artisan Coconut Flan', enDesc: 'Fine artisan pastry classics from Welchez Cafe across from Central Park.', enPrice: '$5.50' }
  ],
  cocteleria: [
    { name: 'Cóctel Jaguar Venado (Signature)', desc: 'Destilado premium infusionado con botánicos locales, flor de jamaica, licor de café Welchez y toque de chile.', price: '$9.50', enName: 'Jaguar Venado Cocktail (Signature)', enDesc: 'Premium spirit infused with local botanicals, hibiscus flower, Welchez coffee liqueur, and a hint of chili.', enPrice: '$9.50' },
    { name: 'Gin & Tonic con Hierbas de la Selva Copaneca', desc: 'Ginebra botánica, infusión de albahaca fresca del jardín colonial, pimienta gorda y tónica premium.', price: '$11.00', enName: 'Copán Rainforest Herbal Gin & Tonic', enDesc: 'Botanical gin, fresh colonial garden basil infusion, allspice, and premium tonic water.', enPrice: '$11.00' },
    { name: 'Selección de Vinos Internacionales & Rones de Reserva', desc: 'Cava selecta de tintos y blancos de guarda, rones añejos centroamericanos y licores premium.', price: '$10.00', enName: 'International Wines & Reserve Rums Selection', enDesc: 'Curated cellar of vintage reds and whites, aged Central American rums, and top-shelf spirits.', enPrice: '$10.00' }
  ]
};

function initGastronomyMenu() {
  const menuBtn = document.getElementById('open-menu-modal-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      openMenuModal();
    });
  }
}

window.openMenuModal = function() {
  const url = 'https://linktr.ee/hmcopan';
  const w = Math.min(540, window.screen.availWidth - 40);
  const h = Math.min(780, window.screen.availHeight - 60);
  const left = Math.round((window.screen.availWidth - w) / 2);
  const top = Math.round((window.screen.availHeight - h) / 2);
  const popup = window.open(
    url,
    'CartaGastronomicaHMC',
    `width=${w},height=${h},left=${left},top=${top},scrollbars=yes,resizable=yes`
  );
  if (!popup || popup.closed || typeof popup.closed === 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

function renderMenuItems(category) {
  const items = menuData[category] || [];
  const isEn = getLang() === 'en';
  return items.map(item => `
    <div class="flex justify-between items-baseline border-b border-neutral-100 pb-3">
      <div class="pr-4 max-w-[80%]">
        <h4 class="text-base font-semibold font-editorial-serif text-neutral-900">${isEn ? item.enName : item.name}</h4>
        <p class="text-xs text-[#535559] mt-0.5 leading-relaxed font-ui-sans">${isEn ? item.enDesc : item.desc}</p>
      </div>
      <div class="text-right font-ui-sans">
        <span class="text-sm font-bold text-[#A81C53]">${isEn ? item.enPrice : item.price}</span>
      </div>
    </div>
  `).join('');
}

window.switchMenuTab = function(category) {
  const container = document.getElementById('menu-items-list');
  if (container) {
    container.innerHTML = renderMenuItems(category);
  }

  document.querySelectorAll('.menu-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-tab') === category) {
      btn.classList.add('bg-[#A81C53]', 'text-white');
      btn.classList.remove('bg-[#F8F9FA]', 'text-neutral-600');
    } else {
      btn.classList.remove('bg-[#A81C53]', 'text-white');
      btn.classList.add('bg-[#F8F9FA]', 'text-neutral-600');
    }
  });
};

/* ==========================================================================
   14. CONVENTION CENTER BENTO & EVENT QUOTE
   ========================================================================= */
function initEventQuoteForm() {
  const eventForm = document.getElementById('event-quote-form');
  if (eventForm) {
    eventForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const eventType = document.getElementById('selected-event-label')?.textContent?.trim() || selectedEventType;
      const pax = document.getElementById('event-pax')?.value?.trim() || '';
      const estDate = document.getElementById('event-date')?.value?.trim() || '';
      const organizer = document.getElementById('event-organizer')?.value?.trim() || '';
      const email = document.getElementById('event-email')?.value?.trim() || '';
      const whatsapp = document.getElementById('event-whatsapp')?.value?.trim() || '';

      const isEn = getLang() === 'en';
      const message = isEn
        ? `Hello Hotel Marina Copán! I would like to request a MICE / Event proposal:\n• Event Type: ${eventType}\n• Estimated Guests: ${pax}\n• Estimated Date: ${estDate}\n• Organizer: ${organizer}\n• Email: ${email}\n• WhatsApp: ${whatsapp}`
        : `¡Hola Hotel Marina Copán! Deseo solicitar una propuesta para evento / MICE:\n• Tipo de Evento: ${eventType}\n• Nº Asistentes: ${pax}\n• Fecha Estimada: ${estDate}\n• Organizador: ${organizer}\n• Correo: ${email}\n• WhatsApp: ${whatsapp}`;

      const waUrl = `https://wa.me/50499798531?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      showToast(i18n('toast_event_quote', 'Abriendo WhatsApp (+504 9979-8531) con su solicitud de propuesta para evento.'), 'success');
      eventForm.reset();
    });
  }
}

/* ==========================================================================
   15. TESTIMONIALS SLIDER
   ========================================================================== */
function initTestimonials() {
  const nextBtn = document.getElementById('next-testimonial-btn');
  const prevBtn = document.getElementById('prev-testimonial-btn');
  const track = document.getElementById('testimonials-track');

  if (nextBtn && prevBtn && track) {
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: 380, behavior: 'smooth' });
    });
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -380, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   16. 3D TILT EFFECT ON CARDS
   ========================================================================== */
function init3DTilt() {
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* ==========================================================================
   17. CINEMATIC SCROLL REVEAL & PARALLAX ENGINE
   ========================================================================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.reveal-image, .reveal-stagger');

  if (!('IntersectionObserver' in window)) {
    // Fallback: Si el navegador no soporta IntersectionObserver, mostrar todo
    elements.forEach(el => el.classList.add('is-revealed', 'revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed', 'revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '50px 0px' // Dispara justo antes de entrar al viewport
  });

  elements.forEach(el => {
    if (!el.classList.contains('is-revealed')) {
      observer.observe(el);
    }
  });

  // Safety Fallback Timeout (Garantiza visibilidad 100% libre de bloqueos)
  setTimeout(() => {
    document.querySelectorAll('.reveal-image:not(.is-revealed)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add('is-revealed', 'revealed');
      }
    });
  }, 600);
}

function initParallaxEffects() {
  const parallaxItems = document.querySelectorAll('.parallax-item');
  if (parallaxItems.length === 0) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    parallaxItems.forEach(el => {
      const speed = parseFloat(el.getAttribute('data-speed')) || 0.05;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (window.innerHeight - rect.top) * speed;
        el.style.transform = `translateY(-${offset}px)`;
      }
    });
  }, { passive: true });
}

/* ==========================================================================
   18. TOAST NOTIFICATIONS
   ========================================================================== */
function showToast(message, type = 'info') {
  const toastContainer = document.getElementById('toast-container');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  const bgClass = type === 'success' ? 'bg-[#A81C53]' : (type === 'error' ? 'bg-red-700' : 'bg-neutral-900');
  const iconName = type === 'success' ? 'check' : (type === 'error' ? 'alert-circle' : 'info');

  toast.className = `p-3.5 px-4 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2.5 text-white transition-all transform duration-300 translate-y-4 opacity-0 font-ui-sans ${bgClass}`;
  
  toast.innerHTML = `
    <i data-lucide="${iconName}" class="w-4 h-4 shrink-0"></i>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4500);
}

/* ==========================================================================
   19. SMOOTH SCROLL HELPER
   ========================================================================== */
window.scrollToSection = function(id) {
  const element = document.getElementById(id);
  if (element) {
    const offset = 70;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

/* ==========================================================================
   20. LEGAL MODAL & POLICIES ENGINE (Footer Drawers)
   ========================================================================== */
const legalModalData = {
  terminos: {
    kicker: 'Políticas de Hospedaje & Convivencia',
    title: 'Términos del Servicio',
    icon: 'file-text',
    badge: 'Vigente 2026',
    sections: [
      {
        heading: '1. Horarios Oficiales de Registro (Check-In / Check-Out)',
        content: 'El horario oficial de ingreso (**Check-in**) es a partir de las **15:00 horas**. El horario de entrega de habitación (**Check-out**) es hasta las **12:00 horas** (mediodía). Solicitudes de *Early Check-in* o *Late Check-out* están sujetas a disponibilidad y pueden generar cargos adicionales previa coordinación con recepción.'
      },
      {
        heading: '2. Desayuno Buffet de Cortesía',
        content: 'Todas nuestras tarifas individuales y de grupo incluyen desayuno buffet diario servido en el **Restaurante Glifos** de **6:00 a.m. a 10:00 a.m.** con estaciones calientes, frutas tropicales, repostería artesanal y café de altura Welchez.'
      },
      {
        heading: '3. Política de Cancelaciones y Modificaciones',
        content: 'Las reservas individuales pueden cancelarse o modificarse sin penalidad hasta **48 horas antes** de la fecha de llegada. Cancelaciones efectuadas con menos de 48 horas de anticipación o situaciones de *No-Show* (no presentación) generarán el cargo automático del 100% de la primera noche más impuestos de ley.'
      },
      {
        heading: '4. Formas de Pago y Depósito de Garantía',
        content: 'Se aceptan tarjetas de crédito y débito internacionales (Visa, MasterCard, American Express), transferencias bancarias y efectivo en Dólares Estadounidenses (USD) o Lempiras Hondureños (HNL) a la tasa de cambio bancaria oficial del día. Se solicitará una tarjeta de crédito o depósito en garantía al momento del check-in para consumos incidentales.'
      },
      {
        heading: '5. Estadía de Menores y Política Libre de Humo',
        content: 'Hasta dos niños menores de 5 años pueden hospedarse sin costo compartiendo las camas existentes con sus padres o tutores. El Hotel Marina Copán es un establecimiento **100% Libre de Humo de Tabaco** en todas sus 54 estancias y salones cerrados conforme a la legislación nacional.'
      }
    ]
  },
  privacidad: {
    kicker: 'Seguridad Digital & Protección de Datos',
    title: 'Política de Privacidad',
    icon: 'shield-check',
    badge: 'Confidencialidad Garantizada',
    sections: [
      {
        heading: '1. Compromiso de Protección de Datos',
        content: 'Hotel Marina Copán respeta profundamente su privacidad. Toda la información suministrada durante procesos de consulta, cotización corporativa MICE o reservas digitales es tratada con absoluta reserva y bajo estándares internacionales de encriptación.'
      },
      {
        heading: '2. Información Recopilada',
        content: 'Únicamente recopilamos los datos estrictamente necesarios para procesar su hospedaje y eventos: nombre completo, documento de identidad o pasaporte, correo electrónico, número telefónico/WhatsApp y preferencias de estancia o requerimientos dietéticos.'
      },
      {
        heading: '3. Seguridad en Pagos Electrónicos',
        content: 'Las transacciones y validaciones de tarjetas bancarias se ejecutan mediante pasarelas de pago certificadas con cifrado SSL/TLS de 256 bits. El hotel no almacena códigos de seguridad CVV ni datos sensibles de tarjetas en servidores locales.'
      },
      {
        heading: '4. No Comercialización a Terceros',
        content: 'Sus datos personales **nunca serán vendidos, alquilados, cedidos ni transferidos** a empresas externas de publicidad o comercialización masiva. Las comunicaciones del Club Exclusivo solo se enviarán con su consentimiento previo.'
      },
      {
        heading: '5. Ejercicio de Derechos ARCO',
        content: 'Usted puede ejercer en cualquier momento sus derechos de Acceso, Rectificación, Cancelación y Oposición escribiendo directamente a nuestro equipo de privacidad en: **privacidad@hotelmarinacopan.com**.'
      }
    ]
  },
  sostenibilidad: {
    kicker: 'Compromiso Ambiental & Comunitario',
    title: 'Sostenibilidad MICE & Ecosistema Copán',
    icon: 'leaf',
    badge: 'Destino Verde & Huella Responsable',
    sections: [
      {
        heading: '1. Eventos & Convenciones MICE Sostenibles',
        content: 'Nuestro Centro de Convenciones de 1,219 m² opera bajo directrices de eficiencia energética: iluminación 100% LED de bajo consumo, climatización inverter de última generación con refrigerantes ecológicos y arquitectura bioclimática con ventilación cruzada en plazas exteriores.'
      },
      {
        heading: '2. Café de Sombra Orgánico — Finca Santa Isabel',
        content: 'El 100% del café servido en Restaurante Glifos, Welchez Cafe y banquetes corporativos es cultivado bajo sombra forestal en **Finca Santa Isabel** (San Jerónimo). Este método de cultivo ancestral protege los mantos acuíferos del valle y sirve de refugio a más de 120 especies de aves nativas y migratorias.'
      },
      {
        heading: '3. Reducción de Plásticos y Gestión de Residuos',
        content: 'Hemos eliminado los plásticos de un solo uso en áreas comunes, proporcionando estaciones de recarga de agua purificada, botellas de vidrio reutilizables y dispensadores ecológicos recargables de amenidades botánicas biodegradables en las 54 estancias.'
      },
      {
        heading: '4. Alianza con el Santuario Macaw Mountain',
        content: 'Apoyamos activamente los programas de reproducción, liberación y monitoreo de la Guacamaya Roja (*Ara macao*) en el valle de Copán junto a Fundación Pro-Alas y Macaw Mountain, contribuyendo a la protección del ave nacional de Honduras.'
      },
      {
        heading: '5. Impacto Social & Empleo Local Maya Chortí',
        content: 'Más del 85% de nuestros colaboradores, guías y proveedores de hortalizas, frutas y artesanías son originarios de Copán Ruinas y comunidades vecinas, impulsando una economía circular justa y preservando la cultura milenaria local.'
      }
    ]
  }
};

const legalModalDataEn = {
  terminos: {
    kicker: 'Hospitality & Stay Policies',
    title: 'Terms of Service',
    icon: 'file-text',
    badge: 'Effective 2026',
    sections: [
      {
        heading: '1. Official Check-In / Check-Out Hours',
        content: 'Official **Check-in** begins at **3:00 PM (15:00)**. **Check-out** is until **12:00 PM (noon)**. *Early Check-in* or *Late Check-out* requests are subject to availability and may incur additional charges upon prior coordination with the front desk.'
      },
      {
        heading: '2. Complimentary Buffet Breakfast',
        content: 'All our individual and group rates include daily buffet breakfast served at **Glifos Restaurant** from **6:00 a.m. to 10:00 a.m.** featuring hot stations, tropical fruits, artisan pastries, and Welchez highland coffee.'
      },
      {
        heading: '3. Cancellation & Modification Policy',
        content: 'Individual reservations may be canceled or modified without penalty up to **48 hours prior** to arrival. Cancellations made within 48 hours or *No-Show* situations will automatically incur a 100% charge of the first night plus applicable taxes.'
      },
      {
        heading: '4. Payment Methods & Security Deposit',
        content: 'International credit and debit cards (Visa, MasterCard, American Express), bank transfers, and cash in US Dollars (USD) or Honduran Lempiras (HNL) at the official daily bank exchange rate are accepted. A credit card or security deposit is required at check-in for incidental charges.'
      },
      {
        heading: '5. Children Stay & Smoke-Free Policy',
        content: 'Up to two children under age 5 may stay free of charge sharing existing bedding with parents or guardians. Hotel Marina Copán is a **100% Smoke-Free** establishment across all 54 accommodations and indoor halls in accordance with national law.'
      }
    ]
  },
  privacidad: {
    kicker: 'Digital Security & Data Protection',
    title: 'Privacy Policy',
    icon: 'shield-check',
    badge: 'Confidentiality Guaranteed',
    sections: [
      {
        heading: '1. Data Protection Commitment',
        content: 'Hotel Marina Copán deeply respects your privacy. All information provided during inquiries, corporate MICE quotes, or online reservations is handled with strict confidentiality under international encryption standards.'
      },
      {
        heading: '2. Information Collected',
        content: 'We only collect data strictly necessary to process your stay and events: full name, ID or passport, email address, phone/WhatsApp number, and stay preferences or dietary requirements.'
      },
      {
        heading: '3. Electronic Payment Security',
        content: 'Card transactions and validations are executed via certified payment gateways with 256-bit SSL/TLS encryption. The hotel does not store CVV security codes or sensitive card data on local servers.'
      },
      {
        heading: '4. No Third-Party Commercialization',
        content: 'Your personal data will **never be sold, rented, shared, or transferred** to external advertising or mass marketing companies. Exclusive Club communications are only sent with your prior consent.'
      },
      {
        heading: '5. Data Rights (Access, Rectification & Erasure)',
        content: 'You may exercise your rights of Access, Rectification, Cancellation, and Opposition at any time by writing directly to our privacy team at: **privacidad@hotelmarinacopan.com**.'
      }
    ]
  },
  sostenibilidad: {
    kicker: 'Environmental & Community Commitment',
    title: 'MICE Sustainability & Copán Ecosystem',
    icon: 'leaf',
    badge: 'Green Destination & Responsible Footprint',
    sections: [
      {
        heading: '1. Sustainable MICE Events & Conventions',
        content: 'Our 1,219 m² Convention Center operates under energy efficiency guidelines: 100% low-consumption LED lighting, latest-generation inverter climate control with eco-friendly refrigerants, and bioclimatic architecture with cross-ventilation in outdoor plazas.'
      },
      {
        heading: '2. Organic Shade-Grown Coffee — Finca Santa Isabel',
        content: '100% of the coffee served at Glifos Restaurant, Welchez Cafe, and corporate banquets is shade-grown under forest canopy at **Finca Santa Isabel** (San Jerónimo). This traditional cultivation method protects the valley’s aquifers and shelters over 120 native and migratory bird species.'
      },
      {
        heading: '3. Plastic Reduction & Waste Management',
        content: 'We have eliminated single-use plastics in common areas, providing purified water refill stations, reusable glass bottles, and refillable eco-dispensers with biodegradable botanical amenities across all 54 rooms.'
      },
      {
        heading: '4. Alliance with Macaw Mountain Sanctuary',
        content: 'We actively support breeding, release, and monitoring programs for the Scarlet Macaw (*Ara macao*) in the Copán valley alongside Fundación Pro-Alas and Macaw Mountain, contributing to the protection of Honduras’ national bird.'
      },
      {
        heading: '5. Social Impact & Maya Chortí Local Employment',
        content: 'Over 85% of our team members, guides, and suppliers of produce, fruits, and crafts come from Copán Ruinas and neighboring communities, fostering a fair circular economy and preserving ancient local culture.'
      }
    ]
  }
};

window.openLegalModal = function(type) {
  const data = (getLang() === 'en' && legalModalDataEn[type]) ? legalModalDataEn[type] : legalModalData[type];
  if (!data) return;

  const backdrop = document.getElementById('modal-backdrop');
  const roomModal = document.getElementById('room-detail-modal');
  const legalModal = document.getElementById('legal-modal');

  if (roomModal) roomModal.classList.add('hidden');
  if (!legalModal || !backdrop) return;

  legalModal.innerHTML = `
    <div class="relative bg-neutral-900/98 backdrop-blur-2xl rounded-2xl border border-neutral-700/80 shadow-2xl overflow-hidden font-ui-sans max-h-[85vh] flex flex-col text-neutral-200">
      
      <!-- Modal Header -->
      <div class="p-6 sm:p-7 border-b border-neutral-800 flex items-start justify-between gap-4 bg-gradient-to-r from-neutral-900 via-neutral-900 to-neutral-800">
        <div>
          <div class="flex items-center gap-2 mb-1.5">
            <span class="w-5 h-px bg-[#A81C53]"></span>
            <span class="text-[10px] font-bold uppercase tracking-widest text-[#B8966C]">${data.kicker}</span>
          </div>
          <h3 class="text-2xl sm:text-3xl font-bold font-editorial-serif text-white tracking-tight flex items-center gap-2.5">
            <i data-lucide="${data.icon}" class="w-6 h-6 text-[#A81C53]"></i>
            <span>${data.title}</span>
          </h3>
          <span class="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#A81C53]/20 text-pink-300 border border-[#A81C53]/30">
            ${data.badge}
          </span>
        </div>

        <button type="button" onclick="closeLegalModal()" class="w-9 h-9 rounded-full bg-neutral-800 hover:bg-[#A81C53] text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 border border-neutral-700" aria-label="${i18n('legal_close_aria', 'Cerrar modal')}">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>

      <!-- Modal Body (Scrollable) -->
      <div class="p-6 sm:p-7 overflow-y-auto space-y-6 text-xs sm:text-sm leading-relaxed text-neutral-300">
        ${data.sections.map(sec => `
          <div class="p-4 rounded-xl bg-neutral-800/50 border border-neutral-800 space-y-2">
            <h4 class="font-bold text-white text-sm sm:text-base font-editorial-serif flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-[#A81C53]"></span>
              ${sec.heading}
            </h4>
            <p class="text-neutral-300 leading-relaxed font-ui-sans pl-3.5 border-l border-neutral-700">
              ${sec.content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>').replace(/\*(.*?)\*/g, '<em class="text-[#B8966C]">$1</em>')}
            </p>
          </div>
        `).join('')}
      </div>

      <!-- Modal Footer -->
      <div class="p-4 sm:p-5 border-t border-neutral-800 bg-neutral-900/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-neutral-400">
        <span>${i18n('legal_footer', 'Hotel Marina Copán • Compromiso con la excelencia desde 1948')}</span>
        <button type="button" onclick="closeLegalModal()" class="btn-shimmer px-5 py-2 rounded-xl bg-[#A81C53] hover:bg-[#871440] text-white font-bold uppercase tracking-wider transition-colors cursor-pointer w-full sm:w-auto">
          ${i18n('legal_understood', 'Entendido')}
        </button>
      </div>

    </div>
  `;

  legalModal.classList.remove('hidden');
  backdrop.classList.remove('hidden');
  backdrop.classList.add('flex');
  document.body.style.overflow = 'hidden';

  if (window.lucide) lucide.createIcons();
};

window.closeLegalModal = function() {
  const backdrop = document.getElementById('modal-backdrop');
  const legalModal = document.getElementById('legal-modal');
  if (legalModal) legalModal.classList.add('hidden');
  if (backdrop) {
    backdrop.classList.add('hidden');
    backdrop.classList.remove('flex');
  }
  document.body.style.overflow = 'auto';
};
