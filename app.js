/* Portfolio — language toggle, scroll reveal, small UI bits. No dependencies. */
(function () {
  "use strict";

  var I18N = {
    ar: {
      "doc.title": "عبدالرحمن عبدالله | Technical Lead · Programmer",
      "doc.desc": "بورتفوليو عبدالرحمن عبدالله: مواقع ومتاجر إلكترونية، ميديا باينج، وفيديو وموشن. شغل حقيقي طالع لايف.",
      "brand.name": "عبدالرحمن عبدالله",
      "nav.work": "الشغل",
      "nav.about": "عني",
      "nav.services": "الخدمات",
      "nav.contact": "تواصل",
      "status.available": "متاح للشغل",
      "hero.role1": "TECHNICAL LEAD",
      "hero.role2": "PROGRAMMER",
      "hero.role3": "MEDIA BUYER",
      "hero.first": "عبدالرحمن",
      "hero.last": "عبدالله",
      "hero.statement": "ببني المواقع والمتاجر، وأشغّل الإعلانات، وأعمل الفيديو. من الفكرة لحد ما الحاجة تطلع لايف.",
      "hero.cta1": "ابدأ مشروع",
      "hero.cta2": "شوف الشغل",
      "hero.meta1": "مصر · شغل ريموت",
      "hero.meta2": "عربي وإنجليزي",

      "about.label": "عني",
      "about.title": "بمسك المشروع من أوله لآخره.",
      "about.f.name": "الاسم",
      "about.v.name": "عبدالرحمن عبدالله",
      "about.f.role": "الدور",
      "about.f.brand": "البراند",
      "about.f.focus": "التخصص",
      "about.v.focus": "مواقع ومتاجر · ميديا باينج · فيديو",
      "about.f.lang": "اللغة",
      "about.v.lang": "عربي وإنجليزي",
      "about.f.work": "طريقة الشغل",
      "about.v.work": "ريموت",
      "about.p1": "أنا عبدالرحمن عبدالله. بشتغل Technical Lead وبرمجة: أرتّب المعمارية، أكتب الكود، أقسّم الشغل على الفريق، وأراجع لحد ما الحاجة تطلع صح.",
      "about.p2": "وبجانب البرمجة بشتغل ميديا باينج: إعلانات فيسبوك وإنستجرام، من بناء الحملة للاستهداف لقراءة الأرقام. الحاجتين بيكمّلوا بعض. المتجر اللي شكله حلو ومفيش حد بيوصله مش هيفتح.",
      "about.p3": "وبعمل فيديو وموشن: إعلانات، فيديوهات شرح، وحلقات يوتيوب، من السكريبت والتعليق الصوتي للمونتاج. الشغل اللي تحت بيوضح الفرق.",

      "work.label": "مشاريع مختارة",
      "work.title": "شغل حقيقي، وشغّال دلوقتي.",
      "work.intro": "مشاريع اتبنت وطلعت لايف. دوس على أي واحد تشوفه بنفسك.",
      "w1.cat": "منصة تعليمية",
      "w1.title": "منصتك: منصة كورسات",
      "w1.desc": "منصة كورسات لمدرس كيمياء: صفحة تعريف، صفحة كورس، داشبورد للطالب، وداشبورد للمدرس. الاشتراك بكود تفعيل، من غير فيزا ولا محفظة إلكترونية.",
      "w1.link": "شوف المنصة",
      "w2.cat": "موقع براند",
      "w2.title": "Dai Web: موقع الخدمات",
      "w2.desc": "موقع صفحة واحدة لبراند DAi: بناء المتاجر، إدارة الإعلانات، الفيديو، والهوية. عربي RTL، من غير أي framework، وبيحمّل بسرعة.",
      "w2.link": "شوف الموقع",

      "video.label": "فيديو وموشن",
      "video.title": "فيديو اتعمل من الصفر.",
      "video.intro": "سكريبت، تعليق صوتي، مونتاج وموشن، لإعلانات وحلقات.",
      "v1.kind": "إعلان",
      "v1.title": "إعلان موقع DAi",
      "v1.desc": "إعلان رأسي لموقع DAi: ألوان البراند، خلفية شبكة، تعليق صوتي، ومن غير موسيقى.",
      "v2.kind": "فيديو تعريفي",
      "v2.title": "Technical Lead",
      "v2.desc": "الفكرة تبقى نود، النظام يتبني، المعمارية تترتب (Client / API / Data)، والبايبلاين يبقى أخضر و SHIPPED.",
      "v3.kind": "حلقة",
      "v3.title": "جوّه اللعبة: حلقة",
      "v3.desc": "حلقة من سلسلة جوّه اللعبة: شرح أعمال وتسويق بالمصري، مونتاج وموشن كامل.",
      "v3.link": "القناة على يوتيوب",

      "services.label": "الخدمات",
      "services.title": "أقدر أعمل إيه ليك.",
      "s1.title": "مواقع ومتاجر إلكترونية",
      "s1.desc": "موقع تعريفي أو متجر أونلاين: تصميم، بناء، دومين خاص، وسرعة على الموبايل. عربي وإنجليزي.",
      "s2.title": "ميديا باينج",
      "s2.desc": "إدارة إعلانات فيسبوك وإنستجرام: بناء الحملة، الاستهداف، المتابعة، وتحسين التكلفة على الأرقام مش على الإحساس.",
      "s3.title": "فيديو وموشن",
      "s3.desc": "إعلانات، فيديوهات شرح، وحلقات: سكريبت، تعليق صوتي، مونتاج، وموشن جرافيك.",

      "process.label": "طريقة الشغل",
      "p1.title": "نفهم",
      "p1.desc": "بنحدد مين العميل، إيه اللي لازم يطلع الأول، وإيه اللي ممكن يستنى.",
      "p2.title": "نبني",
      "p2.desc": "شغل على مراحل، وبتشوف كل خطوة قبل اللي بعدها.",
      "p3.title": "نسلّم",
      "p3.desc": "الكود والحسابات بتبقى بتاعتك، وبنفضل موجودين للتعديلات.",

      "contact.title": "عايز تبدأ مشروع؟",
      "contact.desc": "ابعتلي على واتساب وقوللي إيه اللي في دماغك: موقع، متجر، إعلانات، أو فيديو.",
      "contact.wa": "كلّمني على واتساب",
      "contact.mail": "ابعت إيميل",
      "contact.copy": "انسخ الإيميل",
      "contact.copied": "اتنسخ",
      "lang.label": "EN"
    },

    en: {
      "doc.title": "Abdulrahman Abdullah | Technical Lead · Programmer",
      "doc.desc": "Abdulrahman Abdullah: websites and online stores, media buying, and video/motion. Real work, live.",
      "brand.name": "Abdulrahman Abdullah",
      "nav.work": "Work",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.contact": "Contact",
      "status.available": "Available for work",
      "hero.role1": "TECHNICAL LEAD",
      "hero.role2": "PROGRAMMER",
      "hero.role3": "MEDIA BUYER",
      "hero.first": "Abdulrahman",
      "hero.last": "Abdullah",
      "hero.statement": "I build websites and stores, run the ads, and make the video. From the idea until the thing is live.",
      "hero.cta1": "Start a project",
      "hero.cta2": "See the work",
      "hero.meta1": "Egypt · Remote",
      "hero.meta2": "Arabic & English",

      "about.label": "About",
      "about.title": "I take a project from start to finish.",
      "about.f.name": "Name",
      "about.v.name": "Abdulrahman Abdullah",
      "about.f.role": "Role",
      "about.f.brand": "Brand",
      "about.f.focus": "Focus",
      "about.v.focus": "Websites & stores · Media buying · Video",
      "about.f.lang": "Languages",
      "about.v.lang": "Arabic & English",
      "about.f.work": "Working",
      "about.v.work": "Remote",
      "about.p1": "I'm Abdulrahman Abdullah. I work as a Technical Lead and programmer: shaping the architecture, writing the code, splitting the work across the team, and reviewing until it ships right.",
      "about.p2": "Alongside the code I do media buying: Facebook and Instagram ads, from building the campaign and targeting to reading the numbers. The two feed each other: a beautiful store nobody reaches won't sell.",
      "about.p3": "And I make video and motion: ads, explainers and YouTube episodes, from script and voiceover through to the edit. The work below shows the difference.",

      "work.label": "Selected work",
      "work.title": "Real work, live right now.",
      "work.intro": "Projects built and shipped. Open any of them and see for yourself.",
      "w1.cat": "Education platform",
      "w1.title": "Mnsatk: course platform",
      "w1.desc": "A course platform for a chemistry teacher: landing page, course page, student dashboard and teacher dashboard. Access by activation code, with no card and no wallet.",
      "w1.link": "Visit the platform",
      "w2.cat": "Brand site",
      "w2.title": "Dai Web: services site",
      "w2.desc": "A one-page site for the DAi brand: store building, ad management, video and identity. Arabic RTL, no framework, and it loads fast.",
      "w2.link": "Visit the site",

      "video.label": "Video & motion",
      "video.title": "Video made from scratch.",
      "video.intro": "Script, voiceover, edit and motion, for ads and episodes.",
      "v1.kind": "Ad",
      "v1.title": "DAi website ad",
      "v1.desc": "A vertical ad for the DAi site: brand colours, grid background, voiceover, no music.",
      "v2.kind": "Explainer",
      "v2.title": "Technical Lead",
      "v2.desc": "The idea becomes a node, the system gets built, the architecture lines up (Client / API / Data), and the pipeline goes green and SHIPPED.",
      "v3.kind": "Episode",
      "v3.title": "Jowa El-Le3ba: episode",
      "v3.desc": "An episode from the Jowa El-Le3ba series: business and marketing explained in Egyptian Arabic, fully edited with motion.",
      "v3.link": "The channel on YouTube",

      "services.label": "Services",
      "services.title": "What I can do for you.",
      "s1.title": "Websites & online stores",
      "s1.desc": "A company site or an online store: design, build, your own domain, and fast on mobile. Arabic and English.",
      "s2.title": "Media buying",
      "s2.desc": "Facebook and Instagram ad management: campaign build, targeting, monitoring, and cost tuned on the numbers, not on a feeling.",
      "s3.title": "Video & motion",
      "s3.desc": "Ads, explainers and episodes: script, voiceover, edit and motion graphics.",

      "process.label": "How I work",
      "p1.title": "Understand",
      "p1.desc": "We settle who it's for, what has to ship first, and what can wait.",
      "p2.title": "Build",
      "p2.desc": "Work in stages, and you see each step before the next one starts.",
      "p3.title": "Hand over",
      "p3.desc": "The code and the accounts are yours, and I stay around for changes.",

      "contact.title": "Want to start something?",
      "contact.desc": "Message me on WhatsApp and tell me what's on your mind: a site, a store, ads, or a video.",
      "contact.wa": "Message me on WhatsApp",
      "contact.mail": "Send an email",
      "contact.copy": "Copy the email",
      "contact.copied": "Copied",
      "lang.label": "عربي"
    }
  };

  var root = document.documentElement;
  var nodes = document.querySelectorAll("[data-t]");
  var langBtn = document.getElementById("lang");
  var metaDesc = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDesc = document.querySelector('meta[property="og:description"]');

  function apply(lang) {
    var dict = I18N[lang] || I18N.ar;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-t");
      var value = dict[key];
      if (value) nodes[i].textContent = value;
    }

    if (dict["doc.title"]) document.title = dict["doc.title"];
    if (metaDesc && dict["doc.desc"]) metaDesc.setAttribute("content", dict["doc.desc"]);
    if (ogTitle && dict["doc.title"]) ogTitle.setAttribute("content", dict["doc.title"]);
    if (ogDesc && dict["doc.desc"]) ogDesc.setAttribute("content", dict["doc.desc"]);

    if (langBtn) {
      langBtn.textContent = dict["lang.label"];
      langBtn.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل للعربية");
    }

    var copyBtn = document.getElementById("copy");
    if (copyBtn) copyBtn.textContent = dict["contact.copy"];
  }

  var stored = null;
  try {
    stored = localStorage.getItem("lang");
  } catch (e) {}
  var param = new URLSearchParams(location.search).get("lang");
  var initial = param === "en" || param === "ar" ? param : stored === "en" || stored === "ar" ? stored : "ar";
  apply(initial);

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = root.getAttribute("lang") === "ar" ? "en" : "ar";
      apply(next);
      try {
        localStorage.setItem("lang", next);
      } catch (e) {}
    });
  }

  /* header border on scroll */
  var header = document.getElementById("header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* reveal on scroll */
  var revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealables.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    for (var j = 0; j < revealables.length; j++) io.observe(revealables[j]);
  } else {
    for (var k = 0; k < revealables.length; k++) revealables[k].classList.add("in");
  }

  /* copy email */
  var copyBtn = document.getElementById("copy");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = "abdelrahmanabdallah135@gmail.com";
      var dict = I18N[root.getAttribute("lang")] || I18N.ar;
      var done = function () {
        copyBtn.textContent = dict["contact.copied"];
        setTimeout(function () {
          copyBtn.textContent = dict["contact.copy"];
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () {});
      } else {
        var tmp = document.createElement("textarea");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        try {
          document.execCommand("copy");
          done();
        } catch (e) {}
        document.body.removeChild(tmp);
      }
    });
  }
})();
