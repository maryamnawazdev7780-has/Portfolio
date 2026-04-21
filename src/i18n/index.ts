import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        projects: 'Projects',
        contact: 'Contact',
      },
      hero: {
        greeting: "Hi, I'm",
        title: 'Full Stack Developer',
        description: 'I build beautiful, functional, and user-centered digital experiences.',
        cta_projects: 'View My Work',
        cta_contact: 'Get In Touch',
      },
      about: {
        title: 'About Me',
        p1: "I'm a passionate developer with a focus on creating modern web applications. I love solving complex problems and turning ideas into reality.",
        p2: 'With several years of experience in the industry, I have worked on a wide range of projects, from small business websites to large-scale enterprise applications.',
      },
      skills: {
        title: 'Skills & Expertise',
      },
      projects: {
        title: 'Featured Projects',
        view_live: 'View Live',
        view_code: 'View Code',
      },
      contact: {
        title: 'Get In Touch',
        subtitle: "Have a project in mind? Let's talk!",
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send Message',
        whatsapp: 'Chat on WhatsApp',
        email_me: 'Email Me',
      },
      footer: {
        rights: 'All rights reserved.',
      }
    }
  },
  ur: {
    translation: {
      nav: { home: 'ہوم', about: 'میرے بارے میں', skills: 'مہارتیں', projects: 'پروجیکٹس', contact: 'رابطہ' },
      hero: { greeting: 'سلام، میں ہوں', title: 'فل اسٹیک ڈویلپر', description: 'میں خوبصورت، فعال، اور صارف پر مبنی ڈیجیٹل تجربات بناتا ہوں۔', cta_projects: 'میرا کام دیکھیں', cta_contact: 'رابطہ کریں' },
      about: { title: 'میرے بارے میں', p1: 'میں ایک پرجوش ڈویلپر ہوں جو جدید ویب ایپلیکیشنز بنانے پر توجہ مرکوز کرتا ہوں۔ مجھے پیچیدہ مسائل حل کرنا اور خیالات کو حقیقت میں بدلنا پسند ہے۔', p2: 'صنعت میں کئی سالوں کے تجربے کے ساتھ، میں نے چھوٹے کاروباری ویب سائٹس سے لے کر بڑے پیمانے پر انٹرپرائز ایپلی کیشنز تک وسیع پیمانے پر پروجیکٹس پر کام کیا ہے۔' },
      skills: { title: 'مہارتیں اور مہارت' },
      projects: { title: 'نمایاں پروجیکٹس', view_live: 'لائیو دیکھیں', view_code: 'کوڈ دیکھیں' },
      contact: { title: 'رابطہ کریں', subtitle: 'کوئی پروجیکٹ ذہن میں ہے؟ آئیے بات کرتے ہیں!', name: 'نام', email: 'ای میل', message: 'پیغام', send: 'پیغام بھیجیں', whatsapp: 'واٹس ایپ پر بات کریں', email_me: 'مجھے ای میل کریں' },
      footer: { rights: 'تمام حقوق محفوظ ہیں۔' }
    }
  },
  ar: {
    translation: {
      nav: { home: 'الرئيسية', about: 'من أنا', skills: 'المهارات', projects: 'المشاريع', contact: 'اتصل بي' },
      hero: { greeting: 'مرحباً، أنا', title: 'مطور ويب متكامل', description: 'أقوم ببناء تجارب رقمية جميلة ووظيفية وتتمحور حول المستخدم.', cta_projects: 'عرض أعمالي', cta_contact: 'تواصل معي' },
      about: { title: 'من أنا', p1: 'أنا مطور شغوف أركز على إنشاء تطبيقات ويب حديثة. أحب حل المشكلات المعقدة وتحويل الأفكار إلى واقع.', p2: 'مع عدة سنوات من الخبرة في الصناعة، عملت على مجموعة واسعة من المشاريع، من مواقع الشركات الصغيرة إلى تطبيقات المؤسسات الكبيرة.' },
      skills: { title: 'المهارات والخبرات' },
      projects: { title: 'المشاريع المميزة', view_live: 'عرض مباشر', view_code: 'عرض الكود' },
      contact: { title: 'تواصل معي', subtitle: 'هل لديك مشروع في الاعتبار؟ لنبدأ الحديث!', name: 'الاسم', email: 'البريد الإلكتروني', message: 'الرسالة', send: 'إرسال الرسالة', whatsapp: 'تحدث عبر واتساب', email_me: 'راسلني' },
      footer: { rights: 'جميع الحقوق محفوظة.' }
    }
  },
  zh: {
    translation: {
      nav: { home: '首页', about: '关于我', skills: '技能', projects: '项目', contact: '联系' },
      hero: { greeting: '你好，我是', title: '全栈开发人员', description: '我构建美观、实用且以用户为中心的数字体验。', cta_projects: '查看我的作品', cta_contact: '联系我' },
      about: { title: '关于我', p1: '我是一名充满热情的开发人员，专注于创建现代 Web 应用程序。我喜欢解决复杂的问题并将想法变为现实。', p2: '凭借多年的行业经验，我参与了广泛的项目，从小型商业网站到大型企业应用程序。' },
      skills: { title: '技能与专业知识' },
      projects: { title: '精选项目', view_live: '查看演示', view_code: '查看代码' },
      contact: { title: '联系我', subtitle: '有项目想法吗？让我们谈谈！', name: '姓名', email: '电子邮件', message: '消息', send: '发送消息', whatsapp: '在 WhatsApp 上聊天', email_me: '给我发邮件' },
      footer: { rights: '版权所有。' }
    }
  },
  ko: {
    translation: {
      nav: { home: '홈', about: '소개', skills: '기술', projects: '프로젝트', contact: '연락처' },
      hero: { greeting: '안녕하세요, 저는', title: '풀스택 개발자', description: '아름답고 기능적이며 사용자 중심적인 디지털 경험을 구축합니다.', cta_projects: '작업물 보기', cta_contact: '연락하기' },
      about: { title: '소개', p1: '저는 현대적인 웹 애플리케이션 제작에 집중하는 열정적인 개발자입니다. 복잡한 문제를 해결하고 아이디어를 현실로 바꾸는 것을 좋아합니다.', p2: '업계에서 수년간의 경험을 쌓으며 소규모 비즈니스 웹사이트부터 대규모 기업용 애플리케이션에 이르기까지 다양한 프로젝트를 수행했습니다.' },
      skills: { title: '기술 및 전문성' },
      projects: { title: '주요 프로젝트', view_live: '라이브 보기', view_code: '코드 보기' },
      contact: { title: '연락하기', subtitle: '생각 중인 프로젝트가 있나요? 이야기해 봅시다!', name: '이름', email: '이메일', message: '메시지', send: '메시지 보내기', whatsapp: 'WhatsApp에서 채팅', email_me: '이메일 보내기' },
      footer: { rights: '모든 권리 보유.' }
    }
  },
  fr: {
    translation: {
      nav: { home: 'Accueil', about: 'À propos', skills: 'Compétences', projects: 'Projets', contact: 'Contact' },
      hero: { greeting: 'Salut, je suis', title: 'Développeur Full Stack', description: 'Je construis des expériences numériques belles, fonctionnelles et centrées sur l\'utilisateur.', cta_projects: 'Voir mon travail', cta_contact: 'Me contacter' },
      about: { title: 'À propos de moi', p1: 'Je suis un développeur passionné qui se concentre sur la création d\'applications web modernes. J\'aime résoudre des problèmes complexes et transformer des idées en réalité.', p2: 'Avec plusieurs années d\'expérience dans l\'industrie, j\'ai travaillé sur un large éventail de projets, des sites web de petites entreprises aux applications d\'entreprise à grande échelle.' },
      skills: { title: 'Compétences et expertise' },
      projects: { title: 'Projets en vedette', view_live: 'Voir en direct', view_code: 'Voir le code' },
      contact: { title: 'Me contacter', subtitle: 'Vous avez un projet en tête ? Parlons-en !', name: 'Nom', email: 'Email', message: 'Message', send: 'Envoyer le message', whatsapp: 'Discuter sur WhatsApp', email_me: 'M\'envoyer un email' },
      footer: { rights: 'Tous droits réservés.' }
    }
  },
  es: {
    translation: {
      nav: { home: 'Inicio', about: 'Sobre mí', skills: 'Habilidades', projects: 'Proyectos', contact: 'Contacto' },
      hero: { greeting: 'Hola, soy', title: 'Desarrollador Full Stack', description: 'Construyo experiencias digitales hermosas, funcionales y centradas en el usuario.', cta_projects: 'Ver mi trabajo', cta_contact: 'Contactar' },
      about: { title: 'Sobre mí', p1: 'Soy un desarrollador apasionado centrado en la creación de aplicaciones web modernas. Me encanta resolver problemas complejos y convertir ideas en realidad.', p2: 'Con varios años de experiencia en la industria, he trabajado en una amplia gama de proyectos, desde sitios web para pequeñas empresas hasta aplicaciones empresariales a gran escala.' },
      skills: { title: 'Habilidades y experiencia' },
      projects: { title: 'Proyectos destacados', view_live: 'Ver en vivo', view_code: 'Ver código' },
      contact: { title: 'Contactar', subtitle: '¿Tienes un proyecto en mente? ¡Hablemos!', name: 'Nombre', email: 'Email', message: 'Mensaje', send: 'Enviar mensaje', whatsapp: 'Chatear por WhatsApp', email_me: 'Enviarme un email' },
      footer: { rights: 'Todos los derechos reservados.' }
    }
  },
  de: {
    translation: {
      nav: { home: 'Startseite', about: 'Über mich', skills: 'Fähigkeiten', projects: 'Projekte', contact: 'Kontakt' },
      hero: { greeting: 'Hallo, ich bin', title: 'Full Stack Entwickler', description: 'Ich erstelle schöne, funktionale und benutzerzentrierte digitale Erlebnisse.', cta_projects: 'Meine Arbeit ansehen', cta_contact: 'Kontakt aufnehmen' },
      about: { title: 'Über mich', p1: 'Ich bin ein leidenschaftlicher Entwickler, der sich auf die Erstellung moderner Webanwendungen konzentriert. Ich liebe es, komplexe Probleme zu lösen und Ideen in die Realität umzusetzen.', p2: 'Mit mehrjähriger Erfahrung in der Branche habe ich an einer Vielzahl von Projekten gearbeitet, von Websites für kleine Unternehmen bis hin zu großen Unternehmensanwendungen.' },
      skills: { title: 'Fähigkeiten & Fachwissen' },
      projects: { title: 'Ausgewählte Projekte', view_live: 'Live ansehen', view_code: 'Code ansehen' },
      contact: { title: 'Kontakt aufnehmen', subtitle: 'Haben Sie ein Projekt im Sinn? Lassen Sie uns reden!', name: 'Name', email: 'Email', message: 'Nachricht', send: 'Nachricht senden', whatsapp: 'Auf WhatsApp chatten', email_me: 'E-Mail schreiben' },
      footer: { rights: 'Alle Rechte vorbehalten.' }
    }
  },
  tr: {
    translation: {
      nav: { home: 'Ana Sayfa', about: 'Hakkımda', skills: 'Yetenekler', projects: 'Projeler', contact: 'İletişim' },
      hero: { greeting: 'Merhaba, ben', title: 'Full Stack Geliştirici', description: 'Güzel, işlevsel ve kullanıcı odaklı dijital deneyimler oluşturuyorum.', cta_projects: 'Çalışmalarımı Gör', cta_contact: 'İletişime Geç' },
      about: { title: 'Hakkımda', p1: 'Modern web uygulamaları oluşturmaya odaklanan tutkulu bir geliştiriciyim. Karmaşık sorunları çözmeyi ve fikirleri gerçeğe dönüştürmeyi seviyorum.', p2: 'Sektördeki birkaç yıllık deneyimimle, küçük işletme web sitelerinden büyük ölçekli kurumsal uygulamalara kadar geniş bir yelpazede projelerde çalıştım.' },
      skills: { title: 'Yetenekler ve Uzmanlık' },
      projects: { title: 'Öne Çıkan Projeler', view_live: 'Canlı Gör', view_code: 'Kodu Gör' },
      contact: { title: 'İletişime Geç', subtitle: 'Aklınızda bir proje mi var? Hadi konuşalım!', name: 'İsim', email: 'E-posta', message: 'Mesaj', send: 'Mesaj Gönder', whatsapp: 'WhatsApp\'tan Sohbet Et', email_me: 'Bana E-posta Gönder' },
      footer: { rights: 'Tüm hakları saklıdır.' }
    }
  },
  hi: {
    translation: {
      nav: { home: 'होम', about: 'मेरे बारे में', skills: 'कौशल', projects: 'प्रोजेक्ट्स', contact: 'संपर्क' },
      hero: { greeting: 'नमस्ते, मैं हूँ', title: 'फुल स्टैक डेवलपर', description: 'मैं सुंदर, कार्यात्मक और उपयोगकर्ता-केंद्रित डिजिटल अनुभव बनाता हूँ।', cta_projects: 'मेरा काम देखें', cta_contact: 'संपर्क करें' },
      about: { title: 'मेरे बारे में', p1: 'मैं एक उत्साही डेवलपर हूँ जो आधुनिक वेब एप्लिकेशन बनाने पर ध्यान केंद्रित करता हूँ। मुझे जटिल समस्याओं को हल करना और विचारों को वास्तविकता में बदलना पसंद है।', p2: 'उद्योग में कई वर्षों के अनुभव के साथ, मैंने छोटे व्यावसायिक वेबसाइटों से लेकर बड़े पैमाने के एंटरप्राइज अनुप्रयोगों तक कई परियोजनाओं पर काम किया है।' },
      skills: { title: 'कौशल और विशेषज्ञता' },
      projects: { title: 'चुनिंदा प्रोजेक्ट्स', view_live: 'लाइव देखें', view_code: 'कोड देखें' },
      contact: { title: 'संपर्क करें', subtitle: 'क्या आपके मन में कोई प्रोजेक्ट है? आइए बात करते हैं!', name: 'नाम', email: 'ईमेल', message: 'संदेश', send: 'संदेश भेजें', whatsapp: 'WhatsApp पर चैट करें', email_me: 'मुझे ईमेल करें' },
      footer: { rights: 'सर्वाधिकार सुरक्षित।' }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
