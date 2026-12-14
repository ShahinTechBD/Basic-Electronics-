import type { CurriculumModule } from '../types/academy';

export const CURRICULUM_PART_1: CurriculumModule[] = [
  {
    id: 'mod-01',
    number: 1,
    titleEn: 'Introduction to Electronics',
    titleBn: 'ইলেকট্রনিক্স পরিচিতি (শূন্য থেকে শুরু)',
    summaryBn:
      'ইলেকট্রনিক্স কী, বিদ্যুৎ কীভাবে কাজ করে, Voltage, Current, Resistance, AC বনাম DC এবং সার্কিট ডায়াগ্রাম পড়ার মৌলিক ভিত্তি।',
    level: 'Beginner',
    pathwayLevel: 1,
    imageKey: 'hero',
    topicsChecklist: [
      'What is Electronics? & Electricity',
      'Electrical vs Electronics Engineering',
      'History & Applications of Electronics',
      'Analog vs Digital Electronics',
      'Active vs Passive Components',
      'Voltage, Current, Resistance, Power, Energy, Frequency',
      'AC and DC · Electron Flow vs Conventional Current',
      'Conductors, Insulators & Semiconductors',
      'Open Circuit, Closed Circuit, Short Circuit',
      'Ground and Earth · Circuit Symbols & Diagrams',
    ],
    lessons: [
      {
        id: 'm1-l1',
        moduleId: 'mod-01',
        titleEn: 'What is Electronics, Electricity, Voltage, Current & Resistance?',
        titleBn: 'ইলেকট্রনিক্স ও বিদ্যুৎ কী? ভোল্টেজ, কারেন্ট এবং রেজিস্ট্যান্সের সহজ ধারণা',
        durationMin: 18,
        level: 'Beginner',
        definitionEn:
          'Electronics is the branch of engineering that controls the flow of electrons through semiconductor and passive components to process information, amplify signals, or regulate power.',
        definitionBn:
          'ইলেকট্রনিক্স হলো বিজ্ঞানের সেই শাখা যেখানে সেমিকন্ডাক্টর ও বিভিন্ন কম্পোনেন্টের মাধ্যমে ইলেকট্রনের প্রবাহকে নিখুঁতভাবে নিয়ন্ত্রণ করে তথ্য প্রক্রিয়াকরণ, সিগন্যাল অ্যামপ্লিফিকেশন বা পাওয়ার কন্ট্রোল করা হয়।',
        basicConcept:
          'একটি পানির ট্যাংক ও পাইপের কথা ভাবুন। ট্যাংকের পানির চাপ হলো Voltage (V), পাইপ দিয়ে প্রবাহিত পানির পরিমাণ হলো Current (I), আর পাইপের সরু অংশ বা বাধা হলো Resistance (R)। চাপ (Voltage) বেশি হলে পানি (Current) বেশি প্রবাহিত হয়, আর বাধা (Resistance) বেশি হলে প্রবাহ কমে যায়।',
        detailedExplanation:
          'Electrical Engineering সাধারণত উচ্চ ভোল্টেজে বিদ্যুৎ উৎপাদন ও বিতরণ (Power Generation & Transmission) নিয়ে কাজ করে, যেখানে Electronics Engineering কম ভোল্টেজে (যেমন 3.3V, 5V, 12V) Transistor, Diode ও IC দিয়ে সিগন্যাল ও লজিক নিয়ন্ত্রণ করে। ইলেকট্রনিক্সে দুই ধরনের কম্পোনেন্ট থাকে: Passive Components (Resistor, Capacitor, Inductor — যারা বাইরে থেকে পাওয়ার যোগ করে সিগন্যাল বাড়াতে পারে না) এবং Active Components (Transistor, MOSFET, Op-Amp, IC — যারা সিগন্যালকে Amplify বা Switch করতে পারে)। আবার সিগন্যাল অনুযায়ী Analog Electronics নিরবচ্ছিন্ন পরিবর্তনশীল সিগন্যাল (যেমন অডিও) এবং Digital Electronics শুধু দুইটি স্টেট 0 (LOW) ও 1 (HIGH) নিয়ে কাজ করে।',
        workingPrinciple:
          'পরমাণুর বাইরের কক্ষপথের মুক্ত ইলেকট্রন যখন কোনো Voltage Source (যেমন ব্যাটারি)-এর চাপে নেগেটিভ (−) প্রান্ত থেকে পজিটিভ (+) প্রান্তে চলে, তাকে Electron Flow বলে। তবে সার্কিট বিশ্লেষণে ঐতিহাসিকভাবে পজিটিভ (+) থেকে নেগেটিভ (−)-এর দিককে Conventional Current ধরা হয়। তামা ও অ্যালুমিনিয়াম হলো Conductor (সহজে কারেন্ট চলে), প্লাস্টিক ও কাঁচ হলো Insulator (কারেন্ট চলে না), আর সিলিকন ও জার্মেনিয়াম হলো Semiconductor (নিয়ন্ত্রিতভাবে কারেন্ট চালানো যায়)।',
        schematic: 'basic-circuit',
        schematicCaption: 'একটি সম্পূর্ণ Closed Circuit: 12V DC Source, 1kΩ Resistor ও Ground রেফারেন্স',
        formula: {
          expression: 'V = I × R   |   P = V × I   |   E = P × t',
          variables: [
            'V = Voltage (Volt, V)',
            'I = Current (Ampere, A)',
            'R = Resistance (Ohm, Ω)',
            'P = Electrical Power (Watt, W)',
            'E = Electrical Energy (Joule বা Wh)',
          ],
        },
        practicalExample:
          'যদি একটি 12V ব্যাটারির সাথে 1kΩ (1000Ω) রেজিস্টর যুক্ত করা হয়, তবে সার্কিটে কারেন্ট হবে I = 12V / 1000Ω = 0.012A বা 12mA। এই রেজিস্টরে ব্যয়িত পাওয়ার P = 12V × 0.012A = 0.144W (144mW), তাই একটি সাধারণ 1/4W (0.25W) রেজিস্টর নিরাপদে ব্যবহার করা যাবে।',
        realWorldApplications: [
          'মোবাইল চার্জার ও ল্যাপটপ অ্যাডাপ্টর (AC থেকে DC পাওয়ার কনভার্সন)',
          'স্মার্টফোন, কম্পিউটার ও মাইক্রোকন্ট্রোলার সিস্টেম (Digital Electronics)',
          'অডিও অ্যামপ্লিফায়ার ও মেডিকেল সেন্সর (Analog Electronics)',
        ],
        commonMistakes: [
          'Voltage এবং Current-কে এক মনে করা (ব্যাটারিতে 12V থাকলেও সার্কিট খোলা থাকলে Current শূন্য থাকে)।',
          'LED-কে সরাসরি 9V বা 12V ব্যাটারিতে সিরিজ রেজিস্টর ছাড়া লাগানো — এতে LED সাথে সাথে পুড়ে যায়।',
          'Ground (0V রেফারেন্স) ও Earth (নিরাপত্তা আর্থিং)-এর পার্থক্য না বোঝা।',
        ],
        troubleshooting: [
          'Open Circuit (খোলা সার্কিট): কোনো তার ছিঁড়ে গেলে বা সুইচ অফ থাকলে কারেন্ট = 0A হবে; মাল্টিমিটারের Continuity Mode দিয়ে সংযোগ চেক করুন।',
          'Short Circuit (শর্ট সার্কিট): পজিটিভ (+) ও নেগেটিভ (−) সরাসরি যুক্ত হলে অতিরিক্ত কারেন্ট প্রবাহিত হয়ে ফিউজ উড়ে যায় বা ব্যাটারি গরম হয় — পাওয়ার বন্ধ করে রেজিস্ট্যান্স মাপুন।',
        ],
        revisionNotes: [
          'Voltage হলো বৈদ্যুতিক চাপ (একক: Volt), Current হলো চার্জ প্রবাহের হার (একক: Ampere), Resistance হলো বাধা (একক: Ohm)।',
          'DC (Direct Current) একদিকে প্রবাহিত হয় (ব্যাটারি); AC (Alternating Current) প্রতি সেকেন্ডে দিক পরিবর্তন করে (বাংলাদেশে 50Hz)।',
          'Closed Circuit ছাড়া কখনোই কারেন্ট প্রবাহিত হয় না।',
        ],
        keyTerms: [
          { term: 'Voltage (Potential Difference)', meaningBn: 'দুই বিন্দুর মধ্যে বৈদ্যুতিক বিভব পার্থক্য বা চাপ' },
          { term: 'Semiconductor', meaningBn: 'অর্ধপরিবাহী পদার্থ (যেমন Silicon), যা আধুনিক চিপের মূল ভিত্তি' },
          { term: 'Short Circuit', meaningBn: 'খুব কম বা শূন্য রেজিস্ট্যান্সের অনাকাঙ্ক্ষিত পথ যেখানে বিপজ্জনক কারেন্ট চলে' },
        ],
        miniQuiz: [
          {
            question: 'একটি 12V DC সাপ্লাইয়ের সাথে 600Ω রেজিস্টর সংযুক্ত করলে সার্কিটে কত কারেন্ট প্রবাহিত হবে?',
            options: ['2 mA', '20 mA', '200 mA', '0.5 A'],
            correctIndex: 1,
            explanation: 'Ohm’s Law অনুযায়ী I = V / R = 12 / 600 = 0.02 A = 20 mA।',
          },
          {
            question: 'নিচের কোনটি একটি Active Component?',
            options: ['Carbon Film Resistor', 'Ceramic Capacitor', 'NPN Transistor', 'Ferrite Inductor'],
            correctIndex: 2,
            explanation: 'Transistor একটি Active Component কারণ এটি সিগন্যাল অ্যামপ্লিফাই ও সুইচ করতে পারে।',
          },
        ],
        referenceSource: 'Horowitz & Hill, The Art of Electronics (3rd Ed.), Chapter 1; IEC 60617 Graphical Symbols.',
      },
      {
        id: 'm1-l2',
        moduleId: 'mod-01',
        titleEn: 'AC vs DC, Ground, Circuit Symbols & Reading Schematics',
        titleBn: 'AC ও DC কারেন্ট, গ্রাউন্ড (Ground) এবং সার্কিট ডায়াগ্রাম পড়ার নিয়ম',
        durationMin: 16,
        level: 'Beginner',
        definitionEn:
          'A Circuit Schematic is a standardized graphical representation of an electronic circuit using international IEC/IEEE symbols to show electrical connections clearly.',
        definitionBn:
          'সার্কিট স্কিম্যাটিক হলো আন্তর্জাতিক প্রতীক (Symbol) ব্যবহার করে আঁকা একটি ইলেকট্রনিক সার্কিটের নকশা, যা দেখায় কোন কম্পোনেন্টের কোন পিন কীভাবে যুক্ত।',
        basicConcept:
          'বাড়ি বানানোর আগে যেমন আর্কিটেক্ট নকশা আঁকেন, তেমনি সার্কিট বানানো বা রিপেয়ার করার আগে Schematic Diagram পড়তে হয়। এতে তারের আসল দৈর্ঘ্য নয়, বরং কোন Node কার সাথে সংযুক্ত তা দেখানো হয়।',
        detailedExplanation:
          'Direct Current (DC)-এ ভোল্টেজের পোলারিটি স্থির থাকে (+ এবং −)। ব্যাটারি, সোলার প্যানেল ও মোবাইল চার্জারের আউটপুট DC। Alternating Current (AC)-এ ভোল্টেজ ও কারেন্ট প্রতি সেকেন্ডে ৫০ বার (50Hz) বা ৬০ বার (60Hz) দিক পরিবর্তন করে। সার্কিটে Ground (GND) হলো 0V রেফারেন্স পয়েন্ট, যার সাপেক্ষে অন্য সব বিন্দুর ভোল্টেজ মাপা হয়। আর Earth হলো নিরাপত্তার জন্য মাটির সাথে সরাসরি সংযোগ, যাতে বডিতে লিকেজ কারেন্ট এলে শক না লাগে।',
        workingPrinciple:
          'স্কিম্যাটিকে দুটি তার একে অপরের ওপর দিয়ে গেলে এবং মিলনস্থলে কালো বিন্দু (Junction Dot) থাকলে তারা সংযুক্ত; ডট না থাকলে তারা কেবল ক্রস করেছে, যুক্ত নয়। ডায়াগ্রাম পড়ার সময় সাধারণত বাম দিক থেকে ইনপুট (Input), মাঝখানে প্রসেসিং ও ডান দিকে আউটপুট (Output) এবং উপরের দিকে পজিটিভ সাপ্লাই (+Vcc) ও নিচে Ground (GND) থাকে।',
        schematic: 'multimeter-probe',
        schematicCaption: 'সার্কিট প্রতীক এবং ডিসি ভোল্টেজ/কারেন্ট পরিমাপের সঠিক নিয়ম',
        formula: {
          expression: 'f = 1 / T   |   T = 1 / f',
          variables: [
            'f = Frequency (Hertz, Hz)',
            'T = Time Period (Second, s)',
          ],
        },
        practicalExample:
          'বাংলাদেশের মেইনস AC সাপ্লাই 50Hz। অর্থাৎ একটি পূর্ণ সাইকেলের সময়কাল T = 1 / 50 = 0.02 সেকেন্ড বা 20ms। প্রতি সেকেন্ডে কারেন্ট ১০০ বার শূন্য বিন্দু অতিক্রম করে।',
        realWorldApplications: [
          'পিসিবি রিপেয়ারের সময় বোর্ডের ফল্ট খুঁজে বের করা',
          'নতুন প্রজেক্ট তৈরি করার আগে ব্রেডবোর্ডে সঠিক কানেকশন দেওয়া',
        ],
        commonMistakes: [
          'দুটি ক্রসিং তারে ডট না থাকা সত্ত্বেও তাদের শর্ট করে দেওয়া।',
          'ব্যাটারির পজিটিভ ও নেগেটিভ উল্টো করে যুক্ত করা (Reverse Polarity)।',
        ],
        troubleshooting: [
          'সার্কিট কাজ না করলে প্রথমে পাওয়ার সাপ্লাই থেকে শুরু করে প্রতিটি নোডের ভোল্টেজ GND-এর সাপেক্ষে মাপুন।',
        ],
        revisionNotes: [
          'DC = স্থির পোলারিটি, 0Hz; AC = পরিবর্তনশীল পোলারিটি, 50/60Hz।',
          'Junction Dot = সংযুক্ত তার; No Dot = অসংযুক্ত ক্রসিং।',
          'GND হলো সার্কিটের 0V রেফারেন্স।',
        ],
        keyTerms: [
          { term: 'Frequency (Hz)', meaningBn: 'প্রতি সেকেন্ডে পূর্ণ সাইকেলের সংখ্যা' },
          { term: 'Ground (GND)', meaningBn: 'সার্কিটের সাধারণ 0V রেফারেন্স লাইন' },
        ],
        miniQuiz: [
          {
            question: '50 Hz AC সিগন্যালের একটি পূর্ণ সাইকেলের সময়কাল (Period) কত?',
            options: ['10 ms', '20 ms', '50 ms', '100 ms'],
            correctIndex: 1,
            explanation: 'T = 1 / f = 1 / 50 = 0.02s = 20 ms।',
          },
        ],
        referenceSource: 'IEEE Std 315 Graphic Symbols for Electrical and Electronics Diagrams.',
      },
    ],
  },
  {
    id: 'mod-02',
    number: 2,
    titleEn: 'Electrical Fundamentals & Circuit Analysis',
    titleBn: 'ইলেকট্রিক্যাল ফান্ডামেন্টালস ও সার্কিট অ্যানালাইসিস',
    summaryBn:
      'Ohm’s Law, Series-Parallel সার্কিট, KCL, KVL, Voltage & Current Divider, SI Prefixes এবং AC Waveforms (RMS, Peak, Phase, Power Factor)।',
    level: 'Beginner',
    pathwayLevel: 2,
    imageKey: 'instruments',
    topicsChecklist: [
      'Voltage, Potential Difference, Current, Resistance & Conductance',
      'Ohm’s Law, Electrical Power & Electrical Energy',
      'Series, Parallel & Series-Parallel Circuits',
      'Kirchhoff’s Current Law (KCL) & Voltage Law (KVL)',
      'Voltage Divider & Current Divider Rules',
      'Electrical Units & SI Prefixes (p, n, µ, m, k, M, G)',
      'AC Waveforms: Peak, RMS, Average, Peak-to-Peak',
      'Frequency, Period, Phase Difference & Power Factor',
    ],
    lessons: [
      {
        id: 'm2-l1',
        moduleId: 'mod-02',
        titleEn: 'Ohm’s Law, Series-Parallel Circuits, KCL & KVL',
        titleBn: 'ওহমের সূত্র, সিরিজ-প্যারালাল সার্কিট এবং কারশফের সূত্র (KCL & KVL)',
        durationMin: 22,
        level: 'Beginner',
        definitionEn:
          'Ohm’s Law states that current through a linear resistor is directly proportional to voltage and inversely proportional to resistance (I = V/R). Kirchhoff’s Laws govern current conservation at nodes (KCL) and voltage conservation around closed loops (KVL).',
        definitionBn:
          'ওহমের সূত্র অনুযায়ী স্থির তাপমাত্রায় কোনো রোধকের মধ্য দিয়ে প্রবাহিত কারেন্ট ভোল্টেজের সমানুপাতিক ও রেজিস্ট্যান্সের ব্যস্তানুপাতিক। কারশফের সূত্র (KCL ও KVL) জটিল সার্কিটের প্রতিটি শাখার কারেন্ট ও ভোল্টেজ নির্ণয় করতে ব্যবহৃত হয়।',
        basicConcept:
          'Series সার্কিটে সব কম্পোনেন্ট এক লাইনে থাকে — তাই সবার মধ্য দিয়ে একই কারেন্ট যায় কিন্তু ভোল্টেজ ভাগ হয়ে যায়। Parallel সার্কিটে প্রতিটি শাখা সরাসরি সাপ্লাইয়ের সাথে যুক্ত — তাই সবার ভোল্টেজ সমান থাকে কিন্তু কারেন্ট ভাগ হয়ে যায়।',
        detailedExplanation:
          'Kirchhoff’s Current Law (KCL): কোনো জাংশন বা নোডে যতটা কারেন্ট প্রবেশ করে, ঠিক ততটাই বের হয়ে যায় (ΣI_in = ΣI_out)। Kirchhoff’s Voltage Law (KVL): একটি বদ্ধ লুপে সোর্স ভোল্টেজের যোগফল সমস্ত ভোল্টেজ ড্রপের যোগফলের সমান (ΣV = 0)। এ ছাড়া Conductance (G = 1/R, একক Siemens) হলো কারেন্ট প্রবাহে সহায়তার পরিমাপ। ইলেকট্রনিক্সে SI Prefixes খুবই জরুরি: 1 mA = 10⁻³ A, 1 µF = 10⁻⁶ F, 1 nF = 10⁻⁹ F, 1 pF = 10⁻¹² F, 1 kΩ = 10³ Ω, 1 MΩ = 10⁶ Ω।',
        workingPrinciple:
          'একটি Series-Parallel সার্কিট সমাধান করার সময় প্রথমে ভেতরের প্যারালাল শাখাগুলোর সমতুল্য রেজিস্ট্যান্স (R_p = (R2×R3)/(R2+R3)) বের করুন, তারপর সেটি সিরিজ রেজিস্টরের (R1) সাথে যোগ করে মোট রেজিস্ট্যান্স (R_total) বের করুন। এরপর মোট কারেন্ট I_total = V / R_total নির্ণয় করে প্রতিটি অংশের ভোল্টেজ ড্রপ (V = I × R) হিসাব করুন।',
        schematic: 'series-parallel',
        schematicCaption: 'Series-Parallel নেটওয়ার্ক: R1 সিরিজে এবং R2 || R3 প্যারালালে সংযুক্ত',
        formula: {
          expression: 'R_series = R1 + R2   |   1/R_parallel = 1/R1 + 1/R2   |   ΣI_in = ΣI_out',
          variables: [
            'R_series = সিরিজ রেজিস্ট্যান্সের যোগফল',
            'R_parallel = প্যারালাল সমতুল্য রেজিস্ট্যান্স (সর্বদা সবচেয়ে ছোট রেজিস্টরের চেয়েও কম হয়)',
            'G = 1/R = Conductance (Siemens, S)',
          ],
        },
        practicalExample:
          'ধরা যাক Vs = 12V, R1 = 100Ω সিরিজে, এবং R2 = 200Ω ও R3 = 200Ω প্যারালালে আছে। প্রথমে R2 || R3 = (200×200)/(200+200) = 100Ω। মোট রেজিস্ট্যান্স R_total = 100Ω + 100Ω = 200Ω। মোট কারেন্ট I = 12V / 200Ω = 60mA। R1-এ ড্রপ = 60mA × 100Ω = 6V, এবং R2 ও R3-এর প্রত্যেকের ভেতর দিয়ে 30mA করে কারেন্ট প্রবাহিত হবে।',
        realWorldApplications: [
          'বাসাবাড়ির লাইট-ফ্যান প্যারালাল ওয়্যারিং (যাতে একটি নষ্ট হলেও অন্যগুলো চলে)',
          'ব্যাটারি সেল সিরিজে যুক্ত করে ভোল্টেজ বাড়ানো (যেমন 3S Li-ion = 11.1V) ও প্যারালালে যুক্ত করে ক্যাপাসিটি বাড়ানো',
        ],
        commonMistakes: [
          'প্যারালাল রেজিস্ট্যান্স বের করার সময় 1/R_eq বের করে শেষে উল্টাতে (reciprocal নিতে) ভুলে যাওয়া।',
          'mA ও A একক না মিলিয়ে সরাসরি সূত্রে বসিয়ে ভুল মান বের করা।',
        ],
        troubleshooting: [
          'যদি সিরিজ সার্কিটে একটি কম্পোনেন্ট ওপেন হয়ে যায়, পুরো সার্কিটে কারেন্ট শূন্য হয়ে যাবে এবং ওপেন কম্পোনেন্টের দুই প্রান্তে পুরো সাপ্লাই ভোল্টেজ দেখা যাবে।',
        ],
        revisionNotes: [
          'Series: কারেন্ট সমান, ভোল্টেজ ভাগ হয়।',
          'Parallel: ভোল্টেজ সমান, কারেন্ট ভাগ হয়।',
          'KCL নোডে প্রযোজ্য, KVL বদ্ধ লুপে প্রযোজ্য।',
        ],
        keyTerms: [
          { term: 'KCL (Kirchhoff’s Current Law)', meaningBn: 'কোনো নোডে আগত মোট কারেন্ট = নির্গত মোট কারেন্ট' },
          { term: 'KVL (Kirchhoff’s Voltage Law)', meaningBn: 'কোনো বদ্ধ লুপের সকল ভোল্টেজের বীজগাণিতিক যোগফল শূন্য' },
        ],
        miniQuiz: [
          {
            question: 'দুটি 100Ω রেজিস্টর প্যারালালে যুক্ত করলে সমতুল্য রেজিস্ট্যান্স কত হবে?',
            options: ['200 Ω', '100 Ω', '50 Ω', '25 Ω'],
            correctIndex: 2,
            explanation: 'সমান মানের দুটি রেজিস্টর প্যারালালে থাকলে R_eq = R / 2 = 100 / 2 = 50 Ω।',
          },
        ],
        referenceSource: 'Boylestad, Introductory Circuit Analysis (13th Ed.), Chapters 4–7.',
      },
      {
        id: 'm2-l2',
        moduleId: 'mod-02',
        titleEn: 'Voltage Divider, Current Divider & AC Waveforms (RMS, Peak, PF)',
        titleBn: 'ভোল্টেজ ডিভাইডার, কারেন্ট ডিভাইডার এবং AC ওয়েভফর্ম (RMS, Peak ও Power Factor)',
        durationMin: 20,
        level: 'Beginner',
        definitionEn:
          'A Voltage Divider scales an input voltage down proportionally using series resistors. For sinusoidal AC, RMS voltage represents the equivalent DC heating value (V_rms = V_peak / √2).',
        definitionBn:
          'ভোল্টেজ ডিভাইডার দুটি সিরিজ রেজিস্টর ব্যবহার করে ইনপুট ভোল্টেজকে নির্দিষ্ট অনুপাতে কমিয়ে আউটপুটে প্রদান করে। AC সিগন্যালের RMS মান হলো সেই সমতুল্য DC ভোল্টেজ যা একই পরিমাণ তাপ বা পাওয়ার উৎপন্ন করে।',
        basicConcept:
          'আপনার কাছে 12V সাপ্লাই আছে কিন্তু মাইক্রোকন্ট্রোলারের ADC পিনে সর্বোচ্চ 3.3V দেওয়া যায় — এখানে দুটি রেজিস্টর দিয়ে Voltage Divider তৈরি করে নিরাপদে ভোল্টেজ মাপা যায়। আবার AC 220V বলতে আমরা আসলে RMS মান বুঝি, যার Peak মান প্রায় 311V!',
        detailedExplanation:
          'Voltage Divider সূত্র: Vout = Vin × [R2 / (R1 + R2)]। তবে মনে রাখবেন, Voltage Divider থেকে বেশি কারেন্ট লোড চালানো যায় না; এটি শুধু সেন্সর সিগন্যাল বা রেফারেন্স ভোল্টেজের জন্য উপযুক্ত। AC Sine Wave-এর ক্ষেত্রে: V_peak = V_rms × 1.414, V_peak-to-peak = 2 × V_peak, এবং Average Voltage (হাফ-সাইকেল) = 0.637 × V_peak। ইনডাক্টিভ বা ক্যাপাসিটিভ লোডে ভোল্টেজ ও কারেন্টের মধ্যে Phase Difference (θ) তৈরি হয়; cos(θ)-কে Power Factor (PF) বলে। PF যত 1-এর কাছাকাছি, পাওয়ার ব্যবহার তত দক্ষ।',
        workingPrinciple:
          'সিরিজ সংযুক্ত R1 ও R2 এর মধ্য দিয়ে একই কারেন্ট I = Vin/(R1+R2) প্রবাহিত হয়। ফলে R2 এর আড়াআড়ি ভোল্টেজ Vout = I × R2 = Vin × R2/(R1+R2)। কারেন্ট ডিভাইডারে প্যারালাল শাখা R1 ও R2 এর ক্ষেত্রে বিপরীত রেজিস্টর লবে বসে: I1 = I_total × R2/(R1+R2)।',
        schematic: 'voltage-divider',
        schematicCaption: 'রেজিস্টিভ Voltage Divider নেটওয়ার্ক (Vin থেকে স্কেলকৃত Vout)',
        formula: {
          expression: 'Vout = Vin × R2 / (R1 + R2)   |   V_rms = 0.707 × V_peak   |   PF = cos(θ) = P / S',
          variables: [
            'V_peak = সর্বোচ্চ শীর্ষ ভোল্টেজ (220V RMS → 311.1V Peak)',
            'V_pp = 2 × V_peak (Peak-to-Peak ভোল্টেজ)',
            'PF = True Power (W) / Apparent Power (VA)',
          ],
        },
        practicalExample:
          'একটি 12V ব্যাটারি ভোল্টেজ Arduino (5V max) দিয়ে মাপতে R1 = 20kΩ এবং R2 = 10kΩ নিলে Vout = 12 × 10 / (20 + 10) = 4.0V হবে, যা Arduino-র জন্য সম্পূর্ণ নিরাপদ।',
        realWorldApplications: [
          'মাইক্রোকন্ট্রোলার ব্যাটারি ভোল্টেজ সেন্সিং ও LDR লাইট সেন্সর সার্কিট',
          'SMPS ও ইনভার্টারে ফিডব্যাক ভোল্টেজ কন্ট্রোল',
          'ইন্ডাস্ট্রিয়াল মোটরে পাওয়ার ফ্যাক্টর কারেকশন (PFC)',
        ],
        commonMistakes: [
          'Voltage Divider ব্যবহার করে মোটর বা রিলে-র মতো ভারী লোড চালানোর চেষ্টা করা (লোড লাগালে Vout ধসে পড়ে)।',
          'AC 220V-এর জন্য 250V ক্যাপাসিটর ব্যবহার করা — অথচ 220V AC রেক্টিফাই করলে Peak হয় 311V DC, তাই অন্তত 400V–450V ক্যাপাসিটর লাগে!',
        ],
        troubleshooting: [
          'ভোল্টেজ ডিভাইডারের আউটপুট প্রত্যাশার চেয়ে কম হলে পরবর্তী স্টেজের লোড ইমপিড্যান্স (Loading Effect) চেক করুন।',
        ],
        revisionNotes: [
          'V_peak = √2 × V_rms ≈ 1.414 × V_rms।',
          'Voltage Divider শুধু লো-কারেন্ট রেফারেন্স ও সেন্সিংয়ের জন্য ব্যবহার করুন।',
          'Power Factor (PF) এর আদর্শ মান 1.0 (বিশুদ্ধ রেজিস্টিভ লোড)।',
        ],
        keyTerms: [
          { term: 'RMS (Root Mean Square)', meaningBn: 'AC ভোল্টেজ বা কারেন্টের কার্যকরী মান' },
          { term: 'Power Factor', meaningBn: 'প্রকৃত পাওয়ার (W) ও আপাত পাওয়ার (VA)-এর অনুপাত' },
        ],
        miniQuiz: [
          {
            question: '220V RMS AC সিগন্যালের Peak Voltage (V_peak) প্রায় কত?',
            options: ['155 V', '220 V', '311 V', '440 V'],
            correctIndex: 2,
            explanation: 'V_peak = V_rms × 1.414 = 220 × 1.414 ≈ 311.1 V।',
          },
        ],
        referenceSource: 'Floyd, Principles of Electric Circuits (9th Ed.), Chapters 5 & 11.',
      },
    ],
  },
  {
    id: 'mod-03',
    number: 3,
    titleEn: 'Resistors',
    titleBn: 'রেজিস্টর (Resistors): ধরন, কালার কোড ও টেস্টিং',
    summaryBn:
      'Carbon/Metal Film, Wirewound, SMD, Potentiometer, 4/5/6-Band Color Code, Power Rating, Tolerance এবং মাল্টিমিটার দিয়ে রেজিস্টর টেস্টিং।',
    level: 'Beginner',
    pathwayLevel: 3,
    imageKey: 'passive',
    topicsChecklist: [
      'What is a Resistor? & IEC/ANSI Symbols',
      'Carbon Film, Metal Film, Wirewound & SMD Resistors',
      'Variable Resistor, Potentiometer & Rheostat',
      '4-Band, 5-Band & 6-Band Resistor Color Codes',
      'Tolerance & Power Rating (1/8W, 1/4W, 1/2W, 1W, 5W)',
      'Resistance Measurement, Series & Parallel Networks',
      'Resistor Testing, Failure Modes & Practical Applications',
    ],
    lessons: [
      {
        id: 'm3-l1',
        moduleId: 'mod-03',
        titleEn: 'Resistor Types, Color Codes (4/5/6-Band), Power Rating & Testing',
        titleBn: 'রেজিস্টরের প্রকারভেদ, কালার কোড (৪/৫/৬ ব্যান্ড), পাওয়ার রেটিং ও টেস্টিং',
        durationMin: 20,
        level: 'Beginner',
        definitionEn:
          'A Resistor is a passive two-terminal component that implements calibrated electrical resistance to limit current, divide voltages, bias active devices, and terminate transmission lines.',
        definitionBn:
          'রেজিস্টর হলো একটি দুই-পিন বিশিষ্ট প্যাসিভ কম্পোনেন্ট যা সার্কিটে নির্দিষ্ট পরিমাণ বাধা সৃষ্টি করে কারেন্ট সীমিত রাখে, ভোল্টেজ ভাগ করে এবং ট্রানজিস্টর বা আইসিকে সঠিকভাবে বায়াস করে।',
        basicConcept:
          'রেজিস্টরের গায়ে ছোট আকারের কারণে সংখ্যা লেখা কঠিন, তাই রঙিন দাগ (Color Bands) দিয়ে মান বোঝানো হয়। জনপ্রিয় মনে রাখার সূত্র: "BB ROY of Great Britain had a Very Good Wife" (Black=0, Brown=1, Red=2, Orange=3, Yellow=4, Green=5, Blue=6, Violet=7, Grey=8, White=9)।',
        detailedExplanation:
          'Carbon Film Resistor সাধারণ কাজে (±5%, বাদামী বডি), Metal Film Resistor উচ্চ নির্ভুলতা ও কম নয়েজের জন্য (±1%, নীল বডি), Wirewound Resistor উচ্চ পাওয়ার (5W–50W) সহ্য করার জন্য, এবং SMD Resistor (যেমন 103 = 10 × 10³ = 10kΩ) আধুনিক কমপ্যাক্ট পিসিবিতে ব্যবহৃত হয়। Variable Resistor-এর মধ্যে Potentiometer (৩ পিন, ভোল্টেজ ডিভাইডার হিসেবে ভলিউম কন্ট্রোল) এবং Rheostat (২ পিন, কারেন্ট কন্ট্রোল) প্রধান। ৬-ব্যান্ড রেজিস্টরে ৬ষ্ঠ ব্যান্ডটি Temperature Coefficient (ppm/°C) নির্দেশ করে।',
        workingPrinciple:
          'রেজিস্টরের ভেতর দিয়ে কারেন্ট চললে বৈদ্যুতিক শক্তি তাপে রূপান্তরিত হয় (P = I²R)। তাই শুধু ওহম (Ω) মান নয়, Power Rating (Watt) সঠিক হওয়া জরুরি। সর্বদা হিসাবকৃত পাওয়ারের অন্তত ২ গুণ (2× safety margin) রেটিংয়ের রেজিস্টর নির্বাচন করা উচিত।',
        schematic: 'resistor-bands',
        schematicCaption: '৪-ব্যান্ড রেজিস্টর কালার কোড উদাহরণ: Brown-Black-Red-Gold = 1.0kΩ ±5%',
        formula: {
          expression: 'P_res = I² × R = V² / R   |   4-Band: (D1 D2) × 10^M ± Tol',
          variables: [
            'D1, D2 = প্রথম ও দ্বিতীয় রঙের অঙ্ক',
            'M = Multiplier (৩য় ব্যান্ড)',
            'Tol = Tolerance (Gold ±5%, Silver ±10%, Brown ±1%)',
          ],
        },
        practicalExample:
          '5V সাপ্লাই থেকে একটি লাল LED (Vf = 2.0V, If = 15mA) চালাতে R = (5 - 2) / 0.015 = 200Ω (নিকটতম E12 মান 220Ω)। পাওয়ার P = 3V × 0.015A = 0.045W — তাই 1/4W (0.25W) রেজিস্টর যথেষ্ট নিরাপদ।',
        realWorldApplications: [
          'LED কারেন্ট লিমিটিং ও পুল-আপ / পুল-ডাউন রেজিস্টর (মাইক্রোকন্ট্রোলারে)',
          'অডিও মিক্সারে Potentiometer ভলিউম কন্ট্রোল',
          'পাওয়ার সাপ্লাইয়ে Current Sense (Shunt) রেজিস্টর',
        ],
        commonMistakes: [
          'কালার ব্যান্ড উল্টো দিক থেকে পড়া (Tolerance ব্যান্ড Gold/Silver সাধারণত একটু দূরে ডানদিকে থাকে)।',
          'বোর্ডে লাগানো অবস্থায় (In-circuit) রেজিস্টর মাপা — প্যারালাল পাথের কারণে মান কম দেখাতে পারে; নিশ্চিত হতে এক পা খুলে মাপুন।',
        ],
        troubleshooting: [
          'রেজিস্টর সাধারণত পুড়ে গিয়ে Open (OL / অসীম রেজিস্ট্যান্স) হয়ে যায় অথবা অতিরিক্ত গরমে মান বেড়ে (Drift) যায়।',
          'কালো দাগ বা পোড়া গন্ধ দেখলে শুধু রেজিস্টর বদলাবেন না — কেন অতিরিক্ত কারেন্ট গিয়েছিল (যেমন শর্ট ট্রানজিস্টর বা ক্যাপাসিটর) তা আগে খুঁজুন।',
        ],
        revisionNotes: [
          '4-Band: ২টি ডিজিট + ১টি মাল্টিপ্লায়ার + ১টি টলারেন্স।',
          '5-Band: ৩টি ডিজিট + ১টি মাল্টিপ্লায়ার + ১টি টলারেন্স (প্রিসিশন)।',
          'SMD 3-Digit কোড: প্রথম ২ অঙ্ক + শেষ অঙ্কটি শূন্যের সংখ্যা (যেমন 472 = 4.7kΩ)।',
        ],
        keyTerms: [
          { term: 'Tolerance', meaningBn: 'লিখিত মানের তুলনায় প্রকৃত মান কত শতাংশ কমবেশি হতে পারে' },
          { term: 'Potentiometer', meaningBn: '৩-পিনের পরিবর্তনশীল রেজিস্টর যা ভোল্টেজ অ্যাডজাস্ট করে' },
        ],
        miniQuiz: [
          {
            question: 'একটি ৪-ব্যান্ড রেজিস্টরের রঙ Yellow, Violet, Red, Gold হলে এর মান কত?',
            options: ['470 Ω ±5%', '4.7 kΩ ±5%', '47 kΩ ±5%', '4.7 kΩ ±1%'],
            correctIndex: 1,
            explanation: 'Yellow=4, Violet=7, Red=×100 → 47 × 100 = 4700Ω = 4.7kΩ, Gold = ±5%।',
          },
        ],
        referenceSource: 'IEC 60062 Marking Codes for Resistors and Capacitors.',
      },
    ],
  },
  {
    id: 'mod-04',
    number: 4,
    titleEn: 'Capacitors',
    titleBn: 'ক্যাপাসিটর (Capacitors): চার্জিং, ESR, কোড ও ফল্ট নির্ণয়',
    summaryBn:
      'Capacitance, Ceramic, Electrolytic, Film, Tantalum, Supercapacitor, RC Time Constant, ESR, Leakage Current এবং নিরাপদ ডিসচার্জিং।',
    level: 'Beginner',
    pathwayLevel: 3,
    imageKey: 'passive',
    topicsChecklist: [
      'What is a Capacitor? · Capacitance & Symbols',
      'Ceramic, Electrolytic, Film, Tantalum, SMD & Supercapacitor',
      'Polarized vs Non-Polarized · Voltage Rating',
      '3-Digit Capacitance Code (e.g., 104 = 100nF)',
      'Series and Parallel Capacitors',
      'Charging & Discharging · RC Time Constant (τ = RC)',
      'Capacitor Testing, ESR, Leakage Current & Failure Modes',
    ],
    lessons: [
      {
        id: 'm4-l1',
        moduleId: 'mod-04',
        titleEn: 'Capacitor Types, RC Time Constant, Codes, ESR & Safe Testing',
        titleBn: 'ক্যাপাসিটরের ধরন, RC টাইম কনস্ট্যান্ট, কোড, ESR এবং নিরাপদ টেস্টিং',
        durationMin: 22,
        level: 'Beginner',
        definitionEn:
          'A Capacitor is a passive component that stores electrical energy in an electric field between two conductive plates separated by an insulating dielectric.',
        definitionBn:
          'ক্যাপাসিটর হলো এমন একটি প্যাসিভ কম্পোনেন্ট যা দুটি পরিবাহী প্লেটের মাঝখানের ডাই-ইলেকট্রিক (অপরিবাহী) স্তরে বৈদ্যুতিক ক্ষেত্রের (Electric Field) মাধ্যমে চার্জ বা শক্তি সঞ্চয় করে।',
        basicConcept:
          'ক্যাপাসিটরকে একটি অতি দ্রুত চার্জ-ডিসচার্জ হওয়া ছোট পানির রিজার্ভারের সাথে তুলনা করা যায়। এটি DC কারেন্টকে স্থায়ী অবস্থায় আটকে দেয় (Blocks DC) কিন্তু পরিবর্তনশীল AC সিগন্যাল ও নয়েজকে সহজে যেতে দেয় (Passes AC)।',
        detailedExplanation:
          'Electrolytic Capacitor উচ্চ মান (1µF–10,000µF) ও পোলারাইজড (+ এবং − আছে; সাদা স্ট্রাইপটি নেগেটিভ) — পাওয়ার সাপ্লাই ফিল্টারিংয়ে ব্যবহৃত হয়। Ceramic Capacitor (যেমন 104 = 10 × 10⁴ pF = 100nF = 0.1µF) নন-পোলারাইজড ও আইসি-র পাশে Decoupling-এ ব্যবহৃত হয়। Film Capacitor উচ্চ স্থায়িত্ব ও অডিও/AC কাজে, Tantalum কমপ্যাক্ট ফিল্টারিংয়ে এবং Supercapacitor (Farad মান) মেমরি ব্যাকআপে ব্যবহৃত হয়। গুরুত্বপূর্ণ সূত্র: ক্যাপাসিটর প্যারালালে যোগ হয় (C_p = C1 + C2) আর সিরিজে কমে যায় (1/C_s = 1/C1 + 1/C2) — যা রেজিস্টরের ঠিক উল্টো!',
        workingPrinciple:
          'একটি রেজিস্টর R-এর মাধ্যমে ক্যাপাসিটর C চার্জ হওয়ার গতি নির্ধারিত হয় RC Time Constant (τ = R × C) দ্বারা। ঠিক 1τ সময়ে ক্যাপাসিটর সাপ্লাই ভোল্টেজের 63.2% চার্জ হয় এবং 5τ সময়ে প্রায় পূর্ণ (99.3%) চার্জ হয়। ডিসচার্জের সময় 1τ-এ ভোল্টেজ কমে 36.8%-এ নামে।',
        schematic: 'rc-charging',
        schematicCaption: 'RC সার্কিট এবং এক্সপোনেনশিয়াল চার্জিং কার্ভ (1τ = 63.2%, 5τ = 99.3%)',
        formula: {
          expression: 'Q = C × V   |   τ = R × C   |   E = ½ × C × V²   |   Xc = 1 / (2πfC)',
          variables: [
            'C = Capacitance (Farad, F)',
            'τ = RC Time Constant (Second, s)',
            'Xc = Capacitive Reactance (Ohm, Ω)',
          ],
        },
        practicalExample:
          'R = 10kΩ এবং C = 100µF হলে τ = 10,000 × 0.0001 = 1.0 সেকেন্ড। অর্থাৎ ১ সেকেন্ডে ক্যাপাসিটর 63.2% চার্জ হবে এবং ৫ সেকেন্ডে (5τ) পূর্ণ চার্জ হবে।',
        realWorldApplications: [
          'পাওয়ার সাপ্লাইয়ে Ripple Voltage কমানো (Smoothing Filter)',
          'মাইক্রোকন্ট্রোলার ও ডিজিটাল আইসি-র Vcc পিনে 0.1µF (104) Decoupling',
          '555 টাইমার ও অডিও ক্রসওভার ফিল্টারে টাইমিং ও ফ্রিকোয়েন্সি সিলেকশন',
        ],
        commonMistakes: [
          'Electrolytic Capacitor উল্টো পোলারিটিতে লাগানো — এতে ভেতরে গ্যাস জমে বিস্ফোরণ ঘটতে পারে!',
          'পাওয়ার সাপ্লাইয়ের বড় হাই-ভোল্টেজ ক্যাপাসিটর (যেমন 400V SMPS ক্যাপাসিটর) ডিসচার্জ না করে হাত দেওয়া বা মাল্টিমিটার লাগানো।',
        ],
        troubleshooting: [
          'ফুলে ওঠা (Bulged Top) বা লিক করা Electrolytic ক্যাপাসিটর দেখলেই পরিবর্তন করুন।',
          'অনেক সময় ক্যাপাসিট্যান্স ঠিক থাকলেও ESR (Equivalent Series Resistance) বেড়ে গেলে SMPS চালু হয় না বা রিস্টার্ট হয় — ESR মিটার দিয়ে পরীক্ষা করুন।',
          'টেস্ট করার আগে সর্বদা 1kΩ 2W রেজিস্টর দিয়ে ক্যাপাসিটর নিরাপদে ডিসচার্জ করুন।',
        ],
        revisionNotes: [
          'Parallel Capacitors যোগ হয়; Series Capacitors কমে যায়।',
          '104 কোড = 100,000 pF = 100 nF = 0.1 µF।',
          'ক্যাপাসিটরের Voltage Rating সার্কিটের সর্বোচ্চ ভোল্টেজের চেয়ে অন্তত 30%–50% বেশি রাখুন।',
        ],
        keyTerms: [
          { term: 'ESR (Equivalent Series Resistance)', meaningBn: 'ক্যাপাসিটরের অভ্যন্তরীণ সিরিজ রোধ, যা বেড়ে গেলে ক্যাপাসিটর অকার্যকর হয়ে পড়ে' },
          { term: 'Leakage Current', meaningBn: 'ডাই-ইলেকট্রিকের ভেতর দিয়ে সামান্য অনাকাঙ্ক্ষিত ডিসি কারেন্ট লিক হওয়া' },
        ],
        miniQuiz: [
          {
            question: 'সিরামিক ক্যাপাসিটরের গায়ে "104" লেখা থাকলে এর মান কত?',
            options: ['104 pF', '10 nF', '100 nF (0.1 µF)', '10 µF'],
            correctIndex: 2,
            explanation: '10 × 10⁴ pF = 100,000 pF = 100 nF = 0.1 µF।',
          },
        ],
        referenceSource: 'Nichicon & Murata Technical Application Notes for Aluminum Electrolytic and Ceramic Capacitors.',
      },
    ],
  },
  {
    id: 'mod-05',
    number: 5,
    titleEn: 'Inductors and Transformers',
    titleBn: 'ইন্ডাক্টর এবং ট্রান্সফরমার: চুম্বক ক্ষেত্র ও ভোল্টেজ রূপান্তর',
    summaryBn:
      'Inductance, Electromagnetic Induction, Ferrite/Air/Toroidal Core, Chokes, Step-Up/Step-Down/Isolation Transformers, Turns Ratio ও টেস্টিং।',
    level: 'Intermediate',
    pathwayLevel: 3,
    imageKey: 'passive',
    topicsChecklist: [
      'Inductance & Magnetic Fields',
      'Electromagnetic Induction (Faraday’s & Lenz’s Law)',
      'Ferrite Core, Air Core, Toroidal Inductor & Chokes',
      'Transformer Principles: Step-Up, Step-Down & Isolation',
      'Transformer Turns Ratio (Np/Ns = Vp/Vs = Is/Ip)',
      'Transformer Testing, Faults & Practical Applications',
    ],
    lessons: [
      {
        id: 'm5-l1',
        moduleId: 'mod-05',
        titleEn: 'Inductors, Electromagnetic Induction & Transformers',
        titleBn: 'ইন্ডাক্টর, ইলেকট্রোম্যাগনেটিক ইন্ডাকশন এবং ট্রান্সফরমারের কার্যনীতি',
        durationMin: 20,
        level: 'Intermediate',
        definitionEn:
          'An Inductor stores energy in a magnetic field and opposes rapid changes in current. A Transformer couples two or more coils magnetically to step AC voltage up, down, or provide galvanic isolation.',
        definitionBn:
          'ইন্ডাক্টর হলো তারের কুণ্ডলী যা চৌম্বক ক্ষেত্রে (Magnetic Field) শক্তি সঞ্চয় করে এবং কারেন্টের হঠাৎ পরিবর্তনে বাধা দেয়। ট্রান্সফরমার মিউচুয়াল ইন্ডাকশনের মাধ্যমে AC ভোল্টেজ বাড়ায়, কমায় বা আইসোলেশন তৈরি করে।',
        basicConcept:
          'ক্যাপাসিটর যেমন ভোল্টেজের হঠাৎ পরিবর্তনে বাধা দেয়, ইন্ডাক্টর ঠিক তেমনি কারেন্টের হঠাৎ পরিবর্তনে বাধা দেয়। এটি DC-কে সহজে যেতে দেয় (কম রেজিস্ট্যান্স) কিন্তু উচ্চ ফ্রিকোয়েন্সির AC নয়েজকে আটকে দেয় (Choke হিসেবে)।',
        detailedExplanation:
          'কোর অনুযায়ী ইন্ডাক্টর: Air Core (উচ্চ RF ফ্রিকোয়েন্সি), Ferrite Core (SMPS ও Buck/Boost কনভার্টার), Toroidal Inductor (কম EMI লিকেজ ও উচ্চ দক্ষতা)। ট্রান্সফরমার শুধু AC বা পালসিং DC-তে কাজ করে, স্থির DC-তে কাজ করে না। Step-Down ট্রান্সফরমার 220V AC-কে 12V AC-তে নামায় (Ns < Np); Step-Up ভোল্টেজ বাড়ায় (Ns > Np); এবং Isolation Transformer (1:1) মেইনস থেকে গ্যালভানিক আইসোলেশন দিয়ে ল্যাব টেস্টিং নিরাপদ করে।',
        workingPrinciple:
          'প্রাইমারি কয়েলে AC প্রবাহিত হলে কোরে পরিবর্তনশীল চৌম্বক ফ্লাক্স তৈরি হয়। ফ্যারাডের সূত্র অনুযায়ী এই পরিবর্তনশীল ফ্লাক্স সেকেন্ডারি কয়েলে ভোল্টেজ আবিষ্ট (Induce) করে। আদর্শ ট্রান্সফরমারে প্রাইমারি ও সেকেন্ডারি পাওয়ার সমান থাকে (Vp × Ip = Vs × Is), তাই ভোল্টেজ কমলে কারেন্ট ক্ষমতা আনুপাতিক হারে বাড়ে।',
        schematic: 'transformer',
        schematicCaption: 'Step-Down আইরন-কোর ট্রান্সফরমার: 220V AC থেকে 12V AC রূপান্তর',
        formula: {
          expression: 'Vp / Vs = Np / Ns = Is / Ip   |   XL = 2πfL   |   V_L = L × (dI/dt)',
          variables: [
            'L = Inductance (Henry, H)',
            'XL = Inductive Reactance (Ohm, Ω)',
            'Np, Ns = প্রাইমারি ও সেকেন্ডারি প্যাঁচ সংখ্যা',
          ],
        },
        practicalExample:
          'একটি 220V থেকে 12V, 2A ট্রান্সফরমারের Turns Ratio হলো 220/12 ≈ 18.33 : 1। সেকেন্ডারিতে 2A লোড চললে (24VA), প্রাইমারিতে কারেন্ট হবে Ip ≈ 24VA / 220V ≈ 0.11A (110mA)।',
        realWorldApplications: [
          'লিনিয়ার ও SMPS পাওয়ার সাপ্লাই, Buck/Boost কনভার্টার',
          'পাওয়ার লাইনে EMI ফিল্টার চোক ও অডিও স্পিকার ক্রসওভার',
        ],
        commonMistakes: [
          'রিলে কয়েল বা ইন্ডাক্টিভ লোড বন্ধ করার সময় Flyback Diode না লাগানো — এতে V = L(dI/dt) উচ্চ ভোল্টেজ স্পাইক তৈরি হয়ে ট্রানজিস্টর/MOSFET পুড়িয়ে দেয়!',
          'ট্রান্সফরমারে DC ভোল্টেজ দিয়ে টেস্ট করার চেষ্টা করা।',
        ],
        troubleshooting: [
          'পাওয়ার বন্ধ করে মাল্টিমিটারের Ohm রেঞ্জে প্রাইমারি (তুলনামূলক বেশি Ω) এবং সেকেন্ডারি (কম Ω) কন্টিনিউটি মাপুন।',
          'প্রাইমারি ও সেকেন্ডারি বা কোরের মধ্যে কোনো কন্টিনিউটি (Short) থাকা উচিত নয় — থাকলে ইনসুলেশন নষ্ট হয়েছে (বিপজ্জনক)।',
        ],
        revisionNotes: [
          'ইন্ডাক্টর DC পাস করে, হাই-ফ্রিকোয়েন্সি AC ব্লক করে (XL = 2πfL)।',
          'ট্রান্সফরমার ভোল্টেজ ও কারেন্ট বদলায় কিন্তু Frequency অপরিবর্তিত রাখে।',
          'ইন্ডাক্টিভ লোডে সর্বদা Flyback Diode ব্যবহার করুন।',
        ],
        keyTerms: [
          { term: 'Inductive Kickback', meaningBn: 'কয়েলের কারেন্ট হঠাৎ বন্ধ করলে সৃষ্ট উচ্চ ভোল্টেজ স্পাইক' },
          { term: 'Galvanic Isolation', meaningBn: 'সরাসরি বৈদ্যুতিক সংযোগ ছাড়া চৌম্বক ক্ষেত্রে শক্তি স্থানান্তর' },
        ],
        miniQuiz: [
          {
            question: 'একটি ট্রান্সফরমারের প্রাইমারিতে 1000 প্যাঁচ ও সেকেন্ডারিতে 100 প্যাঁচ আছে। প্রাইমারিতে 220V AC দিলে সেকেন্ডারিতে কত ভোল্টেজ পাওয়া যাবে?',
            options: ['2200 V', '220 V', '22 V', '11 V'],
            correctIndex: 2,
            explanation: 'Vs = Vp × (Ns / Np) = 220 × (100 / 1000) = 22 V AC।',
          },
        ],
        referenceSource: 'Colonel Wm. T. McLyman, Transformer and Inductor Design Handbook.',
      },
    ],
  },
  {
    id: 'mod-06',
    number: 6,
    titleEn: 'Diodes & Rectification',
    titleBn: 'ডায়োড (Diodes): PN জংশন, ধরন, রেক্টিফায়ার ও টেস্টিং',
    summaryBn:
      'Semiconductor PN Junction, Forward/Reverse Bias, Silicon/Zener/LED/Schottky/TVS/Photodiode, Half/Full/Bridge Rectifiers, Clipper, Clamper এবং ডায়োড টেস্টিং।',
    level: 'Beginner',
    pathwayLevel: 5,
    imageKey: 'semiconductor',
    topicsChecklist: [
      'Semiconductor Basics & PN Junction',
      'Forward Bias & Reverse Bias Characteristics',
      'Silicon, Germanium, Rectifier, Zener, LED & Schottky Diodes',
      'Photodiode, TVS Diode & Varactor Diode',
      'Half-Wave, Full-Wave & Bridge Rectifier',
      'Clipper & Clamper Circuits',
      'Multimeter Diode Testing & Failure Modes',
    ],
    lessons: [
      {
        id: 'm6-l1',
        moduleId: 'mod-06',
        titleEn: 'PN Junction, Diode Types (Rectifier, Zener, Schottky, LED, TVS) & Testing',
        titleBn: 'PN জংশন, ডায়োডের প্রকারভেদ (Zener, Schottky, LED, TVS) এবং টেস্টিং',
        durationMin: 22,
        level: 'Beginner',
        definitionEn:
          'A Diode is a two-terminal semiconductor PN-junction device that conducts current readily in one direction (Forward Bias) and blocks current in the opposite direction (Reverse Bias).',
        definitionBn:
          'ডায়োড হলো একটি দুই-প্রান্তবিশিষ্ট (Anode ও Cathode) সেমিকন্ডাক্টর কম্পোনেন্ট, যা কেবল এক দিকে (Forward Bias) কারেন্ট প্রবাহিত হতে দেয় এবং বিপরীত দিকে (Reverse Bias) বাধা দেয়।',
        basicConcept:
          'ডায়োড হলো ইলেকট্রনিক্সের একমুখী ভাল্ব (One-Way Valve)। পানির পাইপে চেক-ভাল্ব যেমন পানি উল্টোদিকে ফিরতে দেয় না, ডায়োডও তেমনি কারেন্টকে উল্টোদিকে চলতে দেয় না। ডায়োডের বডিতে থাকা সিলভার রিং-এর প্রান্তটি হলো Cathode (−)।',
        detailedExplanation:
          'Silicon Diode (যেমন 1N4007, 1N4148)-এর Forward Voltage Drop (Vf) প্রায় 0.7V এবং Germanium Diode-এর প্রায় 0.3V। বিশেষায়িত ডায়োডসমূহ: (1) Zener Diode — Reverse Bias-এ নির্দিষ্ট ব্রেকডাউন ভোল্টেজে (যেমন 5.1V) ভোল্টেজ স্থির রাখে। (2) Schottky Diode (যেমন SS14, 1N5819) — কম Vf (0.2V–0.35V) ও অতি দ্রুত সুইচিং, SMPS-এ ব্যবহৃত হয়। (3) LED — ফরওয়ার্ড কারেন্টে আলো দেয় (Red ~2V, Blue/White ~3.0–3.3V)। (4) TVS Diode — হঠাৎ ভোল্টেজ সার্জ/ESD থেকে সার্কিট বাঁচায়। (5) Photodiode — আলো পড়লে কারেন্ট পরিবর্তন করে। (6) Varactor Diode — রিভার্স ভোল্টেজ অনুযায়ী ক্যাপাসিট্যান্স বদলায় (RF টিউনিং)।',
        workingPrinciple:
          'Anode-এ পজিটিভ ও Cathode-এ নেগেটিভ ভোল্টেজ দিলে Depletion Layer সংকুচিত হয় এবং Vf (0.7V) অতিক্রম করলেই কারেন্ট প্রবাহিত হয়। উল্টো ভোল্টেজ দিলে Depletion Layer প্রশস্ত হয় এবং কারেন্ট বন্ধ থাকে (সর্বোচ্চ PIV — Peak Inverse Voltage পর্যন্ত)।',
        schematic: 'diode-bias',
        schematicCaption: 'ডায়োডের Forward Bias (পরিবাহী) বনাম Reverse Bias (অপরিবাহী) অবস্থা',
        formula: {
          expression: 'R_led = (Vs − Vf) / If   |   V_dc(bridge) ≈ V_peak − 1.4V',
          variables: [
            'Vf = ডায়োড/LED ফরওয়ার্ড ভোল্টেজ ড্রপ',
            'If = নিরাপদ ফরওয়ার্ড কারেন্ট (সাধারণ LED-র জন্য 10–20mA)',
            '1.4V = ব্রিজ রেক্টিফায়ারে দুটি সিলিকন ডায়োডের ড্রপ (2 × 0.7V)',
          ],
        },
        practicalExample:
          '12V AC ট্রান্সফরমারের আউটপুটে 1N4007 ব্রিজ রেক্টিফায়ার ও ফিল্টার ক্যাপাসিটর লাগালে V_peak = 12 × 1.414 = 16.97V, এবং দুটি ডায়োডে 1.4V ড্রপ বাদ দিলে নো-লোড DC ভোল্টেজ হবে প্রায় 15.5V DC।',
        realWorldApplications: [
          'AC থেকে DC রূপান্তর (Half-Wave, Center-Tap Full-Wave ও Bridge Rectifier)',
          'ব্যাটারি রিভার্স পোলারিটি প্রোটেকশন এবং রিলে কয়েলের Flyback প্রোটেকশন',
          'Clipper (ওয়েভফর্মের অংশ কাটা) এবং Clamper (DC লেভেল শিফট করা) সার্কিট',
        ],
        commonMistakes: [
          'Zener Diode-এর সাথে সিরিজ কারেন্ট-লিমিটিং রেজিস্টর না লাগানো — এতে জেনার ডায়োড সাথে সাথে শর্ট হয়ে পুড়ে যায়।',
          'উচ্চ ফ্রিকোয়েন্সির SMPS আউটপুটে ধীরগতির 1N4007 লাগানো (সেখানে Fast Recovery বা Schottky Diode লাগে)।',
        ],
        troubleshooting: [
          'মাল্টিমিটার Diode Mode-এ দিন: লাল প্রোব Anode-এ ও কালো প্রোব Cathode-এ ধরলে সিলিকন ডায়োডে 0.500V–0.700V (Schottky-তে 0.15V–0.35V) দেখাবে এবং প্রোব উল্টালে OL দেখাবে।',
          'উভয় দিকে 0.000V ও বিপ শব্দ করলে ডায়োড Shorted; উভয় দিকে OL দেখালে ডায়োড Open হয়েছে।',
        ],
        revisionNotes: [
          'সিলিকন ডায়োড Vf ≈ 0.7V, শটকি Vf ≈ 0.25V, জার্মেনিয়াম Vf ≈ 0.3V।',
          'ডায়োডের সিলভার ব্যান্ড প্রান্তটি Cathode (−)।',
          'Bridge Rectifier-এ ৪টি ডায়োড থাকে এবং প্রতি হাফ-সাইকেলে ২টি ডায়োড একসাথে কন্ডাক্ট করে।',
        ],
        keyTerms: [
          { term: 'PIV (Peak Inverse Voltage)', meaningBn: 'রিভার্স বায়াসে ডায়োড নষ্ট না হয়ে সর্বোচ্চ যত ভোল্টেজ সহ্য করতে পারে' },
          { term: 'Bridge Rectifier', meaningBn: '৪টি ডায়োডের সমন্বয়ে গঠিত ফুল-ওয়েভ রেক্টিফায়ার' },
        ],
        miniQuiz: [
          {
            question: 'মাল্টিমিটারের Diode Mode-এ একটি ভালো সিলিকন ডায়োডের Forward ও Reverse রিডিং কেমন হওয়া উচিত?',
            options: [
              'উভয় দিকে 0.00V',
              'Forward ~0.6V এবং Reverse OL',
              'উভয় দিকে OL',
              'Forward 5.0V এবং Reverse 0.6V',
            ],
            correctIndex: 1,
            explanation: 'ভালো সিলিকন ডায়োড Forward Bias-এ 0.5V–0.7V এবং Reverse Bias-এ OL (Open Loop) দেখায়।',
          },
        ],
        referenceSource: 'ON Semiconductor 1N4001–1N4007 & Vishay 1N5819 Datasheets.',
      },
    ],
  },
];
