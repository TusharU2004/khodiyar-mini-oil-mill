"use client";

import { createContext, useContext, useState, useEffect } from "react";

const translations = {
  en: {
    announcement: "Free Home Delivery across Rajkot, Kalavad & nearby cities",
    brandTag: "Pure Groundnut Oil",
    orderNow: "Order Now",
    nav: {
      home: "Home",
      product: "Product",
      process: "Our Process",
      guides: "Guides",
      about: "About",
      faq: "FAQs",
      contact: "Contact Us",
    },
    hero: {
      badge: "Traditional Saurashtra Oil Mill · Near Rajkot",
      titleStart: "Pure, Farm-Fresh",
      titleHighlight: "Groundnut Oil",
      titleEnd: "Pressed with Tradition",
      desc: "Khodiyar Oil Mill crafts 100% pure, unrefined groundnut oil using time-tested steam-heating methods. Zero chemicals, rich natural aroma, and free home delivery across Rajkot, Kalavad, Jamnagar, Surat, and nearby areas.",
      ctaPrimary: "Explore Oil Packs",
      ctaWa: "Order on WhatsApp",
      meta1: "100% Chemical-Free",
      meta2: "Traditional Steam Heated",
      meta3: "Free Local Delivery",
      sideEyebrow: "Direct From Our Mill",
      sideTitle: "Available Pack Sizes",
      sideBtn: "Compare Packs & Order",
      sideNote: "Direct WhatsApp confirmation · Freshly packed batches",
      p1Title: "1 Litre Bottle",
      p1Sub: "Ideal for daily cooking & trials",
      p1Tag: "Trial Pack",
      p2Title: "5 Litre Family Can",
      p2Sub: "Monthly kitchen staple for homes",
      p2Tag: "Best Seller",
      p3Title: "15 Kg Bulk Tin",
      p3Sub: "For large families, hotels & shops",
      p3Tag: "Best Value",
    },
    trust: [
      { label: "100% Pure", sub: "Single-origin groundnuts" },
      { label: "Steam Heated", sub: "Traditional extraction" },
      { label: "Chemical-Free", sub: "Zero preservatives" },
      { label: "50,000+ Families", sub: "Trusted across Gujarat" },
      { label: "Free Delivery", sub: "Rajkot & nearby areas" },
    ],
    features: {
      eyebrow: "Our Heritage Promise",
      title: "Why Families Choose Khodiyar Oil Mill",
      lead: "Every drop reflects honest Saurashtra oil-milling traditions — from hand-selected local peanuts to hygienic final packaging.",
      items: [
        {
          title: "Traditional Steam Heating",
          text: "We extract groundnut oil using a gentle, time-tested steam-heating process that preserves natural nutrients, golden colour, and authentic aroma without chemicals.",
          note: "Preserves natural flavour",
        },
        {
          title: "100% Pure & Unrefined",
          text: "Our oil is completely free from mineral oils, artificial additives, or preservatives — clean, wholesome, and safe for everyday frying, tadka, and cooking.",
          note: "Zero chemical refining",
        },
        {
          title: "Trusted by 50,000+ Families",
          text: "Households across Rajkot, Kalavad, Jamnagar, Surat, and nearby areas rely on Khodiyar Oil Mill for honest practices, fresh batches, and consistent purity.",
          note: "Direct from Gujarat farms",
        },
      ],
    },
    video: {
      eyebrow: "From Farm To Kitchen",
      title: "Crafted in Motavadala, Loved Across Gujarat",
      desc: "At Khodiyar Oil Mill near Rajkot, we keep the authentic taste of traditional groundnut oil alive. By sourcing directly from local farmers and using gentle steam extraction, every batch delivers the rich nutty aroma your family remembers from home.",
      s1: "Pure Groundnut",
      s2: "Clean Process",
      s3: "Happy Families",
      btn: "Read Our Family Story",
      playTitle: "Watch Inside Our Mill",
      playSub: "1 min tour · Real groundnut oil extraction",
      timelineEyebrow: "Our 6-Step Craft",
      timelineTitle: "Farm-to-Bottle Purity Timeline",
      timelineBtn: "View Full Process",
    },
    products: {
      eyebrow: "Direct Mill Pricing",
      title: "Our Pure Groundnut Oil Packs",
      lead: "Choose the right pack size for your kitchen or business. Every order is freshly packed with free home delivery in Rajkot, Kalavad, and nearby areas.",
      orderWa: "Order on WhatsApp",
      compareTitle: "Quick Pack Size Comparison",
      compareSub: "Freshly milled · Free local delivery",
      thPack: "Pack Size",
      thBest: "Best For",
      thUsage: "Typical Usage",
      thValue: "Value Tier",
      thAction: "Action",
      orderBtn: "Order Now",
    },
    packFinder: {
      eyebrow: "Smart Pack Calculator",
      title: "Not Sure Which Pack Size to Buy?",
      lead: "Pick your family size and cooking style — we'll recommend the best value pack straight away.",
      familyLabel: "Family / Kitchen Size",
      styleLabel: "Cooking & Frying Frequency",
      f1: "1–2 People",
      f2: "3–5 Members",
      f3: "6+ / Joint Family",
      f4: "Hotel / Bulk",
      s1: "Light Daily Cooking",
      s2: "Regular + Weekly Frying",
      s3: "Heavy Frying / Farsan",
      resultEyebrow: "Recommended For You",
      estLabel: "Estimated Monthly Need",
      cta: "Order Recommended Pack",
    },
    reviews: {
      eyebrow: "Verified Customer Love",
      title: "Stories From Gujarat Kitchens",
      lead: "Families across Rajkot, Kalavad, Jamnagar, and Surat trust Khodiyar Oil Mill for pure, chemical-free groundnut oil every single month.",
      googleBtn: "Review Us on Google Maps",
    },
    map: {
      eyebrow: "Visit Our Mill",
      title: "Experience Pure Oil Fresh From the Source",
      desc: "Stop by our traditional oil mill in Motavadala, Kalavad to see our clean extraction process and pick up freshly packed bottles, cans, or bulk tins directly.",
      addrLabel: "Mill Address",
      phoneLabel: "Phone & WhatsApp",
      hoursLabel: "Opening Hours",
      hoursVal: "Monday – Sunday, 11:00 AM – 5:00 PM",
      btn: "Get Directions on Google Maps",
    },
    footer: {
      about:
        "Family-owned mill crafting 100% pure, chemical-free groundnut oil using traditional steam-heating methods. Trusted by households across Rajkot, Kalavad, Jamnagar, and Gujarat.",
      quickLinks: "Quick Links",
      ourPacks: "Our Packs",
      visitContact: "Visit & Contact",
      rajkotLink: "Delivery in Rajkot",
      wholesale: "Wholesale Inquiry",
      deliveryPolicy: "Delivery & Purity Policy",
      waFloat: "Order on WhatsApp",
      callMill: "Call Mill",
    },
    inner: {
      aboutEyebrow: "Our Family Heritage",
      aboutTitle: "About Khodiyar Oil Mill",
      aboutLead:
        "A family-owned business rooted in the traditions of Gujarat, dedicated to providing pure, chemical-free groundnut oil to homes across Rajkot, Kalavad, and beyond.",
      storyTitle: "Our Story",
      storyBody:
        "Khodiyar Oil Mill was born from a simple idea: to bring back the authentic taste, aroma, and health benefits of traditionally made groundnut oil. Based in Motavadala, Kalavad (near Rajkot), we follow time-tested oil extraction methods with zero chemical refining.",
      missionTitle: "Our Mission",
      missionBody:
        "Our mission is to deliver 100% pure and healthy groundnut oil to every household. We support local farmers in Gujarat and preserve traditional steam-heating techniques built on quality, transparency, and long-term family trust.",
      teamEyebrow: "People Behind the Purity",
      teamTitle: "Meet Our Family Team",
      teamLead:
        "Every bottle is backed by generations of milling knowledge and personal care from our family to yours.",
      processEyebrow: "Farm-to-Bottle Craft",
      processTitle: "Our Traditional Oil-Making Process",
      processLead:
        "From local Saurashtra farms to your family kitchen, Khodiyar Oil Mill guarantees purity, hygiene, and honest craft at every step.",
      processCtaTitle: "Taste the Purity Yourself",
      processCtaSub: "Order freshly milled 1L, 5L, or 15Kg packs directly from our mill.",
      processCtaBtn: "Explore Oil Packs",
      productEyebrow: "Fresh From Motavadala",
      productTitle: "Pure Groundnut Oil Products",
      productLead:
        "Traditional steam-heated, unrefined groundnut oil packed fresh in 1L bottles, 5L family cans, and 15Kg bulk tins with free home delivery in Rajkot and nearby areas.",
      productWhyEyebrow: "Purity Guarantee",
      productWhyTitle: "Why Choose Our Groundnut Oil?",
      faqEyebrow: "Helpful Answers",
      faqTitle: "Frequently Asked Questions",
      faqLead:
        "Find clear answers about our pure groundnut oil, steam-heating process, pack sizes, and home delivery across Rajkot & Gujarat.",
      faqCtaTitle: "Still have a question?",
      faqCtaSub: "Our team is happy to help with orders, purity details, or bulk rates.",
      faqCtaWa: "Ask on WhatsApp",
      faqCtaForm: "Contact Form",
      contactEyebrow: "Get In Touch",
      contactTitle: "Contact Khodiyar Oil Mill",
      contactLead:
        "Questions about our groundnut oil, home delivery, or wholesale 15Kg tin pricing? Reach out — our family team replies promptly.",
      contactPanelEyebrow: "Direct Contact",
      contactPanelTitle: "Visit or Call Our Mill",
      contactPanelDesc:
        "We welcome home buyers, retail shops, restaurants, and bulk partners across Rajkot and Gujarat.",
      contactWaBtn: "Chat on WhatsApp",
      contactFormTitle: "Send Us a Message",
      contactFormSub: "Fill out the form below and we will get back to you as soon as possible.",
      policyEyebrow: "Transparent Policies",
      policyTitle: "Delivery, Purity & Replacement Policy",
      policyLead:
        "Clear, honest terms for home delivery, wholesale tins, batch freshness, and damaged-pack replacements across Rajkot and Gujarat.",
    },
  },
  gu: {
    announcement: "રાજકોટ, કાલાવડ અને આસપાસના શહેરોમાં ફ્રી હોમ ડિલિવરી",
    brandTag: "શુદ્ધ સીંગતેલ",
    orderNow: "ઓર્ડર કરો",
    nav: {
      home: "હોમ",
      product: "પ્રોડક્ટ્સ",
      process: "અમારી રીત",
      guides: "માહિતી",
      about: "અમારા વિશે",
      faq: "પ્રશ્નો",
      contact: "સંપર્ક",
    },
    hero: {
      badge: "પરંપરાગત સૌરાષ્ટ્ર ઓઇલ મિલ · રાજકોટ નજીક",
      titleStart: "૧૦૦% શુદ્ધ, તાજું",
      titleHighlight: "સીંગતેલ",
      titleEnd: "પરંપરાની સુગંધ સાથે",
      desc: "ખોડિયાર ઓઇલ મિલ પરંપરાગત સ્ટીમ હીટિંગ પદ્ધતિથી ૧૦૦% શુદ્ધ અને કેમિકલ-મુક્ત સીંગતેલ બનાવે છે. રાજકોટ, કાલાવડ, જામનગર, સુરત અને આસપાસના વિસ્તારોમાં ફ્રી હોમ ડિલિવરી.",
      ctaPrimary: "પેક સાઇઝ જુઓ",
      ctaWa: "WhatsApp પર ઓર્ડર કરો",
      meta1: "૧૦૦% કેમિકલ-મુક્ત",
      meta2: "પરંપરાગત સ્ટીમ હીટેડ",
      meta3: "ફ્રી લોકલ ડિલિવરી",
      sideEyebrow: "સીધું મિલમાંથી તમારા ઘરે",
      sideTitle: "ઉપલબ્ધ પેક સાઇઝ",
      sideBtn: "પેક સરખાવો અને ઓર્ડર કરો",
      sideNote: "સીધું WhatsApp કન્ફર્મેશન · તાજી બેચ પેકિંગ",
      p1Title: "૧ લિટર બોટલ",
      p1Sub: "રોજિંદા રસોઈ અને ટેસ્ટિંગ માટે ઉત્તમ",
      p1Tag: "ટ્રાયલ પેક",
      p2Title: "૫ લિટર ફેમિલી કેન",
      p2Sub: "પરિવારના માસિક રસોઈ માટે બેસ્ટ સેલર",
      p2Tag: "બેસ્ટ સેલર",
      p3Title: "૧૫ કિલો બલ્ક ટીન",
      p3Sub: "મોટા પરિવાર, હોટલ અને દુકાનો માટે",
      p3Tag: "બેસ્ટ વેલ્યુ",
    },
    trust: [
      { label: "૧૦૦% શુદ્ધ", sub: "દેશી મગફળીનું તેલ" },
      { label: "સ્ટીમ હીટેડ", sub: "પરંપરાગત પદ્ધતિ" },
      { label: "કેમિકલ-મુક્ત", sub: "કોઈ પ્રિઝર્વેટિવ નહીં" },
      { label: "૫૦,૦૦૦+ પરિવારો", sub: "સમગ્ર ગુજરાતનો વિશ્વાસ" },
      { label: "ફ્રી ડિલિવરી", sub: "રાજકોટ અને આસપાસ" },
    ],
    features: {
      eyebrow: "અમારું શુદ્ધતા વચન",
      title: "પરિવારો ખોડિયાર ઓઇલ મિલ કેમ પસંદ કરે છે?",
      lead: "દરેક ટીપામાં સૌરાષ્ટ્રની અસલી પરંપરા — ખેડૂતો પાસેથી પસંદ કરેલી મગફળીથી લઈને સ્વચ્છ પેકિંગ સુધી.",
      items: [
        {
          title: "પરંપરાગત સ્ટીમ હીટિંગ",
          text: "અમે હળવી વરાળ (સ્ટીમ હીટિંગ) પદ્ધતિથી તેલ કાઢીએ છીએ જેનાથી કુદરતી પોષક તત્વો, સોનેરી રંગ અને અસલી સુગંધ જળવાઈ રહે છે.",
          note: "કુદરતી સ્વાદ જળવાય છે",
        },
        {
          title: "૧૦૦% શુદ્ધ અને અનરિફાઇન્ડ",
          text: "કોઈ મિનરલ ઓઇલ, મિલાવટ કે પ્રિઝર્વેટિવ નહીં — રોજિંદા વઘાર, તળવા અને રસોઈ માટે સંપૂર્ણ સલામત અને પૌષ્ટિક.",
          note: "ઝીરો કેમિકલ રિફાઇનિંગ",
        },
        {
          title: "૫૦,૦૦૦+ પરિવારોનો વિશ્વાસ",
          text: "રાજકોટ, કાલાવડ, જામનગર, સુરત અને ગુજરાતના પરિવારો વર્ષોથી અમારી શુદ્ધતા અને તાજી ગુણવત્તા પર વિશ્વાસ રાખે છે.",
          note: "સીધું ગુજરાતના ખેતરોમાંથી",
        },
      ],
    },
    video: {
      eyebrow: "ખેતરથી તમારા રસોડા સુધી",
      title: "મોટાવડાલામાં બનેલું, સમગ્ર ગુજરાતમાં પસંદગીનું",
      desc: "રાજકોટ નજીક મોટાવડાલા સ્થિત ખોડિયાર ઓઇલ મિલમાં અમે અસલી સીંગતેલની પરંપરા જીવંત રાખીએ છીએ. સ્થાનિક ખેડૂતો પાસેથી લીધેલી તાજી મગફળીમાંથી બનેલું તેલ દરેક વાનગીને ઘર જેવો સ્વાદ આપે છે.",
      s1: "શુદ્ધ મગફળી",
      s2: "સ્વચ્છ પ્રક્રિયા",
      s3: "ખુશ પરિવારો",
      btn: "અમારી કહાની વાંચો",
      playTitle: "અમારી મિલનો વિડિઓ જુઓ",
      playSub: "૧ મિનિટ ટૂર · અસલી સીંગતેલ બનાવવાની રીત",
      timelineEyebrow: "અમારી ૬-પગલાની રીત",
      timelineTitle: "શુદ્ધતાની સંપૂર્ણ સફર",
      timelineBtn: "સંપૂર્ણ રીત જુઓ",
    },
    products: {
      eyebrow: "સીધો મિલ ભાવ",
      title: "અમારા શુદ્ધ સીંગતેલ પેક",
      lead: "તમારા ઘર કે વ્યવસાય માટે યોગ્ય પેક પસંદ કરો. રાજકોટ, કાલાવડ અને આસપાસના વિસ્તારોમાં ફ્રી હોમ ડિલિવરી.",
      orderWa: "WhatsApp પર ઓર્ડર કરો",
      compareTitle: "પેક સાઇઝ સરખામણી",
      compareSub: "તાજું પીસેલું · ફ્રી લોકલ ડિલિવરી",
      thPack: "પેક સાઇઝ",
      thBest: "કોના માટે ઉત્તમ",
      thUsage: "અંદાજિત વપરાશ",
      thValue: "વેલ્યુ ટાયર",
      thAction: "ઓર્ડર",
      orderBtn: "ઓર્ડર કરો",
    },
    packFinder: {
      eyebrow: "સ્માર્ટ પેક કેલ્ક્યુલેટર",
      title: "કયું પેક લેવું તેની મૂંઝવણ છે?",
      lead: "તમારા પરિવારના સભ્યો અને રસોઈની રીત પસંદ કરો — અમે તરત જ યોગ્ય પેક બતાવીશું.",
      familyLabel: "પરિવાર / રસોડાની સાઇઝ",
      styleLabel: "રસોઈ અને તળવાનો વપરાશ",
      f1: "૧–૨ સભ્યો",
      f2: "૩–૫ સભ્યો",
      f3: "૬+ / સંયુક્ત પરિવાર",
      f4: "હોટલ / બલ્ક",
      s1: "હળવી રોજિંદી રસોઈ",
      s2: "નિયમિત + અઠવાડિયામાં તળવું",
      s3: "વધુ તળવું / ફરસાણ",
      resultEyebrow: "તમારા માટે શ્રેષ્ઠ ભલામણ",
      estLabel: "અંદાજિત માસિક જરૂરિયાત",
      cta: "આ પેક WhatsApp પર ઓર્ડર કરો",
    },
    reviews: {
      eyebrow: "ગ્રાહકોનો વિશ્વાસ",
      title: "ગુજરાતના રસોડાઓમાંથી રિવ્યૂ",
      lead: "રાજકોટ, કાલાવડ, જામનગર અને સુરતના પરિવારો દર મહિને ખોડિયાર ઓઇલ મિલના શુદ્ધ સીંગતેલ પર વિશ્વાસ રાખે છે.",
      googleBtn: "Google Maps પર રિવ્યૂ આપો",
    },
    map: {
      eyebrow: "અમારી મિલની મુલાકાત લો",
      title: "સીધું મિલ પરથી તાજું શુદ્ધ તેલ મેળવો",
      desc: "મોટાવડાલા, કાલાવડમાં અમારી પરંપરાગત ઓઇલ મિલની મુલાકાત લો અને સ્વચ્છ તેલ બનાવવાની પ્રક્રિયા નજરોનજર જુઓ.",
      addrLabel: "મિલનું સરનામું",
      phoneLabel: "ફોન અને WhatsApp",
      hoursLabel: "ખુલવાનો સમય",
      hoursVal: "સોમવાર – રવિવાર, સવારે ૧૧:૦૦ – સાંજે ૫:૦૦",
      btn: "Google Maps પર રસ્તો જુઓ",
    },
    footer: {
      about:
        "પરંપરાગત સ્ટીમ હીટિંગ પદ્ધતિથી ૧૦૦% શુદ્ધ અને કેમિકલ-મુક્ત સીંગતેલ બનાવતી પારિવારિક મિલ. રાજકોટ, કાલાવડ, જામનગર અને ગુજરાતમાં વિશ્વસનીય.",
      quickLinks: "ઝડપી લિંક્સ",
      ourPacks: "અમારા પેક",
      visitContact: "સરનામું અને સંપર્ક",
      rajkotLink: "રાજકોટ ડિલિવરી",
      wholesale: "હોલસેલ પૂછપરછ",
      deliveryPolicy: "ડિલિવરી અને શુદ્ધતા નીતિ",
      waFloat: "WhatsApp ઓર્ડર",
      callMill: "મિલ પર કૉલ કરો",
    },
    inner: {
      aboutEyebrow: "અમારો પારિવારિક વારસો",
      aboutTitle: "ખોડિયાર ઓઇલ મિલ વિશે",
      aboutLead:
        "ગુજરાતની પરંપરાઓ સાથે જોડાયેલો પારિવારિક વ્યવસાય, જે રાજકોટ, કાલાવડ અને આસપાસના પરિવારોને શુદ્ધ અને કેમિકલ-મુક્ત સીંગતેલ પૂરું પાડે છે.",
      storyTitle: "અમારી કહાની",
      storyBody:
        "ખોડિયાર ઓઇલ મિલનો ઉદ્દેશ્ય સરળ છે: પરંપરાગત રીતે બનેલા સીંગતેલનો અસલી સ્વાદ, સુગંધ અને આરોગ્ય લાભ દરેક ઘર સુધી પહોંચાડવો. મોટાવડાલા, કાલાવડ (રાજકોટ નજીક) સ્થિત અમારી મિલમાં કોઈપણ કેમિકલ રિફાઇનિંગ વગર તેલ બનાવવામાં આવે છે.",
      missionTitle: "અમારો ધ્યેય",
      missionBody:
        "દરેક પરિવારને ૧૦૦% શુદ્ધ અને પૌષ્ટિક સીંગતેલ આપવું એ અમારો ધ્યેય છે. અમે ગુજરાતના સ્થાનિક ખેડૂતોને સહકાર આપીએ છીએ અને ગુણવત્તા, પારદર્શિતા તથા વિશ્વાસ સાથે પરંપરાગત સ્ટીમ-હીટિંગ પદ્ધતિ જાળવીએ છીએ.",
      teamEyebrow: "શુદ્ધતા પાછળનો પરિવાર",
      teamTitle: "અમારી ટીમને મળો",
      teamLead: "દરેક બોટલ અને ટીન પાછળ પેઢીઓનો અનુભવ અને અમારા પરિવારની સંભાળ છે.",
      processEyebrow: "ખેતરથી બોટલ સુધીની રીત",
      processTitle: "પરંપરાગત સીંગતેલ બનાવવાની પ્રક્રિયા",
      processLead:
        "સૌરાષ્ટ્રના ખેતરોથી તમારા રસોડા સુધી, ખોડિયાર ઓઇલ મિલ દરેક પગલે શુદ્ધતા અને સ્વચ્છતાની ખાતરી આપે છે.",
      processCtaTitle: "શુદ્ધતાનો અસલી સ્વાદ માણો",
      processCtaSub: "તાજું પીસેલું ૧ લિટર, ૫ લિટર કે ૧૫ કિલો પેક સીધું મિલમાંથી મંગાવો.",
      processCtaBtn: "પેક સાઇઝ જુઓ",
      productEyebrow: "મોટાવડાલાથી તાજું પેકિંગ",
      productTitle: "શુદ્ધ સીંગતેલ પ્રોડક્ટ્સ",
      productLead:
        "રાજકોટ અને આસપાસના વિસ્તારોમાં ફ્રી હોમ ડિલિવરી સાથે ૧ લિટર બોટલ, ૫ લિટર ફેમિલી કેન અને ૧૫ કિલો બલ્ક ટીનમાં ઉપલબ્ધ.",
      productWhyEyebrow: "શુદ્ધતા ગેરંટી",
      productWhyTitle: "અમારું સીંગતેલ કેમ પસંદ કરવું?",
      faqEyebrow: "ઉપયોગી જવાબો",
      faqTitle: "વારંવાર પૂછાતા પ્રશ્નો",
      faqLead:
        "અમારા શુદ્ધ સીંગતેલ, સ્ટીમ-હીટિંગ પ્રક્રિયા, પેક સાઇઝ અને રાજકોટ ડિલિવરી વિશેના તમામ પ્રશ્નોના સ્પષ્ટ જવાબો.",
      faqCtaTitle: "હજુ કોઈ પ્રશ્ન છે?",
      faqCtaSub: "ઓર્ડર, શુદ્ધતા કે બલ્ક રેટ માટે અમારી ટીમ મદદ કરવા તૈયાર છે.",
      faqCtaWa: "WhatsApp પર પૂછો",
      faqCtaForm: "સંપર્ક ફોર્મ",
      contactEyebrow: "સંપર્ક કરો",
      contactTitle: "ખોડિયાર ઓઇલ મિલનો સંપર્ક કરો",
      contactLead:
        "હોમ ડિલિવરી, ૧ લિટર/૫ લિટર ઓર્ડર કે ૧૫ કિલો હોલસેલ ટીન માટે અમને સંદેશ મોકલો — અમારો પરિવાર ઝડપથી જવાબ આપશે.",
      contactPanelEyebrow: "સીધો સંપર્ક",
      contactPanelTitle: "મિલની મુલાકાત લો અથવા કૉલ કરો",
      contactPanelDesc:
        "રાજકોટ અને ગુજરાતના ગ્રાહકો, દુકાનદારો, હોટલો અને બલ્ક ભાગીદારોનું સ્વાગત છે.",
      contactWaBtn: "WhatsApp પર વાત કરો",
      contactFormTitle: "અમને સંદેશ મોકલો",
      contactFormSub: "નીચેનું ફોર્મ ભરો, અમે શક્ય તેટલી ઝડપથી તમારો સંપર્ક કરીશું.",
      policyEyebrow: "પારદર્શક નીતિઓ",
      policyTitle: "ડિલિવરી, શુદ્ધતા અને રિપ્લેસમેન્ટ નીતિ",
      policyLead:
        "રાજકોટ અને ગુજરાતમાં હોમ ડિલિવરી, હોલસેલ ટીન, તાજગી અને ડેમેજ પેક રિપ્લેસમેન્ટ માટેની સ્પષ્ટ વિગતો.",
    },
  },
};

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("kom_lang");
      if (saved === "gu" || saved === "en") {
        setLang(saved);
        document.documentElement.lang = saved;
      }
    } catch {}
  }, []);

  const updateLang = (next) => {
    setLang(next);
    try {
      window.localStorage.setItem("kom_lang", next);
      document.documentElement.lang = next;
    } catch {}
  };

  const toggleLang = () => updateLang(lang === "en" ? "gu" : "en");

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang: updateLang,
        toggleLang,
        t: translations[lang] || translations.en,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
