import { DayTask, PitchTemplate, PlaybookModel, ObjectionScenario } from '../types';

export const PLAYBOOKS: PlaybookModel[] = [
  {
    id: 'video-editing-agency',
    name: 'Shorts & Reels Content Partner',
    nameHi: 'शॉर्ट्स और रील्स कंटेंट एजेंसी (Video Editing & Repurposing)',
    tagline: 'Make high-retention Instagram Reels/Shorts for founders, creators, and coaches.',
    taglineHi: 'इंस्टाग्राम रील्स और यूट्यूब शॉर्ट्स बनाकर क्रिएटर्स और कोचेस से महीने के 1 लाख कमाएं।',
    difficulty: 'Beginner',
    mathBreakdown: '4 clients × ₹25,000/mo = ₹1,00,000 OR 5 clients × ₹20,000/mo = ₹1,00,000',
    mathBreakdownHi: '4 क्लाइंट्स × ₹25,000/महीना = ₹1,00,000 (हर क्लाइंट को 20-25 रील्स)',
    pricingExample: '₹20,000 - ₹30,000 per month for 20 edited Reels + Hooks + Captions',
    deliverables: [
      '20 High-retention Reels / Shorts per month',
      'Viral Hook research and trending audio selection',
      'Dynamic captions, B-rolls, sound effects (SFX), and zooms',
      'Thumbnail / Cover design for each reel'
    ],
    toolsNeeded: ['CapCut (Desktop/Phone)', 'Premiere Pro / Davinci Resolve (Optional)', 'Canva', 'ChatGPT / Gemini for script hooks'],
    timelineDays: 30,
    recommendedFor: 'Anyone with a basic laptop or fast smartphone, creative eye, and willingness to learn editing in 3-5 days.'
  },
  {
    id: 'local-business-booster',
    name: 'Local Business Growth Partner (GMB + WhatsApp)',
    nameHi: 'लोकल बिजनेस ग्रोथ पार्टनर (गूगल मैप्स + व्हाट्सएप मार्केटिंग)',
    tagline: 'Help local shops, doctors, dentists, gyms & salons get 5-star Google reviews and automated WhatsApp follow-ups.',
    taglineHi: 'अपने शहर की दुकानों, जिम, क्लिनिक और रेस्तरां को गूगल पर टॉप रैंक कराएं और ऑटोमेटेड ग्राहक लाएं।',
    difficulty: 'Beginner',
    mathBreakdown: '10 local businesses × ₹10,000/mo = ₹1,00,000 OR 5 clients × ₹20,000/mo = ₹1,00,000',
    mathBreakdownHi: '10 लोकल दुकानें/जिम/क्लिनिक × ₹10,000/महीना = ₹1,00,000',
    pricingExample: '₹10,000/month setup + maintenance (Google My Business SEO, QR code review system, WhatsApp broadcast setup, 8 local reels)',
    deliverables: [
      'Google Business Profile (GMB) complete optimization & ranking',
      'QR Standee design for 5-star customer reviews at store counter',
      'WhatsApp Business auto-reply, product catalog, and offer broadcast',
      '8 simple promotional videos/photos shot on phone'
    ],
    toolsNeeded: ['Smartphone camera', 'Canva (Free)', 'Google Maps App', 'Wati / AISensy / WhatsApp Business App'],
    timelineDays: 30,
    recommendedFor: 'People who like talking to local business owners in their city or market, no heavy coding required.'
  },
  {
    id: 'b2b-sales-closer',
    name: 'Remote B2B Lead Gen & Commission Sales Closer',
    nameHi: 'रिमोट B2B लीड जनरेशन और सेल्स क्लोजर (हाई कमीशन)',
    tagline: 'Book qualified meetings for SaaS, Agencies, or High-ticket course creators and take 10-20% commission per closed deal.',
    taglineHi: 'कंपनियों और एजेंसियों के लिए ग्राहक ढूंढें और हर सेल पर ₹5,000 - ₹20,000 तक कमीशन कमाएं।',
    difficulty: 'Fast Track',
    mathBreakdown: '5 closed deals × ₹20,000 commission = ₹1,00,000 (on ₹1,00,000+ client services)',
    mathBreakdownHi: '5 से 10 डील्स क्लोज करें × ₹10,000 - ₹20,000 कमीशन = ₹1,00,000',
    pricingExample: '₹10,000 retainer + 15% revenue share on closed high-ticket deals',
    deliverables: [
      'Sending 40-50 targeted LinkedIn/Email outreaches per day',
      'Qualifying inbound and outbound leads',
      'Conducting 15-minute discovery calls and booking demos',
      'Follow-up sequence management'
    ],
    toolsNeeded: ['LinkedIn', 'Gmail / Outlook', 'Google Sheets', 'Apollo.io / Hunter (Free tiers)'],
    timelineDays: 25,
    recommendedFor: 'Strong communicators, persuasive speakers, and people who enjoy outreach and negotiation.'
  },
  {
    id: 'website-landing-pages',
    name: 'High-Converting Landing Page & Shopify Builder',
    nameHi: 'हाई-कन्वर्टिंग लैंडिंग पेज और ई-कॉमर्स स्टोर बिल्डर',
    tagline: 'Build fast 1-page sales funnels, Webflow sites, or Shopify stores for D2C brands and course creators.',
    taglineHi: 'ब्रांड्स और कोचेस के लिए 1-दिन में लैंडिंग पेज या शॉपिफाई स्टोर बनाएं।',
    difficulty: 'Intermediate',
    mathBreakdown: '3 landing page builds × ₹35,000 = ₹1,05,000 OR 4 projects × ₹25,000 = ₹1,00,000',
    mathBreakdownHi: '3 वेबसाइट्स/लैंडिंग पेज × ₹35,000 = ₹1,05,000',
    pricingExample: '₹25,000 to ₹40,000 per landing page with copywriting + responsive design + payment gateway',
    deliverables: [
      '1 High-converting sales page designed on Framer / Webflow / WordPress / Shopify',
      'Compelling headline & offer copywriting',
      'Razorpay / Stripe payment gateway integration',
      'Speed optimization & mobile responsiveness'
    ],
    toolsNeeded: ['Framer / Webflow (Free starter)', 'WordPress + Elementor', 'Canva / Figma basic', 'Gemini for sales copy'],
    timelineDays: 30,
    recommendedFor: 'Design-oriented individuals who want to learn no-code site builders in 3-4 days.'
  },
  {
    id: 'ghostwriting-social',
    name: 'Founder Ghostwriting & LinkedIn Personal Branding',
    nameHi: 'फाउंडर घोस्टराइटिंग और लिंक्डइन पर्सनल ब्रांडिंग',
    tagline: 'Write daily authoritative LinkedIn posts and carousels for startup CEOs, agency founders, and consultants.',
    taglineHi: 'स्टार्टअप फाउंडर्स और डायरेक्टर्स के लिए लिंक्डइन पोस्ट और कैरोसेल लिखकर महीने के ₹25k-₹35k प्रति क्लाइंट कमाएं।',
    difficulty: 'Beginner',
    mathBreakdown: '3 founders × ₹35,000/mo = ₹1,05,000 OR 4 founders × ₹25,000/mo = ₹1,00,000',
    mathBreakdownHi: '3 फाउंडर्स × ₹35,000/महीना = ₹1,05,000',
    pricingExample: '₹25,000 - ₹35,000/month for 15 LinkedIn posts + 4 visual carousels + profile revamp',
    deliverables: [
      '15-20 Strategic LinkedIn posts tailored to founder’s voice',
      '4 Educational PDF Carousels built in Canva',
      'LinkedIn headline, banner, and About section overhaul',
      '30 min monthly strategy interview to extract founder insights'
    ],
    toolsNeeded: ['LinkedIn', 'Canva', 'Google Docs / Notion', 'Gemini for ideation'],
    timelineDays: 30,
    recommendedFor: 'Good writers, research enthusiasts, and people who can write punchy, crisp business insights.'
  }
];

