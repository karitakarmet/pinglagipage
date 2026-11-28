export type Locale = 'et' | 'en' | 'ru';

type Dict = {
  brand: string;
  nav: {
    home: string;
    services: string;
    gallery: string;
    ceilingTypes: string;
    pricing: string;
    about: string;
    faq: string;
    contact: string;
    callback: string;
  };
  common: {
    requestCallback: string;
    learnMore: string;
    viewGallery: string;
    ourServices: string;
    freeQuote: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statsLabel0: string;
    statsLabel1: string;
    statsLabel2: string;
    statsLabel3: string;
    introTitle: string;
    introBody: string;
    benefits: string[];
    advantagesTitle: string;
    advantages: { title: string; body: string }[];
    typesTitle: string;
    ctaBannerTitle: string;
    ctaBannerBody: string;
  };
  services: {
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  gallery: { title: string; intro: string; placeholder: string; items: string[] };
  about: {
    title: string;
    paragraphs: string[];
    valuesTitle: string;
    values: { title: string; body: string }[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  callback: {
    title: string;
    intro: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    timeLabel: string;
    timeNow: string;
    timeMorning: string;
    timeAfternoon: string;
    timeEvening: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    success: string;
    privacy: string;
  };
  contact: {
    title: string;
    intro: string;
    phoneLabel: string;
    phone: string;
    emailLabel: string;
    email: string;
    hoursLabel: string;
    hours: string;
    hoursNote: string;
  };
  pricing: {
    title: string;
    heroTitle: string;
    heroBody: string;
    cta: string;
    factorsTitle: string;
    factors: { title: string; body: string }[];
    processTitle: string;
    processItems: string[];
    whyTitle: string;
    whyBody: string;
    benefitsLabel: string[];
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    copyright: string;
  };
  privacyPolicy: {
    title: string;
    lastUpdated: string;
    intro: string;
    sections: { title: string; paragraphs: string[]; bullets: string[] }[];
    contactTitle: string;
    contactEmail: string;
    contactWebsite: string;
  };
};

export const translations: Record<Locale, Dict> = {
  et: {
    brand: 'Pinglagi',
    nav: {
      home: 'Avaleht',
      services: 'Teenused',
      gallery: 'Galerii',
      ceilingTypes: 'Pinglae tüübid',
      pricing: 'Hind',
      about: 'Meist',
      faq: 'KKK',
      contact: 'Kontakt',
      callback: 'Telli kõne',
    },
    common: {
      requestCallback: 'Telli tagasihelistamine',
      learnMore: 'Loe lähemalt',
      viewGallery: 'Vaata galeriid',
      ourServices: 'Meie teenused',
      freeQuote: 'Tasuta mõõdistamine',
    },
    home: {
      heroEyebrow: 'MODERNSED LAELAHENDUSED',
      heroTitle: 'Pinglaed, mis kestavad aastakümneid',
      heroSubtitle:
        'Professionaalne paigaldus, kvaliteetsed materjalid, kirjalik garantii ja tasuta garantiiülevaatus.',
      ctaPrimary: 'Telli tasuta kõne',
      ctaSecondary: 'Vaata töid',
      statsLabel0: 'Tasuta konsultatsioon',
      statsLabel1: 'Leiame teie ruumile sobivaima lahenduse',
      statsLabel2: 'paigaldatud objekti',
      statsLabel3: 'a. garantii materjalile',
      introTitle: 'Mis on pinglagi?',
      introBody:
        'Pinglagi on kaasaegne laelahendus, mis kombineerib esteetika ja vastupidavuse. Õhuke PVC- või kangast valmistatud kile pingutatakse spetsiaalse alumiiniumprofiili sisse, varjates kõik laetaseme ebatasasused ühe tööpäevaga – ilma tolmu ja koristamiseta.',
      benefits: ['1 päev', 'Kirjalik garantii', 'Tolmuvaba', 'EU sertifikaat'],
      advantagesTitle: 'Miks valida Pinglagi?',
      advantages: [
        {
          title: 'Garantii',
          body: 'Kirjalik 15-aastane garantii materjalile, 2-aastane tööde garantii ja tasuta garantiiülevaatus.',
        },
        {
          title: 'Üks päev paigaldust',
          body: 'Enamik töid valmib ühe tööpäeva jooksul, mööblit ei ole vaja välja viia.',
        },
        {
          title: 'Veekindel',
          body: 'Peab vastu kuni 100 liitrit vett ruutmeetril – kaitseb naabri lekete eest.',
        },
        {
          title: 'Sertifitseeritud materjalid',
          body: 'Kasutame kvaliteetseid ja vastupidavaid materjale usaldusväärsetelt tootjatelt.',
        },
      ],
      typesTitle: 'Pinglae tüübid',
      ctaBannerTitle: 'Valmis alustama?',
      ctaBannerBody:
        'Tasuta mõõdistamine ja hinnapakkumine kiirelt ning teile sobival ajal.',
    },
    services: {
      title: 'Meie teenused',
      intro:
        'Pakume kogu pinglagede valikut – alates klassikalisest mattlaest kuni keerukate mitmetasandiliste lahendusteni integreeritud valgustusega.',
      items: [
        {
          title: 'Mattlagi',
          body: 'Klassikaline ja diskreetne. Peegeldused on minimaalsed, sobib hästi igasse ruumi.',
        },
        {
          title: 'Läikiv lagi',
          body: 'Suurendab visuaalselt ruumi ja peegeldab valgust. Sobib madalatele lagedele.',
        },
        {
          title: 'Satiinlagi',
          body: 'Pehme läige, mis ühendab matt- ja läikiva lae parimad omadused.',
        },
        {
          title: 'Fototrükk',
          body: 'Sinu kujundus laes – maastik, tähistaevas või kunstiteos.',
        },
        {
          title: 'Valgustusega lagi',
          body: 'Integreeritud LED-valgustus, peidetud valguslindid ja tähistaeva efektid.',
        },
        {
          title: 'Mitmetasandiline lagi',
          body: 'Keerukad kujundid mitmes tasandis ja toonis.',
        },
      ],
    },
    gallery: {
      title: 'Meie tööd',
      intro:
        'Valik viimaste aastate projekte – kortermajades, eramutes ja ärihoonetes üle Eesti.',
      placeholder: 'Projekt',
      items: [
        'Matt pinglagi disainvalgusti ja kohtvalgustitega',
        'Matt pinglagi magamistoas',
        'Matt pinglagi süvistatud LED-valgusliiniga',
        'Matt pinglagi kohtvalgustitega',
        'Pinglagi süvistatud valgustitega suures ruumis',
      ],
    },
    about: {
      title: 'Meist',
      paragraphs: [
        'Pinglagi on sertifitseeritud pinglagede paigaldajate meeskond, kes pakub kvaliteetseid laelahendusi üle Eesti.',
        'Töötame ainult sertifitseeritud materjalidega ning pöörame tähelepanu igale detailile, et tagada kvaliteetne ja vastupidav tulemus.',
        'Meie eesmärk on luua pinglaed, mis ühendavad esteetika, vastupidavuse ja laitmatu viimistluse.',
      ],
      valuesTitle: 'Meie põhimõtted',
      values: [
        {
          title: 'Kvaliteet',
          body: 'Ei tee järeleandmisi materjalides ega paigalduses.',
        },
        {
          title: 'Ausus',
          body: 'Selge hind, kirjalik garantii koos tasuta garantiiülevaatusega ja ilma varjatud kuludeta.',
        },
        {
          title: 'Sertifikaadid',
          body: 'Sertifitseeritud paigaldajad ja kvaliteetmaterjalid.',
        },
      ],
    },
    faq: {
      title: 'Korduma kippuvad küsimused',
      items: [
        {
          q: 'Kui kaua paigaldamine kestab?',
          a: 'Tavaliselt 4-6 tundi 20 m² ruumi kohta. Suuremad projektid valmivad 1-2 tööpäevaga.',
        },
        {
          q: 'Kas paigaldus jätab tolmu maha?',
          a: 'Ei. Pinglae paigaldamine on praktiliselt tolmuvaba – mööblit ei ole vaja välja viia.',
        },
        {
          q: 'Kuidas käitub pinglagi veeuputuse korral?',
          a: 'Pinglagi peab vee väga hästi kinni ning suudab taluda kuni 100 liitrit vett ruutmeetri kohta. Vee eemaldamise järel taastab lagi enamasti oma algse kuju ega vaja väljavahetamist. Erinevalt tavapärastest lagedest ei ima pinglagi niiskust, ei paisu ega kahjustu samal viisil nagu kips- või ripplagi, mis võib veekahjustuse korral vajada ulatuslikku remonti või täielikku väljavahetamist.',
        },
        {
          q: 'Milline on garantii?',
          a: 'Anname kirjaliku 15-aastase garantii materjalile ja 2-aastase garantii tööle. Lisaks teeme tasuta garantiiülevaatuse.',
        },
        {
          q: 'Kas saan ise valida valgustuse?',
          a: 'Jah, paigaldame nii süvistatud LED-valgustid, tähistaeva efektid kui ka peidetud valguslindid.',
        },
        {
          q: 'Kui palju maksab pinglagi?',
          a: 'Hind sõltub ruumi suurusest, materjalist ja valgustusest. Tasuta mõõdistamise käigus anname täpse pakkumise.',
        },
      ],
    },
    callback: {
      title: 'Telli tagasihelistamine',
      intro:
        'Jäta oma telefoninumber ja me helistame tagasi 30 minuti jooksul tööpäeviti 9-18.',
      nameLabel: 'Sinu nimi',
      namePlaceholder: 'Jaan Tamm',
      phoneLabel: 'Telefoninumber',
      phonePlaceholder: '+372 5xxx xxxx',
      timeLabel: 'Sobiv aeg helistamiseks',
      timeNow: 'Niipea kui võimalik',
      timeMorning: 'Hommikul (9-12)',
      timeAfternoon: 'Pärastlõunal (12-15)',
      timeEvening: 'Õhtul (15-18)',
      messageLabel: 'Sõnum (vabatahtlik)',
      messagePlaceholder: 'Ruumi suurus, soovid, muu info...',
      submit: 'Telli kõne',
      success: 'Aitäh! Helistame tagasi peagi.',
      privacy: 'Me ei jaga teie andmeid kolmandate osapooltega.',
    },
    contact: {
      title: 'Võta meiega ühendust',
      intro:
        'Kirjuta meile või broneeri tagasihelistamine endale sobival ajal – vastame päringutele esimesel võimalusel.',
      phoneLabel: 'Telefon',
      phone: '+37258051866',
      emailLabel: 'E-post',
      email: 'info@pinglagi.eu',
      hoursLabel: 'Tööaeg',
      hours: 'E-R 9:00 - 18:00',
      hoursNote: 'Muul ajal kokkuleppel – jäta päring teile sobival ajal.',
    },
    pricing: {
      title: 'Pinglae hind',
      heroTitle: 'Kui palju pinglagi maksab?',
      heroBody:
        'Pinglae hind sõltub ruumi suurusest, kujust, valitud materjalist ja lisadest, näiteks LED-valgustusest. Küsi tasuta hinnapakkumist – koostame personaalse pakkumise vastavalt sinu soovidele.',
      cta: 'Küsi tasuta hinnapakkumist',
      factorsTitle: 'Millest pinglae hind sõltub?',
      factors: [
        {
          title: 'Ruumi suurus',
          body: 'Suurem pind tähendab rohkem materjali ja paigaldusaega.',
        },
        {
          title: 'Ruumi kuju',
          body: 'Nurgad, kaldlaed ja erilahendused mõjutavad töö mahtu.',
        },
        {
          title: 'Pinglae tüüp',
          body: 'Matt, satiin ja läikiv pinglagi võivad erineda nii välimuse kui ka hinna poolest.',
        },
        {
          title: 'Valgustus',
          body: 'LED-ribad, süvistatavad valgustid ja muud valgustuslahendused mõjutavad kogumaksumust.',
        },
        {
          title: 'Lisatööd',
          body: 'Kardinasiinid, ventilatsiooniavad ja muud erilahendused lisatakse vastavalt projektile.',
        },
      ],
      processTitle: 'Kuidas hinnapakkumine käib?',
      processItems: [
        'Võta meiega ühendust',
        'Kirjelda oma soove või saada ruumi mõõdud',
        'Vajadusel lepime kokku mõõdistamise',
        'Saad personaalse hinnapakkumise',
      ],
      whyTitle: 'Miks küsida personaalset pakkumist?',
      whyBody:
        'Iga ruum on erinev. Personaalse hinnapakkumisega saad täpse ülevaate töö maksumusest ilma kohustuseta.',
      benefitsLabel: ['Tasuta mõõdistamine', 'Tasuta hinnapakkumine'],
    },
    footer: {
      tagline: 'Kvaliteetsed pinglaed üle Eesti.',
      navTitle: 'Lehed',
      contactTitle: 'Kontakt',
      copyright: '© 2026. Kõik õigused kaitstud.',
    },
    privacyPolicy: {
      title: 'Privaatsuspoliitika',
      lastUpdated: 'Viimati uuendatud: 19.07.2026',
      intro:
        'Pinglagi (edaspidi "meie") väärtustab teie privaatsust ning töötleb isikuandmeid kooskõlas Euroopa Liidu isikuandmete kaitse üldmääruse (GDPR) ja Eesti seadustega.',
      sections: [
        {
          title: '1. Vastutav töötleja',
          paragraphs: ['Pinglagi', 'Veebileht: https://www.pinglagi.eu', 'E-post: info@pinglagi.eu'],
          bullets: [],
        },
        {
          title: '2. Milliseid andmeid kogume?',
          paragraphs: ['Võime koguda järgmisi isikuandmeid:'],
          bullets: [
            'nimi;',
            'telefoninumber;',
            'e-posti aadress;',
            'päringu või hinnapakkumisega seotud teave;',
            'veebilehe kasutamise tehnilised andmed (nt IP-aadress, brauseri tüüp, seadme info ja küpsised).',
          ],
        },
        {
          title: '3. Milleks andmeid kasutame?',
          paragraphs: ['Kasutame teie andmeid järgmistel eesmärkidel:'],
          bullets: [
            'hinnapakkumise koostamiseks;',
            'teie päringutele vastamiseks;',
            'tasuta mõõdistamise kokkuleppimiseks;',
            'teenuse osutamiseks;',
            'kliendisuhtluseks;',
            'veebilehe ja teenuste arendamiseks;',
            'reklaamikampaaniate toimivuse mõõtmiseks.',
          ],
        },
        {
          title: '4. Kuidas andmeid kogume?',
          paragraphs: ['Andmeid võime saada:'],
          bullets: [
            'veebilehe kontaktivormi kaudu;',
            'Google Ads Lead Form\'i kaudu;',
            'telefoni või e-posti teel;',
            'veebilehe kasutamisel küpsiste abil.',
          ],
        },
        {
          title: '5. Küpsised',
          paragraphs: [
            'Veebileht kasutab küpsiseid, et parandada kasutuskogemust ning analüüsida veebilehe kasutamist.',
            'Võime kasutada järgmisi teenuseid:',
          ],
          bullets: ['Google Analytics;', 'Google Tag Manager;', 'Google Ads.'],
        },
        {
          title: '6. Isikuandmete säilitamine',
          paragraphs: [
            'Säilitame isikuandmeid ainult nii kaua, kui see on vajalik päringute käsitlemiseks, teenuse osutamiseks või seadusest tulenevate kohustuste täitmiseks.',
          ],
          bullets: [],
        },
        {
          title: '7. Isikuandmete jagamine',
          paragraphs: [
            'Me ei müü ega rendi teie isikuandmeid.',
            'Vajaduse korral võime jagada andmeid üksnes teenuse osutamiseks vajalike partneritega (näiteks veebimajutus- või IT-teenuse pakkujatega) või seadusest tuleneva kohustuse korral.',
          ],
          bullets: [],
        },
        {
          title: '8. Teie õigused',
          paragraphs: ['Teil on õigus:'],
          bullets: [
            'küsida, milliseid andmeid teie kohta töötleme;',
            'nõuda ebaõigete andmete parandamist;',
            'taotleda andmete kustutamist;',
            'piirata andmete töötlemist;',
            'esitada vastuväiteid andmete töötlemisele;',
            ' võtta tagasi oma nõusolek, kui töötlemine põhineb nõusolekul.',
          ],
        },
        {
          title: '9. Turvalisus',
          paragraphs: [
            'Rakendame mõistlikke tehnilisi ja korralduslikke meetmeid, et kaitsta teie isikuandmeid volitamata juurdepääsu, muutmise või avalikustamise eest.',
          ],
          bullets: [],
        },
        {
          title: '10. Privaatsuspoliitika muudatused',
          paragraphs: [
            'Jätame endale õiguse käesolevat privaatsuspoliitikat vajadusel uuendada. Kõik muudatused avaldatakse sellel lehel.',
          ],
          bullets: [],
        },
        {
          title: '11. Kontakt',
          paragraphs: [
            'Kui teil on küsimusi isikuandmete töötlemise kohta või soovite kasutada oma õigusi, võtke meiega ühendust:',
          ],
          bullets: ['E-post: info@pinglagi.eu', 'Veebileht: https://www.pinglagi.eu'],
        },
      ],
      contactTitle: 'Kontakt',
      contactEmail: 'info@pinglagi.eu',
      contactWebsite: 'https://www.pinglagi.eu',
    },
  },
  en: {
    brand: 'Pinglagi',
    nav: {
      home: 'Home',
      services: 'Services',
      gallery: 'Gallery',
      ceilingTypes: 'Ceiling types',
      pricing: 'Pricing',
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact',
      callback: 'Request a call',
    },
    common: {
      requestCallback: 'Request a callback',
      learnMore: 'Learn more',
      viewGallery: 'View gallery',
      ourServices: 'Our services',
      freeQuote: 'Free measurement',
    },
    home: {
      heroEyebrow: 'MODERN CEILING SOLUTIONS',
      heroTitle: 'Stretch ceilings that last for decades',
      heroSubtitle:
        'Professional installation, quality materials, a written warranty, and a free warranty inspection.',
      ctaPrimary: 'Request a free call',
      ctaSecondary: 'See our work',
      statsLabel0: 'Free consultation',
      statsLabel1: 'We find the best solution for your space',
      statsLabel2: 'installed projects',
      statsLabel3: 'yr material warranty',
      introTitle: 'What is a stretch ceiling?',
      introBody:
        'A stretch ceiling is a modern ceiling solution that combines aesthetics with durability. A thin PVC or fabric membrane is tensioned into a special aluminium profile, hiding all ceiling imperfections in a single working day – without dust or cleanup.',
      benefits: ['One day', 'Written warranty', 'Dust-free', 'EU certificate'],
      advantagesTitle: 'Why choose Pinglagi?',
      advantages: [
        {
          title: 'Warranty',
          body: 'Written 15-year warranty on materials, 2-year warranty on works, and a free warranty inspection.',
        },
        {
          title: 'One day install',
          body: 'Most projects finish in a single working day – no need to move furniture.',
        },
        {
          title: 'Waterproof',
          body: 'Holds up to 100 litres of water per square metre – protects from upstairs leaks.',
        },
        {
          title: 'Certified materials',
          body: 'We use quality and durable materials from reliable manufacturers.',
        },
      ],
      typesTitle: 'Ceiling types',
      ctaBannerTitle: 'Ready to start?',
      ctaBannerBody:
        'Free measurement and a quote quickly, at a time that suits you.',
    },
    services: {
      title: 'Our services',
      intro:
        'We offer the full range of stretch ceilings – from classic matte to complex multi-level designs with integrated lighting.',
      items: [
        {
          title: 'Matte ceiling',
          body: 'Classic and discreet. Minimal reflections – fits any room.',
        },
        {
          title: 'Glossy ceiling',
          body: 'Visually enlarges the room and reflects light. Great for low ceilings.',
        },
        {
          title: 'Satin ceiling',
          body: 'Soft sheen combining the best of matte and glossy finishes.',
        },
        {
          title: 'Photo print',
          body: 'Your design on the ceiling – landscape, starry sky or artwork.',
        },
        {
          title: 'Lit ceiling',
          body: 'Integrated LED lighting, hidden light strips, and starry-sky effects.',
        },
        {
          title: 'Multi-level ceiling',
          body: 'Complex designs across multiple levels and tones.',
        },
      ],
    },
    gallery: {
      title: 'Our work',
      intro:
        'A selection of recent projects – apartments, private homes and commercial buildings across Estonia.',
      placeholder: 'Project',
      items: [
        'Matte stretch ceiling with a designer light and spotlights',
        'Matte stretch ceiling in a bedroom',
        'Matte stretch ceiling with a recessed LED light line',
        'Matte stretch ceiling with spotlights',
        'Stretch ceiling with recessed lights in a large room',
      ],
    },
    about: {
      title: 'About us',
      paragraphs: [
        'Pinglagi is a team of certified stretch ceiling installers offering quality ceiling solutions across Estonia.',
        'We work only with certified materials and pay close attention to every detail to ensure a quality and durable result.',
        'Our goal is to create stretch ceilings that combine aesthetics, durability, and impeccable finish.',
      ],
      valuesTitle: 'Our principles',
      values: [
        {
          title: 'Quality',
          body: 'No compromises on materials or installation.',
        },
        {
          title: 'Honesty',
          body: 'Clear pricing, written warranty with a free warranty inspection, and no hidden costs.',
        },
        {
          title: 'Certificates',
          body: 'Certified installers and quality materials.',
        },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'How long does installation take?',
          a: 'Usually 4-6 hours for a 20 m² room. Larger projects finish in 1-2 working days.',
        },
        {
          q: 'Does installation leave dust?',
          a: "No. The installation is virtually dust-free – you don't need to move furniture.",
        },
        {
          q: 'What happens if water leaks through from above?',
          a: 'A stretch ceiling holds water very well and can take up to 100 litres per square metre. After the water is removed, it typically returns to its original shape and does not need replacing. Unlike conventional ceilings, a stretch ceiling does not absorb moisture, swell, or get damaged the same way as plasterboard or suspended ceilings, which may need extensive repairs or full replacement after a flood.',
        },
        {
          q: "What's the warranty?",
          a: 'We provide a written 15-year warranty on materials and a 2-year warranty on installation work. We also offer a free warranty inspection.',
        },
        {
          q: 'Can I choose my own lighting?',
          a: 'Yes – recessed LEDs, starry-sky effects, and hidden light strips are all available.',
        },
        {
          q: 'How much does it cost?',
          a: 'Price depends on room size, material and lighting. We give a precise quote during the free measurement.',
        },
      ],
    },
    callback: {
      title: 'Request a callback',
      intro:
        "Leave your phone number and we'll call you back within 30 minutes (weekdays 9-18).",
      nameLabel: 'Your name',
      namePlaceholder: 'John Smith',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+372 5xxx xxxx',
      timeLabel: 'Preferred time',
      timeNow: 'As soon as possible',
      timeMorning: 'Morning (9-12)',
      timeAfternoon: 'Afternoon (12-15)',
      timeEvening: 'Evening (15-18)',
      messageLabel: 'Message (optional)',
      messagePlaceholder: 'Room size, preferences, other info...',
      submit: 'Request call',
      success: "Thank you! We'll call you back shortly.",
      privacy: 'We do not share your data with third parties.',
    },
    contact: {
      title: 'Get in touch',
      intro:
        'Write to us or book a callback at a time that suits you – we respond to all enquiries at the earliest opportunity.',
      phoneLabel: 'Phone',
      phone: '+37258051866',
      emailLabel: 'Email',
      email: 'info@pinglagi.eu',
      hoursLabel: 'Hours',
      hours: 'Mon-Fri 9:00 - 18:00',
      hoursNote:
        'Outside these hours by appointment – leave a request at a time that suits you.',
    },
    pricing: {
      title: 'Ceiling pricing',
      heroTitle: 'How much does a stretch ceiling cost?',
      heroBody:
        "The price of a stretch ceiling depends on room size, shape, chosen material, and extras like LED lighting. Get a free quote – we'll create a personalized offer based on your wishes.",
      cta: 'Request free quote',
      factorsTitle: 'What affects the price?',
      factors: [
        {
          title: 'Room size',
          body: 'Larger area means more materials and installation time.',
        },
        {
          title: 'Room shape',
          body: 'Corners, sloped ceilings, and special solutions affect the work scope.',
        },
        {
          title: 'Ceiling type',
          body: 'Matte, satin, and glossy ceilings may differ in appearance and price.',
        },
        {
          title: 'Lighting',
          body: 'LED strips, recessed lights, and other solutions affect the total cost.',
        },
        {
          title: 'Extra work',
          body: 'Cornices, ventilation openings, and other solutions are added per project.',
        },
      ],
      processTitle: 'How does the quoting process work?',
      processItems: [
        'Contact us',
        'Describe your wishes or send room measurements',
        'If needed, we arrange a measurement visit',
        'You get a personalized quote',
      ],
      whyTitle: 'Why request a personal quote?',
      whyBody:
        'Every room is different. With a personalized quote, you get a clear picture of the work cost without obligation.',
      benefitsLabel: ['Free measurement', 'Free quote'],
    },
    footer: {
      tagline: 'Quality stretch ceilings across Estonia.',
      navTitle: 'Pages',
      contactTitle: 'Contact',
      copyright: '© 2026. All rights reserved.',
    },
    privacyPolicy: {
      title: 'Privacy policy',
      lastUpdated: 'Last updated: July 19, 2026',
      intro:
        'Pinglagi values your privacy and processes personal data in accordance with the General Data Protection Regulation (GDPR) and Estonian law.',
      sections: [
        {
          title: '1. Data controller',
          paragraphs: ['Pinglagi', 'Website: https://www.pinglagi.eu', 'Email: info@pinglagi.eu'],
          bullets: [],
        },
        {
          title: '2. What data do we collect?',
          paragraphs: ['We may collect the following personal data:'],
          bullets: [
            'name;',
            'phone number;',
            'email address;',
            'information related to your inquiry or quote request;',
            'technical website usage data (such as IP address, browser type, device information, and cookies).',
          ],
        },
        {
          title: '3. Why do we use your data?',
          paragraphs: ['We use your data for the following purposes:'],
          bullets: [
            'to prepare quotes;',
            'to respond to your inquiries;',
            'to arrange a free measurement;',
            'to provide our service;',
            'for customer communication;',
            'to improve our website and services;',
            'to measure advertising campaign performance.',
          ],
        },
        {
          title: '4. How do we collect data?',
          paragraphs: ['We may receive data through:'],
          bullets: [
            'the website contact form;',
            'Google Ads Lead Form;',
            'phone or email;',
            'cookies when you use the website.',
          ],
        },
        {
          title: '5. Cookies',
          paragraphs: [
            'The website uses cookies to improve user experience and analyze website usage.',
            'We may use the following services:',
          ],
          bullets: ['Google Analytics;', 'Google Tag Manager;', 'Google Ads.'],
        },
        {
          title: '6. Retention of personal data',
          paragraphs: [
            'We retain personal data only as long as necessary to process inquiries, provide services, or fulfill legal obligations.',
          ],
          bullets: [],
        },
        {
          title: '7. Sharing personal data',
          paragraphs: [
            'We do not sell or rent your personal data.',
            'If necessary, we may share data only with partners required to provide the service (for example, web hosting or IT service providers) or where required by law.',
          ],
          bullets: [],
        },
        {
          title: '8. Your rights',
          paragraphs: ['You have the right to:'],
          bullets: [
            'request information about the data we process about you;',
            'request correction of inaccurate data;',
            'request deletion of your data;',
            'request restriction of processing;',
            'object to processing;',
            'withdraw your consent where processing is based on consent.',
          ],
        },
        {
          title: '9. Security',
          paragraphs: [
            'We apply reasonable technical and organizational measures to protect your personal data against unauthorized access, alteration, or disclosure.',
          ],
          bullets: [],
        },
        {
          title: '10. Changes to the privacy policy',
          paragraphs: [
            'We reserve the right to update this privacy policy when necessary. Any changes will be published on this page.',
          ],
          bullets: [],
        },
        {
          title: '11. Contact',
          paragraphs: [
            'If you have questions about the processing of your personal data or wish to exercise your rights, please contact us:',
          ],
          bullets: ['Email: info@pinglagi.eu', 'Website: https://www.pinglagi.eu'],
        },
      ],
      contactTitle: 'Contact',
      contactEmail: 'info@pinglagi.eu',
      contactWebsite: 'https://www.pinglagi.eu',
    },
  },
  ru: {
    brand: 'Pinglagi',
    nav: {
      home: 'Главная',
      services: 'Услуги',
      gallery: 'Галерея',
      ceilingTypes: 'Типы потолков',
      pricing: 'Цена',
      about: 'О нас',
      faq: 'Вопросы',
      contact: 'Контакты',
      callback: 'Заказать звонок',
    },
    common: {
      requestCallback: 'Заказать обратный звонок',
      learnMore: 'Подробнее',
      viewGallery: 'Смотреть галерею',
      ourServices: 'Наши услуги',
      freeQuote: 'Бесплатный замер',
    },
    home: {
      heroEyebrow: 'СОВРЕМЕННЫЕ ПОТОЛОЧНЫЕ РЕШЕНИЯ',
      heroTitle: 'Натяжные потолки, которые служат десятилетиями',
      heroSubtitle:
        'Профессиональный монтаж, качественные материалы, письменная гарантия и бесплатный гарантийный осмотр.',
      ctaPrimary: 'Заказать бесплатный звонок',
      ctaSecondary: 'Смотреть работы',
      statsLabel0: 'Бесплатная консультация',
      statsLabel1: 'Подберём лучшее решение для вашего помещения',
      statsLabel2: 'выполненных объектов',
      statsLabel3: 'лет гарантии на материалы',
      introTitle: 'Что такое натяжной потолок?',
      introBody:
        'Натяжной потолок – современное решение, сочетающее эстетику и долговечность. Тонкая ПВХ- или тканевая плёнка натягивается в специальный алюминиевый профиль, скрывая все неровности потолка за один рабочий день – без пыли и уборки.',
      benefits: ['1 день', 'Письменная гарантия', 'Без пыли', 'Сертификат ЕС'],
      advantagesTitle: 'Почему Pinglagi?',
      advantages: [
        {
          title: 'Гарантия',
          body: 'Письменная гарантия 15 лет на материалы, 2 года на монтаж и бесплатный гарантийный осмотр.',
        },
        {
          title: 'Монтаж за день',
          body: 'Большинство работ – за один рабочий день, мебель выносить не нужно.',
        },
        {
          title: 'Водонепроницаемость',
          body: 'Выдерживает до 100 литров воды на квадратный метр – защита от протечек сверху.',
        },
        {
          title: 'Сертифицированные материалы',
          body: 'Используем качественные и долговечные материалы от надёжных производителей.',
        },
      ],
      typesTitle: 'Типы потолков',
      ctaBannerTitle: 'Готовы начать?',
      ctaBannerBody:
        'Бесплатный замер и предложение быстро, в удобное для вас время.',
    },
    services: {
      title: 'Наши услуги',
      intro:
        'Весь спектр натяжных потолков – от классического матового до сложных многоуровневых конструкций с подсветкой.',
      items: [
        {
          title: 'Матовый потолок',
          body: 'Классика, минимум бликов. Подходит для любой комнаты.',
        },
        {
          title: 'Глянцевый потолок',
          body: 'Визуально увеличивает помещение, отражает свет. Подходит для низких потолков.',
        },
        {
          title: 'Сатиновый потолок',
          body: 'Мягкий блеск, объединяющий лучшее матового и глянца.',
        },
        {
          title: 'Фотопечать',
          body: 'Ваш дизайн на потолке – пейзаж, звёздное небо или картина.',
        },
        {
          title: 'Потолок с подсветкой',
          body: 'Встроенные LED-светильники, скрытая подсветка, эффект звёздного неба.',
        },
        {
          title: 'Многоуровневый потолок',
          body: 'Сложные конструкции в нескольких уровнях и оттенках.',
        },
      ],
    },
    gallery: {
      title: 'Наши работы',
      intro:
        'Выборка проектов последних лет – квартиры, частные дома и коммерческие объекты по всей Эстонии.',
      placeholder: 'Проект',
      items: [
        'Матовый натяжной потолок с дизайнерским светильником и споты',
        'Матовый натяжной потолок в спальне',
        'Матовый натяжной потолок со встроенной LED-линией',
        'Матовый натяжной потолок со светильниками',
        'Натяжной потолок со встроенными светильниками в большой комнате',
      ],
    },
    about: {
      title: 'О нас',
      paragraphs: [
        'Pinglagi – команда сертифицированных монтажников натяжных потолков, предлагающая качественные потолочные решения по всей Эстонии.',
        'Работаем только с сертифицированными материалами и уделяем внимание каждой детали, чтобы обеспечить качественный и долговечный результат.',
        'Наша цель – создавать натяжные потолки, объединяющие эстетику, долговечность и безупречную отделку.',
      ],
      valuesTitle: 'Наши принципы',
      values: [
        {
          title: 'Качество',
          body: 'Никаких компромиссов в материалах и монтаже.',
        },
        {
          title: 'Честность',
          body: 'Понятная цена, письменная гарантия с бесплатным гарантийным осмотром, без скрытых расходов.',
        },
        {
          title: 'Сертификаты',
          body: 'Сертифицированные монтажники и качественные материалы.',
        },
      ],
    },
    faq: {
      title: 'Часто задаваемые вопросы',
      items: [
        {
          q: 'Сколько длится монтаж?',
          a: 'Обычно 4-6 часов на комнату 20 м². Крупные проекты – 1-2 рабочих дня.',
        },
        {
          q: 'Остаётся ли пыль после монтажа?',
          a: 'Нет. Монтаж практически без пыли – мебель выносить не нужно.',
        },
        {
          q: 'Что будет, если сверху прольётся вода?',
          a: 'Натяжной потолок отлично удерживает воду и выдерживает до 100 литров на квадратный метр. После удаления воды он, как правило, возвращает первоначальную форму и не требует замены. В отличие от обычных потолков, натяжной потолок не впитывает влагу, не разбухает и не повреждается так, как гипсокартонный или подвесной потолок, который при заливе может потребовать серьёзного ремонта или полной замены.',
        },
        {
          q: 'Какая гарантия?',
          a: 'Даём письменную гарантию 15 лет на материалы и 2 года на монтаж. Также проводим бесплатный гарантийный осмотр.',
        },
        {
          q: 'Можно выбрать освещение?',
          a: 'Да – встроенные LED, эффект звёздного неба, скрытая подсветка.',
        },
        {
          q: 'Сколько стоит натяжной потолок?',
          a: 'Цена зависит от размера, материала и освещения. Точную цену называем на бесплатном замере.',
        },
      ],
    },
    callback: {
      title: 'Заказать обратный звонок',
      intro:
        'Оставьте номер телефона – перезвоним в течение 30 минут в рабочие дни 9-18.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Иван Иванов',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+372 5xxx xxxx',
      timeLabel: 'Удобное время для звонка',
      timeNow: 'Как можно скорее',
      timeMorning: 'Утром (9-12)',
      timeAfternoon: 'Днём (12-15)',
      timeEvening: 'Вечером (15-18)',
      messageLabel: 'Сообщение (необязательно)',
      messagePlaceholder: 'Размер помещения, пожелания, другая информация...',
      submit: 'Заказать звонок',
      success: 'Спасибо! Скоро перезвоним.',
      privacy: 'Мы не передаём ваши данные третьим лицам.',
    },
    contact: {
      title: 'Свяжитесь с нами',
      intro:
        'Напишите нам или закажите обратный звонок в удобное время – отвечаем на запросы при первой возможности.',
      phoneLabel: 'Телефон',
      phone: '+37258051866',
      emailLabel: 'E-mail',
      email: 'info@pinglagi.eu',
      hoursLabel: 'Часы работы',
      hours: 'Пн-Пт 9:00 - 18:00',
      hoursNote:
        'В другое время по договорённости – оставьте заявку в удобное для вас время.',
    },
    pricing: {
      title: 'Цена натяжного потолка',
      heroTitle: 'Сколько стоит натяжной потолок?',
      heroBody:
        'Цена натяжного потолка зависит от размера помещения, его формы, выбранного материала и дополнений, например светодиодного освещения. Получите бесплатное предложение – составим персональное ценовое предложение в соответствии с вашими пожеланиями.',
      cta: 'Получить бесплатное предложение',
      factorsTitle: 'От чего зависит цена?',
      factors: [
        {
          title: 'Размер помещения',
          body: 'Большая площадь требует больше материалов и времени монтажа.',
        },
        {
          title: 'Форма помещения',
          body: 'Углы, скошенные потолки и специальные решения влияют на объём работ.',
        },
        {
          title: 'Тип потолка',
          body: 'Матовые, сатиновые и глянцевые потолки могут отличаться внешним видом и ценой.',
        },
        {
          title: 'Освещение',
          body: 'Светодиодные ленты, встроенные светильники и другие решения влияют на общую стоимость.',
        },
        {
          title: 'Дополнительные работы',
          body: 'Карнизы, вентиляционные отверстия и другие решения добавляются в соответствии с проектом.',
        },
      ],
      processTitle: 'Как происходит процесс предложения?',
      processItems: [
        'Свяжитесь с нами',
        'Опишите свои пожелания или отправьте размеры помещения',
        'При необходимости договоримся о замере',
        'Получите персональное ценовое предложение',
      ],
      whyTitle: 'Зачем запрашивать персональное предложение?',
      whyBody:
        'Каждое помещение уникально. Персональное предложение дает вам полное представление о стоимости работ без обязательств.',
      benefitsLabel: ['Бесплатный замер', 'Бесплатное предложение'],
    },
    footer: {
      tagline: 'Качественные натяжные потолки по всей Эстонии.',
      navTitle: 'Страницы',
      contactTitle: 'Контакты',
      copyright: '© 2026. Все права защищены.',
    },
    privacyPolicy: {
      title: 'Политика конфиденциальности',
      lastUpdated: 'Последнее обновление: 19.07.2026',
      intro:
        'Pinglagi ценит вашу конфиденциальность и обрабатывает персональные данные в соответствии с Общим регламентом по защите данных (GDPR) и законодательством Эстонии.',
      sections: [
        {
          title: '1. Ответственный оператор',
          paragraphs: ['Pinglagi', 'Веб-сайт: https://www.pinglagi.eu', 'Электронная почта: info@pinglagi.eu'],
          bullets: [],
        },
        {
          title: '2. Какие данные мы собираем?',
          paragraphs: ['Мы можем собирать следующие персональные данные:'],
          bullets: [
            'имя;',
            'номер телефона;',
            'адрес электронной почты;',
            'информация, связанная с вашим запросом или предложением по цене;',
            'технические данные о пользовании сайтом (например, IP-адрес, тип браузера, информация об устройстве и cookie-файлы).',
          ],
        },
        {
          title: '3. Для каких целей мы используем данные?',
          paragraphs: ['Мы используем ваши данные в следующих целях:'],
          bullets: [
            'для подготовки коммерческого предложения;',
            'для ответа на ваши запросы;',
            'для согласования бесплатного замера;',
            'для оказания услуги;',
            'для клиентской коммуникации;',
            'для улучшения нашего сайта и услуг;',
            'для измерения эффективности рекламных кампаний.',
          ],
        },
        {
          title: '4. Как мы собираем данные?',
          paragraphs: ['Данные мы можем получать через:'],
          bullets: [
            'контактную форму на сайте;',
            'Google Ads Lead Form;',
            'по телефону или электронной почте;',
            'с помощью cookie-файлов при использовании сайта.',
          ],
        },
        {
          title: '5. Cookie-файлы',
          paragraphs: [
            'Сайт использует cookie-файлы для улучшения пользовательского опыта и анализа использования сайта.',
            'Мы можем использовать следующие сервисы:',
          ],
          bullets: ['Google Analytics;', 'Google Tag Manager;', 'Google Ads.'],
        },
        {
          title: '6. Хранение персональных данных',
          paragraphs: [
            'Мы храним персональные данные только столько, сколько необходимо для обработки запросов, оказания услуг или выполнения юридических обязательств.',
          ],
          bullets: [],
        },
        {
          title: '7. Передача персональных данных',
          paragraphs: [
            'Мы не продаём и не сдаём в аренду ваши персональные данные.',
            'При необходимости мы можем передавать данные только партнёрам, необходимым для оказания услуги (например, провайдерам веб-хостинга или ИТ-услуг), либо если этого требует закон.',
          ],
          bullets: [],
        },
        {
          title: '8. Ваши права',
          paragraphs: ['У вас есть право:'],
          bullets: [
            'запрашивать, какие данные о вас мы обрабатываем;',
            'требовать исправления неточных данных;',
            'запрашивать удаление данных;',
            'ограничивать обработку данных;',
            'возражать против обработки данных;',
            'отозвать своё согласие, если обработка основана на согласии.',
          ],
        },
        {
          title: '9. Безопасность',
          paragraphs: [
            'Мы применяем разумные технические и организационные меры для защиты ваших персональных данных от несанкционированного доступа, изменения или раскрытия.',
          ],
          bullets: [],
        },
        {
          title: '10. Изменения политики конфиденциальности',
          paragraphs: [
            'Мы оставляем за собой право при необходимости обновлять настоящую политику конфиденциальности. Все изменения будут опубликованы на этой странице.',
          ],
          bullets: [],
        },
        {
          title: '11. Контакты',
          paragraphs: [
            'Если у вас есть вопросы об обработке персональных данных или вы хотите воспользоваться своими правами, свяжитесь с нами:',
          ],
          bullets: ['Электронная почта: info@pinglagi.eu', 'Веб-сайт: https://www.pinglagi.eu'],
        },
      ],
      contactTitle: 'Контакты',
      contactEmail: 'info@pinglagi.eu',
      contactWebsite: 'https://www.pinglagi.eu',
    },
  },
};

export type Translations = Dict;
