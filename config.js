/**
 * INDIAN WEDDING CARD — EDITABLE DETAILS (MARATHI MATTER)
 * -------------------------------------------------------------------
 * काडोदे परिवार — विवाह सोहळा
 * All details transcribed from the uploaded wedding card photos.
 */

window.WEDDING_CARD = {
  // Auspicious invocation at the top of the gate & hero
  invocation: "।। ओम श्री गुरू बसवलिंगाय नमः ।।",

  // Couple & Parents (keep exact field structure for the design)
  bride: {
    firstName: "अंबिका",
    fullName: "चि.सौ.कां. अंबिका",
    parents: "सौ. संगिता श्री. नागराज वैजीनाथ चिंदे, रा. कमलनगर ता. कमलनगर जि. बिदर यांची द्वितीय कन्या",
    image: "assets/bride.jpg?v=20261225-2"
  },
  groom: {
    firstName: "बसवलिंग",
    fullName: "चि. बसवलिंग",
    parents: "सौ. कमला श्री. सुर्यकांत अण्णाराव काडोदे, रा. होळसमुद्र ता. कमलनगर जि. बिदर यांचे तृतीय चिरंजीव",
    image: "assets/groom.jpg?v=20261225-2"
  },

  monogram: "B & A",
  connector: "शुभविवाह",
  hashtag: "#काडोदेपरिवार",

  // Main Wedding Date (live countdown & calendar invite)
  event: {
    dateISO: "2027-01-01T12:21:00+05:30",
    calendarDurationHours: 4,
    displayDay: "शुक्रवार",
    displayDate: "01 जानेवारी 2027",
    displayTime: "दुपारी 12:21 वाजता",
    city: "होळसमुद्र, ता. कमलनगर, जि. बिदर"
  },

  cover: {
    label: "काडोदे परिवार · विवाह सोहळा",
    guestGreeting: "स.न.वि.वि...... आमचे येथे श्री विरभद्रेश्वर कृपेने",
    tapHint: "Tap to Open"
  },

  invitation: {
    blessingLine: "।। श्री विरभद्रेश्वर प्रसन्न ।।  ।। श्री हरिनाथ केशवनाथ महाराज प्रसन्न ।।",
    inviteLine: "विवाह मिती मार्गशीर्ष कृ.०८ शके १९४८ दि. 01/01/2027 रोज शुक्रवार दुपारी 12:21 वाजता",
    artImage: "assets/lotus-arch.jpg",
    artAlt: "Delicate Rajasthani jharokha arch illustration with lotus and jasmine",
    venueShort: "हरिनाथ महाराज मंदिर, होळसमुद्र"
  },

  // Wedding Ceremonies (Golden Thread Timeline)
  eventsTitle: "विवाह कार्यक्रम",
  eventsSubtitle: "कृपया सहकुटुंब सहपरिवार उपस्थित राहावे",
  eventsImage: "assets/mandap.jpg",
  eventsImageAlt: "Sandstone wedding mandap adorned with jasmine garlands and brass diyas",
  events: [
    {
      name: "हळदी व देवकार्य",
      day: "गुरुवार, दि. 31/12/2026",
      time: "शुभ वेळेनुसार",
      venue: "स्वगृही — होळसमुद्र, ता. कमलनगर, जि. बिदर",
      attire: "कुलाचार, देवकार्य व हळदी समारंभ"
    },
    {
      name: "शुभविवाह मुहूर्त",
      day: "शुक्रवार, दि. 01/01/2027",
      time: "दुपारी 12:21 वाजता",
      venue: "हरिनाथ महाराज मंदिर, होळसमुद्र, ता. कमलनगर, जि. बिदर",
      attire: "अक्षतारोपण व शुभाशिर्वाद सोहळा"
    }
  ],

  // Venue & Address
  venue: {
    title: "विवाह स्थळ",
    name: "हरिनाथ महाराज मंदिर, होळसमुद्र",
    addressLines: [
      "ता. कमलनगर, जि. बिदर",
      "हळदी व देवकार्य: स्वगृही — होळसमुद्र, ता. कमलनगर, जि. बिदर"
    ],
    mapsUrl: "https://maps.app.goo.gl/L54wvk7wTGSJHDQq6",
    note: "विवाह मिती मार्गशीर्ष कृ.०८ शके १९४८ दि. 01/01/2027 रोज शुक्रवार दुपारी 12:21 वाजता. वरील विनंतीस मान देऊन आगत्य यावे ही नम्र विनंती.",
    image: "assets/indian-details.jpg",
    imageAlt: "Brass diya, fresh jasmine buds, gold bangles, and burgundy silk ribbon on ivory paper"
  },

  dressPalette: [
    { name: "कुंकू", hex: "#6B1E2B" },
    { name: "शुभ्र", hex: "#F2ECE1" },
    { name: "झेंडू", hex: "#C88A2E" },
    { name: "सोनेरी", hex: "#A68346" }
  ],

  // Blessings, Hosts (आपले विनीत / परिवार / बाल निमंत्रणे / प्रेषक)
  blessings: {
    title: "आपले विनीत",
    image: "assets/marble-bg.jpg",
    imageAlt: "Warm ivory handmade paper with gold botanical wash",
    quote: "हि साथ आहे आयुष्यभराची... एकमेकांना आणि साऱ्यांना समजून घेण्याची... जबाबदारीची, कर्तव्याची, सुख समृद्धी आणि भरभराटीची... पडता पाऊले तुमची... शोभा वाढेल या सोहळ्याची ! वधुवरांच्या मस्तकी... अक्षता पडू द्या... आपल्या शुभाशिर्वादाची !!",
    leadHost: "गं.भा. भागुबाई कै. शरणप्पा काडोदे",
    leadNote: "वरील विनंतीस मान देऊन आगत्य यावे ही नम्र विनंती.",
    couples: [
      "सौ. कमला · श्री. सुर्यकांत अण्णाराव काडोदे",
      "सौ. चिन्नम्मा · श्री. उमाकांत शरणप्पा काडोदे",
      "सौ. मंगला · श्री. गणपती शरणप्पा काडोदे",
      "सौ. सविता · श्री. शिवकांत शरणप्पा काडोदे",
      "सौ. मल्लम्मा · श्री. संजीवकुमार झरेप्पा काडोदे",
      "सौ. निलम्मा · श्री. अनिल झरेप्पा काडोदे",
      "सौ. महादेवी · श्री. राजकुमार भिमराव काडोदे",
      "सौ. सपना · श्री. रमेश शरणप्पा काडोदे",
      "सौ. संतोषी · श्री. शिवलींग सुर्यकांत काडोदे"
    ],
    specialMember: "चि. प्रभुलिंग · Architect Technology Delivery",
    kidsInvites: [
      {
        title: "काकाच्या लग्नाला यायचं हं!...",
        names: "चि. भागवत, कु. शिवांशी (परी)"
      },
      {
        title: "मामाच्या लग्नाला यायचं हं!...",
        names: "रामलिंग, श्रीनिवास, साईप्रसाद, सियारा"
      }
    ],
    senders: [
      "श्री. शिवकुमार गुरूलिंगप्पा बेण्णे",
      "श्री. राजकुमार भिमराव काडोदे",
      "श्री. शिवकांत शरणप्पा काडोदे",
      "श्री. मधुकर रणबा शिंदे",
      "श्री. चंद्रकांत बाबुराव सिध्देश्वरे"
    ],
    sendersAddress: "रा. होळसमुद्र, ता. कमलनगर, जि. बिदर",
    closingFamily: "समस्त काडोदे परिवार बंधु-मित्र, होळसमुद्र",
    contacts: [
      { label: "संपर्क", name: "+91 81058 63443", phone: "+918105863443" },
      { label: "संपर्क", name: "+91 70908 69428", phone: "+917090869428" }
    ],
    whatsappNumber: "918105863443",
    rsvpEndpoint: ""
  }
};