export const INITIAL_30_DAY_TASKS: DayTask[] = [
  // Week 1: Foundation & Proof of Work (Days 1 - 7)
  {
    id: 'day-1',
    dayNumber: 1,
    week: 1,
    title: 'Select 1 Single High-Income Skill & Lock Target Niche',
    titleHi: 'सिर्फ 1 हाई-इनकम स्किल चुनें और टारगेट मार्केट तय करें',
    description: 'Do not try 5 different things. Pick ONE from Video Editing, Local GMB + WhatsApp, Landing Pages, or Remote Sales. Decide who you will serve (e.g. Real Estate Brokers, Fitness Coaches, Dentists, or D2C Brands).',
    descriptionHi: '5 अलग-अलग चीजें मत करें। केवल एक स्किल चुनें (उदा. रील्स एडिटिंग, लोकल GMB या सेल्स) और तय करें कि आप किस प्रकार के क्लाइंट्स की मदद करेंगे।',
    category: 'skill',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-2',
    dayNumber: 2,
    week: 1,
    title: 'Speed Skill Crash Course (Learn Core 20% that yields 80% results)',
    titleHi: 'स्किल का स्पीड क्रैश कोर्स (सिर्फ जरूरी टूल्स सीखें)',
    description: 'Spend 6-8 hours binge-learning the exact tool (e.g., CapCut/Premiere for editing, Framer for landing pages, or GMB dashboard). Practice the top 3 core techniques that paying clients care about.',
    descriptionHi: '6-8 घंटे लगाकर टूल सीखें (जैसे CapCut, Canva, या Framer)। फालतू थ्योरी छोड़ें, सिर्फ वही सीखें जो क्लाइंट को दिखता है।',
    category: 'skill',
    estimatedHours: 6,
    completed: false
  },
  {
    id: 'day-3',
    dayNumber: 3,
    week: 1,
    title: 'Build Demo Asset #1 (High-Converting Free Sample / Case Study)',
    titleHi: 'डेमो प्रोजेक्ट #1 तैयार करें (बिना क्लाइंट के पोर्टफोलियो)',
    description: 'Pick a real existing brand or creator in your niche. Redesign their bad reel, write 3 viral hooks, or redesign their slow landing page. This is your first "Proof of Work" (Proof of competence).',
    descriptionHi: 'किसी मौजूदा ब्रांड या क्रिएटर की खराब रील को री-एडिट करें या उनकी वेबसाइट का नया वर्जन बनाएं। यह आपका पहला प्रूफ ऑफ वर्क बनेगा।',
    category: 'portfolio',
    estimatedHours: 5,
    completed: false
  },
  {
    id: 'day-4',
    dayNumber: 4,
    week: 1,
    title: 'Build Demo Asset #2 & #3 (Before vs After Transformation)',
    titleHi: 'डेमो प्रोजेक्ट #2 और #3 बनाएं (Before vs After रिजल्ट)',
    description: 'Complete two more distinct samples. Create a Google Drive folder / Notion page / Behance / Loom video explaining why your version gets 3x better conversions or retention.',
    descriptionHi: 'दो और बेहतरीन डेमो सैंपल तैयार करें और एक गूगल ड्राइव या नोशन लिंक में क्लीन तरीके से सेव करें।',
    category: 'portfolio',
    estimatedHours: 5,
    completed: false
  },
  {
    id: 'day-5',
    dayNumber: 5,
    week: 1,
    title: 'Formulate the "Irresistible No-Brainer Offer" & Pricing Ladder',
    titleHi: 'नो-ब्रेन ऑफर और प्राइसिंग तय करें (क्लाइंट मना न कर सके)',
    description: 'Set your starter package at ₹20,000 - ₹25,000/mo. Add a zero-risk pilot guarantee: "I will do 1 full sample/pilot for free. If you like the result, we start the monthly retainer."',
    descriptionHi: '₹20,000 - ₹25,000 का पैकेज बनाएं। साथ में फ्री पायलट ऑफर रखें: "पहला 1 सैंपल फ्री, पसंद आए तो महीने का कॉन्ट्रैक्ट शुरू करेंगे।"',
    category: 'portfolio',
    estimatedHours: 3,
    completed: false
  },
  {
    id: 'day-6',
    dayNumber: 6,
    week: 1,
    title: 'Scrape / List 100 Highly Targeted Potential Clients',
    titleHi: '100 टारगेट क्लाइंट्स की लिस्ट तैयार करें (Google Maps, Insta, LinkedIn)',
    description: 'Collect business name, owner name, WhatsApp number, Instagram handle, and current weakness into the CRM. E.g. Find 100 dentists in Pune/Bangalore with less than 20 reviews.',
    descriptionHi: 'गूगल मैप्स, इंस्टाग्राम और लिंक्डइन से 100 संभावित क्लाइंट्स के नाम, फोन नंबर और उनकी कमियां CRM शीट में दर्ज करें।',
    category: 'outreach',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-7',
    dayNumber: 7,
    week: 1,
    title: 'Week 1 Review & Profile Polishing',
    titleHi: 'हफ्ते 1 का रिव्यू और सोशल प्रोफाइल प्रोफेशनल बनाना',
    description: 'Put a clear bio on WhatsApp Business, Instagram, and LinkedIn: "I help [Niche] generate [Dream Result] with [Skill]. DM for a free audit." Rest and prepare for Outreach Blitz.',
    descriptionHi: 'अपनी प्रोफाइल पर क्लियर बायो लिखें कि आप क्या रिजल्ट देते हैं। अगले हफ्ते की आउटरीच के लिए तैयार रहें।',
    category: 'portfolio',
    estimatedHours: 3,
    completed: false
  },

  // Week 2: The Outreach Blitz & Free Pilots (Days 8 - 14)
  {
    id: 'day-8',
    dayNumber: 8,
    week: 2,
    title: 'Launch Outreach Blitz: 30 Personalized WhatsApp/DMs Sent',
    titleHi: 'आउटरीच शुरू: 30 पर्सनलाइज्ड मैसेज भेजें (WhatsApp/DM)',
    description: 'Send 30 custom messages using the "Free Value / Audit" hook. Point out 1 specific improvement they can make today and offer a free sample.',
    descriptionHi: '30 लोगों को पर्सनलाइज्ड मैसेज भेजें। उन्हें बताएं कि उनकी प्रोफाइल में क्या सुधारा जा सकता है और 1 फ्री सैंपल ऑफर करें।',
    category: 'outreach',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-9',
    dayNumber: 9,
    week: 2,
    title: 'Daily Outbound: 35 Outreaches + 10 Cold Calls to Local Leads',
    titleHi: '35 मैसेज + 10 डायरेक्ट फोन कॉल्स (लोकल दुकानदारों को)',
    description: 'For local businesses, direct polite calls or shop visits convert 5x faster than DMs. Ask to speak with the owner and offer a free 15-minute Google ranking audit.',
    descriptionHi: 'लोकल दुकानों को कॉल करें या विजिट करें: "सर, हमने आपकी गूगल लिस्टिंग देखी, हम आपके 20+ नए कस्टमर्स ला सकते हैं, 10 मिनट बात हो सकती है?"',
    category: 'outreach',
    estimatedHours: 5,
    completed: false
  },
  {
    id: 'day-10',
    dayNumber: 10,
    week: 2,
    title: 'Handle Initial Replies & Deliver First 2 Free Pilots Fast',
    titleHi: 'आए हुए रिप्लाई को हैंडल करें और पहले 2 फ्री सैंपल तुरंत डिलीवर करें',
    description: 'When a prospect says "Sure, show me", complete their custom sample within 6 hours. Fast turnaround builds instant trust.',
    descriptionHi: 'जिस भी क्लाइंट का रिप्लाई आए, 6 घंटे के अंदर उनका फ्री सैंपल (रील या ऑडिट रिपोर्ट) बनाकर भेजें। स्पीड से भरोसा बढ़ता है।',
    category: 'outreach',
    estimatedHours: 5,
    completed: false
  },
  {
    id: 'day-11',
    dayNumber: 11,
    week: 2,
    title: 'Send 40 Fresh Outreaches + Follow-Up on Unopened Messages',
    titleHi: '40 नए मैसेज भेजें + पुराने मैसेज का फॉलो-अप करें',
    description: '80% of sales happen on the follow-up. Send a gentle reminder: "Hey [Name], just checking if you saw this idea I made for your brand?"',
    descriptionHi: 'पुराने लोगों को 48 घंटे बाद जेंटल फॉलो-अप भेजें। 80% डील्स फॉलो-अप से ही फाइनल होती हैं।',
    category: 'outreach',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-12',
    dayNumber: 12,
    week: 2,
    title: 'Pitch Pilot to Retainer: Book 3 Discovery Calls',
    titleHi: 'फ्री सैंपल को पेड डील में बदलें: 3 डिस्कवरी कॉल्स बुक करें',
    description: 'After sending the pilot, ask: "If you like this quality, let us jump on a quick 10-min Google Meet / phone call to show you how we can do 20 of these every month."',
    descriptionHi: 'सैंपल पसंद आने पर क्लाइंट से 10 मिनट की कॉल बुक करें ताकि उन्हें मंथली ₹20,000-₹25,000 का पैकेज पिच कर सकें।',
    category: 'closing',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-13',
    dayNumber: 13,
    week: 2,
    title: 'Execute 40 Outreaches (Pipeline Total Reaches 200+ Leads)',
    titleHi: '40 नए आउटरीच (टोटल 200+ लीड्स पूरी करें)',
    description: 'Maintain strict volume. Even with a conservative 3% conversion rate, 200 targeted leads yield 6 discovery calls and 2-3 paid clients.',
    descriptionHi: 'आउटरीच में ढिलाई न करें। 200 लोगों तक पहुंचने पर कम से कम 6 कॉल्स और 2-3 पक्के पेड क्लाइंट्स मिलेंगे।',
    category: 'outreach',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-14',
    dayNumber: 14,
    week: 2,
    title: 'Week 2 Review & Negotiation Practice',
    titleHi: 'हफ्ते 2 का रिव्यू और नेगोशिएशन प्रैक्टिस',
    description: 'Use the AI Objection Coach tab to practice answering "Price kam karo" and "Advance payment nahi milega" before your Monday sales calls.',
    descriptionHi: 'AI ऑब्जेक्शन कोच के साथ सेल्स कॉल की रिहर्सल करें ताकि कॉल पर पूरा कॉन्फिडेंस रहे।',
    category: 'closing',
    estimatedHours: 3,
    completed: false
  },

  // Week 3: Closing Calls & First ₹50,000 (Days 15 - 21)
  {
    id: 'day-15',
    dayNumber: 15,
    week: 3,
    title: 'Conduct Discovery Call #1 & #2 (The 4-Question Framework)',
    titleHi: 'पहली 2 सेल्स कॉल्स करें (4 जरूरी सवाल पूछें)',
    description: 'Ask: 1. Current revenue goal? 2. Biggest bottleneck? 3. What have you tried so far? 4. If we solve this for ₹25k/mo, can we start this week?',
    descriptionHi: 'क्लाइंट से उनकी समस्या समझें और उन्हें बताएं कि कैसे आपकी सर्विस से उनके पैसे वापस कई गुना होकर आएंगे।',
    category: 'closing',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-16',
    dayNumber: 16,
    week: 3,
    title: 'Close Client #1 (Collect 50% Advance: ₹12,500 - ₹25,000)',
    titleHi: 'पहला क्लाइंट क्लोज करें (50% एडवांस पेमेंट प्राप्त करें)',
    description: 'Send professional invoice and contract agreement. First milestone reached! Deliver immediate onboarding form.',
    descriptionHi: 'पहला क्लाइंट क्लोज करके 50% एडवांस लें। प्रोफेशनल इनवॉइस जनरेट करके भेजें।',
    category: 'closing',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-17',
    dayNumber: 17,
    week: 3,
    title: 'Continue Daily 30 Outreaches (Never Stop Pipeline While Closing)',
    titleHi: '30 नए मैसेज जारी रखें (पाइपलाइन कभी खाली न होने दें)',
    description: 'Common mistake: stopping outreach after 1 client. Keep momentum to ensure hitting ₹1,00,000 this month.',
    descriptionHi: '1 क्लाइंट मिलने के बाद रुकें नहीं, रोजाना 30 नए लोगों को मैसेज भेजते रहें ताकि 1 लाख का लक्ष्य पूरा हो।',
    category: 'outreach',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-18',
    dayNumber: 18,
    week: 3,
    title: 'Conduct 3 Pitches & Close Client #2 (Total Revenue: ₹45,000+)',
    titleHi: 'दूसरा क्लाइंट क्लोज करें (कुल रेवेन्यू ₹45,000+)',
    description: 'Use the confidence from Client #1. Anchor the price at ₹25,000/month. Offer a 10% discount only if paid upfront in full.',
    descriptionHi: 'दूसरे क्लाइंट को ₹25,000 पर क्लोज करें। कुल कमाई ₹45,000-₹50,000 तक पहुंच जाएगी।',
    category: 'closing',
    estimatedHours: 5,
    completed: false
  },
  {
    id: 'day-19',
    dayNumber: 19,
    week: 3,
    title: 'Setup Workflow & Deliver Batch 1 for Existing Clients',
    titleHi: 'मौजूदा क्लाइंट्स के लिए पहला बैच डिलीवर करें',
    description: 'Deliver the first week of deliverables ahead of schedule. Delighting clients early guarantees they pay month after month.',
    descriptionHi: 'क्लाइंट को समय से पहले शानदार काम डिलीवर करें ताकि वे खुश होकर अगले महीने भी कॉन्ट्रैक्ट जारी रखें।',
    category: 'delivery',
    estimatedHours: 6,
    completed: false
  },
  {
    id: 'day-20',
    dayNumber: 20,
    week: 3,
    title: 'Outreach to Warm Prospects & Send Downsell Offers',
    titleHi: 'पेंडिंग लीड्स को डाउनसेल ऑफर भेजें (₹12,000-₹15,000)',
    description: 'For leads who said "budget is tight", offer a starter package at ₹12,500/mo (e.g. 10 reels instead of 20). Close 1-2 downsell deals.',
    descriptionHi: 'जिन लोगों ने बजट कम बताया था, उन्हें छोटा पैकेज (₹12,500) ऑफर करके क्लोज करें।',
    category: 'closing',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-21',
    dayNumber: 21,
    week: 3,
    title: 'Week 3 Review: Milestone Check (Target: ₹50,000+ Closed)',
    titleHi: 'हफ्ते 3 का रिव्यू: ₹50,000+ का माइलस्टोन चेक',
    description: 'Evaluate remaining gap to ₹1,00,000. Plan the final 9 days sprint with targeted outreach to closed clients’ competitors.',
    descriptionHi: 'चेक करें कि 1 लाख तक पहुंचने में कितना गैप है और आखिरी 9 दिनों का एक्शन प्लान बनाएं।',
    category: 'closing',
    estimatedHours: 3,
    completed: false
  },

  // Week 4: Hitting the ₹1,00,000 Mark & Long-Term Retainers (Days 22 - 30)
  {
    id: 'day-22',
    dayNumber: 22,
    week: 4,
    title: 'Close Client #3 (Total Revenue Reaches ₹75,000)',
    titleHi: 'तीसरा क्लाइंट क्लोज करें (कुल कमाई ₹75,000)',
    description: 'Pitch with proof from your first 2 clients. "We just helped [Client A] achieve X, we can do the exact same for you."',
    descriptionHi: 'पहले 2 क्लाइंट्स के काम का रिफरेंस देकर तीसरे क्लाइंट को आसानी से ₹25,000 पर साइन करें।',
    category: 'closing',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-23',
    dayNumber: 23,
    week: 4,
    title: 'Ask Happy Clients for 2 Direct Warm Referrals',
    titleHi: 'मौजूदा खुश क्लाइंट्स से 2 डायरेक्ट रेफरल मांगें',
    description: 'Say: "Do you know 2 other founders/friends in your industry who need this? If they join, I will give you a ₹5,000 credit on next month’s bill."',
    descriptionHi: 'क्लाइंट से कहें कि अगर वे अपने किसी दोस्त या बिजनेस पार्टनर को रेफर करेंगे तो उन्हें अगले महीने ₹5,000 का डिस्काउंट मिलेगा।',
    category: 'outreach',
    estimatedHours: 3,
    completed: false
  },
  {
    id: 'day-24',
    dayNumber: 24,
    week: 4,
    title: 'Close Client #4 / Referral Deal (Hitting ₹1,00,000 Goal!)',
    titleHi: 'चौथा क्लाइंट क्लोज करें (₹1,00,000 का लक्ष्य पूरा!)',
    description: '4 clients @ ₹25,000 = ₹1,00,000 achieved in month 1! Collect final invoices and celebrate the milestone.',
    descriptionHi: '4 क्लाइंट्स × ₹25,000 = ₹1,00,000 का ऐतिहासिक माइलस्टोन हासिल हुआ! इनवॉइस कलेक्ट करें।',
    category: 'closing',
    estimatedHours: 5,
    completed: false
  },
  {
    id: 'day-25',
    dayNumber: 25,
    week: 4,
    title: 'Streamline Delivery with AI Templates & Systems',
    titleHi: 'AI टूल्स से काम को ऑटोमेट और तेज करें',
    description: 'Use Gemini and templates to cut production time from 6 hours to 2 hours per client, freeing up time to manage all 4 clients effortlessly.',
    descriptionHi: 'AI और प्री-मेड टेम्पलेट्स का इस्तेमाल करके हर क्लाइंट का काम 2 घंटे में खत्म करें ताकि बर्डन न रहे।',
    category: 'delivery',
    estimatedHours: 5,
    completed: false
  },
  {
    id: 'day-26',
    dayNumber: 26,
    week: 4,
    title: 'Deliver Client Reporting & Analytics Dashboard',
    titleHi: 'क्लाइंट को पहले महीने की रिपोर्ट और ग्रोथ दिखाएं',
    description: 'Show them how many views, inquiries, leads, or reviews were generated. Numbers make clients stay forever.',
    descriptionHi: 'क्लाइंट को एक सुंदर 1-पेज रिपोर्ट भेजें कि आपके काम से उन्हें कितने व्यूज, इंक्वायरी या कॉल्स मिले।',
    category: 'delivery',
    estimatedHours: 4,
    completed: false
  },
  {
    id: 'day-27',
    dayNumber: 27,
    week: 4,
    title: 'Lock In Month 2 Retainer Renewals (Advance Booking)',
    titleHi: 'अगले महीने (Month 2) के लिए एडवांस रिन्यूअल पक्का करें',
    description: 'Ensure next month’s ₹1,00,000 is guaranteed without having to start from zero again.',
    descriptionHi: 'क्लाइंट्स से अगले महीने का शेड्यूल और एडवांस लॉक करें ताकि अगले महीने की ₹1 लाख की इनकम फिक्स रहे।',
    category: 'closing',
    estimatedHours: 3,
    completed: false
  },
  {
    id: 'day-28',
    dayNumber: 28,
    week: 4,
    title: 'Gather Video Testimonials & Case Study Documents',
    titleHi: 'क्लाइंट से वीडियो टेस्टिमोनियल और रिव्यू लें',
    description: 'Ask for a 30-second phone video testimonial from your happiest client. This makes getting ₹50k/month clients in Month 2 effortless.',
    descriptionHi: 'क्लाइंट से 30 सेकंड का वीडियो रिव्यू लें। यह आगे चलकर आपको और बड़े क्लाइंट्स दिलाने में मदद करेगा।',
    category: 'portfolio',
    estimatedHours: 3,
    completed: false
  },
  {
    id: 'day-29',
    dayNumber: 29,
    week: 4,
    title: 'Plan the Scale to ₹2,00,000 - ₹3,00,000 (Hiring First Editor / Junior)',
    titleHi: '2 लाख से 3 लाख पर जाने की प्लानिंग (पहला हेल्पर रखना)',
    description: 'Learn how to outsource raw cutting to a junior for ₹5k while charging clients ₹25k, becoming a true agency founder.',
    descriptionHi: 'सीखें कि कैसे थोड़ा काम किसी जूनियर को ₹5k देकर खुद हाई-लेवल क्लाइंट्स और सेल्स संभाल सकते हैं।',
    category: 'delivery',
    estimatedHours: 3,
    completed: false
  },
  {
    id: 'day-30',
    dayNumber: 30,
    week: 4,
    title: 'Final Month 1 Financial Audit & Milestone Celebration',
    titleHi: 'महीने का पूरा हिसाब-किताब और माइलस्टोन सेलिब्रेशन',
    description: 'Review total revenue collected, expenses (usually <₹2,000 for tools), and set the next 90-day targets. You are now in the top 5% earners in India!',
    descriptionHi: 'कुल प्रॉफिट का हिसाब करें, अपने पैरेंट्स या खुद के साथ सेलिब्रेट करें और अगले 90 दिनों का बड़ा विजन बनाएं!',
    category: 'closing',
    estimatedHours: 3,
    completed: false
  }
];

