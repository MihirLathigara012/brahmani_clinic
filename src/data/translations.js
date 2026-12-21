import skinImg from '../assets/clinic/service-skin.jpg'
import laserImg from '../assets/clinic/service-laser.jpg'
import hairImg from '../assets/clinic/service-hair.jpg'
import womensImg from '../assets/clinic/service-womens.jpg'
import generalImg from '../assets/clinic/service-general.jpg'
import childImg from '../assets/clinic/service-child.jpg'

export const LANGUAGES = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'gu', label: 'ગુજરાતી', shortLabel: 'ગુ' },
  { code: 'hi', label: 'हिन्दी', shortLabel: 'हि' },
]

export const SERVICE_MEDIA = {
  skin: skinImg,
  laser: laserImg,
  hair: hairImg,
  womens: womensImg,
  general: generalImg,
  child: childImg,
}

export const TRANSLATIONS = {
  en: {
    clinicName: 'Brahmani Clinic & Skin Care',
    nav: {
      home: 'Home',
      services: 'Services',
      appointment: 'Appointment',
      about: 'About & Contact',
      bookCta: 'Book Appointment',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    hero: {
      locationTag: 'Katargam, Surat',
      headline: 'Your Health, Skin & Beauty Deserve the Best Care.',
      subtitle:
        'Welcome to Brahmani Clinic & Skin Care, where compassionate healthcare meets personalized skin and hair care solutions.',
      primaryCta: 'Book Appointment',
      whatsappCta: 'WhatsApp Us',
      imageAlt: 'Calm reception area at Brahmani Clinic & Skin Care',
      highlightExp: '10 Years Clinical Experience',
      highlightHours: 'Morning & Evening Clinic Hours',
    },
    intro: {
      heading: 'Welcome to Brahmani Clinic & Skin Care',
      p1: "Your trusted destination for skin care, hair care, women's healthcare and general healthcare in Katargam, Surat.",
      p2: 'We believe in providing patient-focused care with trust, compassion and dedication to your health and well-being.',
      pillSkin: 'Skin & Hair Care',
      pillWomen: "Women's & Child Care",
      pillGeneral: 'General Healthcare',
    },
    doctor: {
      heading: 'Meet Our Doctor',
      name: 'Dr. Jayshree P. Kakadiya',
      qualifications: 'B.H.M.S., C.G.O.',
      experience: '10 Years of Clinical Experience',
      bio: 'Dedicated to providing compassionate and patient-focused healthcare.',
      imageAlt: 'Dr. Jayshree P. Kakadiya, B.H.M.S., C.G.O.',
      bookWithDoctor: 'Book an appointment',
      aboutLink: 'Clinic & contact details',
    },
    services: {
      heading: 'Our Featured Services',
      viewAll: 'Explore all services',
      items: [
        {
          id: 'skin',
          title: 'Skin Care',
          description: 'Acne, eczema, skin conditions and chemical peeling.',
          details:
            'Focused diagnosis and gentle, skin-type appropriate treatment plans for persistent acne, eczema, pigmentation, and medically supervised chemical peels.',
        },
        {
          id: 'laser',
          title: 'Laser Hair Removal',
          description: 'Underarm, upper lip and facial laser hair removal.',
          details:
            'Safe, targeted hair reduction sessions tailored for underarms, upper lip, and delicate facial areas with calm pre- and post-care guidance.',
        },
        {
          id: 'hair',
          title: 'Hair Care',
          description: 'Hair fall and dandruff treatment.',
          details:
            'Root-cause evaluation of hair thinning, seasonal or stress-related shedding, and scalp dandruff with practical maintenance routines.',
        },
        {
          id: 'womens',
          title: "Women's Healthcare",
          description:
            "Women's health, menstrual concerns and pregnancy checkups.",
          details:
            'Confidential, attentive care covering cycle irregularities, hormonal balance, routine antenatal checkups, and everyday women’s wellness.',
        },
        {
          id: 'general',
          title: 'General Healthcare',
          description:
            'Fever, abdominal pain, joint pain and general health concerns.',
          details:
            'Primary family consultations for seasonal fever, digestive discomfort, joint aches, and day-to-day acute or recurring health complaints.',
        },
        {
          id: 'child',
          title: 'Child Healthcare',
          description:
            'Pediatric care, childhood illnesses and vaccinations.',
          details:
            'Gentle pediatric visits for common childhood fevers, infections, nutritional guidance, and routine immunization check-ins.',
        },
      ],
    },
    values: {
      heading: 'Why Choose Brahmani Clinic?',
      items: [
        {
          id: 'trust',
          title: 'Trust',
          description: 'Building confidence through patient-focused care.',
        },
        {
          id: 'service',
          title: 'Service',
          description: 'Committed to serving patients with dedication.',
        },
        {
          id: 'compassion',
          title: 'Compassion',
          description: 'Understanding and caring for every patient.',
        },
        {
          id: 'health',
          title: 'Health',
          description: 'Making health and well-being a priority.',
        },
      ],
    },
    hours: {
      heading: 'Clinic Opening Hours',
      morningLabel: 'Morning',
      morningTime: '10:00 AM – 1:00 PM',
      eveningLabel: 'Evening',
      eveningTime: '5:00 PM – 8:00 PM',
      note: 'Operating days are yet to be confirmed.',
      callClinic: 'Call 9033212158',
    },
    cta: {
      heading: 'Your Health Matters to Us.',
      description:
        'Take the first step towards better health and care. Contact Brahmani Clinic & Skin Care to enquire about an appointment.',
      primaryButton: 'Book Your Appointment Today',
      whatsappNote:
        'Connect with our clinic through WhatsApp for appointment enquiries.',
      whatsappButton: 'WhatsApp Us',
      visitTitle: 'Clinic Location',
      contactTitle: 'Phone & WhatsApp',
    },
    footer: {
      addressLabel: 'Address',
      address: '4, Gita Complex, Singanpor, Katargam, Surat, Gujarat, India.',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      quickLinksLabel: 'Quick Links',
      copyright: 'Brahmani Clinic & Skin Care. All rights reserved.',
    },
    servicesPage: {
      title: 'Services at Brahmani Clinic & Skin Care',
      subtitle:
        'Calm, patient-centered medical, skin, hair, and family healthcare under Dr. Jayshree P. Kakadiya in Katargam, Surat.',
      enquireButton: 'Enquire about this service',
    },
    appointmentPage: {
      title: 'Book an Appointment',
      subtitle:
        'Send your preferred visit window on WhatsApp or call the clinic desk directly.',
      nameLabel: 'Patient name',
      namePlaceholder: 'Enter full name',
      phoneLabel: 'Phone number',
      phonePlaceholder: '10-digit mobile number',
      serviceLabel: 'Concern or service',
      slotLabel: 'Preferred clinic session',
      morningOption: 'Morning (10:00 AM – 1:00 PM)',
      eveningOption: 'Evening (5:00 PM – 8:00 PM)',
      notesLabel: 'Brief note (optional)',
      notesPlaceholder: 'Any symptoms or question you want to share',
      submitButton: 'Send WhatsApp Enquiry',
      sentConfirmation:
        'Your WhatsApp message is ready. If WhatsApp did not open automatically, use the direct link below or call 9033212158.',
      directCallLabel: 'Prefer calling directly?',
      directCallAction: 'Call 9033212158',
      validationError: 'Please enter your name and a valid phone number.',
    },
    aboutPage: {
      title: 'About & Contact',
      subtitle:
        'Personal, unhurried care in Singanpor, Katargam — serving Surat families with trust and compassion.',
      visitHeading: 'Visit the Clinic',
      directionsLink: 'Open in Google Maps',
    },
  },
  gu: {
    clinicName: 'બ્રાહ્મણી ક્લિનિક એન્ડ સ્કિન કેર',
    nav: {
      home: 'હોમ',
      services: 'સેવાઓ',
      appointment: 'એપોઇન્ટમેન્ટ',
      about: 'અમારા વિશે અને સંપર્ક',
      bookCta: 'એપોઇન્ટમેન્ટ બુક કરો',
      menuOpen: 'મેનુ ખોલો',
      menuClose: 'મેનુ બંધ કરો',
    },
    hero: {
      locationTag: 'કતારગામ, સુરત',
      headline: 'તમારું સ્વાસ્થ્ય, ત્વચા અને સૌંદર્ય શ્રેષ્ઠ સંભાળને પાત્ર છે.',
      subtitle:
        'બ્રાહ્મણી ક્લિનિક એન્ડ સ્કિન કેરમાં આપનું સ્વાગત છે, જ્યાં કરુણાપૂર્ણ આરોગ્યસેવા અને વ્યક્તિગત ત્વચા તથા વાળની સંભાળ એક સાથે મળે છે.',
      primaryCta: 'એપોઇન્ટમેન્ટ બુક કરો',
      whatsappCta: 'WhatsApp કરો',
      imageAlt: 'બ્રાહ્મણી ક્લિનિક એન્ડ સ્કિન કેરનું શાંત રિસેપ્શન',
      highlightExp: '૧૦ વર્ષનો ક્લિનિકલ અનુભવ',
      highlightHours: 'સવાર અને સાંજ ક્લિનિક સમય',
    },
    intro: {
      heading: 'બ્રાહ્મણી ક્લિનિક એન્ડ સ્કિન કેરમાં આપનું સ્વાગત છે',
      p1: 'કતારગામ, સુરતમાં ત્વચાની સંભાળ, વાળની સંભાળ, મહિલા આરોગ્યસેવા અને સામાન્ય આરોગ્યસેવા માટેનું તમારું વિશ્વસનીય સ્થળ.',
      p2: 'અમે વિશ્વાસ, કરુણા અને સમર્પણ સાથે દર્દી-કેન્દ્રિત આરોગ્યસેવા આપવામાં માનીએ છીએ.',
      pillSkin: 'ત્વચા અને વાળ સંભાળ',
      pillWomen: 'મહિલા અને બાળ સંભાળ',
      pillGeneral: 'સામાન્ય આરોગ્યસેવા',
    },
    doctor: {
      heading: 'અમારા ડોક્ટરને મળો',
      name: 'ડૉ. જયશ્રી પી. કાકડિયા',
      qualifications: 'B.H.M.S., C.G.O.',
      experience: '૧૦ વર્ષનો ક્લિનિકલ અનુભવ',
      bio: 'કરુણાપૂર્ણ અને દર્દી-કેન્દ્રિત આરોગ્યસેવા પૂરી પાડવા માટે સમર્પિત.',
      imageAlt: 'ડૉ. જયશ્રી પી. કાકડિયા, B.H.M.S., C.G.O.',
      bookWithDoctor: 'એપોઇન્ટમેન્ટ બુક કરો',
      aboutLink: 'ક્લિનિક અને સંપર્ક માહિતી',
    },
    services: {
      heading: 'અમારી મુખ્ય સેવાઓ',
      viewAll: 'બધી સેવાઓ જુઓ',
      items: [
        {
          id: 'skin',
          title: 'સ્કિન કેર (ત્વચા સંભાળ)',
          description: 'ખીલ, એક્ઝિમા, ત્વચાની સમસ્યાઓ અને કેમિકલ પીલિંગ.',
          details:
            'ખીલ, એક્ઝિમા, ડાઘ અને તબીબી દેખરેખ હેઠળ કેમિકલ પીલિંગ માટે સુરક્ષિત અને યોગ્ય સારવાર.',
        },
        {
          id: 'laser',
          title: 'લેસર હેર રિમૂવલ',
          description: 'અંડરઆર્મ, અપર લિપ અને ચહેરાના વાળ માટે લેસર સારવાર.',
          details:
            'અંડરઆર્મ, અપર લિપ અને ચહેરાના નાજુક ભાગો માટે સુરક્ષિત અને આરામદાયક લેસર હેર રિડક્શન.',
        },
        {
          id: 'hair',
          title: 'હેર કેર (વાળની સંભાળ)',
          description: 'વાળ ખરવા અને ખોડાની સારવાર.',
          details:
            'વાળ ખરવા, પાતળા થવા અને ખોડાના મૂળ કારણની તપાસ સાથે અસરકારક સારવાર અને કાળજી.',
        },
        {
          id: 'womens',
          title: 'મહિલા આરોગ્યસેવા',
          description:
            'મહિલાઓનું સ્વાસ્થ્ય, માસિક સંબંધિત સમસ્યાઓ અને ગર્ભાવસ્થા તપાસ.',
          details:
            'માસિક અનિયમિતતા, હોર્મોનલ સંતુલન અને ગર્ભાવસ્થાની નિયમિત તપાસ માટે વિશ્વસનીય સંભાળ.',
        },
        {
          id: 'general',
          title: 'સામાન્ય આરોગ્યસેવા',
          description:
            'તાવ, પેટમાં દુખાવો, સાંધાનો દુખાવો અને સામાન્ય આરોગ્ય સમસ્યાઓ.',
          details:
            'મોસમી તાવ, પાચન સમસ્યા, સાંધાના દુખાવા અને રોજિંદા આરોગ્ય પ્રશ્નો માટે પ્રાથમિક સારવાર.',
        },
        {
          id: 'child',
          title: 'બાળ આરોગ્યસેવા',
          description: 'બાળરોગ સંભાળ, બાળપણના રોગો અને રસીકરણ.',
          details:
            'બાળકોમાં સામાન્ય તાવ, ચેપ, પોષણ માર્ગદર્શન અને રસીકરણ માટે પ્રેમાળ સંભાળ.',
        },
      ],
    },
    values: {
      heading: 'બ્રાહ્મણી ક્લિનિક શા માટે પસંદ કરવું?',
      items: [
        {
          id: 'trust',
          title: 'વિશ્વાસ',
          description: 'દર્દી-કેન્દ્રિત સંભાળ દ્વારા આત્મવિશ્વાસનું નિર્માણ.',
        },
        {
          id: 'service',
          title: 'સેવા',
          description: 'સમર્પણ સાથે દર્દીઓની સેવા કરવા માટે પ્રતિબદ્ધ.',
        },
        {
          id: 'compassion',
          title: 'કરુણા',
          description: 'દરેક દર્દીની સમજણપૂર્વક અને પ્રેમથી સંભાળ.',
        },
        {
          id: 'health',
          title: 'સ્વાસ્થ્ય',
          description: 'તંદુરસ્તી અને સુખાકારીને પ્રથમ પ્રાથમિકતા.',
        },
      ],
    },
    hours: {
      heading: 'ક્લિનિકનો સમય',
      morningLabel: 'સવાર',
      morningTime: '10:00 AM – 1:00 PM',
      eveningLabel: 'સાંજ',
      eveningTime: '5:00 PM – 8:00 PM',
      note: 'કામકાજના દિવસો ટૂંક સમયમાં નક્કી કરવામાં આવશે.',
      callClinic: 'ફોન કરો 9033212158',
    },
    cta: {
      heading: 'તમારું સ્વાસ્થ્ય અમારા માટે મહત્વપૂર્ણ છે.',
      description:
        'વધુ સારા સ્વાસ્થ્ય અને સંભાળ તરફ પહેલું પગલું ભરો. એપોઇન્ટમેન્ટની પૂછપરછ માટે બ્રાહ્મણી ક્લિનિક એન્ડ સ્કિન કેરનો સંપર્ક કરો.',
      primaryButton: 'આજે જ એપોઇન્ટમેન્ટ બુક કરો',
      whatsappNote: 'એપોઇન્ટમેન્ટની પૂછપરછ માટે WhatsApp દ્વારા જોડાઓ.',
      whatsappButton: 'WhatsApp કરો',
      visitTitle: 'ક્લિનિકનું સરનામું',
      contactTitle: 'ફોન અને WhatsApp',
    },
    footer: {
      addressLabel: 'સરનામું',
      address: '૪, ગીતા કોમ્પ્લેક્સ, સિંગણપોર, કતારગામ, સુરત, ગુજરાત, ભારત.',
      phoneLabel: 'ફોન',
      whatsappLabel: 'WhatsApp',
      quickLinksLabel: 'ઝડપી લિંક્સ',
      copyright: 'બ્રાહ્મણી ક્લિનિક એન્ડ સ્કિન કેર.',
    },
    servicesPage: {
      title: 'બ્રાહ્મણી ક્લિનિક એન્ડ સ્કિન કેરની સેવાઓ',
      subtitle:
        'કતારગામ, સુરતમાં ડૉ. જયશ્રી પી. કાકડિયા દ્વારા ત્વચા, વાળ, મહિલા અને પરિવારની સંપૂર્ણ આરોગ્યસેવા.',
      enquireButton: 'આ સેવા માટે પૂછપરછ કરો',
    },
    appointmentPage: {
      title: 'એપોઇન્ટમેન્ટ બુક કરો',
      subtitle:
        'WhatsApp પર તમારો પસંદગીનો સમય મોકલો અથવા ક્લિનિક પર સીધો ફોન કરો.',
      nameLabel: 'દર્દીનું નામ',
      namePlaceholder: 'પૂરું નામ લખો',
      phoneLabel: 'ફોન નંબર',
      phonePlaceholder: '૧૦ અંકનો મોબાઇલ નંબર',
      serviceLabel: 'સેવા પસંદ કરો',
      slotLabel: 'પસંદગીનો સમય',
      morningOption: 'સવાર (10:00 AM – 1:00 PM)',
      eveningOption: 'સાંજ (5:00 PM – 8:00 PM)',
      notesLabel: 'ટૂંકી નોંધ (વૈકલ્પિક)',
      notesPlaceholder: 'તમારી તકલીફ અથવા પ્રશ્ન લખો',
      submitButton: 'WhatsApp પૂછપરછ મોકલો',
      sentConfirmation:
        'તમારો WhatsApp સંદેશ તૈયાર છે. જો આપમેળે ન ખૂલે તો નીચેની લિંક વાપરો અથવા 9033212158 પર ફોન કરો.',
      directCallLabel: 'સીધો ફોન કરવો છે?',
      directCallAction: 'ફોન કરો 9033212158',
      validationError: 'કૃપા કરીને તમારું નામ અને સાચો ફોન નંબર દાખલ કરો.',
    },
    aboutPage: {
      title: 'અમારા વિશે અને સંપર્ક',
      subtitle:
        'સિંગણપોર, કતારગામમાં વિશ્વાસ અને કરુણા સાથે વ્યક્તિગત આરોગ્ય સંભાળ.',
      visitHeading: 'ક્લિનિકની મુલાકાત લો',
      directionsLink: 'Google Maps પર જુઓ',
    },
  },
  hi: {
    clinicName: 'ब्राह्मणी क्लिनिक एंड स्किन केयर',
    nav: {
      home: 'होम',
      services: 'सेवाएं',
      appointment: 'अपॉइंटमेंट',
      about: 'हमारे बारे में और संपर्क',
      bookCta: 'अपॉइंटमेंट बुक करें',
      menuOpen: 'मेनू खोलें',
      menuClose: 'मेनू बंद करें',
    },
    hero: {
      locationTag: 'कतारगाम, सूरत',
      headline: 'आपका स्वास्थ्य, त्वचा और सौंदर्य सर्वोत्तम देखभाल के हकदार हैं।',
      subtitle:
        'ब्राह्मणी क्लिनिक एंड स्किन केयर में आपका स्वागत है, जहाँ करुणामय स्वास्थ्य सेवा और व्यक्तिगत त्वचा व बालों की देखभाल एक साथ मिलती है।',
      primaryCta: 'अपॉइंटमेंट बुक करें',
      whatsappCta: 'WhatsApp करें',
      imageAlt: 'ब्राह्मणी क्लिनिक एंड स्किन केयर का शांत रिसेप्शन',
      highlightExp: '10 वर्षों का क्लिनिकल अनुभव',
      highlightHours: 'सुबह और शाम क्लिनिक समय',
    },
    intro: {
      heading: 'ब्राह्मणी क्लिनिक एंड स्किन केयर में आपका स्वागत है',
      p1: 'कतारगाम, सूरत में त्वचा की देखभाल, बालों की देखभाल, महिला स्वास्थ्य और सामान्य स्वास्थ्य सेवा के लिए आपका विश्वसनीय केंद्र।',
      p2: 'हम विश्वास, करुणा और समर्पण के साथ रोगी-केंद्रित देखभाल प्रदान करने में विश्वास रखते हैं।',
      pillSkin: 'त्वचा व बालों की देखभाल',
      pillWomen: 'महिला व बाल स्वास्थ्य',
      pillGeneral: 'सामान्य स्वास्थ्य सेवा',
    },
    doctor: {
      heading: 'हमारी डॉक्टर से मिलें',
      name: 'डॉ. जयश्री पी. काकड़िया',
      qualifications: 'B.H.M.S., C.G.O.',
      experience: '10 वर्षों का क्लिनिकल अनुभव',
      bio: 'करुणामय और रोगी-केंद्रित स्वास्थ्य सेवा प्रदान करने के लिए समर्पित।',
      imageAlt: 'डॉ. जयश्री पी. काकड़िया, B.H.M.S., C.G.O.',
      bookWithDoctor: 'अपॉइंटमेंट बुक करें',
      aboutLink: 'क्लिनिक और संपर्क जानकारी',
    },
    services: {
      heading: 'हमारी प्रमुख सेवाएं',
      viewAll: 'सभी सेवाएं देखें',
      items: [
        {
          id: 'skin',
          title: 'स्किन केयर (त्वचा देखभाल)',
          description: 'मुंहासे, एक्जिमा, त्वचा रोग और केमिकल पीलिंग।',
          details:
            'मुंहासे, एक्जिमा, दाग-धब्बों और चिकित्सकीय देखरेख में केमिकल पीलिंग के लिए कोमल और सटीक उपचार।',
        },
        {
          id: 'laser',
          title: 'लेजर हेयर रिमूवल',
          description: 'अंडरआर्म, अपर लिप और चेहरे के अनचाहे बालों का लेजर उपचार।',
          details:
            'अंडरआर्म्स, अपर लिप और चेहरे के संवेदनशील हिस्सों के लिए सुरक्षित व आरामदायक लेजर हेयर रिडक्शन।',
        },
        {
          id: 'hair',
          title: 'हेयर केयर (बालों की देखभाल)',
          description: 'बाल झड़ना और डैंड्रफ का उपचार।',
          details:
            'बाल झड़ने, पतले होने और डैंड्रफ के मूल कारण की जांच के साथ व्यावहारिक देखभाल और उपचार।',
        },
        {
          id: 'womens',
          title: 'महिला स्वास्थ्य सेवा',
          description: 'महिला स्वास्थ्य, मासिक धर्म की समस्याएं और गर्भावस्था जांच।',
          details:
            'मासिक अनियमितता, हार्मोनल संतुलन और नियमित प्रसवपूर्व जांच के लिए संवेदनशील व गोपनीय देखभाल।',
        },
        {
          id: 'general',
          title: 'सामान्य स्वास्थ्य सेवा',
          description: 'बुखार, पेट दर्द, जोड़ों का दर्द और सामान्य स्वास्थ्य समस्याएं।',
          details:
            'मौसमी बुखार, पाचन की परेशानी, जोड़ों के दर्द और रोज़मर्रा की स्वास्थ्य समस्याओं का प्राथमिक उपचार।',
        },
        {
          id: 'child',
          title: 'बाल स्वास्थ्य सेवा',
          description: 'शिशु एवं बाल देखभाल, बचपन की बीमारियाँ और टीकाकरण।',
          details:
            'बच्चों के सामान्य बुखार, संक्रमण, पोषण मार्गदर्शन और नियमित टीकाकरण के लिए स्नेहपूर्ण देखभाल।',
        },
      ],
    },
    values: {
      heading: 'ब्राह्मणी क्लिनिक क्यों चुनें?',
      items: [
        {
          id: 'trust',
          title: 'विश्वास',
          description: 'रोगी-केंद्रित देखभाल के माध्यम से भरोसा बनाना।',
        },
        {
          id: 'service',
          title: 'सेवा',
          description: 'समर्पण के साथ मरीजों की सेवा करने के लिए प्रतिबद्ध।',
        },
        {
          id: 'compassion',
          title: 'करुणा',
          description: 'हर मरीज को समझना और आत्मीयता से देखभाल करना।',
        },
        {
          id: 'health',
          title: 'स्वास्थ्य',
          description: 'आपके स्वास्थ्य और कल्याण को सर्वोच्च प्राथमिकता देना।',
        },
      ],
    },
    hours: {
      heading: 'क्लिनिक खुलने का समय',
      morningLabel: 'सुबह',
      morningTime: '10:00 AM – 1:00 PM',
      eveningLabel: 'शाम',
      eveningTime: '5:00 PM – 8:00 PM',
      note: 'कार्यदिवस अभी निश्चित किए जाने हैं।',
      callClinic: '9033212158 पर कॉल करें',
    },
    cta: {
      heading: 'आपका स्वास्थ्य हमारे लिए महत्वपूर्ण है।',
      description:
        'बेहतर स्वास्थ्य और देखभाल की ओर पहला कदम बढ़ाएं। अपॉइंटमेंट की जानकारी के लिए ब्राह्मणी क्लिनिक एंड स्किन केयर से संपर्क करें।',
      primaryButton: 'आज ही अपॉइंटमेंट बुक करें',
      whatsappNote: 'अपॉइंटमेंट पूछताछ के लिए WhatsApp के माध्यम से जुड़ें।',
      whatsappButton: 'WhatsApp करें',
      visitTitle: 'क्लिनिक का पता',
      contactTitle: 'फोन और WhatsApp',
    },
    footer: {
      addressLabel: 'पता',
      address: '4, गीता कॉम्प्लेक्स, सिंगणपोर, कतारगाम, सूरत, गुजरात, भारत।',
      phoneLabel: 'फोन',
      whatsappLabel: 'WhatsApp',
      quickLinksLabel: 'त्वरित लिंक',
      copyright: 'ब्राह्मणी क्लिनिक एंड स्किन केयर।',
    },
    servicesPage: {
      title: 'ब्राह्मणी क्लिनिक एंड स्किन केयर की सेवाएं',
      subtitle:
        'कतारगाम, सूरत में डॉ. जयश्री पी. काकड़िया के मार्गदर्शन में त्वचा, बाल, महिला और पारिवारिक स्वास्थ्य सेवाएं।',
      enquireButton: 'इस सेवा के बारे में पूछें',
    },
    appointmentPage: {
      title: 'अपॉइंटमेंट बुक करें',
      subtitle:
        'अपनी सुविधा का समय WhatsApp पर भेजें या सीधे क्लिनिक पर कॉल करें।',
      nameLabel: 'मरीज का नाम',
      namePlaceholder: 'पूरा नाम लिखें',
      phoneLabel: 'फोन नंबर',
      phonePlaceholder: '10 अंकों का मोबाइल नंबर',
      serviceLabel: 'सेवा या समस्या चुनें',
      slotLabel: 'पसंदीदा समय',
      morningOption: 'सुबह (10:00 AM – 1:00 PM)',
      eveningOption: 'शाम (5:00 PM – 8:00 PM)',
      notesLabel: 'संक्षिप्त विवरण (वैकल्पिक)',
      notesPlaceholder: 'कोई लक्षण या प्रश्न लिखें',
      submitButton: 'WhatsApp संदेश भेजें',
      sentConfirmation:
        'आपका WhatsApp संदेश तैयार है। यदि WhatsApp अपने आप नहीं खुला, तो नीचे दिए लिंक का उपयोग करें या 9033212158 पर कॉल करें।',
      directCallLabel: 'सीधे कॉल करना चाहेंगे?',
      directCallAction: '9033212158 पर कॉल करें',
      validationError: 'कृपया अपना नाम और सही फोन नंबर दर्ज करें।',
    },
    aboutPage: {
      title: 'हमारे बारे में और संपर्क',
      subtitle:
        'सिंगणपोर, कतारगाम में विश्वास और करुणा के साथ व्यक्तिगत स्वास्थ्य देखभाल।',
      visitHeading: 'क्लिनिक का पता',
      directionsLink: 'Google Maps पर देखें',
    },
  },
}
