import mathMasterImg from "../assets/projects/math-master.jpg";
import looplaneImg from "../assets/projects/looplane.jpg";
import sebasteQrImg from "../assets/projects/sebaste-qr.jpg";
import tiktokGameImg from "../assets/projects/tiktok-game.jpg";
import vscodeCloneImg from "../assets/projects/vscode-clone.jpg";

export type Language = "tr" | "en";

export type ProjectCategory = "all" | "web" | "mobile" | "game";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  year: string;
  image: string;
  tagline: Record<Language, string>;
  summary: Record<Language, string>;
  architecture: Record<Language, string>;
  role: Record<Language, string>;
  metrics: { label: Record<Language, string>; value: string }[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  badge: Record<Language, string>;
}

export interface CapabilityLayer {
  id: string;
  index: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  details: Record<Language, string>;
  stack: string[];
  layerCode: string;
}

export const PROFILE = {
  name: "Mücahit Tekbaş",
  wordmark: "MÜCAHİT TEKBAŞ",
  domain: "mucahittekbas.com.tr",
  email: "iletisim@mucahittekbas.com.tr",
  coordinates: "39.9334° N, 32.8597° E",
  city: "ANKARA, TR",
  githubUsername: "tekbasmucahit6",
  socials: {
    github: "https://github.com/tekbasmucahit6",
    linkedin: "https://www.linkedin.com/in/mucahit-tekbas/",
    instagram: "https://www.instagram.com/mucahitxtekbs/",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "math-master",
    index: "01",
    title: "Math Master",
    category: "mobile",
    year: "2026",
    image: mathMasterImg,
    badge: {
      tr: "MOBİL · FLUTTER · GOOGLE PLAY",
      en: "MOBILE · FLUTTER · GOOGLE PLAY",
    },
    tagline: {
      tr: "Google Play'de yayında olan oyunlaştırılmış matematik antrenman motoru.",
      en: "Gamified mathematics training engine published live on Google Play.",
    },
    summary: {
      tr: "Kullanıcıların işlem hızını, zihinsel reflekslerini ve günlük çalışma serilerini takip eden çapraz platform mobil uygulama. Akıcı animasyonlar, uyarlanabilir zorluk seviyeleri ve düşük gecikmeli soru üretme motoruyla sıfırdan geliştirildi.",
      en: "Cross-platform mobile application built to accelerate mental arithmetic, track daily streaks, and adapt difficulty dynamically. Engineered from scratch with fluid native-feel motion and a low-latency procedural question engine.",
    },
    architecture: {
      tr: "Flutter & Dart tabanlı modüler durum yönetimi, yerel ilerleme kalıcılığı ve 60 FPS özel çizim grafik bileşenleriyle Google Play mağaza dağıtımına hazırlandı.",
      en: "Built with Flutter & Dart using modular state architecture, offline-first persistence, and custom 60 FPS visual progress components shipped to Google Play.",
    },
    role: {
      tr: "Ürün Tasarımı & Mobil Mühendislik",
      en: "Product Design & Mobile Engineering",
    },
    metrics: [
      { label: { tr: "Platform", en: "Platform" }, value: "Google Play" },
      { label: { tr: "Çerçeve", en: "Framework" }, value: "Flutter / Dart" },
      { label: { tr: "Kare Hızı", en: "Frame Rate" }, value: "60 FPS" },
    ],
    stack: ["Flutter", "Dart", "State Management", "Google Play Console", "UI Motion"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.tekbasmucahit6.mathapp",
    githubUrl: "https://github.com/tekbasmucahit6/mathMasterMobileApp",
  },
  {
    id: "looplane",
    index: "02",
    title: "Looplane",
    category: "web",
    year: "2026",
    image: looplaneImg,
    badge: {
      tr: "WEB PLATFORM · MODERN ARAYÜZ",
      en: "WEB PLATFORM · MODERN INTERFACE",
    },
    tagline: {
      tr: "Yüksek görsel hassasiyetli modern web ürünü ve akış odaklı arayüz deneyimi.",
      en: "High-precision modern web platform with fluid workflow-centered UI craft.",
    },
    summary: {
      tr: "Karmaşık iş akışlarını yalın, hızlı ve dikkat dağıtmayan bir arayüzde toplayan modern web platformu. Tipografik hiyerarşi, mikro etkileşimler ve anlık geri bildirim prensipleriyle tasarlandı.",
      en: "A modern web experience condensing complex flows into a calm, fast, distraction-free interface crafted around crisp typographic hierarchy and responsive micro-interactions.",
    },
    architecture: {
      tr: "Modüler bileşen mimarisi, optimize edilmiş varlık yükleme stratejisi ve Vercel üzerinde kesintisiz edge dağıtımı.",
      en: "Modular component architecture, optimized asset delivery pipeline, and zero-downtime edge deployment on Vercel.",
    },
    role: {
      tr: "Frontend Mimarisi & Arayüz Tasarımı",
      en: "Frontend Architecture & UI Design",
    },
    metrics: [
      { label: { tr: "Dağıtım", en: "Deployment" }, value: "Vercel Edge" },
      { label: { tr: "Mimari", en: "Architecture" }, value: "SPA / Modern Web" },
      { label: { tr: "Yıl", en: "Year" }, value: "2026" },
    ],
    stack: ["JavaScript", "React", "Modern CSS", "Responsive UX", "Vercel"],
    liveUrl: "https://looplane-website.vercel.app",
    githubUrl: "https://github.com/tekbasmucahit6/looplane-website",
  },
  {
    id: "sebaste-qr",
    index: "03",
    title: "Sebaste Cafe QR",
    category: "web",
    year: "2026",
    image: sebasteQrImg,
    badge: {
      tr: "FULL-STACK · TYPESCRIPT · NODE.JS",
      en: "FULL-STACK · TYPESCRIPT · NODE.JS",
    },
    tagline: {
      tr: "Gerçek işletme kullanımı için uçtan uca geliştirilmiş temassız dijital menü ekosistemi.",
      en: "End-to-end contactless digital menu ecosystem built for real hospitality operations.",
    },
    summary: {
      tr: "Kafe ve restoran misafirlerinin masadan saniyeler içinde kategorileri, ürünleri ve fiyatları inceleyebilmesi için geliştirilen; kendi yönetim paneli ve backend servisine sahip tam kapsamlı QR menü sistemi.",
      en: "Full-stack digital QR menu platform enabling guests to browse curated categories and products in seconds, backed by a dedicated REST API and real-time menu management.",
    },
    architecture: {
      tr: "TypeScript tabanlı mobil öncelikli ön yüz + Node.js / Express backend servisi ile ayrıştırılmış, yüksek erişilebilirlikli istemci-sunucu mimarisi.",
      en: "Decoupled mobile-first TypeScript storefront connected to a custom Node.js & Express backend service for rapid catalog updates.",
    },
    role: {
      tr: "Full-Stack Geliştirici",
      en: "Full-Stack Developer",
    },
    metrics: [
      { label: { tr: "Kapsam", en: "Scope" }, value: "Full-Stack" },
      { label: { tr: "Ön Yüz", en: "Frontend" }, value: "TypeScript" },
      { label: { tr: "Arka Yüz", en: "Backend" }, value: "Node.js API" },
    ],
    stack: ["TypeScript", "React", "Tailwind CSS", "Node.js", "Express.js"],
    liveUrl: "https://sebaste-cafe-qr-menu.vercel.app",
  },
  {
    id: "tiktok-game-carwash",
    index: "04",
    title: "TikTok Game & CarWash Idle",
    category: "game",
    year: "2026",
    image: tiktokGameImg,
    badge: {
      tr: "OYUN · SHADERLAB · ETKİLEŞİMLİ WEB",
      en: "GAME · SHADERLAB · INTERACTIVE WEB",
    },
    tagline: {
      tr: "Gerçek zamanlı oyun döngüleri, shader efektleri ve tatmin edici idle ekonomi mekanikleri.",
      en: "Real-time game loops, custom shader effects, and tactile idle progression mechanics.",
    },
    summary: {
      tr: "Tarayıcı tabanlı hızlı etkileşimli oyun mekaniklerini (TikTok Game) ve 3D/shader tabanlı ilerleme ekonomisini (CarWash Idle) bir araya getiren oyun mühendisliği çalışmaları.",
      en: "Interactive game engineering experiments combining instant browser gameplay loops (TikTok Game) with shader-driven 3D idle progression systems (CarWash Idle).",
    },
    architecture: {
      tr: "Kare hızından bağımsız delta-time oyun döngüsü, tepkisel geri bildirim efektleri ve özel ShaderLab materyal deneyleri.",
      en: "Frame-rate independent delta-time game loops, tactile feedback polish, and custom ShaderLab visual material experiments.",
    },
    role: {
      tr: "Oyun & Etkileşim Geliştiricisi",
      en: "Game & Interaction Developer",
    },
    metrics: [
      { label: { tr: "Tür", en: "Genre" }, value: "Arcade / Idle" },
      { label: { tr: "Görsel", en: "Visuals" }, value: "ShaderLab / JS" },
      { label: { tr: "Canlı", en: "Live" }, value: "Web Build" },
    ],
    stack: ["JavaScript", "ShaderLab", "Game Loop", "Physics UX", "Vercel"],
    liveUrl: "https://tiktokgame-tawny.vercel.app",
    githubUrl: "https://github.com/tekbasmucahit6/tiktokGame",
  },
  {
    id: "vscode-clone",
    index: "05",
    title: "VS Code Clone",
    category: "web",
    year: "2025",
    image: vscodeCloneImg,
    badge: {
      tr: "ARAYÜZ MÜHENDİSLİĞİ · TYPESCRIPT",
      en: "UI ENGINEERING · TYPESCRIPT",
    },
    tagline: {
      tr: "Karmaşık masaüstü IDE deneyimini tarayıcıya taşıyan hassas arayüz mühendisliği.",
      en: "Precision web UI engineering translating a complex desktop IDE workflow to the browser.",
    },
    summary: {
      tr: "Çoklu sekme yönetimi, dosya ağacı hiyerarşisi, aktivite çubuğu ve sözdizimi odaklı çalışma alanı ile yüksek bileşen karmaşıklığını temiz TypeScript mimarisinde çözen tarayıcı içi IDE arayüzü.",
      en: "Browser-based IDE interface solving dense component state—multi-tab editing, nested file explorer, activity bar, and workbench panes—in clean, strict TypeScript.",
    },
    architecture: {
      tr: "React + TypeScript ile durum izolasyonu, klavye odaklı etkileşim kalıpları ve ölçeklenebilir panel düzeni.",
      en: "Isolated React + TypeScript state containers, keyboard-centric workflow patterns, and scalable split-pane layout architecture.",
    },
    role: {
      tr: "Frontend Mühendisi",
      en: "Frontend Engineer",
    },
    metrics: [
      { label: { tr: "Dil", en: "Language" }, value: "TypeScript" },
      { label: { tr: "Odak", en: "Focus" }, value: "Complex UI" },
      { label: { tr: "Yayın", en: "Live" }, value: "Vercel" },
    ],
    stack: ["TypeScript", "React", "Tailwind CSS", "Component Systems"],
    liveUrl: "https://vs-code-clone-mu.vercel.app",
    githubUrl: "https://github.com/tekbasmucahit6/vsCodeClone",
  },
];

export const CAPABILITIES: CapabilityLayer[] = [
  {
    id: "frontend-webgl",
    index: "01",
    layerCode: "LAYER_01 // RENDER_PIPELINE",
    title: {
      tr: "Frontend & WebGL Mimarisi",
      en: "Frontend & WebGL Architecture",
    },
    description: {
      tr: "Piksel hassasiyetinde arayüzler, özel GLSL shader'lar ve 60 FPS etkileşimli web deneyimleri.",
      en: "Pixel-accurate interfaces, custom GLSL shaders, and 60 FPS interactive web experiences.",
    },
    details: {
      tr: "Tasarım sistemlerinden Three.js uzamsal sahnelerine kadar yüksek performanslı, erişilebilir ve akılda kalıcı ön yüz mimarileri kuruyorum.",
      en: "From strict design systems to spatial Three.js scenes, I architect high-performance, memorable frontends engineered to feel effortless.",
    },
    stack: ["React", "TypeScript", "Three.js", "GLSL", "Tailwind CSS", "Next.js"],
  },
  {
    id: "mobile",
    index: "02",
    layerCode: "LAYER_02 // NATIVE_RUNTIME",
    title: {
      tr: "Mobil Uygulama Geliştirme",
      en: "Mobile App Engineering",
    },
    description: {
      tr: "Fikirden Google Play mağaza yayınına kadar akıcı, native hissiyatlı çapraz platform uygulamalar.",
      en: "Fluid, native-feel cross-platform mobile apps engineered from concept to Google Play release.",
    },
    details: {
      tr: "Flutter ve React Native ile dokunmatik tepkiselliği yüksek, çevrimdışı çalışabilen ve ölçeklenebilir mobil ürünler geliştiriyorum.",
      en: "Shipping responsive, offline-capable mobile products with Flutter and React Native focused on tactile gesture feedback and speed.",
    },
    stack: ["Flutter", "Dart", "React Native", "Google Play", "UI Motion"],
  },
  {
    id: "fullstack",
    index: "03",
    layerCode: "LAYER_03 // DATA_SERVICES",
    title: {
      tr: "Full-Stack & API Sistemleri",
      en: "Full-Stack & API Systems",
    },
    description: {
      tr: "Gerçek işletmelerin yükünü taşıyan güvenli REST servisleri ve ilişkisel veritabanı kurguları.",
      en: "Reliable REST services and relational database architectures powering real production businesses.",
    },
    details: {
      tr: "QR menü ekosistemlerinden CRM ve içerik platformlarına kadar ön yüz ile arka yüzü tek elden, tutarlı ve bakımı kolay şekilde bağlıyorum.",
      en: "Connecting frontend and backend seamlessly—from QR hospitality platforms to CRM tooling—with clean contracts and maintainable APIs.",
    },
    stack: ["Node.js", "Express.js", "PostgreSQL", "MySQL", "Prisma", "REST API"],
  },
  {
    id: "games",
    index: "04",
    layerCode: "LAYER_04 // SIMULATION_LOOP",
    title: {
      tr: "Oyun & Etkileşimli Sistemler",
      en: "Games & Interactive Systems",
    },
    description: {
      tr: "Gerçek zamanlı fizik, shader deneyleri ve oyuncuyu akışta tutan mikro geri bildirim mekanikleri.",
      en: "Real-time physics, shader craftsmanship, and tactile feedback loops that keep players immersed.",
    },
    details: {
      tr: "Tarayıcı oyunları ve idle sistemlerde görsel cila ile matematiksel oyun dengesini bir araya getirerek yüksek etkileşimli deneyimler üretiyorum.",
      en: "Blending visual polish with crisp game feel and balanced progression loops across browser games and 3D shader experiments.",
    },
    stack: ["Three.js", "ShaderLab", "Canvas / WebGL", "Game Physics", "TypeScript"],
  },
];

export const COPY = {
  tr: {
    nav: {
      works: "Çalışmalar",
      capabilities: "Yetenekler",
      about: "Hakkımda",
      contact: "İletişim",
    },
    preloader: {
      label: "WEBGL SAHNESİ HAZIRLANIYOR",
    },
    hero: {
      eyebrow: "ANKARA, TR — YARATICI YAZILIM MÜHENDİSİ",
      line1: "DİJİTAL MİMARİ",
      line2: "Etkileşimli Deneyimler.",
      subtitle:
        "Modern web platformları, Google Play'de yayında mobil uygulamalar ve Three.js tabanlı 3D arayüzler tasarlayıp uçtan uca kodluyorum.",
      ctaPrimary: "Çalışmaları Keşfet",
      ctaSecondary: "İletişime Geç",
      telemetry: "THREE.JS / GLSL · İNTERAKTİF",
      scroll: "KAYDIR",
      hint: "Fareyle heykeli yönlendir",
    },
    gallery: {
      sectionIndex: "02 / SEÇİLİ ÇALIŞMALAR",
      sectionTitle: "Uzamsal Proje Vitrini",
      filters: {
        all: "Tümü",
        web: "Web",
        mobile: "Mobil",
        game: "Oyun",
      },
      openCase: "Vaka İncelemesi",
      liveDemo: "Canlı Demo",
      dragHint: "SÜRÜKLE / KAYDIR",
      prev: "ÖNCEKİ",
      next: "SONRAKİ",
      archiveToggle: "Tüm GitHub Arşivini Göster",
      archiveHide: "GitHub Arşivini Gizle",
      archiveError: "GitHub API istek limiti nedeniyle canlı liste şu an yüklenemedi.",
      archiveEmpty: "Gösterilecek herkese açık depo bulunamadı.",
    },
    capabilities: {
      sectionIndex: "03 / YETENEKLER & MİMARİ",
      sectionTitle: "Katmanlı Mühendislik",
      layerHint: "Katmanı incelemek için bir disiplinin üzerine gel veya tıkla",
    },
    about: {
      sectionIndex: "04 / HAKKIMDA",
      headline: "Kodu bir araç değil, estetik ve performansın kesiştiği bir zanaat olarak görüyorum.",
      p1: "Merhaba, ben Mücahit Tekbaş. Ankara merkezli, Web Programcılığı kökenli bir yazılım geliştiriciyim. Yıllar içinde sade arayüz klonlarından gerçek işletmelere çalışan full-stack QR menü sistemlerine, Google Play'de yayınlanmış mobil uygulamalardan tarayıcı oyunlarına kadar onlarca projeyi sıfırdan hayata geçirdim.",
      p2: "Her projede iki şeyi aynı anda önemsiyorum: ilk saniyede güven veren görsel kalite ve uzun vadede ayakta kalan temiz, ölçeklenebilir yazılım mimarisi.",
      stats: [
        { value: "40+", label: "Geliştirilen Proje & Repo" },
        { value: "Google Play", label: "Yayında Mobil Uygulama" },
        { value: "Uçtan Uca", label: "Web · Mobil · Full-Stack" },
      ],
    },
    contact: {
      sectionIndex: "05 / İLETİŞİM",
      headline1: "Birlikte olağanüstü",
      headline2: "bir şey inşa edelim.",
      subtitle:
        "Yeni bir ürün fikri, freelance iş birliği ya da ekibiniz için yüksek kaliteli bir arayüz arıyorsanız mesaj bırakın — en kısa sürede dönüş yaparım.",
      nameLabel: "Adınız Soyadınız",
      namePlaceholder: "Örn. Ahmet Yılmaz",
      emailLabel: "E-posta Adresiniz",
      emailPlaceholder: "ornek@domain.com",
      messageLabel: "Proje veya Mesajınız",
      messagePlaceholder: "Fikrinizden, hedeflerinizden veya zaman planınızdan kısaca bahsedin...",
      submit: "Mesajı Gönder",
      sending: "Gönderiliyor...",
      sentTitle: "Mesajınız hazırlandı",
      sentBody:
        "E-posta istemciniz üzerinden gönderim penceresi açıldı. İsterseniz aşağıdaki adresi tek tıkla kopyalayıp doğrudan da yazabilirsiniz.",
      copyEmail: "E-postayı Kopyala",
      copied: "Kopyalandı",
      directLabel: "DOĞRUDAN ULAŞ",
      validationError: "Lütfen adınızı, geçerli bir e-posta adresini ve en az 10 karakterlik bir mesajı girin.",
      backToTop: "Yukarı Dön",
    },
    modal: {
      role: "ROL",
      year: "YIL",
      overview: "GENEL BAKIŞ",
      architecture: "MİMARİ & YAKLAŞIM",
      stack: "TEKNOLOJİLER",
      visitLive: "Canlı Projeyi Aç",
      viewCode: "GitHub Deposu",
      close: "Kapat",
    },
  },
  en: {
    nav: {
      works: "Works",
      capabilities: "Capabilities",
      about: "About",
      contact: "Contact",
    },
    preloader: {
      label: "INITIALIZING WEBGL STAGE",
    },
    hero: {
      eyebrow: "ANKARA, TR — CREATIVE SOFTWARE ENGINEER",
      line1: "DIGITAL ARCHITECTURE",
      line2: "Interactive Craft.",
      subtitle:
        "I design and engineer modern web platforms, published Google Play mobile apps, and real-time Three.js 3D experiences from concept to launch.",
      ctaPrimary: "Explore Works",
      ctaSecondary: "Get in Touch",
      telemetry: "THREE.JS / GLSL · INTERACTIVE",
      scroll: "SCROLL",
      hint: "Move cursor to sculpt lighting",
    },
    gallery: {
      sectionIndex: "02 / SELECTED WORKS",
      sectionTitle: "Spatial Project Exhibition",
      filters: {
        all: "All",
        web: "Web",
        mobile: "Mobile",
        game: "Game",
      },
      openCase: "Case Study",
      liveDemo: "Live Demo",
      dragHint: "DRAG / SCROLL",
      prev: "PREV",
      next: "NEXT",
      archiveToggle: "Show Full GitHub Archive",
      archiveHide: "Hide GitHub Archive",
      archiveError: "Unable to load live repositories right now due to GitHub API rate limits.",
      archiveEmpty: "No public repositories found.",
    },
    capabilities: {
      sectionIndex: "03 / CAPABILITIES & ARCHITECTURE",
      sectionTitle: "Layered Engineering",
      layerHint: "Hover or select a discipline to elevate its 3D architectural layer",
    },
    about: {
      sectionIndex: "04 / ABOUT",
      headline: "I treat code as a craft where tactile aesthetics meet resilient engineering.",
      p1: "Hi, I'm Mücahit Tekbaş—a software developer based in Ankara with a foundation in Web Programming. Over the years, I've shipped dozens of projects end-to-end: from production full-stack QR menu platforms for real businesses to a published Flutter mobile app on Google Play and interactive browser games.",
      p2: "Every build focuses on two essentials: unmistakable visual polish on first impression, and clean, maintainable architecture built to scale.",
      stats: [
        { value: "40+", label: "Projects & Repositories" },
        { value: "Google Play", label: "Published Mobile App" },
        { value: "End-to-End", label: "Web · Mobile · Full-Stack" },
      ],
    },
    contact: {
      sectionIndex: "05 / CONTACT",
      headline1: "Let's build something",
      headline2: "extraordinary together.",
      subtitle:
        "Have a product idea, freelance collaboration, or ambitious interface in mind? Leave a message and I'll get back to you promptly.",
      nameLabel: "Full Name",
      namePlaceholder: "e.g. Alex Morgan",
      emailLabel: "Email Address",
      emailPlaceholder: "you@domain.com",
      messageLabel: "Project or Message",
      messagePlaceholder: "Tell me briefly about your idea, goals, or timeline...",
      submit: "Send Message",
      sending: "Sending...",
      sentTitle: "Message ready",
      sentBody:
        "Your email composer has been opened. You can also copy the address below with one click to write directly.",
      copyEmail: "Copy Email",
      copied: "Copied",
      directLabel: "DIRECT CHANNELS",
      validationError: "Please enter your name, a valid email address, and a message of at least 10 characters.",
      backToTop: "Back to Top",
    },
    modal: {
      role: "ROLE",
      year: "YEAR",
      overview: "OVERVIEW",
      architecture: "ARCHITECTURE & APPROACH",
      stack: "TECH STACK",
      visitLive: "Launch Live Project",
      viewCode: "GitHub Repository",
      close: "Close",
    },
  },
};