export const PITCH_TEMPLATES: PitchTemplate[] = [
  {
    id: 'free-pilot-reel',
    title: 'The "1 Free Sample Reel" Hook (For Creators & Coaches)',
    niche: 'Content Creators, Doctors, Coaches, Real Estate',
    channel: 'Instagram DM / WhatsApp',
    hook: 'I made a sample high-retention reel for your profile for free',
    bodyHinglish: `Hi [Name] sir! 👋 

Maine aapka latest video dekha on [Topic Name] — content bahut solid tha!

Lekin maine notice kiya ki starting ke 3 seconds mein hook thoda slow tha aur dynamic captions missing the, jiski wajah se retention drop ho rahi hogi.

Maine aapke us video ko re-edit karke ek 45-second high-retention reel banayi hai with viral sound effects & kinetic captions. 

Yahan dekhiye link: [Google Drive Link] 🎥

Yeh 100% free hai aapke liye, aap direct post kar sakte hain. Agar aapko quality pasand aaye aur aap chahein ki hum har mahine aise 20 reels banayein taaki aapka time bache, toh bataiye hum ek short call kar sakte hain!`,
    bodyHindi: `नमस्ते [Name] सर! 👋

मैंने [Topic] पर आपका वीडियो देखा — जानकारी बहुत अच्छी थी!

मैंने आपके वीडियो को नए डायनामिक फॉर्मेट और वायरल हुक के साथ री-एडिट किया है: [लिंक डालें]।

यह आपके लिए बिल्कुल फ्री है। अगर आपको काम पसंद आए और आप चाहें कि हम हर महीने ऐसे 20 रील्स तैयार करें, तो मुझे बताएं।`,
    bodyEnglish: `Hi [Name]! 👋

I loved your recent video on [Topic]. The insights were pure gold!

I noticed the retention could easily be 3x higher with faster-paced B-roll and kinetic subtitles. So I went ahead and edited a high-retention 45-second sample for you.

Check it out here: [Google Drive Link] 🎥

It is 100% free for you to post. If you like the style and want 20 of these every month so you can focus only on recording, let me know and we can hop on a quick 10-min chat!`,
    tips: 'Never send a generic message. Always attach the actual customized sample link. Reply rate jumps from 2% to 45%.'
  },
  {
    id: 'local-gmb-audit',
    title: 'The "Lost Customers on Google Maps" Audit (For Local Shops & Clinics)',
    niche: 'Dentists, Gyms, Salons, Car Detailers, Restaurants',
    channel: 'WhatsApp / In-Person / Cold Call',
    hook: 'Your competitor is getting 30+ calls daily from Google Maps while you are losing them',
    bodyHinglish: `Namaste [Owner Name] ji! 🙏

Mera naam [Your Name] hai. Maine abhi Google par search kiya: "[Top Service in City Name]" (jaise Best Dental Clinic in Pune).

Aapka business #8 position par aa raha hai aur aapke pass sirf [Number] reviews hain, jabki aapka competitor [Competitor Name] top #1 par hai aur unke pass 200+ reviews hain. Iski wajah se roz ke 15-20 direct customers unke pass ja rahe hain.

Hum aapke clinic ko 30 dino me Top 3 me rank kara sakte hain aur daily reviews laane ke liye smart WhatsApp QR system install kar sakte hain.

Kya kal 10 minute me aapse clinic par milkar ya call par iska free demo dikha sakta hu?`,
    bodyHindi: `नमस्ते [Owner Name] जी! 🙏

मैंने गूगल पर सर्च किया "[Service in City]"। आपकी दुकान/क्लिनिक अभी 8वें नंबर पर दिख रही है, जबकि [Competitor Name] पहले नंबर पर है और उन्हें रोज 20+ ग्राहक मिल रहे हैं।

हम आपकी प्रोफाइल को 30 दिनों में टॉप 3 में ला सकते हैं। क्या कल 10 मिनट में आपको इसका फ्री डेमो दिखा सकता हूँ?`,
    bodyEnglish: `Hi [Owner Name]! 🙏

I was searching for "[Service in City]" on Google Maps and noticed your listing is currently ranking on position #8 with only [Number] reviews. Meanwhile, [Competitor Name] is sitting at #1 and taking roughly 15-20 customer calls every day.

We help local businesses rank in the top 3 on Google Maps within 30 days and automate 5-star customer reviews.

Would you be open to a quick 10-minute audit call tomorrow to see how we can drive 30+ new walk-ins to your store?`,
    tips: 'Mention their actual competitor name and their current ranking. Local business owners hate losing to competitors.'
  },
  {
    id: 'b2b-leadgen-closer',
    title: 'The "Pay-On-Results / Zero-Risk" Lead Gen Offer (For Agencies & B2B)',
    niche: 'Web Agencies, SaaS Founders, High-Ticket Consultants',
    channel: 'LinkedIn / Cold Email',
    hook: 'We will book 10 qualified sales calls on your calendar this month',
    bodyHinglish: `Hey [Founder Name],

Saw you guys are scaling [Company Name]’s services for [Target Market]. 

Quick question: If I could book 8 to 12 qualified discovery calls with founders in [Target Geography] directly onto your calendar in the next 30 days, would you be open to taking on new clients?

You only pay after the meetings take place. Zero upfront risk.

Open to seeing the 2-minute breakdown of how our outbound pipeline works?`,
    bodyHindi: `नमस्ते [Founder Name],

क्या आप अगले 30 दिनों में 8-12 क्वालिफाइड क्लाइंट मीटिंग्स अपने कैलेंडर पर चाहते हैं?

आपको केवल मीटिंग्स पूरी होने पर ही भुगतान करना है। कोई एडवांस रिस्क नहीं। क्या आप इसका 2 मिनट का प्रोसेस देखना चाहेंगे?`,
    bodyEnglish: `Hey [Founder Name],

Noticed you are leading [Company Name] and helping [Target Market] scale.

Quick question: If we guaranteed 8 to 12 qualified sales meetings on your calendar with decision-makers over the next 30 days, would you have the capacity to take them?

You only pay based on qualified calls completed. Zero upfront retainer risk.

Worth a quick 5-min chat to share the system?`,
    tips: 'High-ticket founders care about qualified pipeline. Giving performance-based risk reversal guarantees open doors.'
  }
];

