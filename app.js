/* Ahmed Berrechach portfolio: motion, language, contact form. */
(function () {
  "use strict";

  var I18N = {
    fr: {
      "skip": "Aller au contenu",
      "nav.role": "Développeur web",
      "nav.about": "À propos",
      "nav.services": "Services",
      "nav.work": "Projets",
      "nav.contact": "Contact",
      "word": "PORTFOLIO",
      "hero.hi": "Bonjour, je suis",
      "hero.name": "Ahmed<br>Berrechach",
      "hero.role": "Développeur web",
      "hero.lead": "Je crée des landing pages et des sites web pour les restaurants, cafés, boutiques et entreprises, et je corrige les bugs qui cassent votre site. Basé à Beni Mellal, au Maroc, je travaille avec des clients du monde entier.",
      "hero.cta1": "Voir mes projets",
      "hero.cta2": "Me contacter",
      "hero.status": "Ouvert aux opportunités",
      "stat.projects": "Projets au portfolio",
      "stat.internships": "Stages effectués",
      "stat.tech": "Technologies web de base",
      "sel.h2": "Projets sélectionnés",
      "sel.all": "Voir tous les projets",
      "feat.1": "Restaurant",
      "feat.1.sub": "Site de restaurant en trois langues",
      "feat.2": "Énergie solaire",
      "feat.2.sub": "Landing page d'installation solaire",
      "feat.3": "Café",
      "feat.3.sub": "Site de commande validé sur WhatsApp",
      "services.h3": "Mes services",
      "services.note": "Quatre façons de vous aider",
      "s1.t": "Landing pages et sites d'entreprise",
      "s1.p": "Des pages de présentation claires : un premier écran percutant, des éléments de confiance et des boutons de contact.",
      "s2.t": "Sites pour restaurants, cafés et boutiques",
      "s2.p": "Menu ou produits, horaires, carte et bouton WhatsApp pour vous contacter en un clic.",
      "s3.t": "Sites de commande en ligne",
      "s3.p": "Pages de commande et de réservation : le client choisit, envoie ses coordonnées et vous recevez la commande.",
      "s4.t": "Correction de bugs",
      "s4.p": "Mise en page cassée sur mobile, formulaires qui n'envoient pas, erreurs JavaScript, pages lentes. Je trouve la cause et je la corrige.",
      "about.h2": "Formation et compétences",
      "about.note": "Beni Mellal, Maroc",
      "about.p2": "Je travaille avec HTML, CSS, JavaScript, PHP et MySQL. Je me concentre sur les landing pages et les sites vitrines pour les restaurants, cafés, boutiques et entreprises, ainsi que les sites de commande en ligne.",
      "edu.label": "Formation",
      "edu.1": "Diplôme en développement informatique",
      "edu.2": "3 stages effectués",
      "skills.label": "Compétences",
      "tag7": "Design responsive",
      "tag8": "Débogage",
      "process.label": "Méthode de travail",
      "w1.t": "Découverte",
      "w1.p": "On parle de votre activité, de vos clients et de ce que la page doit faire.",
      "w2.t": "Planification",
      "w2.p": "Je liste les pages, le contenu et les boutons dont le visiteur a besoin.",
      "w3.t": "Design",
      "w3.p": "Mise en page, typographie et couleurs, vérifiées d'abord sur un écran de téléphone.",
      "w4.t": "Développement",
      "w4.p": "HTML, CSS et JavaScript propres, rapides sur une connexion faible.",
      "w5.t": "Livraison",
      "w5.p": "Je publie, je teste les formulaires et je reste là pour corriger ce qui casse.",
      "quote.text": "Je suis aussi la personne à appeler quand quelque chose ne marche plus. J'aime trouver la vraie cause d'un bug et la corriger correctement.",
      "quote.foot": "Créons quelque chose de grand ensemble.",
      "all.h2": "Tous les projets",
      "all.note": "Neuf projets",
      "badge.live": "En ligne",
      "badge.soon": "Pas encore public",
      "badge.fyp": "Projet de fin d'études · pas encore public",
      "p1.t": "Restaurant Dar Zitoun",
      "p1.d": "Site de restaurant en français, anglais et arabe avec menu, horaires, carte et réservation de table.",
      "p2.t": "Landing page Atlas Solar",
      "p2.d": "Landing page pour une société d'installation solaire : offre claire, avantages et demande de devis.",
      "p3.t": "Site de clinique médicale",
      "p3.d": "Site vitrine pour une clinique ophtalmologique : services, horaires, contact et prise de rendez-vous. Pas de démo en ligne : le code et une démonstration sont disponibles sur demande.",
      "p4.t": "Salon de coiffure Fade Studio",
      "p4.d": "Page orientée réservation pour un barbier, avec un choix rapide du créneau.",
      "p5.t": "Commande de café Brew & Bean",
      "p5.d": "Le client choisit boissons et pâtisseries, remplit le panier et confirme sur WhatsApp.",
      "p6.t": "Boutique gaming Level Up",
      "p6.d": "Boutique de consoles, jeux et accessoires avec recherche, panier et confirmation sur WhatsApp. Pas de démo en ligne : le code et une démonstration sont disponibles sur demande.",
      "p7.t": "Plateforme clients-artisans Swbly",
      "p7.d": "Application web dynamique qui met en relation clients et artisans : inscription, connexion et recherche par métier. Pas de démo en ligne : le code et une démonstration sont disponibles sur demande.",
      "badge.nodemo": "Pas de démo en ligne",
      "p8.t": "Site du café Nour Café",
      "p8.d": "Site de café en arabe et en français : menu avec prix, horaires, galerie photo et bouton WhatsApp pour commander ou réserver une table.",
      "p9.t": "Restaurant de poisson Dar Bahri",
      "p9.d": "Site de restaurant de poisson en arabe et en français : menu de poissons frais, horaires, galerie et bouton WhatsApp pour commander ou réserver une table.",
      "work.view": "Voir le site",
      "contact.h2": "Travaillons ensemble",
      "contact.big": "Besoin d'une landing page, d'un site pour votre entreprise ou d'une correction de bug ? Expliquez-moi votre besoin et je vous répondrai avec un plan et un prix clairs.",
      "contact.email": "E-mail",
      "contact.whatsapp": "WhatsApp",
      "contact.location": "Ville",
      "contact.location.v": "Beni Mellal, Maroc",
      "contact.languages": "Langues",
      "contact.languages.v": "Anglais, arabe",
      "lang.en": "Anglais",
      "lang.ar": "Arabe",
      "form.name": "Votre nom",
      "form.email": "Votre e-mail",
      "form.msg": "Votre besoin",
      "form.consent": "En envoyant ce message, vous acceptez la <a href=\"https://ahmedberrechach1-max.github.io/portfolio/privacy.html\" target=\"_blank\" rel=\"noopener\">Politique de confidentialité</a>.",
      "form.send": "Envoyer",
      "foot.rights": "Tous droits réservés.",
      "foot.privacy": "Confidentialité",
      "foot.terms": "Conditions d'utilisation"
    },
    ar: {
      "skip": "انتقل إلى المحتوى",
      "nav.role": "مطور ويب",
      "nav.about": "من أنا",
      "nav.services": "الخدمات",
      "nav.work": "أعمالي",
      "nav.contact": "تواصل",
      "word": "أعمالي",
      "hero.hi": "مرحباً، أنا",
      "hero.name": "أحمد<br>برشاش",
      "hero.role": "مطور ويب",
      "hero.lead": "أصمم صفحات هبوط ومواقع للمطاعم والمقاهي والمتاجر والشركات، وأصلح الأخطاء التي تعطل موقعك. مقيم في بني ملال بالمغرب، وأعمل مع عملاء من جميع أنحاء العالم.",
      "hero.cta1": "شاهد أعمالي",
      "hero.cta2": "تواصل معي",
      "hero.status": "متاح لفرص جديدة",
      "stat.projects": "مشاريع في أعمالي",
      "stat.internships": "تداريب مكتملة",
      "stat.tech": "تقنيات ويب أساسية",
      "sel.h2": "مشاريع مختارة",
      "sel.all": "كل المشاريع",
      "feat.1": "مطعم",
      "feat.1.sub": "موقع مطعم بثلاث لغات",
      "feat.2": "الطاقة الشمسية",
      "feat.2.sub": "صفحة هبوط لتركيب الطاقة الشمسية",
      "feat.3": "مقهى",
      "feat.3.sub": "موقع طلب بتأكيد عبر واتساب",
      "services.h3": "ما أقدمه",
      "services.note": "أربع طرق أساعدك بها",
      "s1.t": "صفحات الهبوط ومواقع الشركات",
      "s1.p": "صفحات تعريفية واضحة: واجهة أولى قوية، عناصر تبني الثقة وأزرار للتواصل.",
      "s2.t": "مواقع المطاعم والمقاهي والمتاجر",
      "s2.p": "قائمة الطعام أو المنتجات، أوقات العمل، الخريطة وزر واتساب ليصل إليك الزبون بنقرة واحدة.",
      "s3.t": "مواقع الطلب عبر الإنترنت",
      "s3.p": "صفحات للطلب والحجز: يختار الزبون ما يريد ويرسل معلوماته فيصلك الطلب.",
      "s4.t": "إصلاح الأخطاء",
      "s4.p": "تصميم مختل على الهاتف، نماذج لا ترسل، أخطاء JavaScript وصفحات بطيئة. أجد السبب وأصلحه.",
      "about.h2": "التكوين والمهارات",
      "about.note": "بني ملال، المغرب",
      "about.p2": "أشتغل بـ HTML وCSS وJavaScript وPHP وMySQL. أركز على صفحات الهبوط والمواقع التعريفية للمطاعم والمقاهي والمتاجر والشركات، بالإضافة إلى مواقع استقبال الطلبات.",
      "edu.label": "التكوين",
      "edu.1": "دبلوم في التطوير المعلوماتي",
      "edu.2": "3 تداريب مكتملة",
      "skills.label": "المهارات",
      "tag7": "تصميم متجاوب",
      "tag8": "تصحيح الأخطاء",
      "process.label": "طريقة العمل",
      "w1.t": "الاكتشاف",
      "w1.p": "نتحدث عن نشاطك وزبائنك وما يجب أن تقوم به الصفحة.",
      "w2.t": "التخطيط",
      "w2.p": "أحدد الصفحات والمحتوى والأزرار التي يحتاجها الزائر.",
      "w3.t": "التصميم",
      "w3.p": "التخطيط والخطوط والألوان، مع التحقق على شاشة الهاتف أولاً.",
      "w4.t": "التنفيذ",
      "w4.p": "HTML وCSS وJavaScript نظيفة وسريعة على اتصال ضعيف.",
      "w5.t": "التسليم",
      "w5.p": "أنشر الموقع وأختبر النماذج وأبقى لتصحيح ما يتعطل.",
      "quote.text": "أنا أيضاً من تتصل به عندما يتعطل شيء ما. أستمتع بإيجاد السبب الحقيقي للخطأ وإصلاحه بشكل صحيح.",
      "quote.foot": "لنصنع شيئاً رائعاً معاً.",
      "all.h2": "كل الأعمال",
      "all.note": "تسعة مشاريع",
      "badge.live": "منشور",
      "badge.soon": "غير منشور بعد",
      "badge.fyp": "مشروع التخرج · غير منشور بعد",
      "p1.t": "مطعم دار الزيتون",
      "p1.d": "موقع مطعم بالفرنسية والإنجليزية والعربية مع قائمة الطعام وأوقات العمل والخريطة وحجز الطاولات.",
      "p2.t": "صفحة هبوط Atlas Solar",
      "p2.d": "صفحة هبوط لشركة تركيب الطاقة الشمسية: عرض واضح ومزايا وأزرار طلب عرض السعر.",
      "p3.t": "موقع عيادة طبية",
      "p3.d": "موقع تعريفي لعيادة عيون مع الخدمات وأوقات العمل ومعلومات الاتصال وأزرار المواعيد. لا يوجد عرض حي: الكود وشرح المشروع متاحان عند الطلب.",
      "p4.t": "صالون الحلاقة Fade Studio",
      "p4.d": "صفحة تركز على الحجز لصالون حلاقة رجالي، مع اختيار سريع للموعد.",
      "p5.t": "طلب القهوة Brew & Bean",
      "p5.d": "يختار الزبون المشروبات والحلويات ويملأ السلة ثم يؤكد الطلب عبر واتساب.",
      "p6.t": "متجر الألعاب Level Up",
      "p6.d": "متجر للأجهزة والألعاب والإكسسوارات مع البحث والسلة وتأكيد الطلب عبر واتساب. لا يوجد عرض حي: الكود وشرح المشروع متاحان عند الطلب.",
      "p7.t": "منصة Swbly للزبائن والحرفيين",
      "p7.d": "تطبيق ويب ديناميكي يربط الزبائن بالحرفيين، مع التسجيل وتسجيل الدخول والبحث حسب الحرفة. لا يوجد عرض حي: الكود وشرح المشروع متاحان عند الطلب.",
      "badge.nodemo": "لا يوجد عرض حي",
      "p8.t": "موقع مقهى Nour Café",
      "p8.d": "موقع مقهى بالعربية والفرنسية: قائمة أسعار، أوقات العمل، معرض صور وزر واتساب للطلب أو حجز طاولة.",
      "p9.t": "مطعم Dar Bahri للسمك",
      "p9.d": "موقع مطعم سمك بالعربية والفرنسية: قائمة السمك الطازج، أوقات العمل، معرض صور وزر واتساب للطلب أو حجز طاولة.",
      "work.view": "زيارة الموقع",
      "contact.h2": "لنعمل معاً",
      "contact.big": "تحتاج صفحة هبوط أو موقعاً لنشاطك أو إصلاح خطأ؟ أخبرني بما تحتاجه وسأرد عليك بخطة وسعر واضحين.",
      "contact.email": "البريد",
      "contact.whatsapp": "واتساب",
      "contact.location": "الموقع",
      "contact.location.v": "بني ملال، المغرب",
      "contact.languages": "اللغات",
      "contact.languages.v": "الإنجليزية، العربية",
      "lang.en": "الإنجليزية",
      "lang.ar": "العربية",
      "form.name": "اسمك",
      "form.email": "بريدك الإلكتروني",
      "form.msg": "ماذا تحتاج؟",
      "form.consent": "بإرسال هذه الرسالة فأنت توافق على <a href=\"https://ahmedberrechach1-max.github.io/portfolio/privacy.html\" target=\"_blank\" rel=\"noopener\">سياسة الخصوصية</a>.",
      "form.send": "إرسال الرسالة",
      "foot.rights": "جميع الحقوق محفوظة.",
      "foot.privacy": "سياسة الخصوصية",
      "foot.terms": "شروط الاستخدام"
    }
  };

  var MSG = {
    "Thank you! Your message has been sent. I'll reply as soon as possible.": {
      fr: "Merci ! Votre message a été envoyé. Je vous répondrai dès que possible.",
      ar: "شكراً! تم إرسال رسالتك. سأرد عليك في أقرب وقت."
    },
    "Please wait a few seconds before sending another message.": {
      fr: "Veuillez patienter quelques secondes avant un nouvel envoi.",
      ar: "الرجاء الانتظار بضع ثوان قبل إرسال رسالة أخرى."
    },
    "Sorry, the message could not be sent. Please email me directly at ahmed.berrechach1@gmail.com or message me on WhatsApp.": {
      fr: "Désolé, l'envoi a échoué. Écrivez-moi à ahmed.berrechach1@gmail.com ou sur WhatsApp.",
      ar: "عذراً، تعذر إرسال الرسالة. راسلني على ahmed.berrechach1@gmail.com أو عبر واتساب."
    }
  };

  var TITLES = {
    en: "Ahmed Berrechach | Web Developer",
    fr: "Ahmed Berrechach | Développeur Web",
    ar: "أحمد برشاش | مطور ويب"
  };

  var lang = "en";
  var cache = null;

  function store(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  function collect() {
    cache = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]")).map(function (el) {
      return { el: el, key: el.getAttribute("data-i18n"), en: el.innerHTML };
    });
  }

  var heroWordEl = null, heroArtEl = null;
  /* mobile: size the giant word to the viewport exactly, edge to edge, nothing clipped */
  function fitWord() {
    if (!heroWordEl) heroWordEl = document.querySelector(".hero-word");
    if (!heroArtEl) heroArtEl = document.querySelector(".hero-art");
    if (!heroWordEl || !heroArtEl) return;
    var rtl = document.documentElement.getAttribute("dir") === "rtl";
    var target;
    if (window.innerWidth >= 900) {
      if (rtl) { heroWordEl.style.fontSize = ""; return; }
      var statsEl = document.querySelector(".hero .stats");
      var pad = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--pad")) || 40;
      var right = statsEl ? statsEl.getBoundingClientRect().left - 28 : window.innerWidth - 60;
      target = Math.max(160, right - pad);
    } else {
      target = heroArtEl.clientWidth * 0.995;
    }
    heroWordEl.style.fontSize = "100px";
    var natural = heroWordEl.getBoundingClientRect().width;
    if (!natural) { heroWordEl.style.fontSize = ""; return; }
    heroWordEl.style.fontSize = (100 * target / natural).toFixed(2) + "px";
  }

  function setLang(next) {
    lang = TITLES[next] ? next : "en";
    if (!cache) collect();
    cache.forEach(function (item) {
      var table = I18N[lang];
      var value = lang === "en" ? item.en : table && table[item.key];
      if (typeof value === "string") item.el.innerHTML = value;
    });
    var root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.title = TITLES[lang];
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (btn) {
      btn.classList.toggle("on", btn.getAttribute("data-lang") === lang);
    });
    store("portfolio.lang2", lang);
    fitWord();
    var msg = document.getElementById("form-msg");
    if (msg) { msg.textContent = ""; msg.className = "form-msg"; }
  }

  function say(text, kind) {
    var el = document.getElementById("form-msg");
    if (!el) return;
    var table = MSG[text];
    el.textContent = table && table[lang] ? table[lang] : text;
    el.className = "form-msg" + (kind ? " " + kind : "");
  }

  function init() {
    if (window.__portfolioInit) return;
    window.__portfolioInit = true;

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- reveal on scroll, staggered ---------- */
    var revealables = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });

      revealables.forEach(function (el, i) {
        el.style.transitionDelay = (i % 4) * 60 + "ms";
        io.observe(el);
      });
    } else {
      revealables.forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- stats count up ---------- */
    var nums = Array.prototype.slice.call(document.querySelectorAll(".num[data-count]"));
    function countUp(el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      if (reduce) { el.textContent = String(target); return; }
      var start = performance.now();
      var dur = 1100;
      function step(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      el.textContent = "0";
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window && nums.length) {
      var nio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { countUp(e.target); nio.unobserve(e.target); }
        });
      }, { threshold: 0.6 });
      nums.forEach(function (el) { nio.observe(el); });
    }

    /* ---------- top bar, progress, word drift, nav highlight ---------- */
    var bar = document.querySelector(".progress i");
    var topbar = document.querySelector(".topbar");
    var word = document.querySelector(".hero-word");
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var ticking = false;

    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
      if (topbar) topbar.classList.toggle("scrolled", y > 8);

      if (word && !reduce && y < window.innerHeight * 1.4) {
        var drift = Math.min(y, window.innerHeight) * 0.06;
        word.style.setProperty("--drift", drift.toFixed(1) + "px");
      }

      var probe = Math.min(window.innerHeight * 0.42, 620);
      var best = null;
      var bestTop = -Infinity;
      sections.forEach(function (sec) {
        if (!sec) return;
        var top = sec.getBoundingClientRect().top;
        if (top <= probe && top > bestTop) { bestTop = top; best = sec; }
      });
      links.forEach(function (a) {
        a.classList.toggle("active", !!best && a.getAttribute("href") === "#" + best.id);
      });
      ticking = false;
    }
    function requestScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }
    window.addEventListener("scroll", requestScroll, { passive: true });
    window.addEventListener("resize", requestScroll);
    window.addEventListener("resize", fitWord);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWord);
    onScroll();

    /* ---------- language ---------- */
    Array.prototype.forEach.call(document.querySelectorAll("[data-lang]"), function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
    });
    setLang(read("portfolio.lang2") || "en");

    /* ---------- contact form ---------- */
    var form = document.getElementById("contact-form");
    if (form) {
      var ENDPOINT = "https://formsubmit.co/ajax/ahmed.berrechach1@gmail.com";
      var MIN_GAP = 30000;
      var lastSent = 0;

      form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (form.elements["_honey"] && form.elements["_honey"].value) {
          say("Thank you! Your message has been sent. I'll reply as soon as possible.", "ok");
          form.reset();
          return;
        }
        if (!form.checkValidity()) { form.reportValidity(); return; }
        if (Date.now() - lastSent < MIN_GAP) {
          say("Please wait a few seconds before sending another message.", "err");
          return;
        }

        var btn = form.querySelector("button[type=submit]");
        var label = btn.innerHTML;
        btn.disabled = true;
        btn.textContent = "...";
        say("", "");

        fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: form.elements["name"].value.trim(),
            email: form.elements["email"].value.trim(),
            message: form.elements["message"].value.trim(),
            _subject: "Portfolio contact from " + form.elements["name"].value.trim(),
            _template: "table",
            _captcha: "false"
          })
        })
          .then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (data) {
              if (!res.ok || data.success === "false" || data.success === false) throw new Error("send failed");
            });
          })
          .then(function () {
            lastSent = Date.now();
            form.reset();
            say("Thank you! Your message has been sent. I'll reply as soon as possible.", "ok");
          })
          .catch(function () {
            say("Sorry, the message could not be sent. Please email me directly at ahmed.berrechach1@gmail.com or message me on WhatsApp.", "err");
          })
          .then(function () {
            btn.disabled = false;
            btn.innerHTML = label;
          });
      });
    }
  }

  if (typeof window !== "undefined") {
    window.__portfolioInitSite = init;
    if (!window.__portfolioManual) {
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
      else init();
    }
  }
})();
