/* DAi portfolio — Arabic/English switch (dictionary keyed on the Arabic source text) */
(function () {
  const EN = {
    "تخطَّ للمحتوى": "Skip to content",
    "عبدالرحمن عبدالله": "Abdulrahman Abdullah",
    "الشغل": "Work",
    "عني": "About",
    "الخدمات": "Services",
    "تواصل": "Contact",
    "متاح للشغل": "Available for work",
    "القائمة": "Menu",
    "الرئيسية": "Home",
    "واتساب": "WhatsApp",
    "يوتيوب": "YouTube",
    "عبدالرحمن عبدالله، مبرمج وTechnical Lead. انت جاي بفكرة، وأنا بنفذها من الأول.": "Abdulrahman Abdullah, programmer and Technical Lead. You bring the idea, I build it end to end.",
    "عبدالرحمن": "ABDULRAHMAN",
    "عبدالله": "ABDULLAH",
    "ميديا باينج": "Media buying",
    "فيديو وموشن": "Video & motion",
    "مواقع ومتاجر": "Sites & stores",
    "الإسكندرية، مصر": "Alexandria, Egypt",
    "انت جاي بفكرة.": "You bring the idea.",
    "أنا بنفذها من الأول.": "I build the whole thing.",
    "شغل حر، من مصر. بشتغل مع عملاء في أي مكان.": "Freelance, from Egypt. Working with clients anywhere.",
    "ابدأ مشروع": "Start a project",
    "شوف الشغل": "See the work",
    "حرّك النور": "Move your light",
    "انزل": "Scroll",
    "ببني مواقع ومتاجر، وبشتغل ميديا باينج، وبعمل فيديو وموشن — الفكرة عندي بتبقى موقع شغال، وإعلان بيجيب ناس، وفيديو بيشرح.": "I build sites and stores, run media buying, and make video and motion — an idea becomes a working site, an ad that brings people, and a video that explains.",
    "أنا عبدالرحمن عبدالله. بشتغل Technical Lead ومبرمج، وبشتغل ميديا باينج ومواقع تحت براند DAi.": "I'm Abdulrahman Abdullah. I work as a Technical Lead and programmer, and I do media buying and websites under the DAi brand.",
    "ببني من الأول للآخر: التصميم، الكود، النشر، والحملة اللي بعد النشر. وبراجع الشغل بنفسي قبل ما يتسلّم.": "I build end to end: design, code, launch, and the campaign after launch. I review the work myself before it ships.",
    "مواقع": "Websites",
    "متاجر": "Stores",
    "إعلانات فيسبوك": "Facebook ads",
    "فيديو": "Video",
    "موشن": "Motion",
    "عربي RTL": "Arabic RTL",
    "شغل مختار": "Selected work",
    "تلات مواقع شغالة على الأرض، وتلات فيديوهات اتعملوا من الصفر. كل حاجة هنا حقيقية، واللينك مفتوح.": "Three sites live on the ground and three videos made from scratch. Everything here is real, and every link opens.",
    "منصة تعليمية": "Learning platform",
    "mnsatk — منصة كورسات": "mnsatk — Course platform",
    "منصة كورسات للمدرسين: صفحة تعريف بالكورسات، اشتراك بكود تفعيل، ولوحة للطالب والمدرس.": "A course platform for teachers: a course page, subscriptions by activation code, and a dashboard for the student and the teacher.",
    "شوف الموقع": "Visit live site",
    "موقع خدمات": "Service site",
    "Dai Web — موقع الخدمات": "Dai Web — Service site",
    "موقع صفحة واحدة لبراند DAi: الخدمات، الأعمال، والتواصل — عربي RTL وبسرعة تحميل عالية.": "A one-page site for the DAi brand: services, work and contact — Arabic RTL, quick to load.",
    "موقع منتجات": "Product site",
    "Seed El-Balad — سيد البلد": "Seed El-Balad",
    "كتالوج ١٤ منتج لبراند رنجة وفسيخ وبطارخ: ٦ فلاتر تصنيف، صفحات منتج بالمكوّنات والقيم الغذائية، بحث، ونسخة إنجليزية كاملة — والطلب عبر واتساب.": "A 14-product catalogue for a herring, fiseekh and bottarga brand: 6 category filters, product pages with ingredients and nutrition, search, a full English version, and ordering through WhatsApp.",
    "React / TypeScript / Vite": "React / TypeScript / Vite",
    "HTML / CSS / JavaScript / RTL": "HTML / CSS / JavaScript / RTL",
    "شوريل": "Showreel",
    "شوريل DAi": "DAi showreel",
    "شوريل بيجمع شغل DAi: لقطات من المواقع والفيديوهات في مونتاج واحد، بحركة وانتقالات.": "A showreel collecting DAi work: shots from the sites and videos cut into one edit, with motion and transitions.",
    "مونتاج / موشن / اختيار لقطات": "Edit / motion / shot selection",
    "بيتشغّل هنا": "Plays here",
    "فيديو تعريفي": "Explainer",
    "فيديو رأسي: الفكرة بتبقى نود، الكود بيتكتب وبيتراجع، والبايبلاين بيوصل لـ Approved.": "A vertical video: the idea becomes a node, the code is written and reviewed, and the pipeline reaches Approved.",
    "سكريبت / موشن / تعليق صوتي": "Script / motion / voice-over",
    "حلقة": "Episode",
    "جوّه اللعبة — اقتصاد الوحدة": "Gawwa El Le3ba — Unit economics",
    "حلقة بتشرح LTV و CAC و PAYBACK بالمصري، بمونتاج وموشن كامل وشرح على الشاشة.": "An episode explaining LTV, CAC and payback in Egyptian Arabic, with a full edit, motion and on-screen explanation.",
    "سكريبت / مونتاج / موشن": "Script / edit / motion",
    "القناة على يوتيوب": "Channel on YouTube",
    "أقدر أعملك إيه": "What I can build for you",
    "خمس حاجات بشتغل فيها، وأغلب المشاريع بتجمع أكتر من واحدة.": "Five things I work in, and most projects bring more than one together.",
    "مواقع ومتاجر إلكترونية": "Websites & online stores",
    "موقع تعريفي أو متجر أونلاين: تصميم، بناء، دومين، ونشر. عربي وإنجليزي، وسريع على الموبايل.": "A profile site or an online store: design, build, domain and launch. Arabic and English, fast on mobile.",
    "اطلب الخدمة": "Request this",
    "إدارة حملات على فيسبوك: استهداف، اختبارات إعلانات، ومتابعة الأرقام على مدار الحملة.": "Facebook campaign management: targeting, ad tests, and following the numbers through the campaign.",
    "سكريبت، تعليق صوتي، مونتاج وموشن — لإعلانات رأسية زي 9:16، ولحلقات أطول.": "Script, voice-over, edit and motion — for vertical 9:16 ads and longer episodes.",
    "أنظمة ولوحات تحكم": "Systems & dashboards",
    "لوحات إدارة، اشتراكات وأكواد تفعيل، وصلاحيات مستخدمين — زي اللي في mnsatk.": "Admin dashboards, subscriptions and activation codes, user permissions — like the ones in mnsatk.",
    "أمسك الفريق تقنيًا: المعمارية، تقسيم الشغل، مراجعة الكود، والتسليم في ميعاده.": "I hold the team technically: architecture, work split, code review, and delivery on time.",
    "من أول مكالمة للتسليم": "From first call to launch",
    "ست خطوات، بنمشي عليها في كل مشروع — تعرف انت فين في أي وقت.": "Six steps I walk through on every project — you always know where it stands.",
    "الخطوة": "Step",
    "المكالمة الأولى": "The first call",
    "بنشوف الفكرة، مين العميل، وإيه اللي المفروض يطلع من الشغل.": "We look at the idea, who the client is, and what has to come out of the work.",
    "بتاخد": "You get",
    "فكرة واضحة": "A clear idea",
    "نطاق مبدئي": "An initial scope",
    "قرار نبدأ ولا لأ": "A go / no-go",
    "على الأرض": "On the record",
    "mnsatk بدأ بفكرة منصة كورسات في مكالمة.": "mnsatk started as a course-platform idea on one call.",
    "النطاق والخطة": "Scope & plan",
    "بنكتب إيه اللي داخل وإيه اللي برة، وترتيب الشغل والمواعيد.": "We write down what is in and what is out, plus the order of work and the dates.",
    "سكوب مكتوب": "A written scope",
    "ترتيب الخطوات": "Ordered steps",
    "مواعيد التسليم": "Delivery dates",
    "كل مشروع بيبدأ بسكوب قبل أي كود.": "Every project starts with a scope before any code.",
    "التصميم": "Design",
    "الشكل والحركة والكلام — قبل ما يتكتب أي سطر كود.": "Look, motion and words — before a line of code is written.",
    "تصميم الصفحات": "Page designs",
    "نسخة موبايل": "Mobile version",
    "النصوص النهائية": "Final copy",
    "Dai Web اتصمم صفحة واحدة واضحة قبل البناء.": "Dai Web was designed as one clear page before the build.",
    "البناء": "Build",
    "الكود، الربط، وقاعدة البيانات لو المشروع محتاجها.": "Code, wiring, and the database if the project needs one.",
    "لينك تجربة": "A preview link",
    "نسخة عربي وإنجليزي": "Arabic and English",
    "كود على GitHub": "Code on GitHub",
    "mnsatk و Dai Web على Vercel، وSeed El-Balad على دومينه الخاص.": "mnsatk and Dai Web run on Vercel, and Seed El-Balad on its own domain.",
    "الاختبار والنشر": "Test & launch",
    "بنجرب على موبايل وديسكتوب، وبعدين النشر على دومين باسمك.": "We test on mobile and desktop, then launch on a domain in your name.",
    "لينك لايف": "A live link",
    "دومين على حسابك": "Domain on your account",
    "فحص سرعة": "A speed check",
    "اللينك اللي في إيدك دلوقتي: daiweb-nu.vercel.app": "The link in your hand right now: daiweb-nu.vercel.app",
    "التسليم والرعاية": "Handover & care",
    "الكود والملكية ليك، وبعدها متابعة أول فترة بعد النشر.": "The code and ownership are yours, then follow-up through the first period after launch.",
    "الريبو والملكية": "Repo and ownership",
    "حسابات النشر باسمك": "Deploy accounts in your name",
    "متابعة بعد النشر": "Post-launch follow-up",
    "الشغل بيتسلم على ريبو باسم العميل.": "Work is handed over on a repo in the client's name.",
    "المكالمة": "Call",
    "النطاق": "Scope",
    "النشر": "Launch",
    "التسليم": "Handover",
    "لو عندك فكرة واقفة، ابعتلي رسالة وأنا أقولك تبدأ منين.": "If you have an idea stuck in place, send a message and I'll tell you where to start.",
    "أنا فين في الصورة": "Where I fit",
    "براند": "Brand",
    "البراند اللي بشتغل تحته: مواقع ومتاجر، ميديا باينج، وفيديو.": "The brand I work under: sites and stores, media buying, and video.",
    "موقع DAi": "DAi site",
    "إدارة حملات": "Campaign management",
    "إنتاج فيديو": "Video production",
    "دور": "Role",
    "أمسك الفريق تقنيًا: المعمارية، تقسيم الشغل، مراجعة الكود، والتسليم.": "I hold the team technically: architecture, work split, code review, and delivery.",
    "معمارية": "Architecture",
    "مراجعة كود": "Code review",
    "تسليم": "Delivery",
    "مشروع": "Project",
    "منصة كورسات اتبنت من الصفر واتنشرت على Vercel.": "A course platform built from scratch and deployed on Vercel.",
    "بناء كامل": "Full build",
    "اشتراكات": "Subscriptions",
    "نشر": "Deploy",
    "إنتاج": "Production",
    "جوّه اللعبة": "Gawwa El Le3ba",
    "حلقات شرح أعمال وتسويق بالمصري: سكريبت، مونتاج، وموشن.": "Episodes explaining business and marketing in Egyptian Arabic: script, edit and motion.",
    "سكريبت": "Script",
    "مونتاج": "Edit",
    "أسئلة بتتكرر": "Questions that come up",
    "بشتغل إزاي معاك؟": "How do we work together?",
    "بتبدأ برسالة على واتساب فيها فكرة المشروع. بعدها مكالمة قصيرة، وبعدها بتبعتلك سكوب مكتوب فيه الشغل والمواعيد قبل أي دفع.": "It starts with a WhatsApp message about the idea. Then a short call, then I send a written scope with the work and the dates, before any payment.",
    "المشروع بياخد وقت قد إيه؟": "How long does a project take?",
    "بيختلف حسب حجم الشغل. صفحة واحدة أسرع بكتير من منصة فيها حسابات واشتراكات — وبعد السكوب بتعرف المواعيد بالأرقام.": "It depends on the size. One page is far quicker than a platform with accounts and subscriptions — after the scope you know the dates in numbers.",
    "السعر بيتحدد إزاي؟": "How is the price set?",
    "حسب عدد الصفحات والوظايف والوقت. ابعتلي تفاصيل المشروع وأنا برد برقم واضح قبل ما نبدأ، من غير مفاجآت في النص.": "By page count, features and time. Send me the details and I answer with a clear number before we start, no surprises halfway.",
    "بتشتغل عربي وإنجليزي؟": "Do you work in Arabic and English?",
    "أيوه. المواقع اللي عملتها عربي RTL، وبيعمل نسخة إنجليزي لما المشروع يحتاجها — زي البورتفوليو ده.": "Yes. The sites I've built are Arabic RTL, and I build an English version when the project needs it — like this portfolio.",
    "الموقع بيطلع سريع؟": "Will the site be fast?",
    "ببني الصفحة خفيفة: خطوط وصور محسّنة، وكود من غير مكتبات زيادة. السرعة جزء من الشغل مش حاجة زيادة.": "I build light pages: optimised fonts and images, and code without extra libraries. Speed is part of the work, not an extra.",
    "بتعمل إعلانات بعد النشر؟": "Do you run ads after launch?",
    "أيوه. ميديا باينج على فيسبوك: استهداف، اختبار إعلانات، ومتابعة الأرقام على مدار الحملة.": "Yes. Media buying on Facebook: targeting, ad tests, and following the numbers through the campaign.",
    "بتسلم إيه في الآخر؟": "What do I get at the end?",
    "الكود على ريبو، حسابات النشر والدومين باسمك، وشرح لأي حد هيكمل بعدي.": "The code on a repo, the deploy accounts and domain in your name, and a walkthrough for whoever continues after me.",
    "قولي عايز تبني إيه.": "Tell me what you want built.",
    "ابعت الفكرة في رسالة، وأنا برد عليك بالخطوة اللي بعدها.": "Send the idea in a message, and I'll answer with the next step.",
    "انسخ الإيميل": "Copy email",
    "الإسكندرية": "Alexandria",
    "فوق ↑": "Top ↑",
    "اطلب الخدمة": "Request this",
    "52 ثانية · 16:9": "52s · 16:9",
    "24 ثانية · 9:16": "24s · 9:16",
    "68 ثانية · 9:16": "68s · 9:16"
  };
  const TITLES = {
    ar: "عبدالرحمن عبدالله — مبرمج وTechnical Lead",
    en: "Abdulrahman Abdullah — Programmer & Technical Lead"
  };
  const DESC = {
    ar: "عبدالرحمن عبدالله: مبرمج وTechnical Lead. مواقع ومتاجر إلكترونية، ميديا باينج، وفيديو وموشن تحت براند DAi.",
    en: "Abdulrahman Abdullah: programmer and Technical Lead. Websites and online stores, media buying, and video and motion under the DAi brand."
  };

  // Two layers of coverage, so a rewrite by anything outside the page (a browser
  // translator, an extension) can still be corrected: per-element records for every
  // element that holds nothing but text, and a node map for mixed content.
  const recs = [];
  document.querySelectorAll('body *').forEach((el) => {
    if (el.childElementCount > 0) return;
    if (el.closest('.w')) return;
    const raw = el.textContent;
    const key = raw.trim();
    if (key && EN[key]) recs.push({ el, ar: raw, en: raw.replace(key, EN[key]) });
  });
  const originals = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  let n;
  while ((n = walker.nextNode())) {
    const t = n.nodeValue.trim();
    if (t && EN[t]) originals.set(n, n.nodeValue);
  }
  const statement = document.getElementById('statement');
  const stAr = statement ? statement.textContent.trim() : '';

  function apply(lang) {
    const en = lang === 'en';
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? 'ltr' : 'rtl';
    document.title = TITLES[lang];
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', DESC[lang]);
    recs.forEach((r) => {
      const want = en ? r.en : r.ar;
      if (r.el.textContent !== want) r.el.textContent = want;
    });
    originals.forEach((ar, node) => {
      const key = ar.trim();
      if (!document.body.contains(node)) return;
      node.nodeValue = en ? ar.replace(key, EN[key]) : ar;
    });
    if (statement) statement.textContent = en ? EN[stAr] || stAr : stAr;
    const btn = document.getElementById('langBtn');
    if (btn) {
      const span = btn.querySelector('span') || btn;
      span.textContent = en ? 'عربي' : 'EN';
      btn.setAttribute('aria-label', en ? 'التبديل للعربية' : 'Switch to English');
    }
    try { localStorage.setItem('dai-lang', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('dai:lang', { detail: { lang } }));
  }

  const saved = (function () { try { return localStorage.getItem('dai-lang'); } catch (e) { return null; } })();
  const q = new URLSearchParams(location.search).get('lang');
  let lang = q === 'en' || q === 'ar' ? q : (saved === 'en' ? 'en' : 'ar');
  // Which language is actually on screen? Read the DOM, never a stored flag.
  const PROBE = '.nav__link';
  const PROBE_AR = 'الشغل', PROBE_EN = 'Work';
  function renderedLang() {
    const t = (document.querySelector(PROBE) || {}).textContent;
    const v = t ? t.trim() : '';
    if (v === PROBE_AR) return 'ar';
    if (v === PROBE_EN) return 'en';
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  }
  function syncLabel() {
    const b = document.getElementById('langBtn');
    if (!b) return;
    const span = b.querySelector('span') || b;
    const shown = renderedLang();
    span.textContent = shown === 'en' ? 'عربي' : 'EN';
    b.setAttribute('aria-label', shown === 'en' ? 'التبديل للعربية' : 'Switch to English');
  }
  const btn = document.getElementById('langBtn');
  if (btn) btn.addEventListener('click', () => {
    // A click always flips the page's language; the label is then read back from
    // what is actually rendered, so the two can never disagree.
    const state = document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
    lang = state === 'en' ? 'ar' : 'en';
    apply(lang);
    syncLabel();
  });
  // If something outside our control rewrites the page (a browser translator does exactly this),
  // the label and the content must never disagree: re-assert the intended language.
  function guard() {
    if (renderedLang() !== document.documentElement.getAttribute('data-lang')) {
      apply(document.documentElement.getAttribute('data-lang') || 'ar');
    }
    syncLabel();
  }
  window.addEventListener('pageshow', () => setTimeout(guard, 400));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(guard, 400); });
  if (lang === 'en') apply('en');
  window.__daiSetLang = apply;
})();