export const OBJECTION_SCENARIOS: ObjectionScenario[] = [
  {
    id: 'price-too-high',
    title: 'Aapka rate bahut mehenga hai (Price is too high)',
    titleHi: 'आपका रेट बहुत ज्यादा है / कोई सस्ता बताओ',
    clientDialogue: '₹25,000 per month is too expensive for us. We have freelancers offering to do this for ₹5,000.',
    clientDialogueHi: '₹25,000 महीना बहुत ज्यादा है। हमें तो लोग ₹5,000 में भी करने को तैयार हैं।',
    realIntent: 'Client compares you to low-quality Fiverr/Upwork gig workers because they do not see the ROI (Return on Investment) yet.',
    realIntentHi: 'क्लाइंट को लगता है कि आप भी बाकी सस्ते एडिटर्स जैसे हैं और उन्हें नहीं पता कि आपकी सर्विस से कितना रेवेन्यू आएगा।',
    recommendedScript: `I completely understand sir. You can definitely find people doing raw video cuts for ₹5,000. 

The difference is: a ₹5,000 editor gives you random videos that get 200 views and 0 leads. 

What we deliver is not just editing — we research viral hooks, retain viewers for 40+ seconds, and add call-to-actions that drive real paying customers. If this brings even 2 new paying clients to your business this month (worth ₹50,000+), the service pays for itself twice over.

How about we start with a 14-day test pilot for ₹12,500 so you can see the lead flow yourself before committing full month?`,
    recommendedScriptHi: `बिल्कुल सर, आपकी बात सही है। ₹5,000 में बेसिक कटिंग करने वाले मिल जाते हैं। 

लेकिन अंतर यह है कि ₹5,000 वाला सिर्फ वीडियो काटता है जिससे व्यूज नहीं आते। हम वायरल हुक और कॉल-टू-एक्शन डिजाइन करते हैं जिससे आपके पास नए कस्टमर्स आएं। अगर इससे आपके पास सिर्फ 2 नए ग्राहक भी आते हैं, तो आपके पूरे पैसे पहले ही महीने में वसूल हो जाएंगे।

क्यों न हम 14 दिनों के टेस्ट ट्रायल से शुरुआत करें?`,
    downsellOption: 'Offer a smaller starter package (e.g. 10 videos instead of 20 for ₹14,000) instead of reducing your hourly value.'
  },
  {
    id: 'no-advance-payment',
    title: 'Pehle pura kaam karke do, paise baad me denge (No Advance)',
    titleHi: 'पहले पूरा काम खत्म करो, पैसे बाद में देंगे',
    clientDialogue: 'We don’t pay advance to new people. First deliver all work for 1 month, then our accounts team will release payment.',
    clientDialogueHi: 'हम नए लोगों को एडवांस नहीं देते। पहले 1 महीने का पूरा काम दो, फिर पेमेंट करेंगे।',
    realIntent: 'Fear of being scammed by unreliable freelancers who take money and disappear.',
    realIntentHi: 'क्लाइंट को डर है कि कहीं आप पैसे लेकर काम अधूरा न छोड़ दें।',
    recommendedScript: `I completely respect your company policy sir, and I know many freelancers have burnt clients before.

To make it 100% fair and risk-free for both of us: 
Instead of full month advance, we can split this into 2 simple milestones. 

We take 50% (₹12,500) to block our production slots and start script research. I will deliver the first batch of 5 completed assets in 48 hours. Once you review and approve batch 1, you can pay the remaining milestone. 

I will also give you an official GST invoice and contract. Does that sound fair?`,
    recommendedScriptHi: `मैं आपकी बात पूरी तरह समझता हूँ सर। 

हम दोनों की सुरक्षा के लिए, हम इसे 2 आसान भागों में बाँट लेते हैं: 50% से शुरुआत करेंगे और पहले 5 वीडियो हम 48 घंटे में डिलीवर करेंगे। जब आप काम से पूरी तरह संतुष्ट हों, तब बाकी का पेमेंट करेंगे। मैं आपको ऑफिशियल इनवॉइस भी दूंगा।`,
    downsellOption: 'Offer 33% / 33% / 34% 3-stage milestone delivery with instant deliverables.'
  },
  {
    id: 'not-needed-now',
    title: 'Hume abhi zaroorat nahi hai (We don’t need this right now)',
    titleHi: 'हमें अभी जरूरत नहीं है / बाद में देखेंगे',
    clientDialogue: 'We are already getting enough business through word of mouth. We don’t need social media marketing right now.',
    clientDialogueHi: 'हमारा काम वैसे ही चल रहा है, हमें अभी मार्केटिंग की जरूरत नहीं है।',
    realIntent: 'They do not feel immediate urgency or fear of missing out.',
    realIntentHi: 'उन्हें अभी कोई जल्दी नहीं लग रही है और वे अपने कंफर्ट जोन में हैं।',
    recommendedScript: `That is great sir! Word of mouth means your service quality is already top tier.

The only issue is that word-of-mouth is unpredictable. While your competitors are aggressively capturing everyone searching on Instagram and Google Maps in [City Name], they are building a moat. 

We are not asking for a huge commitment. Let us run a 1-week pilot where we capture just the high-intent people who are actively searching for your service right now. If it brings you 5 high-value inquiries, you win. If not, you lose nothing. Can we start this Tuesday?`,
    recommendedScriptHi: `यह तो बहुत अच्छी बात है सर कि आपका काम अच्छा चल रहा है। 

लेकिन सोशल मीडिया पर आपके कॉम्पिटिटर्स तेजी से नए ग्राहकों को अपनी तरफ खींच रहे हैं। हम सिर्फ 1 हफ्ते का छोटा सा ट्रायल रन करते हैं। अगर आपके पास 5 नए क्लाइंट्स आते हैं तो फायदा आपका ही है। क्या हम मंगलवार से शुरू करें?`,
    downsellOption: 'Send a free competitor analysis report showing how much market share they are currently missing.'
  }
];

