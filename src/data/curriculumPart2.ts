import type { CurriculumModule } from '../types/academy';

export const CURRICULUM_PART_2: CurriculumModule[] = [
  {
    id: 'mod-07',
    number: 7,
    titleEn: 'Transistors (BJT, MOSFET, JFET & IGBT)',
    titleBn: 'ট্রানজিস্টর (BJT, MOSFET, JFET ও IGBT): সুইচিং ও অ্যামপ্লিফিকেশন',
    summaryBn:
      'NPN/PNP BJT, Cutoff/Active/Saturation Region, CE/CB/CC, Biasing, Current Gain (β), N/P-Channel MOSFET, Gate Driving, IGBT এবং ফল্ট নির্ণয়।',
    level: 'Intermediate',
    pathwayLevel: 5,
    imageKey: 'semiconductor',
    topicsChecklist: [
      'What is a Transistor? · BJT Fundamentals (NPN & PNP)',
      'Base, Collector, Emitter & Pinout Identification',
      'Cutoff, Active & Saturation Regions',
      'Common Emitter, Common Base & Common Collector',
      'Transistor Biasing, Switching & Amplification · Current Gain (hFE / β)',
      'MOSFET (N-Channel & P-Channel), Gate-Drain-Source & Gate Driving',
      'JFET, IGBT & Transistor Failure Diagnosis',
    ],
    lessons: [
      {
        id: 'm7-l1',
        moduleId: 'mod-07',
        titleEn: 'BJT Fundamentals: NPN/PNP, Regions, Switching & Amplification',
        titleBn: 'BJT ট্রানজিস্টর: NPN/PNP, অপারেটিং রিজিয়ন, সুইচ ও অ্যামপ্লিফায়ার হিসেবে কাজ',
        durationMin: 24,
        level: 'Intermediate',
        definitionEn:
          'A Bipolar Junction Transistor (BJT) is a current-controlled three-terminal semiconductor device (Base, Collector, Emitter) used for electronic switching and signal amplification.',
        definitionBn:
          'BJT (Bipolar Junction Transistor) হলো তিন পিন বিশিষ্ট (Base, Collector, Emitter) কারেন্ট-কন্ট্রোলড সেমিকন্ডাক্টর ডিভাইস, যা দুর্বল সিগন্যালকে বড় করতে (Amplifier) এবং দ্রুত ইলেকট্রনিক সুইচ হিসেবে লোড অন/অফ করতে ব্যবহৃত হয়।',
        basicConcept:
          'একটি বড় পানির কলের কথা ভাবুন যেখানে ছোট একটি হাতল (Base Current, Ib) সামান্য ঘোরানোর ফলে বড় পাইপ দিয়ে অনেক বেশি পানি (Collector Current, Ic) প্রবাহিত হয়। ঠিক এভাবেই 1mA Base কারেন্ট দিয়ে 100mA বা তার বেশি Collector কারেন্ট নিয়ন্ত্রণ করা যায়।',
        detailedExplanation:
          'BJT দুই প্রকার: NPN (যেমন BC547, 2N2222) এবং PNP (যেমন BC557, 2N2907)। এর তিনটি অপারেটিং রিজিয়ন রয়েছে: (1) Cutoff Region — Base কারেন্ট শূন্য, ট্রানজিস্টর সম্পূর্ণ OFF সুইচ। (2) Saturation Region — পর্যাপ্ত Base কারেন্ট দিয়ে ট্রানজিস্টরকে সম্পূর্ণ ON সুইচ করা হয় (V_CE ≈ 0.1V–0.2V)। (3) Active Region — অডিও বা অ্যানালগ সিগন্যাল Amplify করার জন্য (Ic = β × Ib)। কানেকশন কনফিগারেশন তিনটি: Common Emitter (সর্বোচ্চ ভোল্টেজ ও কারেন্ট গেইন, ইনপুট-আউটপুট 180° ফেজ শিফট), Common Collector / Emitter Follower (ভোল্টেজ গেইন ~1, উচ্চ ইনপুট ইমপিড্যান্স বাফার), এবং Common Base (উচ্চ ফ্রিকোয়েন্সি RF)।',
        workingPrinciple:
          'NPN ট্রানজিস্টর অন করতে Base-এ Emitter-এর তুলনায় অন্তত 0.7V পজিটিভ ভোল্টেজ (V_BE ≈ 0.7V) দিতে হয়। একটি Base Resistor (Rb) অবশ্যই ব্যবহার করতে হয় যাতে Base-Emitter জংশন অতিরিক্ত কারেন্টে পুড়ে না যায়। সুইচ হিসেবে নিখুঁত স্যাচুরেশন নিশ্চিত করতে সাধারণত Ib = Ic / 10 (Forced Beta = 10) ধরে Rb হিসাব করা হয়।',
        schematic: 'npn-switch',
        schematicCaption: 'NPN ট্রানজিস্টর লো-সাইড সুইচ সার্কিট (Base Resistor ও Collector Load সহ)',
        formula: {
          expression: 'Ic = β × Ib   |   Ie = Ic + Ib   |   Rb = (Vin − 0.7V) / Ib',
          variables: [
            'β (বা hFE) = DC Current Gain (যেমন BC547-এ 110–800)',
            'V_BE ≈ 0.7V (Silicon BJT ফরওয়ার্ড ড্রপ)',
            'V_CE(sat) ≈ 0.2V (পূর্ণ অন অবস্থায় Collector-Emitter ড্রপ)',
          ],
        },
        practicalExample:
          '5V Arduino পিন দিয়ে 12V, 100mA রিলে চালাতে BC547 বা 2N2222 ব্যবহার করুন। স্যাচুরেশনের জন্য Ib = 100mA / 10 = 10mA। তাহলে Rb = (5V − 0.7V) / 0.01A = 430Ω (নিকটতম 470Ω রেজিস্টর ব্যবহার করুন) এবং রিলে কয়েলের আড়াআড়ি একটি 1N4007 Flyback Diode দিন।',
        realWorldApplications: [
          'মাইক্রোকন্ট্রোলার থেকে রিলে, বাজার, মোটর ও LED স্ট্রিপ ড্রাইভিং',
          'মাইক্রোফোন প্রি-অ্যামপ্লিফায়ার ও ক্লাস-AB অডিও অ্যামপ্লিফায়ার',
        ],
        commonMistakes: [
          'Base Resistor ছাড়া সরাসরি 5V বা 12V Base পিনে দেওয়া — সাথে সাথে B-E জংশন পুড়ে যায়।',
          'পিনআউট না দেখে লাগানো (BC547-এর পিনআউট C-B-E, কিন্তু 2N2222A TO-92-এর পিনআউট E-B-C — সবসময় ডেটাশিট দেখুন!)।',
        ],
        troubleshooting: [
          'মাল্টিমিটার Diode Mode-এ NPN ট্রানজিস্টরের Base-এ লাল প্রোব ধরে Collector ও Emitter-এ কালো প্রোব ধরলে উভয় ক্ষেত্রে ~0.6V–0.7V দেখাবে; Collector-Emitter এর মধ্যে উভয় দিকে OL দেখাবে।',
          'Collector ও Emitter এর মধ্যে 0.00V দেখালে ট্রানজিস্টর শর্ট হয়েছে।',
        ],
        revisionNotes: [
          'BJT হলো Current-Controlled ডিভাইস।',
          'সুইচিং = Cutoff (OFF) ও Saturation (ON); অ্যামপ্লিফিকেশন = Active Region।',
          'পিনআউট সবসময় মডেল নম্বর অনুযায়ী ডেটাশিট থেকে যাচাই করুন।',
        ],
        keyTerms: [
          { term: 'hFE (Beta, β)', meaningBn: 'Collector কারেন্ট ও Base কারেন্টের অনুপাত (Current Gain)' },
          { term: 'Saturation', meaningBn: 'ট্রানজিস্টরের সম্পূর্ণ অন অবস্থা যেখানে V_CE সর্বনিম্ন থাকে' },
        ],
        miniQuiz: [
          {
            question: 'একটি ট্রানজিস্টরকে ডিজিটাল সুইচ হিসেবে ON ও OFF করতে কোন দুটি রিজিয়ন ব্যবহার করা হয়?',
            options: [
              'Active ও Breakdown',
              'Cutoff ও Saturation',
              'Active ও Saturation',
              'Cutoff ও Active',
            ],
            correctIndex: 1,
            explanation: 'সুইচিংয়ে Cutoff (সম্পূর্ণ OFF) এবং Saturation (সম্পূর্ণ ON) রিজিয়ন ব্যবহৃত হয়।',
          },
        ],
        referenceSource: 'Fairchild/ON Semi BC547 & 2N2222A Official Datasheets.',
      },
      {
        id: 'm7-l2',
        moduleId: 'mod-07',
        titleEn: 'MOSFET (N/P-Channel), Gate Driving, JFET & IGBT',
        titleBn: 'MOSFET, গেট ড্রাইভিং, JFET ও IGBT — আধুনিক পাওয়ার সুইচিং',
        durationMin: 22,
        level: 'Intermediate',
        definitionEn:
          'A MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor) is a voltage-controlled transistor with Gate, Drain, and Source terminals offering extremely low ON resistance (R_DS(on)) and fast switching.',
        definitionBn:
          'MOSFET হলো ভোল্টেজ-কন্ট্রোলড ট্রানজিস্টর (পিন: Gate, Drain, Source), যার ইনপুট কারেন্ট প্রায় শূন্য এবং অন-রেজিস্ট্যান্স (R_DS(on)) অত্যন্ত কম হওয়ায় এটি হাই-কারেন্ট ও হাই-ফ্রিকোয়েন্সি পাওয়ার সুইচিংয়ে সেরা।',
        basicConcept:
          'BJT চালাতে ক্রমাগত Base কারেন্ট দিতে হয়, কিন্তু MOSFET-এর Gate একটি ক্ষুদ্র ক্যাপাসিটরের মতো — শুধু সঠিক ভোল্টেজ (V_GS) দিলেই Drain থেকে Source-এ বিশাল কারেন্ট (10A–100A+) খুব কম তাপ উৎপন্ন করে প্রবাহিত হতে পারে।',
        detailedExplanation:
          'N-Channel MOSFET (যেমন IRFZ44N, IRLZ44N, 2N7000) লো-সাইড সুইচ হিসেবে জনপ্রিয়; Gate-এ Source-এর চেয়ে বেশি পজিটিভ ভোল্টেজ দিলে অন হয়। Logic-Level MOSFET (যেমন IRLZ44N, FQP30N06L) সরাসরি 5V Arduino পিনে সম্পূর্ণ অন হয়, কিন্তু স্ট্যান্ডার্ড MOSFET (যেমন IRFZ44N)-এর পূর্ণ স্যাচুরেশনের জন্য V_GS = 10V লাগে। P-Channel MOSFET (যেমন IRF9540) হাই-সাইড সুইচে ব্যবহৃত হয়। IGBT (Insulated Gate Bipolar Transistor) হলো MOSFET-এর সহজ গেট ড্রাইভ ও BJT-এর উচ্চ ভোল্টেজ (600V–1200V+) ক্ষমতার সমন্বয় — ইনভার্টার, ইন্ডাকশন কুকার ও ইলেকট্রিক ভেহিকল ড্রাইভে ব্যবহৃত হয়।',
        workingPrinciple:
          'Gate-এ V_GS > V_GS(th) ভোল্টেজ প্রয়োগ করলে সিলিকনের ভেতরে ইলেকট্রিক ফিল্ড একটি পরিবাহী চ্যানেল তৈরি করে। স্থিতিশীল অপারেশনের জন্য সর্বদা দুটি রেজিস্টর রাখুন: (1) একটি ছোট Series Gate Resistor (10Ω–220Ω) সুইচিং রিংগিং ও ইনরাশ কারেন্ট কমাতে, এবং (2) একটি Gate-to-Source Pull-down Resistor (10kΩ) যাতে কন্ট্রোল সিগন্যাল বিচ্ছিন্ন হলে MOSFET দুর্ঘটনাবশত অন না থাকে।',
        schematic: 'mosfet-driver',
        schematicCaption: 'N-Channel MOSFET লোড ড্রাইভার (Gate Resistor, 10kΩ Pull-Down ও Flyback Diode সহ)',
        formula: {
          expression: 'P_loss = I_D² × R_DS(on)   |   V_GS > V_GS(th)',
          variables: [
            'R_DS(on) = পূর্ণ অন অবস্থায় Drain-Source রেজিস্ট্যান্স (মিলি-ওহম)',
            'V_GS(th) = গেট থ্রেশহোল্ড ভোল্টেজ (যেখান থেকে কন্ডাকশন শুরু হয়)',
          ],
        },
        practicalExample:
          'IRLZ44N MOSFET (R_DS(on) ≈ 0.025Ω @ V_GS=5V) দিয়ে 5A লোড চালালে পাওয়ার লস P = 5² × 0.025 = 0.625W — ছোট একটি হিটসিঙ্কেই ঠান্ডা থাকবে। কিন্তু যদি 3.3V দিয়ে IRFZ44N চালানোর চেষ্টা করেন, সেটি আংশিক অন হয়ে R_DS(on) বেড়ে গিয়ে পুড়ে যাবে!',
        realWorldApplications: [
          'SMPS, Buck/Boost DC-DC কনভার্টার, সোলার চার্জ কন্ট্রোলার ও BMS',
          'PWM মোটর স্পিড কন্ট্রোল, LED ডিমার এবং ইনভার্টার H-Bridge',
        ],
        commonMistakes: [
          '10kΩ Gate Pull-Down রেজিস্টর না দেওয়া — ফলে ভাসমান গেট (Floating Gate) নিজেই অন হয়ে লোড জ্বালিয়ে দেয়।',
          'ESD (স্থির বিদ্যুৎ) সতর্কতা ছাড়া MOSFET-এর গেট পিন খালি হাতে ধরা — গেট অক্সাইড স্তর খুবই সংবেদনশীল।',
        ],
        troubleshooting: [
          'MOSFET শর্ট হলে সাধারণত Drain-Source-Gate তিনটি পিনেই মাল্টিমিটারের কন্টিনিউটি মোডে 0Ω বিপ বাজে।',
          'পাওয়ার সাপ্লাইয়ে MOSFET বদলানোর আগে গেট ড্রাইভার আইসি এবং গেট রেজিস্টর অবশ্যই চেক করুন।',
        ],
        revisionNotes: [
          'MOSFET হলো Voltage-Controlled; BJT হলো Current-Controlled।',
          'TO-220 প্যাকেজে বাম থেকে ডানে সাধারণত 1=Gate, 2=Drain (Metal Tab), 3=Source।',
          '3.3V/5V MCU-র সাথে Logic-Level MOSFET বা Dedicated Gate Driver IC ব্যবহার করুন।',
        ],
        keyTerms: [
          { term: 'R_DS(on)', meaningBn: 'MOSFET সম্পূর্ণ অন থাকা অবস্থায় Drain ও Source-এর মধ্যবর্তী রেজিস্ট্যান্স' },
          { term: 'IGBT', meaningBn: 'উচ্চ ভোল্টেজ ও উচ্চ কারেন্ট সুইচিংয়ের হাইব্রিড পাওয়ার ট্রানজিস্টর' },
        ],
        miniQuiz: [
          {
            question: 'MOSFET-এর Gate এবং Source-এর মধ্যে 10kΩ Pull-Down রেজিস্টর কেন ব্যবহার করা হয়?',
            options: [
              'ভোল্টেজ দ্বিগুণ করার জন্য',
              'ইনপুট সিগন্যাল না থাকলে গেট যেন ভাসমান হয়ে দুর্ঘটনাবশত অন না হয়',
              'কারেন্ট বাড়ানোর জন্য',
              'AC-কে DC করার জন্য',
            ],
            correctIndex: 1,
            explanation: 'গেট ক্যাপাসিট্যান্সের চার্জ ডিসচার্জ করে MOSFET-কে নিশ্চিত OFF রাখতে Pull-Down রেজিস্টর জরুরি।',
          },
        ],
        referenceSource: 'Infineon/International Rectifier IRFZ44N & IRLZ44N Official Datasheets.',
      },
    ],
  },
  {
    id: 'mod-08',
    number: 8,
    titleEn: 'Other Essential Electronic Components',
    titleBn: 'অন্যান্য গুরুত্বপূর্ণ কম্পোনেন্টস: রিলে, সেন্সর, ফিউস ও অপটোকাপলার',
    summaryBn:
      'Relay, Switch, Fuse, Thermistor (NTC/PTC), LDR, Hall Sensor, Reed Switch, Crystal Oscillator, Buzzer, Motor, Optocoupler, Connectors & Protection Components।',
    level: 'Beginner',
    pathwayLevel: 3,
    imageKey: 'projects',
    topicsChecklist: [
      'Relay, Switch & Push Button',
      'Fuse, MOV, TVS & Protection Components',
      'Thermistor (NTC & PTC), LDR, Hall Sensor & Reed Switch',
      'Crystal Oscillator, Buzzer, Speaker & Microphone',
      'DC Motor, Cooling Fan & Solenoid',
      'Optocoupler (PC817), ICs, Connectors & Batteries',
    ],
    lessons: [
      {
        id: 'm8-l1',
        moduleId: 'mod-08',
        titleEn: 'Relays, Optocouplers, Sensors (LDR, NTC/PTC, Hall), Fuses & Crystals',
        titleBn: 'রিলে, অপটোকাপলার, সেন্সর (LDR, NTC/PTC, Hall), ফিউজ ও ক্রিস্টাল অসিলেটর',
        durationMin: 18,
        level: 'Beginner',
        definitionEn:
          'Electromechanical, optical, sensing, and protection components bridge electronic control circuits with the physical world while safeguarding circuits from overcurrent and surges.',
        definitionBn:
          'ইলেকট্রোমেকানিক্যাল, সেন্সর ও প্রোটেকশন কম্পোনেন্টগুলো ইলেকট্রনিক সার্কিটকে বাস্তব জগতের আলো, তাপ, শব্দ ও চুম্বকের সাথে যুক্ত করে এবং ওভারকারেন্ট বা সার্জ থেকে সার্কিটকে রক্ষা করে।',
        basicConcept:
          'একটি ছোট 5V মাইক্রোকন্ট্রোলার সরাসরি 220V ফ্যান চালাতে পারে না — এখানে Relay (ইলেকট্রোম্যাগনেটিক সুইচ) বা Optocoupler (আলোর মাধ্যমে সিগন্যাল স্থানান্তরকারী আইসোলেটর) নিরাপদ সেতু হিসেবে কাজ করে।',
        detailedExplanation:
          '• Relay: কয়েলে লো-ভোল্টেজ (5V/12V) দিলে ম্যাগনেটিক ফিল্ড COM-কে NC (Normally Closed) থেকে NO (Normally Open) কন্টাক্টে সুইচ করে।\n• Optocoupler (যেমন PC817): ভেতরে একটি IR LED ও একটি Phototransistor থাকে — SMPS-এর হাই-ভোল্টেজ প্রাইমারি ও লো-ভোল্টেজ সেকেন্ডারির মধ্যে নিরাপদ ফিডব্যাক আইসোলেশন দেয়।\n• Thermistor: NTC (তাপমাত্রা বাড়লে রেজিস্ট্যান্স কমে — টেম্পারেচার সেন্সিং ও SMPS ইনরাশ কারেন্ট লিমিটিং) এবং PTC (তাপমাত্রা বাড়লে রেজিস্ট্যান্স বাড়ে — রিসেটেবল পলিফিউজ)।\n• LDR (Light Dependent Resistor): আলো বাড়লে রেজিস্ট্যান্স কমে (অন্ধকারে MΩ, আলোতে কয়েক শত Ω)।\n• Hall Sensor ও Reed Switch: চুম্বক ক্ষেত্র শনাক্ত করে (BLDC মোটর ও ডোর সেন্সর)।\n• Crystal Oscillator (যেমন 16MHz): পিজোইলেকট্রিক কোয়ার্টজ ক্রিস্টাল মাইক্রোকন্ট্রোলারের জন্য অত্যন্ত স্থিতিশীল ক্লক পালস তৈরি করে।\n• Protection: Fuse (অতিরিক্ত কারেন্টে গলে সার্কিট কাটে), MOV (ওভারভোল্টেজ সার্জ শোষণ করে)।',
        workingPrinciple:
          'রিলে কয়েল ড্রাইভ করতে সর্বদা একটি ট্রানজিস্টর ও একটি Flyback Diode (1N4007, Cathode পজিটিভের দিকে) ব্যবহার করুন। আর Active Buzzer-এ সরাসরি DC দিলেই বাজে, কিন্তু Passive Buzzer-এ বাজেটোন তৈরি করতে PWM/স্কয়ার ওয়েভ সিগন্যাল দিতে হয়।',
        schematic: 'relay-driver',
        schematicCaption: 'নিরাপদ রিলে / ইন্ডাক্টিভ লোড ড্রাইভার (Flyback Diode প্রোটেকশনসহ)',
        practicalExample:
          'একটি অটোমেটিক নাইট ল্যাম্পে LDR ও 10kΩ রেজিস্টর দিয়ে Voltage Divider বানানো হয়। সন্ধ্যা হলে LDR-এর রেজিস্ট্যান্স বেড়ে যায়, ফলে ডিভাইডার ভোল্টেজ বেড়ে ট্রানজিস্টর ও রিলে অন করে।',
        realWorldApplications: [
          'SMPS পাওয়ার সাপ্লাইয়ে PC817 Optocoupler ও NTC Inrush Limiter',
          'হোম অটোমেশন ও ইনভার্টারে রিলে সুইচিং',
          'Arduino (16MHz) ও ঘড়িতে (32.768kHz) ক্রিস্টাল অসিলেটর',
        ],
        commonMistakes: [
          'অতিরিক্ত কারেন্টের ফিউজ (যেমন 2A-এর জায়গায় 10A) লাগিয়ে দেওয়া — এতে প্রোটেকশন ব্যর্থ হয়ে বোর্ড পুড়ে যায়।',
          'রিলে কয়েলে Flyback Diode উল্টো লাগিয়ে সরাসরি পাওয়ার শর্ট করে ফেলা।',
        ],
        troubleshooting: [
          'ফিউজ কাঁচের ভেতর কালো হয়ে পুড়ে থাকলে আগে ব্রিজ রেক্টিফায়ার বা সুইচিং MOSFET শর্ট আছে কিনা পরীক্ষা করুন।',
          'রিলে ক্লিক শব্দ করলেও লোড না চললে NO-COM কন্টাক্টের কার্বন জমে রেজিস্ট্যান্স বেড়েছে কিনা মাপুন।',
        ],
        revisionNotes: [
          'NTC = তাপ বাড়লে Ω কমে; PTC = তাপ বাড়লে Ω বাড়ে।',
          'Optocoupler আলোর মাধ্যমে বৈদ্যুতিক আইসোলেশন দেয়।',
          'সর্বদা সঠিক অ্যাম্পিয়ার রেটিংয়ের ফিউজ ব্যবহার করুন।',
        ],
        keyTerms: [
          { term: 'Optocoupler', meaningBn: 'বৈদ্যুতিক সংযোগ ছাড়াই আলোর মাধ্যমে সিগন্যাল স্থানান্তরকারী কম্পোনেন্ট' },
          { term: 'NO / NC / COM', meaningBn: 'রিলের Normally Open, Normally Closed এবং Common কন্টাক্ট পিন' },
        ],
        miniQuiz: [
          {
            question: 'আলো বাড়ার সাথে সাথে LDR (Light Dependent Resistor)-এর রেজিস্ট্যান্সের কী পরিবর্তন হয়?',
            options: ['বেড়ে যায়', 'কমে যায়', 'অপরিবর্তিত থাকে', 'শূন্য থেকে অসীম হয়'],
            correctIndex: 1,
            explanation: 'LDR-এ আলো বেশি পড়লে ফোটন চার্জ ক্যারিয়ার মুক্ত করে, ফলে রেজিস্ট্যান্স কমে যায়।',
          },
        ],
        referenceSource: 'Sharp PC817 Optocoupler & Omron G5LE Relay Datasheets.',
      },
    ],
  },
  {
    id: 'mod-09',
    number: 9,
    titleEn: 'Rectifiers and Power Supply Engineering',
    titleBn: 'রেক্টিফায়ার ও পাওয়ার সাপ্লাই (Linear, 78XX, LM317 ও SMPS)',
    summaryBn:
      'AC থেকে DC রূপান্তর, Filtering, Ripple Voltage, Zener ও 7805/7812/LM317 রেগুলেটর, SMPS, Flyback, Buck, Boost, Buck-Boost ও প্রোটেকশন সার্কিট।',
    level: 'Intermediate',
    pathwayLevel: 6,
    imageKey: 'semiconductor',
    topicsChecklist: [
      'AC to DC Conversion Stages: Step-Down → Rectify → Filter → Regulate',
      'Ripple Voltage & Smoothing Capacitors',
      'Linear Power Supply: Zener, 7805, 7812 & LM317 Adjustable',
      'SMPS Architecture & Flyback Converter',
      'DC-DC Converters: Buck, Boost & Buck-Boost',
      'Overcurrent, Overvoltage & Reverse Polarity Protection',
      'Practical Power Supply Design & Thermal Management',
    ],
    lessons: [
      {
        id: 'm9-l1',
        moduleId: 'mod-09',
        titleEn: 'Linear Power Supplies (Bridge, Filter, 7805, LM317) & Ripple Control',
        titleBn: 'লিনিয়ার পাওয়ার সাপ্লাই: ব্রিজ রেক্টিফায়ার, ফিল্টারিং, 7805/LM317 এবং রিপল ভোল্টেজ',
        durationMin: 24,
        level: 'Intermediate',
        definitionEn:
          'A Regulated Linear Power Supply converts AC mains into stable, low-noise DC using a step-down transformer, rectifier, smoothing capacitor, and linear series voltage regulator.',
        definitionBn:
          'রেগুলেটেড লিনিয়ার পাওয়ার সাপ্লাই ৪টি ধাপে (Step-Down, Rectification, Filtering, Regulation) AC ভোল্টেজকে একদম স্থির ও নয়েজমুক্ত DC ভোল্টেজে রূপান্তর করে।',
        basicConcept:
          'ব্রিজ রেক্টিফায়ারের আউটপুট হলো ঢেউ খেলানো (Pulsating) DC। বড় Electrolytic ফিল্টার ক্যাপাসিটর এই ঢেউগুলোকে (Ripple) অনেকটাই সমান করে, আর শেষে 7805 বা LM317 রেগুলেটর লোড বা ইনপুট বদলালেও আউটপুট ভোল্টেজ একদম স্থির রাখে।',
        detailedExplanation:
          '78XX সিরিজ (যেমন 7805 = +5V, 7812 = +12V) ফিক্সড পজিটিভ রেগুলেটর এবং 79XX নেগেটিভ রেগুলেটর। LM7805 সঠিকভাবে কাজ করতে ইনপুটে অন্তত 7.5V–8V (Dropout Voltage ~2V) প্রয়োজন। LM317 হলো জনপ্রিয় অ্যাডজাস্টেবল রেগুলেটর (1.25V থেকে 37V পর্যন্ত), যার আউটপুট Vout = 1.25 × (1 + R2/R1)। লিনিয়ার রেগুলেটরের প্রধান সীমাবদ্ধতা হলো তাপ (Heat): অতিরিক্ত ভোল্টেজ তাপে নষ্ট হয় P_heat = (Vin − Vout) × I_load। যেমন 12V থেকে 5V 1A নিলে (12−5)×1 = 7W তাপ উৎপন্ন হবে — তাই বড় হিটসিঙ্ক বাধ্যতামূলক!',
        workingPrinciple:
          'ফুল-ওয়েভ ব্রিজ রেক্টিফায়ারে রিপল ফ্রিকোয়েন্সি ইনপুট AC ফ্রিকোয়েন্সির দ্বিগুণ (50Hz AC → 100Hz Ripple)। পিক-টু-পিক রিপল ভোল্টেজ Vr = I_load / (f_ripple × C)। ক্যাপাসিটর C যত বড় হবে, রিপল ভোল্টেজ তত কম হবে। রেগুলেটরের অসিলেশন ঠেকাতে ইনপুটে 0.33µF এবং আউটপুটে 0.1µF সিরামিক ক্যাপাসিটর পিনের কাছাকাছি বসাতে হয়।',
        schematic: 'regulator-7805',
        schematicCaption: 'LM7805 রেগুলেটেড 5V পাওয়ার সাপ্লাই স্টেজ (ইনপুট ও আউটপুট ডিকাপলিং ক্যাপাসিটরসহ)',
        formula: {
          expression: 'Vr = I / (2fC) [Full-Wave]   |   Vout(LM317) = 1.25 × (1 + R2/R1)   |   P_heat = (Vin − Vout) × I',
          variables: [
            'Vr = Peak-to-Peak Ripple Voltage (V)',
            'f = AC লাইন ফ্রিকোয়েন্সি (50Hz হলে ফুল-ওয়েভে 2f = 100Hz)',
            'P_heat = রেগুলেটরে অপচয়কৃত তাপশক্তি (Watt)',
          ],
        },
        practicalExample:
          'LM317 দিয়ে 9V আউটপুট পেতে R1 = 240Ω এবং R2 = 1.5kΩ নিলে Vout = 1.25 × (1 + 1500/240) = 9.06V পাওয়া যাবে।',
        realWorldApplications: [
          'সেন্সিটিভ অডিও প্রি-অ্যামপ্লিফায়ার ও প্রিসিশন সেন্সর রেফারেন্স সাপ্লাই',
          'ল্যাবরেটরি বেঞ্চ ভ্যারিয়েবল DC পাওয়ার সাপ্লাই',
        ],
        commonMistakes: [
          '7805-এ 24V ইনপুট দিয়ে 1A লোড চালানো — (24−5)×1 = 19W তাপে আইসি সাথে সাথে থার্মাল শাটডাউন বা নষ্ট হয়ে যাবে।',
          'LM317-এর পিনআউটকে 7805-এর মতো ভাবা! (7805: 1=IN, 2=GND, 3=OUT; কিন্তু LM317: 1=ADJ, 2=OUT, 3=IN!)।',
        ],
        troubleshooting: [
          'আউটপুট ভোল্টেজ লোড লাগালেই কমে গেলে মেইন ফিল্টার ক্যাপাসিটর শুকিয়ে গেছে (High ESR) বা ট্রান্সফরমার কারেন্ট রেটিং কম।',
        ],
        revisionNotes: [
          '7805 পিনআউট: 1=IN, 2=GND, 3=OUT। LM317 পিনআউট: 1=ADJ, 2=OUT, 3=IN।',
          'হাই কারেন্ট ও বড় ভোল্টেজ পার্থক্যে লিনিয়ারের বদলে Buck SMPS ব্যবহার করুন।',
        ],
        keyTerms: [
          { term: 'Ripple Voltage', meaningBn: 'ফিল্টারিংয়ের পর DC আউটপুটে রয়ে যাওয়া অবশিষ্ট AC ঢেউ' },
          { term: 'Dropout Voltage', meaningBn: 'রেগুলেশন ধরে রাখতে ইনপুট ও আউটপুটের ন্যূনতম ভোল্টেজ পার্থক্য' },
        ],
        miniQuiz: [
          {
            question: 'LM7805-এর ইনপুটে 12V দিয়ে আউটপুটে 5V, 0.5A লোড চালালে রেগুলেটরে কত তাপ (Power) নষ্ট হবে?',
            options: ['2.5 W', '3.5 W', '6.0 W', '7.0 W'],
            correctIndex: 1,
            explanation: 'P_heat = (Vin − Vout) × I = (12 − 5) × 0.5 = 3.5 W।',
          },
        ],
        referenceSource: 'Texas Instruments LM78xx & LM317 Official Datasheets.',
      },
      {
        id: 'm9-l2',
        moduleId: 'mod-09',
        titleEn: 'SMPS, Buck, Boost, Buck-Boost & Protection Circuits',
        titleBn: 'SMPS, Buck, Boost, Buck-Boost কনভার্টার এবং পাওয়ার প্রোটেকশন',
        durationMin: 22,
        level: 'Intermediate',
        definitionEn:
          'A Switched-Mode Power Supply (SMPS) transfers energy efficiently (80%–95%) by rapidly switching a MOSFET (20kHz–1MHz) through an inductor or high-frequency transformer using PWM feedback.',
        definitionBn:
          'SMPS (Switched-Mode Power Supply) উচ্চ ফ্রিকোয়েন্সিতে (20kHz–1MHz) MOSFET সুইচিং এবং ইন্ডাক্টর/ফেরাইট ট্রান্সফরমারের মাধ্যমে ৮০%–৯৫% দক্ষতায় ভোল্টেজ রূপান্তর করে।',
        basicConcept:
          'লিনিয়ার রেগুলেটর অতিরিক্ত ভোল্টেজকে তাপে পুড়িয়ে ফেলে, কিন্তু SMPS পানির কল দ্রুত খুলে ও বন্ধ করে (PWM) ঠিক যতটুকু শক্তি দরকার শুধু ততটুকুই ইন্ডাক্টর ও ক্যাপাসিটরে পাঠায় — তাই সাইজ ছোট ও তাপ খুব কম হয়।',
        detailedExplanation:
          '• Buck Converter (Step-Down): উচ্চ DC থেকে কম DC (যেমন 12V → 5V), Vout = D × Vin (যেখানে D = Duty Cycle)।\n• Boost Converter (Step-Up): কম DC থেকে বেশি DC (যেমন 3.7V Li-ion → 5V পাওয়ার ব্যাংক), Vout = Vin / (1 − D)।\n• Buck-Boost: ইনপুটের চেয়ে কম বা বেশি উভয় ভোল্টেজ দিতে পারে।\n• Flyback SMPS: মোবাইল চার্জার ও টিভি পাওয়ার সাপ্লাইয়ে ব্যবহৃত আইসোলেটেড টপোলজি (PC817 অপটোকাপলার + TL431 রেফারেন্স দিয়ে ফিডব্যাক)।\n• Protection: Overcurrent (ফিউজ/শান্ট), Overvoltage (ক্রোবার/TVS), Reverse Polarity (সিরিজ শটকি ডায়োড বা P-MOSFET সার্কিট)।',
        workingPrinciple:
          'Buck কনভার্টারে MOSFET অন হলে কারেন্ট ইন্ডাক্টরের মধ্য দিয়ে লোডে যায় এবং ইন্ডাক্টরে চৌম্বক শক্তি জমে। MOSFET অফ হলে ইন্ডাক্টরের সঞ্চিত শক্তি Catch Schottky Diode (বা Synchronous MOSFET)-এর মাধ্যমে লোডে কারেন্ট সচল রাখে। ফিডব্যাক সার্কিট আউটপুট ভোল্টেজ মেপে PWM Duty Cycle স্বয়ংক্রিয়ভাবে সমন্বয় করে।',
        schematic: 'buck-converter',
        schematicCaption: 'সুইচিং Buck DC-DC কনভার্টার ও প্রোটেকশন ব্লক',
        formula: {
          expression: 'Buck: Vout = D × Vin   |   Boost: Vout = Vin / (1 − D)   |   η = (Pout / Pin) × 100%',
          variables: [
            'D = PWM Duty Cycle (0 থেকে 1 এর মধ্যে)',
            'η = পাওয়ার সাপ্লাই দক্ষতা (Efficiency %)',
          ],
        },
        practicalExample:
          'একটি 12V থেকে 5V Buck কনভার্টারে আদর্শ Duty Cycle D = 5 / 12 ≈ 41.7%। 90% দক্ষতায় 5V 2A (10W) আউটপুট নিতে ইনপুট পাওয়ার লাগবে মাত্র 10W / 0.9 = 11.1W (তাপ লস মাত্র 1.1W, যেখানে 7805-এ হতো 14W!)।',
        realWorldApplications: [
          'মোবাইল ফাস্ট চার্জার, ল্যাপটপ অ্যাডাপ্টর, কম্পিউটার ATX পাওয়ার সাপ্লাই',
          'সোলার MPPT চার্জ কন্ট্রোলার ও অটোমোবাইল 12V-থেকে-5V USB চার্জার',
        ],
        commonMistakes: [
          'হাই-ভোল্টেজ SMPS (প্রাইমারি সাইড ~311V DC) আইসোলেশন ট্রান্সফরমার ও সতর্কতা ছাড়া খোলা অবস্থায় মেরামত করা।',
          'Buck কনভার্টারে সাধারণ ধীরগতির 1N4007 ডায়োড লাগানো (এখানে ফাস্ট Schottky Diode লাগে)।',
        ],
        troubleshooting: [
          'SMPS সম্পূর্ণ ডেড হলে: প্রাইমারি ফিউজ, NTC থার্মিস্টর, ব্রিজ ডায়োড, মেইন 400V ক্যাপাসিটর (আগে ডিসচার্জ করুন!), স্টার্টআপ রেজিস্টর এবং সুইচিং MOSFET/PWM IC ধাপে ধাপে পরীক্ষা করুন।',
          'আউটপুট ভোল্টেজ ওঠানামা করলে (Hiccup Mode) সেকেন্ডারি সাইডে শর্ট ডায়োড বা দুর্বল ফিডব্যাক ক্যাপাসিটর/TL431/PC817 পরীক্ষা করুন।',
        ],
        revisionNotes: [
          'Buck = ভোল্টেজ কমায়; Boost = ভোল্টেজ বাড়ায়; Flyback = আইসোলেটেড SMPS।',
          'SMPS-এর মেইন 400V ক্যাপাসিটরে পাওয়ার বন্ধ করার পরও প্রাণঘাতী চার্জ থাকতে পারে।',
        ],
        keyTerms: [
          { term: 'Duty Cycle (D)', meaningBn: 'একটি PWM সাইকেলে সুইচ কত শতাংশ সময় ON থাকে' },
          { term: 'Flyback Topology', meaningBn: 'অল্প থেকে মাঝারি পাওয়ারে বহুল ব্যবহৃত আইসোলেটেড SMPS ডিজাইন' },
        ],
        miniQuiz: [
          {
            question: 'একটি আদর্শ Buck Converter-এ Vin = 20V এবং PWM Duty Cycle 25% (0.25) হলে Vout কত হবে?',
            options: ['5 V', '10 V', '15 V', '80 V'],
            correctIndex: 0,
            explanation: 'Buck কনভার্টারে Vout = D × Vin = 0.25 × 20V = 5V।',
          },
        ],
        referenceSource: 'Texas Instruments Power Topologies Quick Reference Guide (SLUW001).',
      },
    ],
  },
  {
    id: 'mod-10',
    number: 10,
    titleEn: 'Analog Electronics & Operational Amplifiers',
    titleBn: 'অ্যানালগ ইলেকট্রনিক্স: Op-Amp, ফিল্টার, অসিলেটর ও অডিও অ্যামপ্লিফায়ার',
    summaryBn:
      'Voltage/Current/Power Amplifiers, Op-Amp (Inverting, Non-Inverting, Voltage Follower, Comparator), Oscillators, Low/High/Band-Pass/Notch Filters & Sensor Signal Conditioning।',
    level: 'Intermediate',
    pathwayLevel: 7,
    imageKey: 'instruments',
    topicsChecklist: [
      'Analog Signals & Amplifier Fundamentals (Voltage, Current, Power)',
      'Operational Amplifier (LM358, TL072, LM741)',
      'Inverting, Non-Inverting, Voltage Follower & Comparator',
      'Oscillators & Waveform Generators',
      'Low-Pass, High-Pass, Band-Pass & Notch Filters (Active & Passive)',
      'Audio Amplifier, Microphone Pre-Amp & Sensor Signal Conditioning',
    ],
    lessons: [
      {
        id: 'm10-l1',
        moduleId: 'mod-10',
        titleEn: 'Operational Amplifiers (Op-Amp), Active/Passive Filters & Oscillators',
        titleBn: 'অপারেশনাল অ্যামপ্লিফায়ার (Op-Amp), ফিল্টার ও অসিলেটর সার্কিট',
        durationMin: 22,
        level: 'Intermediate',
        definitionEn:
          'An Operational Amplifier (Op-Amp) is a high-gain differential voltage amplifier whose closed-loop gain and frequency response are precisely determined by external negative feedback components.',
        definitionBn:
          'Op-Amp (যেমন LM358, TL072) হলো অতি উচ্চ গেইনবিশিষ্ট ডিফারেনশিয়াল অ্যামপ্লিফায়ার, যার বাইরে কয়েকটি রেজিস্টর ও ক্যাপাসিটর দিয়ে নিখুঁত অ্যামপ্লিফায়ার, ফিল্টার, কম্প্যারেটর বা বাফার তৈরি করা যায়।',
        basicConcept:
          'নেগেটিভ ফিডব্যাক থাকা অবস্থায় Op-Amp-এর দুটি সোনালি নিয়ম (Golden Rules) মনে রাখুন: (1) ইনপুট পিনে কোনো কারেন্ট প্রবেশ করে না, এবং (2) আউটপুট সর্বদা Inverting (−) ও Non-Inverting (+) পিনের ভোল্টেজ সমান রাখার চেষ্টা করে।',
        detailedExplanation:
          '• Inverting Amplifier: ইনপুট (−) পিনে দেওয়া হয়, Gain Av = −Rf / Rin (আউটপুট 180° উল্টো হয়)।\n• Non-Inverting Amplifier: ইনপুট (+) পিনে, Gain Av = 1 + (Rf / Rin)।\n• Voltage Follower (Buffer): আউটপুট সরাসরি (−) পিনে যুক্ত, Gain = 1 — দুর্বল সেন্সর সিগন্যালকে লোডিং থেকে বাঁচায়।\n• Comparator (ফিডব্যাক ছাড়া, যেমন LM393): V+ > V− হলে আউটপুট HIGH, নতুবা LOW — অটোমেটিক স্ট্রিট লাইট ও থার্মোস্ট্যাটে ব্যবহৃত হয়।\n• Filters: RC Low-Pass Filter কম ফ্রিকোয়েন্সি পাস করে ও হাই-ফ্রিকোয়েন্সি নয়েজ বাদ দেয়; High-Pass Filter উল্টো কাজ করে। Cutoff Frequency fc = 1 / (2πRC)।',
        workingPrinciple:
          'একটি মাইক্রোফোন বা থার্মোকাপল সেন্সর মাত্র কয়েক মিলিভোল্ট সিগন্যাল তৈরি করে। Op-Amp সেই দুর্বল সিগন্যালকে 100× বা 1000× অ্যামপ্লিফাই করে এবং Low-Pass Filter অনাকাঙ্ক্ষিত 50Hz হাম বা RF নয়েজ ছেঁকে ফেলে, যাতে অডিও অ্যামপ্লিফায়ার বা ADC পরিষ্কার সিগন্যাল পায়।',
        schematic: 'opamp-inverting',
        schematicCaption: 'Inverting Op-Amp কনফিগারেশন (Gain Av = −Rf / Rin)',
        formula: {
          expression: 'Av(inv) = −Rf / Rin   |   Av(non-inv) = 1 + Rf / Rin   |   fc = 1 / (2πRC)',
          variables: [
            'Rf = ফিডব্যাক রেজিস্টর, Rin = ইনপুট রেজিস্টর',
            'fc = −3dB কাটঅফ ফ্রিকোয়েন্সি (Hz)',
          ],
        },
        practicalExample:
          'Non-Inverting Op-Amp-এ Rin = 1kΩ ও Rf = 9kΩ হলে Gain = 1 + (9/1) = 10। ইনপুটে 0.2V সেন্সর সিগন্যাল দিলে আউটপুটে একদম 2.0V পাওয়া যাবে।',
        realWorldApplications: [
          'অডিও মিক্সার, ইকুয়ালাইজার ও মাইক্রোফোন প্রি-অ্যামপ্লিফায়ার',
          'মেডিকেল ECG ও ইন্ডাস্ট্রিয়াল লোড-সেল সিগন্যাল কন্ডিশনিং',
        ],
        commonMistakes: [
          'Op-Amp-এর আউটপুট সাপ্লাই ভোল্টেজের বাইরে যেতে পারে না (Clipping হয়); সিঙ্গেল-সাপ্লাই 5V সার্কিটে LM741-এর বদলে LM358 বা Rail-to-Rail Op-Amp ব্যবহার করুন।',
        ],
        troubleshooting: [
          'অডিও সার্কিটে হুইসেল বা অসিলেশন হলে পাওয়ার পিনের কাছে 0.1µF ডিকাপলিং ক্যাপাসিটর এবং ইনপুট তার শিল্ডেড আছে কিনা দেখুন।',
        ],
        revisionNotes: [
          'Inverting Gain = −Rf/Rin; Non-Inverting Gain = 1 + Rf/Rin।',
          'Voltage Follower-এর গেইন 1, এটি ইমপিড্যান্স ম্যাচিং করে।',
          'RC ফিল্টারের কাটঅফ ফ্রিকোয়েন্সি fc = 1 / (2πRC)।',
        ],
        keyTerms: [
          { term: 'Negative Feedback', meaningBn: 'আউটপুটের অংশ (−) ইনপুটে ফিরিয়ে দিয়ে গেইন স্থির ও নির্ভুল করা' },
          { term: 'Cutoff Frequency (fc)', meaningBn: 'যে ফ্রিকোয়েন্সিতে ফিল্টার সিগন্যালকে 70.7% (−3dB)-এ নামিয়ে আনে' },
        ],
        miniQuiz: [
          {
            question: 'Non-Inverting Op-Amp-এ Rf = 40kΩ এবং Rin = 10kΩ হলে ভোল্টেজ গেইন কত হবে?',
            options: ['4', '5', '−4', '0.25'],
            correctIndex: 1,
            explanation: 'Non-Inverting Gain Av = 1 + (Rf / Rin) = 1 + (40 / 10) = 5।',
          },
        ],
        referenceSource: 'Texas Instruments Op Amps for Everyone (SLOD006B) & LM358 Datasheet.',
      },
    ],
  },
  {
    id: 'mod-11',
    number: 11,
    titleEn: 'Digital Electronics & 555 Timer',
    titleBn: 'ডিজিটাল ইলেকট্রনিক্স: বাইনারি, লজিক গেট, ফ্লিপ-ফ্লপ ও 555 টাইমার',
    summaryBn:
      'Binary/Decimal/Octal/Hexadecimal, Logic Gates (AND, OR, NOT, NAND, NOR, XOR, XNOR), Boolean Algebra, De Morgan’s Theorem, Flip-Flops, Counters, Mux, ADC/DAC এবং NE555।',
    level: 'Intermediate',
    pathwayLevel: 7,
    imageKey: 'semiconductor',
    topicsChecklist: [
      'Digital Signals & Number Systems (Binary, Decimal, Octal, Hex)',
      'Logic Gates: AND, OR, NOT, NAND, NOR, XOR, XNOR & Truth Tables',
      'Boolean Algebra & De Morgan’s Theorem',
      'Flip-Flops (SR, JK, D, T), Counters & Registers',
      'Multiplexers (MUX), Demultiplexers (DEMUX), ADC & DAC',
      'Digital ICs (74HCxx, CD40xx) & NE555 Timer (Astable & Monostable)',
    ],
    lessons: [
      {
        id: 'm11-l1',
        moduleId: 'mod-11',
        titleEn: 'Number Systems, Logic Gates, Boolean Algebra, Flip-Flops & NE555 Timer',
        titleBn: 'নাম্বার সিস্টেম, লজিক গেট, বুলিয়ান অ্যালজেব্রা, ফ্লিপ-ফ্লপ ও NE555 টাইমার',
        durationMin: 25,
        level: 'Intermediate',
        definitionEn:
          'Digital Electronics processes discrete binary states (0 = LOW, 1 = HIGH) using combinational logic gates and sequential memory elements like flip-flops, counters, and timers.',
        definitionBn:
          'ডিজিটাল ইলেকট্রনিক্স কেবল দুটি নির্দিষ্ট লজিক লেভেল — 0 (LOW, 0V) এবং 1 (HIGH, 3.3V/5V) ব্যবহার করে লজিক্যাল সিদ্ধান্ত, গণনা ও মেমরি সংরক্ষণ করে।',
        basicConcept:
          'কেন কম্পিউটার বাইনারি (0 ও 1) ব্যবহার করে? কারণ ট্রানজিস্টরকে শুধু সম্পূর্ণ ON (1) বা সম্পূর্ণ OFF (0) রাখা অত্যন্ত দ্রুত, নির্ভুল ও নয়েজ-প্রতিরোধী। Hexadecimal (0–9, A–F) হলো ৪ বিট বাইনারিকে সংক্ষেপে লেখার মাধ্যম (যেমন 1111₂ = F₁₆ = 15₁₀)।',
        detailedExplanation:
          '• Basic & Universal Gates: AND (সব ইনপুট 1 হলেই আউটপুট 1), OR (যেকোনো একটি 1 হলেই 1), NOT (উল্টে দেয়), XOR (ইনপুট ভিন্ন হলে 1)। NAND ও NOR হলো Universal Gate — যেকোনো লজিক সার্কিট কেবল NAND বা NOR দিয়ে বানানো সম্ভব।\n• De Morgan’s Theorem: (A·B)′ = A′ + B′ এবং (A+B)′ = A′·B′।\n• Sequential Logic: Flip-Flop (SR, JK, D, T) ১-বিট মেমরি ধরে রাখে; একাধিক ফ্লিপ-ফ্লপ মিলে Counter ও Shift Register তৈরি হয়। ADC (Analog-to-Digital Converter) বাস্তব সেন্সর ভোল্টেজকে বাইনারিতে বদলায়, আর DAC উল্টো কাজ করে।\n• NE555 Timer IC: বিশ্বের সবচেয়ে জনপ্রিয় ৮-পিন আইসি! Astable Mode-এ এটি ক্রমাগত স্কয়ার ওয়েভ (LED ফ্ল্যাশার/ক্লক পালস) তৈরি করে এবং Monostable Mode-এ একটি নির্দিষ্ট সময়ের One-Shot টাইমার পালস দেয়।',
        workingPrinciple:
          'NE555-এর ভেতরে তিনটি 5kΩ রেজিস্টরের ভোল্টেজ ডিভাইডার (1/3 Vcc ও 2/3 Vcc), দুটি কম্প্যারেটর এবং একটি SR ফ্লিপ-ফ্লপ থাকে। Astable মোডে ক্যাপাসিটর C, R1+R2 দিয়ে 2/3 Vcc পর্যন্ত চার্জ হয় (আউটপুট HIGH), তারপর পিন ৭ (Discharge)-এর মাধ্যমে R2 দিয়ে 1/3 Vcc-এ ডিসচার্জ হয় (আউটপুট LOW)।',
        schematic: 'timer-555',
        schematicCaption: 'NE555 ৮-পিন DIP আইসি পিনআউট ও Astable ফ্রিকোয়েন্সি সূত্র',
        formula: {
          expression: 'f_555 = 1.44 / ((R1 + 2·R2) × C)   |   T_mono = 1.1 × R × C',
          variables: [
            'R1, R2 = টাইমিং রেজিস্টর (Ohm)',
            'C = টাইমিং ক্যাপাসিটর (Farad)',
            'Duty Cycle = (R1 + R2) / (R1 + 2·R2) × 100%',
          ],
        },
        practicalExample:
          'NE555 Astable সার্কিটে R1 = 1kΩ, R2 = 68kΩ এবং C = 10µF নিলে f = 1.44 / ((1000 + 136000) × 0.00001) ≈ 1.05 Hz — প্রতি সেকেন্ডে একবার LED ব্লিঙ্ক করবে!',
        realWorldApplications: [
          'ডিজিটাল ঘড়ি, কাউন্টার, ক্যালকুলেটর ও কম্পিউটার প্রসেসর (ALU)',
          '555 টাইমার দিয়ে PWM ডিসি মোটর কন্ট্রোলার, অ্যালার্ম ও পালস জেনারেটর',
        ],
        commonMistakes: [
          'CMOS লজিক আইসি (যেমন CD4017, 74HC00)-এর অব্যবহৃত ইনপুট পিন খোলা (Floating) রাখা — অব্যবহৃত ইনপুট সর্বদা GND বা Vcc-এ যুক্ত করুন।',
          '555 টাইমারের পিন ৪ (RESET)-কে Vcc-তে যুক্ত না করা এবং পিন ৫ (CTRL)-এ 0.01µF ক্যাপাসিটর বাদ দেওয়া।',
        ],
        troubleshooting: [
          '555 আউটপুট স্থির হয়ে থাকলে পিন ৮-এ Vcc, পিন ১-এ GND, এবং পিন ৪-এ HIGH ভোল্টেজ আছে কিনা মাপুন।',
        ],
        revisionNotes: [
          'NAND এবং NOR হলো Universal Gate।',
          'Binary 1010₂ = Decimal 10₁₀ = Hex A₁₆।',
          'NE555 সাপ্লাই রেঞ্জ সাধারণত 4.5V থেকে 16V DC।',
        ],
        keyTerms: [
          { term: 'Truth Table', meaningBn: 'সম্ভাব্য সব ইনপুটের বিপরীতে লজিক গেটের আউটপুটের তালিকা' },
          { term: 'Flip-Flop', meaningBn: '১ বিট ডিজিটাল তথ্য (0 বা 1) সংরক্ষণকারী সার্কিট' },
        ],
        miniQuiz: [
          {
            question: 'নিচের কোন দুটি গেটকে "Universal Logic Gate" বলা হয়?',
            options: ['AND ও OR', 'NAND ও NOR', 'XOR ও XNOR', 'NOT ও AND'],
            correctIndex: 1,
            explanation: 'কেবল NAND অথবা কেবল NOR গেট ব্যবহার করে অন্য যেকোনো লজিক গেট তৈরি করা যায়।',
          },
        ],
        referenceSource: 'Floyd, Digital Fundamentals (11th Ed.) & TI NE555 Datasheet (SLFS022I).',
      },
    ],
  },
  {
    id: 'mod-12',
    number: 12,
    titleEn: 'Microcontrollers & Embedded Systems',
    titleBn: 'মাইক্রোকন্ট্রোলার ও এমবেডেড সিস্টেম (Arduino, ESP32 ও IoT)',
    summaryBn:
      'Microcontroller Fundamentals, Arduino Uno/Nano, ESP8266/ESP32, Raspberry Pi, GPIO, PWM, ADC, Embedded C, LCD/OLED, Relay/Motor Control, UART, SPI, I2C ও IoT।',
    level: 'Intermediate',
    pathwayLevel: 8,
    imageKey: 'projects',
    topicsChecklist: [
      'Microcontroller Architecture (CPU, Flash, SRAM, Peripherals)',
      'Arduino Uno, Arduino Nano, ESP8266, ESP32 & Raspberry Pi',
      'GPIO: Digital Input/Output, Pull-Up/Pull-Down, Analog Input (ADC) & PWM',
      'Embedded C/C++ Firmware Structure (setup & loop)',
      'Interfacing: Sensors, 16x2 LCD, OLED, Relays & Motors',
      'Communication Protocols: UART, SPI & I2C',
      'IoT Fundamentals & Smart Automation',
    ],
    lessons: [
      {
        id: 'm12-l1',
        moduleId: 'mod-12',
        titleEn: 'Arduino, ESP32, GPIO, PWM, ADC & Communication Protocols (UART, I2C, SPI)',
        titleBn: 'Arduino ও ESP32: GPIO, PWM, ADC এবং UART, I2C, SPI কমিউনিকেশন প্রোটোকল',
        durationMin: 24,
        level: 'Intermediate',
        definitionEn:
          'A Microcontroller (MCU) is a compact single-chip computer integrating a CPU core, Flash program memory, RAM, timers, ADC, and GPIO pins to sense and control hardware in real time.',
        definitionBn:
          'মাইক্রোকন্ট্রোলার হলো একটি একক চিপের ভেতরে সম্পূর্ণ ক্ষুদ্র কম্পিউটার (CPU + Flash + RAM + ADC + GPIO), যা প্রোগ্রাম (Embedded C) অনুযায়ী সেন্সর পড়ে এবং রিয়েল-টাইমে মোটর, রিলে বা ডিসপ্লে নিয়ন্ত্রণ করে।',
        basicConcept:
          'Arduino Uno (ATmega328P, 5V লজিক, 16MHz) শেখার জন্য অসাধারণ; আর ESP32 (3.3V লজিক, Dual-Core 240MHz, বিল্ট-ইন Wi-Fi ও Bluetooth) আধুনিক IoT ও স্মার্ট অটোমেশনের সেরা চিপ। অন্যদিকে Raspberry Pi হলো পূর্ণাঙ্গ Linux সিঙ্গেল-বোর্ড কম্পিউটার।',
        detailedExplanation:
          '• GPIO & PWM: ডিজিটাল পিন 0/1 ইনপুট-আউটপুট দেয় (Arduino Uno পিন প্রতি সর্বোচ্চ 20mA নিরাপদ!)। PWM (Pulse Width Modulation) দ্রুত অন-অফ পালসের মাধ্যমে LED-এর উজ্জ্বলতা বা DC মোটরের গতি নিয়ন্ত্রণ করে।\n• ADC: Arduino Uno-তে 10-bit ADC (0–1023 ধাপ, 5V/1024 ≈ 4.88mV রেজোলিউশন) এবং ESP32-তে 12-bit ADC (0–4095) থাকে।\n• সিরিয়াল প্রোটোকল:\n  1) UART (TX, RX — ২ তার): সিরিয়াল মনিটর, GPS, GSM ও Bluetooth মডিউল।\n  2) I2C (SDA, SCL — ২ তার, অ্যাড্রেসভিত্তিক): 16x2 I2C LCD, OLED, RTC ও বহু সেন্সর একসাথে।\n  3) SPI (MOSI, MISO, SCK, CS — ৪ তার, অতি দ্রুত): SD কার্ড, TFT ডিসপ্লে ও LoRa মডিউল।',
        workingPrinciple:
          'মাইক্রোকন্ট্রোলারের GPIO পিন থেকে কখনোই সরাসরি রিলে কয়েল বা ডিসি মোটর চালাবেন না! পিনের কারেন্ট লিমিট (20mA Arduino / 12mA ESP32) ছাড়িয়ে গেলে MCU চিপ স্থায়ীভাবে নষ্ট হয়ে যায়। সর্বদা মাঝখানে ট্রানজিস্টর, MOSFET বা L298N/TB6612 মোটর ড্রাইভার ব্যবহার করুন এবং উভয়ের GND কমন (Common Ground) রাখুন।',
        schematic: 'mcu-gpio',
        schematicCaption: 'মাইক্রোকন্ট্রোলার GPIO থেকে 220Ω রেজিস্টর ও LED নিরাপদ ইন্টারফেসিং',
        formula: {
          expression: 'V_measured = (ADC_raw / (2^N − 1)) × V_ref',
          variables: [
            'N = ADC বিট রেজোলিউশন (Arduino: 10-bit → 1023; ESP32: 12-bit → 4095)',
            'V_ref = রেফারেন্স ভোল্টেজ (5.0V বা 3.3V)',
          ],
        },
        practicalExample:
          'Arduino Uno-র A0 পিনে (Vref = 5V) analogRead(A0) মান 512 এলে ইনপুট ভোল্টেজ হবে (512 / 1023) × 5.0V ≈ 2.50V।',
        realWorldApplications: [
          'স্মার্ট হোম অটোমেশন, সোলার মনিটরিং, ইন্ডাস্ট্রিয়াল অটোমেশন ও রোবোটিক্স',
          'মেডিকেল পোর্টেবল মিটার ও এগ্রিকালচারাল অটো-ইরিগেশন সিস্টেম',
        ],
        commonMistakes: [
          'ESP32/ESP8266-এর 3.3V GPIO পিনে সরাসরি 5V সিগন্যাল দেওয়া (এতে চিপ পুড়ে যায় — Logic Level Shifter বা Voltage Divider ব্যবহার করুন)।',
          'এক্সটার্নাল পাওয়ার সাপ্লাই ও Arduino-র GND একসাথে কমন না করা।',
        ],
        troubleshooting: [
          'I2C LCD বা OLED কাজ না করলে প্রথমে I2C Scanner স্কেচ চালিয়ে ডিভাইস অ্যাড্রেস (সাধারণত 0x27 বা 0x3C) নিশ্চিত করুন এবং SDA/SCL উল্টো হয়েছে কিনা দেখুন।',
        ],
        revisionNotes: [
          'Arduino Uno = 5V লজিক, 10-bit ADC; ESP32 = 3.3V লজিক, Wi-Fi/BLE, 12-bit ADC।',
          'UART = TX/RX; I2C = SDA/SCL; SPI = MOSI/MISO/SCK/CS।',
          'এক্সটার্নাল লোডের সাথে সবসময় Common GND সংযুক্ত রাখুন।',
        ],
        keyTerms: [
          { term: 'PWM (Pulse Width Modulation)', meaningBn: 'ডিজিটাল পালসের প্রস্থ পরিবর্তন করে গড় পাওয়ার নিয়ন্ত্রণ পদ্ধতি' },
          { term: 'I2C Bus', meaningBn: 'মাত্র ২টি তারে (SDA, SCL) একাধিক ডিভাইস যুক্ত করার কমিউনিকেশন প্রোটোকল' },
        ],
        miniQuiz: [
          {
            question: 'I2C কমিউনিকেশন প্রোটোকলে কোন দুটি সিগন্যাল লাইন ব্যবহৃত হয়?',
            options: ['TX এবং RX', 'SDA এবং SCL', 'MOSI এবং MISO', 'VCC এবং PWM'],
            correctIndex: 1,
            explanation: 'I2C প্রোটোকল Serial Data (SDA) এবং Serial Clock (SCL) এই দুটি লাইন ব্যবহার করে।',
          },
        ],
        referenceSource: 'Microchip ATmega328P & Espressif ESP32 Technical Reference Manuals.',
      },
    ],
  },
];
