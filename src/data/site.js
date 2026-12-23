// Central site configuration — update placeholders here.
export const SITE = {
  name: 'SBAF',
  tagline: 'SB Asset Finance',
  legalName: 'SB Asset Finance Private Limited',
  cin: 'U64990AP2025PTC119447',
  slogan: 'Finance That Moves You Forward',
  branch: 'Rajahmundry',
  phone: '+919154496699',
  whatsapp: '919154496699',
  whatsappMessage: 'Hi SBAF, నాకు టూ-వీలర్ లోన్ గురించి వివరాలు కావాలి.',
  phoneDisplay: '+91 91544 96699',
  email: 'support@sbaf.in',
  // Registered office, exactly as printed in the Board-approved policy documents.
  office: '87-1 -21 12, Ayyappanagar, Revenue, Ward No 31, East Godavari, Rajahmundry, India - 533101',
  hours: '10:00 AM – 6:00 PM',
  social: { facebook: '#', instagram: '#', twitter: '#', linkedin: '#' },
};

// WhatsApp chat link that opens with the pre-filled greeting.
export const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappMessage)}`;

// Photos are self-hosted WebP in three widths (public/images); the browser picks the smallest that fits.
const photo = (name) => ({
  src: `${import.meta.env.BASE_URL}images/${name}-800.webp`,
  srcSet: [480, 800, 1200].map((w) => `${import.meta.env.BASE_URL}images/${name}-${w}.webp ${w}w`).join(', '),
  width: 1200,
  height: 800,
});

export const IMAGES = {
  hero: photo('hero'),
  newBike: photo('new-bike'),
  preOwned: photo('pre-owned'),
};

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/faq', label: 'FAQ' },
  { to: '/grievance-redressal', label: 'Grievance Redressal' },
  { to: '/contact', label: 'Contact Us' },
];

export const CITIES = [
  'Vijayawada', 'Visakhapatnam', 'Guntur', 'Tirupati', 'Nellore', 'Rajahmundry', 'Kakinada',
  'Kurnool', 'Kadapa', 'Anantapur', 'Eluru', 'Vizianagaram', 'Ongole', 'Chittoor', 'Other',
];

export const JOURNEY = [
  { title: 'Choose Your Two-Wheeler', text: 'Pick your new or pre-owned motorcycle or scooter from a dealer.' },
  { title: 'Check Your Eligibility', text: 'Share a few details and our team helps you understand your options.' },
  { title: 'Submit Required Documents', text: 'Provide the basic documents — we keep the list short and clear.' },
  { title: 'Complete the Financing Process', text: 'Finish the formalities and ride home on your two-wheeler.' },
];

export const PRODUCTS = [
  {
    id: 'new',
    badge: 'Brand New Ride',
    title: 'New Two-Wheeler Finance',
    image: IMAGES.newBike,
    alt: 'Customer with a brand new motorcycle at a dealership',
    summary: 'Financing for customers purchasing a new motorcycle or scooter through our dealer network.',
    features: [
      'Financing through our dealer partner network',
      'Flexible repayment tenures',
      'Simple, transparent documentation',
      'Support at every step of the journey',
    ],
    whoFor: ['Customers purchasing a new motorcycle or scooter through our dealer partner network.'],
    documents: [
      'Identity proof (Aadhaar / PAN / Voter ID)',
      'Address proof',
      'Income proof / bank statements',
      'Passport-size photographs',
      'Vehicle quotation / proforma invoice',
    ],
  },
  {
    id: 'pre-owned',
    badge: 'Smart Value',
    title: 'Pre-Owned Two-Wheeler Finance',
    image: IMAGES.preOwned,
    alt: 'Customer inspecting a pre-owned two-wheeler',
    summary: 'Financing for customers purchasing an eligible used / pre-owned motorcycle or scooter.',
    features: [
      'Financing for eligible pre-owned vehicles',
      'Fair vehicle assessment process',
      'Flexible EMI options',
      'Guidance on transfer documentation',
    ],
    whoFor: [
      'Customers purchasing an eligible used / pre-owned motorcycle or scooter who want simple, transparent financing.',
      'Vehicle eligibility depends on condition, age and documentation. [Vehicle eligibility criteria to be updated]',
    ],
    documents: [
      'Identity proof (Aadhaar / PAN / Voter ID)',
      'Address proof',
      'Income proof / bank statements',
      'Passport-size photographs',
      'Vehicle Registration Certificate (RC)',
      'Valid insurance copy and transfer documents',
    ],
  },
];

export const FAQS = [
  { cat: 'General', items: [
    ['What does SBAF do?', 'SBAF (SB Asset Finance Private Limited) is a finance company providing two-wheeler loans. We finance both new and eligible pre-owned motorcycles and scooters, working closely with dealer partners across Andhra Pradesh.'],
    ['What types of vehicles can be financed?', 'We finance motorcycles and scooters — both brand-new vehicles purchased through our dealer network and eligible pre-owned (used) two-wheelers.'],
    ['Where does SBAF operate?', 'Our branch is in Rajahmundry, and we work with dealer partners across Andhra Pradesh. Visit our Contact page for details.'],
  ]},
  { cat: 'New Two-Wheeler Finance', items: [
    ['Can I finance a brand-new motorcycle or scooter?', 'Yes. We provide financing for new motorcycles and scooters purchased through our dealer partner network.'],
    ['How much of the vehicle price can be financed?', 'The loan amount depends on the vehicle and your profile. Our team will share the exact details when you apply. [Funding limits to be updated]'],
    ['How do I apply for new two-wheeler finance?', 'You can contact us through our Contact page, apply through a dealer partner, or visit our Rajahmundry branch.'],
  ]},
  { cat: 'Pre-Owned Two-Wheeler Finance', items: [
    ['Do you finance used or second-hand bikes?', 'Yes. We finance eligible pre-owned motorcycles and scooters, subject to assessment of the vehicle and the applicant.'],
    ['Which pre-owned vehicles are eligible?', "Eligibility depends on factors such as the vehicle's condition, age and documentation. Each vehicle is assessed individually. [Detailed vehicle criteria to be updated]"],
    ['Do you help with RC transfer for pre-owned vehicles?', 'Our team guides you through the transfer documentation process as part of the financing journey.'],
  ]},
  { cat: 'Eligibility', items: [
    ['Who can apply for two-wheeler finance?', 'Individuals looking to purchase a new or eligible pre-owned two-wheeler can apply — including salaried, self-employed and other applicants. [Detailed eligibility criteria to be updated]'],
    ['Is there a minimum income requirement?', 'Each application is assessed individually. Our team will explain the requirements when you apply. [Income criteria to be updated]'],
    ['Can first-time borrowers apply?', 'Yes, first-time borrowers are welcome to apply. Every application is assessed on its own merits.'],
  ]},
  { cat: 'Documents', items: [
    ['What documents are required?', 'Typically: identity proof, address proof, income proof or bank statements, and photographs. The final checklist is shared at the time of application.'],
    ['Are extra documents needed for pre-owned vehicles?', 'Yes — vehicle-related documents such as the Registration Certificate (RC) and insurance copy are required for pre-owned financing.'],
    ['Do I need to submit original documents?', 'Our team will explain the verification process and which originals are required when you apply.'],
  ]},
  { cat: 'Customer Support', items: [
    ['How do I contact SBAF?', 'You can call us, email us, message us on WhatsApp, or visit our Rajahmundry branch. Details are listed on our Contact page.'],
    ['How do I raise a complaint or grievance?', 'Visit our Grievance Redressal page for the step-by-step process and escalation structure.'],
    ['Where is your branch?', 'Our branch is in Rajahmundry. You can also reach us through our dealer partners across Andhra Pradesh, or through our Contact page.'],
  ]},
];

// Escalation matrix from the Board-approved Grievance Redressal Policy (paragraph 4). Keep in step with the PDF.
export const GRIEVANCE_LEVELS = [
  { level: 1, title: 'Branch Manager / Customer Service Desk', short: 'Customer Service Desk',
    when: 'Start here with any complaint.', timeline: 'Resolved within 7 working days of receipt',
    email: SITE.email, phone: SITE.phoneDisplay },
  { level: 2, title: 'Grievance Redressal Officer', name: 'M. Krishna Aditya', designation: 'Grievance Redressal Officer',
    when: 'If you are not satisfied with the Level 1 response, or receive no response within 7 working days.', timeline: 'Resolved within 15 days of escalation',
    email: 'nodalofficer@sbaf.in', phone: SITE.phoneDisplay, address: SITE.office },
  { level: 3, title: 'Chief Executive Officer / Whole-time Director', name: 'M Suresh Kumar', designation: 'Director',
    when: "If you are not satisfied with the Grievance Redressal Officer's response.", timeline: 'Final response within 30 days of the original complaint',
    email: 'sureshkumar@sbaf.in' },
  { level: 4, title: 'Reserve Bank of India', short: 'Reserve Bank of India',
    when: 'If your complaint is not resolved within one month, or you are dissatisfied with our reply.',
    portal: 'https://cms.rbi.org.in',
    post: 'Centralised Receipt and Processing Centre, Reserve Bank of India, 4th Floor, Sector 17, Chandigarh – 160017',
    regionalOffice: 'Department of Supervision, Reserve Bank of India, 6-1-56, Secretariat Road, Saifabad, Hyderabad, Telangana – 500004' },
];

// Set to true once the Telugu translations have been reviewed and public/documents/te is committed.
// Until then the language switch only appears when running the site locally.
export const TELUGU_POLICIES_LIVE = false;

// Board-approved policies, shown on the Policies page.
// PDFs live in public/documents (English) and public/documents/te (Telugu, same file names).
export const POLICIES = [
  { file: '01-fair-practices-code.pdf', title: 'Fair Practices Code', text: 'Our standards for applications, loan terms, disbursement, document return and customer privacy.',
    te: { title: 'న్యాయమైన పద్ధతుల నియమావళి', text: 'దరఖాస్తులు, రుణ నిబంధనలు, రుణ విడుదల, పత్రాల వాపసు మరియు కస్టమర్ గోప్యతపై మా ప్రమాణాలు.' } },
  { file: '02-grievance-redressal-policy.pdf', title: 'Grievance Redressal Policy', text: 'How to lodge a complaint, how it is escalated, and how to approach RBI.',
    te: { title: 'ఫిర్యాదుల పరిష్కార విధానం', text: 'ఫిర్యాదు ఎలా చేయాలి, దానిని పై స్థాయికి ఎలా తీసుకువెళ్ళాలి, RBI ని ఎలా సంప్రదించాలి.' } },
  { file: '03-interest-rate-and-charges-policy.pdf', title: 'Interest Rate and Charges Policy', text: 'Interest rates and service charges, and how rates are decided.',
    te: { title: 'వడ్డీ రేటు మరియు ఛార్జీల విధానం', text: 'వడ్డీ రేట్లు, సేవా ఛార్జీలు, మరియు రేట్లను ఎలా నిర్ణయిస్తారు.' } },
  { file: '04-policy-on-penal-charges.pdf', title: 'Policy on Penal Charges', text: 'When penal charges apply and how much they are.',
    te: { title: 'జరిమానా ఛార్జీల విధానం', text: 'జరిమానా ఛార్జీలు ఎప్పుడు వర్తిస్తాయి, అవి ఎంత.' } },
  { file: '05-credit-policy-vehicle-loans.pdf', title: 'Credit Policy – Vehicle Loans', text: 'How vehicle loans are assessed, sanctioned and monitored.',
    te: { title: 'క్రెడిట్ పాలసీ – వాహన రుణాలు', text: 'వాహన రుణాలను ఎలా మదింపు చేస్తారు, మంజూరు చేస్తారు మరియు పర్యవేక్షిస్తారు.' } },
  { file: '06-policy-on-loans-to-directors-senior-officers-and-relatives.pdf', title: 'Policy on Loans to Directors, Senior Officers and Relatives', text: 'Rules and approvals for loans to related borrowers.',
    te: { title: 'డైరెక్టర్లు, సీనియర్ అధికారులు మరియు వారి బంధువులకు రుణాల విధానం', text: 'సంబంధిత రుణగ్రహీతలకు ఇచ్చే రుణాల నియమాలు మరియు ఆమోదాలు.' } },
  { file: '07-kyc-and-aml-policy.pdf', title: 'KYC and AML Policy', text: 'Customer identification and anti-money laundering checks.',
    te: { title: 'KYC మరియు మనీ లాండరింగ్ నిరోధక (AML) విధానం', text: 'కస్టమర్ గుర్తింపు మరియు మనీ లాండరింగ్ నిరోధక తనిఖీలు.' } },
  { file: '08-collection-recovery-agent-and-vehicle-repossession-policy.pdf', title: 'Collection, Recovery Agent and Vehicle Repossession Policy', text: 'How dues are collected, and the steps before and after a vehicle is repossessed.',
    te: { title: 'వసూళ్లు, రికవరీ ఏజెంట్ మరియు వాహన స్వాధీన విధానం', text: 'బకాయిలను ఎలా వసూలు చేస్తారు, వాహన స్వాధీనానికి ముందు, తర్వాత పాటించే దశలు.' } },
  { file: '09-code-of-conduct-for-dsas-dmas-and-recovery-agents.pdf', title: 'Code of Conduct for DSAs, DMAs and Recovery Agents', text: 'Conduct required of everyone who acts on our behalf.',
    te: { title: 'DSAలు, DMAలు మరియు రికవరీ ఏజెంట్ల ప్రవర్తనా నియమావళి', text: 'మా తరఫున పనిచేసే ప్రతి ఒక్కరూ పాటించవలసిన ప్రవర్తన.' } },
  { file: '10-outsourcing-policy.pdf', title: 'Policy on Outsourcing of Financial Services', text: 'How we select and monitor service providers.',
    te: { title: 'ఆర్థిక సేవల అవుట్‌సోర్సింగ్ విధానం', text: 'సేవా ప్రదాతలను ఎలా ఎంచుకుంటాము మరియు పర్యవేక్షిస్తాము.' } },
];