export const SCAM_WARNINGS = [
  {
    title: 'Color Prediction & Telegram Signal Trading',
    titleHi: 'कलर प्रेडिक्शन और टेलीग्राम ट्रेडिंग सिग्नल फ्रॉड',
    reality: '100% mathematically rigged to let you win ₹500 initially and then wipe out all your deposits. Not a business.',
    realityHi: 'शुरुआत में ₹500 का लालच देकर बाद में सारा पैसा डूबा देते हैं। यह कोई बिजनेस या कमाई का साधन नहीं है।'
  },
  {
    title: 'Captcha Typing & Form Filling Data Entry',
    titleHi: 'कैप्चा टाइपिंग और डाटा एंट्री रजिस्ट्रेशन फीस फ्रॉड',
    reality: 'They charge you ₹2,000-₹5,000 as "Software ID / Security deposit" and never pay out, claiming typing errors.',
    realityHi: 'आईडी चार्ज या सिक्योरिटी फीस मांगते हैं और काम पूरा होने पर गलतियां बताकर पैसे नहीं देते।'
  },
  {
    title: 'MLM / Multi-Level Referral Apps',
    titleHi: 'एमएलएम (MLM) और मेंबर जोड़ने वाली स्कीम्स',
    reality: 'You waste 6 months chasing friends & relatives to buy useless packages for ₹200 commissions while the founder makes millions.',
    realityHi: 'दोस्तों और रिश्तेदारों को जोड़ने में समय बर्बाद होता है और कोई असली स्किल नहीं सीखी जाती।'
  },
  {
    title: 'The Real Truth: How Real Money is Made in 30 Days',
    titleHi: 'असली सच्चाई: 30 दिनों में ₹1,00,000 कैसे बनता है?',
    reality: 'Provide a real skill that makes or saves money for a business. 4 businesses paying ₹25,000/mo = ₹1,00,000/mo. Zero luck, pure math and outreach.',
    realityHi: 'किसी बिजनेस को नए ग्राहक लाकर दें या उनका समय बचाएं। 4 बिजनेस × ₹25,000/महीना = ₹1,00,000/महीना। कोई किस्मत नहीं, सिर्फ पक्की स्किल और आउटरीच।'
  }
];
