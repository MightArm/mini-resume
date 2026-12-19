/* Muhammad Arman Nazari — MightArm
   Vanilla JS only. No dependencies, no build step. */

(function () {
  "use strict";

  // Mark that JS is running so CSS can hide typewriter words until revealed.
  document.documentElement.classList.add("js-ready");

  // ------------------------------------------------------------
  // Language system (English default, Persian persisted)
  // ------------------------------------------------------------
  var root = document.documentElement;
  var langToggle = document.querySelector(".lang-toggle");

  // Flat dictionary keyed by stable names. Persian strings may contain a small
  // amount of trusted HTML (<bdi> around LTR technical terms) where needed.
  var translations = {
    en: {
      "meta.title": "Muhammad Arman Nazari — Armight",
      "meta.description": "Muhammad Arman Nazari (Armight) — computer science student at AUT. Translator and localizer of tech articles for aero-tech.ir and itresan.com. Enthusiastic about AI, computer science, and programming.",
      "meta.ogDescription": "Computer science student at AUT. Translator and localizer of tech articles. Enthusiastic about AI, CS, and programming.",
      "meta.twitterDescription": "Computer science student at AUT. Translator and localizer of tech articles. Enthusiastic about AI, CS, and programming.",

      "lang.toggle": "Language: English. Switch to Persian.",
      "skip": "Skip to content",

      "sound.prefix": "Sound:",
      "sound.off": "Sound off",
      "sound.on": "Sound on",
      "sound.stateOff": "off",
      "sound.stateOn": "on",

      "theme.prefix": "Theme:",
      "theme.stateLight": "light",
      "theme.stateDark": "dark",
      "theme.switchDark": "Switch to dark theme",
      "theme.switchLight": "Switch to light theme",

      "music.nowPlaying": "Now playing:",

      "save.point": "Save point",
      "save.saved": "Saved",

      "hero.label": "A little about me",
      "hero.bubble": "Hi, tell me about urself.",
      "hero.typing": "Typing",
      "hero.avatarAlt": "Arman",
      "hero.name": "Arman · Armight",
      "hero.heading": "Howdy, I'm Arman",
      "hero.subtitle": "CS student & translator",
      "hero.p1": "I'm a computer science student. I translate and localize tech articles into Persian, and I'm getting deeper into AI and try to work on AI powered tools and projects. I've also helped translate books for teenagers on subjects that hadn't been published in Iran before. I'm enthusiastic about AI, and I'm familiar with computer science and programming and i woould love to get even more familiar.",
      "hero.p2": "My articles are on Itresan and Aero-tech and some other iranian tech blogs, and I helped translate a few books for teenagers. I've done some small projects too, nothing huge yet.",
      "hero.card1": "What have you done?",
      "hero.card2": "What are you into?",
      "hero.card3": "Show me all of'em",
      "hero.cardIcon": "Q",
      "hero.scroll": "Scroll",

      "links.emailMe": "Email me",
      "links.email": "Email",
      "links.github": "GitHub",
      "links.itresan": "Itresan",
      "links.aerotech": "Aero-tech",
      "links.telegram": "Telegram",
      "links.readBooks": "Up for reading?",
      "links.emailAria": "Email me",
      "links.githubAria": "GitHub profile",
      "links.itresanAria": "Itresan author page",
      "links.aerotechAria": "Aero-tech author page",
      "links.telegramAria": "Telegram",
      "links.booksAria": "Telegram book bot",

      "section.about": "About me",
      "section.experience": "Experience",
      "section.into": "What I'm into",
      "section.education": "Education",
      "section.links": "Links",
      "about.text": "So again, I'm Arman, Muhammad Arman. I currently study computer science and follow my interest in AI, and I was born in 2008 (1387 in the Persian calendar). I translate and localize tech articles, for news blogs like aero-tech.ir, itresan.com and a few other Iranian tech sites. I've also helped translate some story books hadn't been published in Iran or had been, but weren't accurate. I'm enthusiastic about Aerospace and I aim to contribute to the field with what i know. I'm always learning. My main focuse ofcourse is cs and AI in particular, and i welcome any opportunity to grow, work and learn more on this field.",
      "experience.text": "I have practical experience working on independent software development projects and am familiar with programming concepts, AI development tools, and technical workflows. Although I have limited formal industry experience, I have actively explored and applied my knowledge through hands-on projects. As mentioned above, I started translating and localizing tech articles at a very young age. u could easily go and check them out if u ever felt like it. I have also dropped the link for the my books far down below so u could go grab it whenever u wanted and read them for free, well some must be paid for but mostly free!",
      "into.text": "AI. Computer science. Programming. Aerospace. Translating and localizing. Engineering. Music. Games. Comics.",
      "education.text": "Currently student, I study CS at Aut.",
      "links.intro": "Here's where to find me.",
      "footer": "© 2026 Armight"
    },
    fa: {
      "meta.title": "محمد آرمان نظری — آرمایت",
      "meta.description": "محمد آرمان نظری (آرمایت) — دانشجوی علوم کامپیوتر دانشگاه امیرکبیر (AUT). مترجم و بومی‌ساز مقاله‌های فناوری برای aero-tech.ir و itresan.com. علاقه‌مند به هوش مصنوعی، علوم کامپیوتر و برنامه‌نویسی.",
      "meta.ogDescription": "دانشجوی علوم کامپیوتر دانشگاه امیرکبیر (AUT). مترجم و بومی‌ساز مقاله‌های فناوری. علاقه‌مند به هوش مصنوعی، علوم کامپیوتر و برنامه‌نویسی.",
      "meta.twitterDescription": "دانشجوی علوم کامپیوتر دانشگاه امیرکبیر (AUT). مترجم و بومی‌ساز مقاله‌های فناوری. علاقه‌مند به هوش مصنوعی، علوم کامپیوتر و برنامه‌نویسی.",

      "lang.toggle": "زبان: فارسی. تغییر به انگلیسی.",
      "skip": "پرش به محتوا",

      "sound.prefix": "صدا:",
      "sound.off": "صدا خاموش",
      "sound.on": "صدا روشن",
      "sound.stateOff": "خاموش",
      "sound.stateOn": "روشن",

      "theme.prefix": "پوسته:",
      "theme.stateLight": "روشن",
      "theme.stateDark": "تیره",
      "theme.switchDark": "تغییر به پوسته تیره",
      "theme.switchLight": "تغییر به پوسته روشن",

      "music.nowPlaying": "در حال پخش:",

      "save.point": "نقطه ذخیره",
      "save.saved": "ذخیره شد",

      "hero.label": "کمی درباره من",
      "hero.bubble": "سلام، کمی از خودت بگو.",
      "hero.typing": "در حال نوشتن",
      "hero.avatarAlt": "آرمان",
      "hero.name": "آرمان · آرمایت",
      "hero.heading": "سلام، من آرمانم",
      "hero.subtitle": "دانشجوی علوم کامپیوتر و مترجم",
      "hero.p1": "دانشجوی علوم کامپیوتر هستم. مقاله‌های فناوری را به فارسی ترجمه و بومی‌سازی می‌کنم و دارم در هوش مصنوعی عمیق‌تر می‌شوم؛ دوست دارم روی ابزارها و پروژه‌های مبتنی بر هوش مصنوعی کار کنم. همچنین به ترجمه کتاب‌هایی برای نوجوانان کمک کرده‌ام؛ کتاب‌هایی با موضوعاتی که پیش‌تر در ایران منتشر نشده بودند. به هوش مصنوعی علاقه زیادی دارم، با علوم کامپیوتر و برنامه‌نویسی آشنا هستم و دوست دارم بیشتر و بیشتر یاد بگیرم.",
      "hero.p2": "مقاله‌هایم در <bdi dir='ltr' lang='en'>Itresan</bdi> و <bdi dir='ltr' lang='en'>Aero-tech</bdi> و چند وبلاگ فناوری ایرانی دیگر منتشر می‌شوند و به ترجمه چند کتاب برای نوجوانان کمک کرده‌ام. چند پروژه کوچک هم انجام داده‌ام؛ هنوز چیز بزرگی نه.",
      "hero.card1": "چه کارهایی انجام داده‌ای؟",
      "hero.card2": "به چه چیزهایی علاقه داری؟",
      "hero.card3": "همه‌شان را نشانم بده",
      "hero.cardIcon": "؟",
      "hero.scroll": "اسکرول",

      "links.emailMe": "ایمیل بزن",
      "links.email": "ایمیل",
      "links.github": "گیت‌هاب",
      "links.itresan": "آیتی‌رسان",
      "links.aerotech": "اروتک",
      "links.telegram": "تلگرام",
      "links.readBooks": "یه کتابمون نشه؟",
      "links.emailAria": "برای من ایمیل بفرست",
      "links.githubAria": "پروفایل گیت‌هاب",
      "links.itresanAria": "صفحه نویسنده در Itresan",
      "links.aerotechAria": "صفحه نویسنده در Aero-tech",
      "links.telegramAria": "تلگرام",
      "links.booksAria": "ربات کتاب در تلگرام",

      "section.about": "درباره من",
      "section.experience": "تجربه",
      "section.into": "علاقه‌مندی‌های من",
      "section.education": "تحصیلات",
      "section.links": "لینک‌ها",
      "about.text": "پس دوباره: من آرمان هستم، محمد آرمان. الان علوم کامپیوتر می‌خوانم و علاقه‌ام به هوش مصنوعی را دنبال می‌کنم. سال ۲۰۰۸ (۱۳۸۷ در تقویم هجری شمسی) به دنیا آمدم. مقاله‌های فناوری را برای وب‌سایت‌های خبری مثل <bdi dir='ltr' lang='en'>aero-tech.ir</bdi>، <bdi dir='ltr' lang='en'>itresan.com</bdi> و چند سایت فناوری ایرانی دیگر ترجمه و بومی‌سازی می‌کنم. همچنین به ترجمه چند کتاب داستان کمک کرده‌ام که در ایران منتشر نشده بودند یا منتشر شده بودند اما دقیق نبودند. به هوافضا علاقه دارم و می‌خواهم با آنچه می‌دانم به این حوزه کمک کنم. همیشه در حال یادگیری‌ام. تمرکز اصلی‌ام البته علوم کامپیوتر و به‌طور خاص هوش مصنوعی است و از هر فرصتی برای رشد، کار و یادگیری بیشتر در این حوزه استقبال می‌کنم.",
      "experience.text": "در پروژه‌های مستقل توسعه نرم‌افزار تجربه عملی دارم و با مفاهیم برنامه‌نویسی، ابزارهای توسعه هوش مصنوعی و گردش‌کارهای فنی آشنا هستم. هرچند تجربه رسمی محدودی در صنعت دارم، دانشم را از طریق پروژه‌های عملی فعالانه بررسی و به کار گرفته‌ام. همان‌طور که بالا گفتم، ترجمه و بومی‌سازی مقاله‌های فناوری را از سن کم شروع کردم. اگر دوست داشتید می‌توانید راحت بروید و آن‌ها را ببینید. لینک کتاب‌هایم را هم پایین‌تر گذاشته‌ام تا هر وقت خواستید بردارید و رایگان بخوانید؛ البته بعضی‌شان باید خریداری شوند اما بیشترشان رایگان‌اند!",
      "into.text": "هوش مصنوعی. علوم کامپیوتر. برنامه‌نویسی. هوافضا. ترجمه و بومی‌سازی. مهندسی. موسیقی. بازی. کمیک.",
      "education.text": "در حال حاضر دانشجوی علوم کامپیوتر دانشگاه امیرکبیر (<bdi dir='ltr' lang='en'>AUT</bdi>) هستم.",
      "links.intro": "دیدید چقد بستم. پیام بدید تا بازم ببندیم!",
      "footer": "2026 Armight ©"
    }
  };

  function currentLang() {
    return root.getAttribute("lang") === "fa" ? "fa" : "en";
  }

  function t(key) {
    var dict = translations[currentLang()] || translations.en;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    return translations.en[key] || key;
  }

  function updateMeta(selector, key) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", t(key));
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    // Trusted dictionary HTML: used only for prose that needs inline <bdi>
    // isolation around LTR names, domains and acronyms.
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    [
      ["data-i18n-aria-label", "aria-label"],
      ["data-i18n-title", "title"],
      ["data-i18n-alt", "alt"],
      ["data-i18n-placeholder", "placeholder"]
    ].forEach(function (pair) {
      document.querySelectorAll("[" + pair[0] + "]").forEach(function (el) {
        var key = el.getAttribute(pair[0]);
        if (key) el.setAttribute(pair[1], t(key));
      });
    });

    document.title = t("meta.title");
    updateMeta('meta[name="description"]', "meta.description");
    updateMeta('meta[property="og:title"]', "meta.title");
    updateMeta('meta[property="og:description"]', "meta.ogDescription");
    updateMeta('meta[name="twitter:title"]', "meta.title");
    updateMeta('meta[name="twitter:description"]', "meta.twitterDescription");

    if (langToggle) {
      langToggle.title = t("lang.toggle");
      langToggle.setAttribute("aria-label", t("lang.toggle"));
    }
  }

  function applyLanguage(lang, persist) {
    lang = lang === "fa" ? "fa" : "en";

    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");
    root.setAttribute("data-lang", lang);

    applyTranslations();
    updateSoundUI();
    applyTheme(currentTheme(), false);

    if (persist) {
      try {
        localStorage.setItem("lang", lang);
      } catch (e) { /* storage unavailable */ }
    }

    // The no-flash guard can go away once the Persian copy is in place.
    root.removeAttribute("data-lang-pending");
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLanguage(currentLang() === "fa" ? "en" : "fa", true);
      blip();
    });
  }

  // ------------------------------------------------------------
  // Theme toggle (light is the default, dark is persisted)
  // ------------------------------------------------------------
  var themeToggle = document.querySelector(".theme-toggle");
  var themeState = themeToggle.querySelector(".theme-state");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var themeTimer = null;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, animate) {
    if (animate) {
      root.classList.add("theme-transition");
      window.clearTimeout(themeTimer);
      // Force the transition styles to apply before the colours change.
      void root.offsetWidth;
      themeTimer = window.setTimeout(function () {
        root.classList.remove("theme-transition");
      }, 500);
    }

    root.setAttribute("data-theme", theme);
    var heroAvatar = document.querySelector(".hero-avatar");

    if (heroAvatar) {
      heroAvatar.src = theme === "light"
          ? heroAvatar.dataset.lightSrc
          : "images/avatar.png";
}

    var isLight = theme === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.title = isLight ? t("theme.switchDark") : t("theme.switchLight");
    themeToggle.setAttribute("aria-label", themeToggle.title);
    themeState.textContent = isLight ? t("theme.stateLight") : t("theme.stateDark");

    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#eef4f8" : "#0b1120");
    }

    try {
      localStorage.setItem("theme", theme);
    } catch (e) { /* storage unavailable */ }
  }

  applyTheme(currentTheme(), false);

  themeToggle.addEventListener("click", function () {
    applyTheme(currentTheme() === "light" ? "dark" : "light", true);
    blip();
  });

  // ------------------------------------------------------------
  // Sound (Web Audio API, no audio files, off by default)
  // ------------------------------------------------------------
  var soundToggle = document.querySelector(".sound-toggle");
  var soundState = soundToggle.querySelector(".sound-state");
  var soundEnabled = false;
  var audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  function blip() {
    if (!soundEnabled) return;
    ensureAudio();
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  function updateSoundUI() {
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundToggle.title = soundEnabled ? t("sound.on") : t("sound.off");
    soundToggle.setAttribute("aria-label", soundToggle.title);
    soundState.textContent = soundEnabled ? t("sound.stateOn") : t("sound.stateOff");
  }

  updateSoundUI();

  soundToggle.addEventListener("click", function () {
    soundEnabled = !soundEnabled;
    updateSoundUI();
    if (soundEnabled) {
      if (audio.src) {
        audio.play().catch(function () { });
        if (musicSongName) musicSongName.textContent = playlist[currentTrack].name;
      } else {
        playTrack(currentTrack);
      }
    } else {
      audio.pause();
      if (musicSongName) musicSongName.textContent = "--";
    }
    blip();
  });

  // Apply the restored language after all controls exist, but before the
  // reveal observers start, so no section can be built with stale copy.
  applyLanguage(currentLang(), false);

  // ------------------------------------------------------------
  // Starfield background (generated with JS, positioned with CSS)
  // ------------------------------------------------------------
  var starfield = document.getElementById("starfield");
  var starCount = 55;
  var stars = [];

  function createStars() {
    starfield.innerHTML = "";
    stars = [];
    for (var i = 0; i < starCount; i++) {
      var star = document.createElement("div");
      star.className = "star";
      var x = Math.floor(Math.random() * 100);
      var y = Math.floor(Math.random() * 100);
      var size = 1 + Math.random() * 2.5;
      var opacity = 0.4 + Math.random() * 0.6;
      star.style.insetInlineStart = x + "%";
      star.style.insetBlockStart = y + "%";
      star.style.width = size + "px";
      star.style.height = size + "px";
      star.style.opacity = opacity;
      starfield.appendChild(star);
      stars.push({ el: star, speed: 0.03 + Math.random() * 0.07, y: y });
    }
  }
  createStars();
  window.addEventListener("resize", createStars);
  // ------------------------------------------------------------
  // Scroll progress heart + parallax (transform only, rAF throttled)
  // ------------------------------------------------------------
  var heart = document.querySelector(".scroll-indicator");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }

  function updateScroll() {
    var doc = document.documentElement;
    var body = document.body;
    var scrolled = doc.scrollTop || body.scrollTop;
    var max = Math.max(doc.scrollHeight, body.scrollHeight) - doc.clientHeight;
    var pct = max === 0 ? 0 : scrolled / max;
    var vh = window.innerHeight;
    var travel = vh - 24; // roughly viewport minus heart size

    heart.style.transform = "translatey(" + (pct * travel) + "px)";

    if (!reduced.matches) {
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var y = pct * -120 * s.speed;
        s.el.style.transform = "translatey(" + y + "px)";
      }
    }

    ticking = false;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateScroll);
  onScroll();

  // ------------------------------------------------------------
  // Typewriter by whole words, triggered by IntersectionObserver
  // ------------------------------------------------------------
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var room = entry.target;
          var textEl = room.querySelector(".dialogue-text");
          if (textEl && !textEl.dataset.revealed) {
            revealWords(textEl);
            textEl.dataset.revealed = "1";
            observer.unobserve(room);
          }
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".room").forEach(function (room) {
    observer.observe(room);
  });

  // Wrap each word in a span without flattening nested markup such as <bdi>.
  // Splitting only on whitespace keeps Persian words (and ZWNJ) joined.
  function wrapWords(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var textNodes = [];
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.trim()) {
        textNodes.push(node);
      }
    }

    textNodes.forEach(function (textNode) {
      var fragment = document.createDocumentFragment();
      textNode.nodeValue.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
        } else {
          var span = document.createElement("span");
          span.className = "word";
          span.textContent = part;
          fragment.appendChild(span);
        }
      });
      textNode.parentNode.replaceChild(fragment, textNode);
    });

    return el.querySelectorAll(".word");
  }

  function revealWords(el) {
    if (!el.textContent.trim()) return;
    var spans = wrapWords(el);
    if (!spans.length) return;

    if (reduced.matches) {
      spans.forEach(function (s) { s.classList.add("reveal"); });
      return;
    }

    var i = 0;
    function next() {
      if (i >= spans.length) return;
      spans[i].classList.add("reveal");
      i++;
      if (i < spans.length) {
        setTimeout(next, 55);
      }
    }
    next();
  }

  // ------------------------------------------------------------
  // Music player: playlist with looping
  // ------------------------------------------------------------
  var playlist = [
    { url: "https://raw.githubusercontent.com/MightArm/armight-resume/refs/heads/main/music/8_bit_memory_indie_proj_2_ma.mp3", name: "8 Bit Memory" },
    { url: "https://raw.githubusercontent.com/MightArm/armight-resume/refs/heads/main/music/Viktor Kraus - Blueberries.mp3", name: "Blueberries" },
    { url: "https://raw.githubusercontent.com/MightArm/armight-resume/refs/heads/main/music/nao_e_undertale.mp3", name: "Nao e Undertale" }
  ];
  var currentTrack = 0;
  var audio = new Audio();
  var musicSongName = document.querySelector(".music-song-name");

  function playTrack(index) {
    if (!soundEnabled) return;
    currentTrack = index % playlist.length;
    if (audio.src !== playlist[currentTrack].url) {
      audio.src = playlist[currentTrack].url;
    }
    audio.play().catch(function () { });
    if (musicSongName) musicSongName.textContent = playlist[currentTrack].name;
  }

  audio.addEventListener("ended", function () {
    playTrack(currentTrack + 1);
  });

  // ------------------------------------------------------------
  // Save-point stars: sparkle + "Saved" message
  // ------------------------------------------------------------
  document.querySelectorAll(".save-point").forEach(function (button) {
    function activate() {
      button.classList.add("saved");
      blip();

      var sparkle = document.createElement("span");
      sparkle.className = "sparkle";
      button.appendChild(sparkle);
      setTimeout(function () { sparkle.remove(); }, 500);

      setTimeout(function () {
        button.classList.remove("saved");
      }, 900);
    }

    button.addEventListener("click", activate);

    button.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });
})();
/* === hero v2 === */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hero = document.getElementById("hero");
  var heading = hero.querySelector(".hero-heading");
  var headingText = heading.querySelector(".hero-heading-text");
  var typing = hero.querySelector(".hero-typing");
  var scrollHint = hero.querySelector(".hero-scroll-hint");

  if (reduced.matches) {
    if (typing) typing.style.display = "none";
    return;
  }

  // Type the heading by whole words after the typing indicator (~700 ms).
  // The decorative fullstop stays outside the animated text span.
  setTimeout(function () {
    if (typing) typing.style.display = "none";
    if (!headingText) return;

    var typeText = headingText.textContent.trim();

    headingText.textContent = "";
    var words = typeText.split(/\s+/);
    words.forEach(function (w, i) {
      var span = document.createElement("span");
      span.className = "word";
      span.textContent = w;
      headingText.appendChild(span);
      if (i !== words.length - 1) {
        headingText.appendChild(document.createTextNode(" "));
      }
    });

    var spans = headingText.querySelectorAll(".word");
    var i = 0;
    function next() {
      if (i >= spans.length) return;
      spans[i].classList.add("reveal");
      i++;
      if (i < spans.length) {
        setTimeout(next, 55);
      }
    }
    next();
  }, 1300);

  // Scroll drift: hero drifts up and fades as user scrolls away
  var ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(updateDrift);
      ticking = true;
    }
  }

  function updateDrift() {
    var scrolled = window.pageYOffset;
    if (scrolled > 40) {
      hero.classList.add("hero-drift");
    } else {
      hero.classList.remove("hero-drift");
    }
    ticking = false;
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  // Fade out scroll hint after the first scroll
  window.addEventListener(
    "scroll",
    function () {
      scrollHint.style.opacity = "0";
      scrollHint.style.pointerEvents = "none";
    },
    { once: true }
  );
})();
