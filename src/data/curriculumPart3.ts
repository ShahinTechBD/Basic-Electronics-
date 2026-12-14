import type { CurriculumModule, LearningLevel, Lesson } from '../types/academy';
import { CURRICULUM_PART_1 } from './curriculumPart1';
import { CURRICULUM_PART_2 } from './curriculumPart2';

export const CURRICULUM_PART_3: CurriculumModule[] = [
  {
    id: 'mod-13',
    number: 13,
    titleEn: 'Electronics Measurement Instruments',
    titleBn: 'ইলেকট্রনিক্স পরিমাপ যন্ত্রপাতি: মাল্টিমিটার, অসিলোস্কোপ ও ল্যাব টুলস',
    summaryBn:
      'Digital/Analog Multimeter, Oscilloscope, Function Generator, DC Bench Supply, LCR Meter, ESR Meter, Frequency Counter, Logic Analyzer ও Clamp Meter-এর বাস্তব পরিচালনা।',
    level: 'Beginner',
    pathwayLevel: 9,
    imageKey: 'instruments',
    topicsChecklist: [
      'Digital Multimeter (DMM) & Analog Multimeter',
      'Digital Storage Oscilloscope (DSO) & Probes (1X/10X)',
      'Function Generator & DC Bench Power Supply (CC/CV)',
      'LCR Meter & In-Circuit ESR Meter',
      'Frequency Counter, Logic Analyzer & AC/DC Clamp Meter',
    ],
    lessons: [
      {
        id: 'm13-l1',
        moduleId: 'mod-13',
        titleEn: 'Mastering the Digital Multimeter, Oscilloscope & DC Bench Power Supply',
        titleBn: 'ডিজিটাল মাল্টিমিটার, অসিলোস্কোপ ও ডিসি বেঞ্চ পাওয়ার সাপ্লাই ব্যবহারের সঠিক নিয়ম',
        durationMin: 24,
        level: 'Beginner',
        definitionEn:
          'Test and measurement instruments quantify voltage, current, resistance, capacitance, timing, and signal waveforms to validate designs and locate circuit faults safely.',
        definitionBn:
          'পরিমাপ যন্ত্রপাতি (মাল্টিমিটার, অসিলোস্কোপ, বেঞ্চ পাওয়ার সাপ্লাই) ইলেকট্রনিক ইঞ্জিনিয়ারের চোখের মতো কাজ করে — এদের সাহায্যে সার্কিটের অদৃশ্য ভোল্টেজ, কারেন্ট ও সিগন্যাল ওয়েবফর্ম স্পষ্ট দেখা যায়।',
        basicConcept:
          'মাল্টিমিটার আপনাকে সংখ্যা (যেমন 5.02V) দেখায়, আর অসিলোস্কোপ সময়ের সাথে ভোল্টেজের ছবি (Wave) দেখায়। আর কারেন্ট-লিমিটেড DC বেঞ্চ পাওয়ার সাপ্লাই (CC/CV) নতুন বা মেরামত করা সার্কিটকে শর্ট সার্কিটে পুড়ে যাওয়া থেকে বাঁচায়।',
        detailedExplanation:
          '• Digital Multimeter (DMM): কালো প্রোব সর্বদা COM পোর্টে। ভোল্টেজ/ওহম/ডায়োড মাপতে লাল প্রোব VΩmA পোর্টে। ভোল্টেজ মাপা হয় Parallel-এ, কারেন্ট মাপা হয় Series-এ (10A পোর্টে লাল প্রোব সরিয়ে), আর রেজিস্ট্যান্স/কন্টিনিউটি মাপা হয় সর্বদা সার্কিটের পাওয়ার বন্ধ করে!\n• Oscilloscope (DSO): অনুভূমিক অক্ষ (Time/Div) সময় এবং উল্লম্ব অক্ষ (Volts/Div) ভোল্টেজ দেখায়। সাধারণত 10X প্রোব মোড ব্যবহার করুন (উচ্চ ব্যান্ডউইথ ও কম সার্কিট লোডিং)। সতর্কতা: অসিলোস্কোপের গ্রাউন্ড ক্লিপ আর্থ-গ্রাউন্ডেড থাকে — কখনোই আইসোলেশন ট্রান্সফরমার ছাড়া মেইনস প্রাইমারি সাইডে ক্লিপ লাগাবেন না!\n• Bench DC Supply: সার্কিট পাওয়ার অন করার আগে সঠিক ভোল্টেজ (CV) এবং নিরাপদ কারেন্ট লিমিট (CC — যেমন 200mA) সেট করুন।',
        workingPrinciple:
          'উচ্চ-ইমপিড্যান্স (10MΩ) ভোল্টমিটার সার্কিট থেকে প্রায় কোনো কারেন্ট টানে না বলে নির্ভুল ভোল্টেজ মাপে। অন্যদিকে অ্যামিটারের ভেতরে খুব কম মানের শান্ট রেজিস্টর (~0.01Ω) থাকে — তাই ভুল করে অ্যামিটার (10A পোর্ট) মোডে রেখে ভোল্টেজ মাপতে গেলে শর্ট সার্কিট হয়ে মিটারের ফিউজ উড়ে যায়!',
        schematic: 'multimeter-probe',
        schematicCaption: 'ডিজিটাল মাল্টিমিটারের পোর্ট (COM, VΩmA, 10A) এবং প্যারালাল ভোল্টেজ পরিমাপ',
        practicalExample:
          'একটি অজানা সার্কিট প্রথমবার টেস্ট করতে Bench Power Supply-তে 5.0V এবং Current Limit = 150mA সেট করুন। সার্কিটে শর্ট থাকলে সাপ্লাই সাথে সাথে CC মোডে গিয়ে ভোল্টেজ কমিয়ে দেবে — কোনো কম্পোনেন্ট পুড়বে না।',
        realWorldApplications: [
          'পাওয়ার সাপ্লাই রিপল ও PWM সিগন্যাল অসিলোস্কোপে পর্যবেক্ষণ',
          'বোর্ডে না খুলেই ESR মিটার দিয়ে নষ্ট ক্যাপাসিটর চিহ্নিতকরণ',
          'Logic Analyzer দিয়ে I2C/SPI/UART ডেটা ডিকোড করা',
        ],
        commonMistakes: [
          'কারেন্ট (10A) পোর্টে লাল প্রোব রেখে ভুলে ব্যাটারি বা সকেটের ভোল্টেজ মাপা (তৎক্ষণাৎ শর্ট সার্কিট!)।',
          'পাওয়ার চালু থাকা অবস্থায় Resistance বা Continuity মোডে বোর্ড মাপা।',
        ],
        troubleshooting: [
          'মাল্টিমিটারে কারেন্ট না দেখালে ভেতরের mA/10A সিরামিক ফিউজটি পরীক্ষা করুন (কখনো তার পেঁচিয়ে বাইপাস করবেন না)।',
        ],
        revisionNotes: [
          'ভোল্টেজ = Parallel; কারেন্ট = Series; রেজিস্ট্যান্স = Power OFF।',
          'পরিমাপ শেষে লাল প্রোবকে সবসময় VΩmA পোর্টে ফিরিয়ে আনুন।',
          'নতুন সার্কিট টেস্টে Bench Supply-এর Current Limit ব্যবহার করুন।',
        ],
        keyTerms: [
          { term: 'CC / CV Mode', meaningBn: 'Constant Current ও Constant Voltage নিয়ন্ত্রণ সুবিধা' },
          { term: '10X Attenuation Probe', meaningBn: 'সিগন্যাল ১০ গুণ কমিয়ে উচ্চ ইমপিড্যান্সে মাপার অসিলোস্কোপ প্রোব' },
        ],
        miniQuiz: [
          {
            question: 'মাল্টিমিটার দিয়ে একটি সার্কিটের রেজিস্ট্যান্স বা কন্টিনিউটি মাপার আগে কী করা বাধ্যতামূলক?',
            options: [
              'সাপ্লাই ভোল্টেজ দ্বিগুণ করা',
              'সার্কিটের পাওয়ার সম্পূর্ণ বন্ধ করে ক্যাপাসিটর ডিসচার্জ করা',
              'লাল প্রোব 10A পোর্টে দেওয়া',
              'অসিলোস্কোপ যুক্ত করা',
            ],
            correctIndex: 1,
            explanation: 'পাওয়ার চালু থাকলে রেজিস্ট্যান্স রিডিং ভুল আসবে এবং মিটারের অভ্যন্তরীণ সার্কিট নষ্ট হতে পারে।',
          },
        ],
        referenceSource: 'Fluke Digital Multimeter Safety Guidelines (CAT II/III/IV) & Tektronix XYZs of Oscilloscopes.',
      },
    ],
  },
  {
    id: 'mod-14',
    number: 14,
    titleEn: 'Practical Electronics Workshop',
    titleBn: 'প্র্যাকটিক্যাল ইলেকট্রনিক্স ওয়ার্কশপ: ব্রেডবোর্ড, সোল্ডারিং ও SMD রিওয়ার্ক',
    summaryBn:
      'Breadboard প্র্যাকটিস, Through-Hole ও SMD Soldering, Desoldering, Hot Air Rework, Wire Stripping, PCB Inspection এবং Track Tracing।',
    level: 'Beginner',
    pathwayLevel: 9,
    imageKey: 'pcbRepair',
    topicsChecklist: [
      'Breadboard Internal Rails & Clean Prototyping',
      'Through-Hole Soldering & Good vs Cold Solder Joints',
      'Desoldering Pump, Solder Wick & Flux Usage',
      'SMD Soldering & Hot Air Rework Station Control',
      'Wire Stripping, Crimping & Connector Installation',
      'PCB Visual Inspection, Track Tracing & Component Replacement',
    ],
    lessons: [
      {
        id: 'm14-l1',
        moduleId: 'mod-14',
        titleEn: 'Breadboard Mastery, Precision Soldering, Desoldering & SMD Rework',
        titleBn: 'ব্রেডবোর্ড, নির্ভুল সোল্ডারিং, ডিসোল্ডারিং ও SMD হট-এয়ার রিওয়ার্ক',
        durationMin: 22,
        level: 'Beginner',
        definitionEn:
          'Soldering creates a permanent metallurgical and electrical bond between component leads and PCB pads using melted filler alloy (solder) activated by flux.',
        definitionBn:
          'সোল্ডারিং হলো ফ্লাক্স ও গলিত সোল্ডার অ্যালয় (যেমন Sn63/Pb37 বা Lead-Free SAC305) ব্যবহার করে কম্পোনেন্টের পিন ও পিসিবি প্যাডের মধ্যে শক্তিশালী বৈদ্যুতিক ও যান্ত্রিক সংযোগ তৈরির দক্ষতা।',
        basicConcept:
          'ভালো সোল্ডারিংয়ের মূল রহস্য: কখনোই সোল্ডার ওয়্যারকে সরাসরি আয়রনের টিপে গলিয়ে বোর্ডে ফেলবেন না। আগে আয়রনের টিপ দিয়ে প্যাড ও পিন উভয়কে ২ সেকেন্ড গরম করুন, তারপর উল্টো পাশ থেকে সোল্ডার ছোঁয়ালে সুন্দর চকচকে আগ্নেয়গিরি আকৃতির (Volcano/Fillet) জয়েন্ট তৈরি হবে।',
        detailedExplanation:
          '• Breadboard: উপরের ও নিচের লাল (+) ও নীল (−) রেল লম্বালম্বিভাবে যুক্ত, আর মাঝখানের ৫টি করে গর্ত আড়াআড়িভাবে যুক্ত। মাঝখানের গ্যাপটি DIP IC বসানোর জন্য।\n• Soldering Temperature: Leaded (63/37) সোল্ডারের জন্য 310°C–330°C এবং Lead-Free-এর জন্য 350°C–370°C। ভালো Rosin বা No-Clean Flux ব্যবহার করলে সোল্ডার অক্সাইড পরিষ্কার হয়ে মসৃণ জয়েন্ট হয়।\n• Desoldering: Desoldering Braid (Wick) + Flux বা সাকশন পাম্প দিয়ে অতিরিক্ত সোল্ডার তুলুন। SMD চিপ খোলার জন্য Hot Air Rework Station-এ ~340°C–380°C ও মাঝারি এয়ারফ্লো ব্যবহার করে বৃত্তাকারভাবে তাপ দিন এবং চারপাশে Kapton Tape দিয়ে প্লাস্টিক কানেক্টর রক্ষা করুন।',
        workingPrinciple:
          'অতিরিক্ত সময় তাপ দিলে (৫ সেকেন্ডের বেশি) পিসিবির কপার প্যাড উঠে (Lifted Pad) যেতে পারে, আর কম তাপে Dry/Cold Solder Joint তৈরি হয় যা দেখতে ঘোলাটে ও ফাটলযুক্ত এবং সার্কিটে ইন্টারমিটেন্ট ফল্ট সৃষ্টি করে।',
        schematic: 'pcb-stackup',
        schematicCaption: 'ডাবল-সাইডেড পিসিবি কপার প্যাড, ভায়া (Via) এবং সোল্ডারমাস্ক গঠন',
        practicalExample:
          'সোল্ডারিং শেষে সবসময় Isopropyl Alcohol (IPA 99%) ও অ্যান্টি-স্ট্যাটিক ব্রাশ দিয়ে অতিরিক্ত ফ্লাক্স পরিষ্কার করুন এবং ম্যাগনিফায়ার দিয়ে কোনো সোল্ডার ব্রিজ (শর্ট) আছে কিনা পরীক্ষা করুন।',
        realWorldApplications: [
          'প্রোটোটাইপ সার্কিট অ্যাসেম্বলি ও কাস্টম পিসিবি তৈরি',
          'মোবাইল, ল্যাপটপ, ইনভার্টার ও ইন্ডাস্ট্রিয়াল কন্ট্রোল বোর্ড রিপেয়ার',
        ],
        commonMistakes: [
          'ব্রেডবোর্ডের মাঝখানের ডিভাইডার গ্যাপে IC না বসিয়ে একই রো-তে পিন শর্ট করে ফেলা।',
          'সোল্ডার ধোঁয়া (Fumes) সরাসরি নিঃশ্বাসে নেওয়া — সর্বদা ফিউম এক্সট্র্যাক্টর বা ভালো ভেন্টিলেশন ব্যবহার করুন।',
        ],
        troubleshooting: [
          'পিসিবি প্যাড উঠে গেলে সোল্ডারমাস্ক সাবধানে স্ক্র্যাপ করে 0.1mm এনামেলড জাম্পার ওয়্যার দিয়ে নিকটতম কানেক্টেড ট্র্যাক বা ভায়াতে সংযোগ দিন এবং UV সোল্ডারমাস্ক দিয়ে সিল করুন।',
        ],
        revisionNotes: [
          'ভালো সোল্ডার জয়েন্ট = মসৃণ, চকচকে, অবতল (Concave Fillet)।',
          'Flux হলো পরিষ্কার SMD সোল্ডারিংয়ের সবচেয়ে বড় বন্ধু।',
          'প্রতিটি জয়েন্টের পর পিতলের উল (Brass Wool) দিয়ে আয়রন টিপ পরিষ্কার রাখুন।',
        ],
        keyTerms: [
          { term: 'Cold Solder Joint', meaningBn: 'অপর্যাপ্ত তাপে তৈরি দুর্বল, ঘোলাটে ও অবিশ্বস্ত সোল্ডার সংযোগ' },
          { term: 'Flux', meaningBn: 'ধাতুর অক্সাইড দূর করে সোল্ডার প্রবাহ সহজকারী রাসায়নিক পদার্থ' },
        ],
        miniQuiz: [
          {
            question: 'একটি মানসম্মত Through-Hole সোল্ডার জয়েন্ট দেখতে কেমন হওয়া উচিত?',
            options: [
              'বড় গোলাকার বলের মতো',
              'ঘোলাটে ও অমসৃণ',
              'মসৃণ, চকচকে এবং হালকা অবতল শঙ্কু (Volcano Fillet) আকৃতির',
              'পাশের পিনের সাথে সংযুক্ত',
            ],
            correctIndex: 2,
            explanation: 'সঠিক তাপমাত্রা ও ফ্লাক্সে চকচকে অবতল Fillet আকৃতির জয়েন্ট তৈরি হয়।',
          },
        ],
        referenceSource: 'IPC-A-610 Acceptability of Electronic Assemblies Standard.',
      },
    ],
  },
  {
    id: 'mod-15',
    number: 15,
    titleEn: 'PCB Design and Engineering',
    titleBn: 'পিসিবি ডিজাইন ও ইঞ্জিনিয়ারিং (Schematic, Layout, KiCad ও Gerber)',
    summaryBn:
      'PCB Layers (Single/Double/Multilayer), THT vs SMD, Footprints, KiCad Workflow, Gerber Files, Design Rules (DRC), Ground Planes, Power Routing & Signal Integrity।',
    level: 'Advanced',
    pathwayLevel: 10,
    imageKey: 'pcbRepair',
    topicsChecklist: [
      'PCB Fundamentals & Layers (Single, Double & 4-Layer Stackup)',
      'Through-Hole (THT) vs Surface Mount Technology (SMD)',
      'Schematic Capture, Footprint Assignment & Netlist',
      'KiCad PCB Layout, Design Rule Check (DRC) & Gerber Export',
      'Trace Width for Current (IPC-2221), Ground Planes & Power Routing',
      'Signal Integrity Fundamentals & PCB Continuity Testing',
    ],
    lessons: [
      {
        id: 'm15-l1',
        moduleId: 'mod-15',
        titleEn: 'PCB Architecture, KiCad Workflow, Ground Planes & Manufacturing (Gerber)',
        titleBn: 'পিসিবি আর্কিটেকচার, KiCad ডিজাইন ফ্লো, গ্রাউন্ড প্লেন ও গার্বার ফাইল',
        durationMin: 24,
        level: 'Advanced',
        definitionEn:
          'A Printed Circuit Board (PCB) mechanically supports and electrically interconnects components using etched copper traces laminated onto an insulating FR-4 fiberglass substrate.',
        definitionBn:
          'পিসিবি (Printed Circuit Board) হলো FR-4 ফাইবারগ্লাস বোর্ডের ওপর এচিং করা তামার ট্র্যাক (Copper Traces) দিয়ে তৈরি প্ল্যাটফর্ম, যা সার্কিটকে টেকসই, কম-নয়েজ ও বাণিজ্যিক উৎপাদনের উপযোগী করে।',
        basicConcept:
          'পেশাদার পিসিবি ডিজাইনের ৫টি ধাপ: (1) Schematic আঁকা → (2) প্রতিটি কম্পোনেন্টের সঠিক Footprint (যেমন 0805, SOT-23, SOIC-8) যুক্ত করা → (3) কম্পোনেন্ট প্লেসমেন্ট ও রাউটিং → (4) DRC (Design Rule Check) → (5) Gerber ও Drill ফাইল এক্সপোর্ট করে ফ্যাক্টরিতে পাঠানো।',
        detailedExplanation:
          '• Layers: Single-Sided (সস্তা পাওয়ার সাপ্লাই), Double-Sided (অধিকাংশ প্রজেক্ট — Top Signal + Bottom Solid Ground Plane), এবং 4-Layer (Top Signal, Inner GND, Inner Power, Bottom Signal — হাই-স্পিড MCU/RF বোর্ড)।\n• Trace Width & Clearance: 1 oz কপারে 1A কারেন্টের জন্য অন্তত ~0.3–0.5mm এবং 3A-এর জন্য ~1.5–2mm ট্র্যাক প্রস্থ রাখুন। 220V AC মেইনস ট্র্যাকের মাঝে অন্তত 2.5mm–3mm ক্লিয়ারেন্স (Creepage) বাধ্যতামূলক।\n• Ground Plane & Decoupling: নিচের লেয়ারে অবিচ্ছিন্ন Copper Ground Pour দিলে EMI কমে এবং সিগন্যাল রিটার্ন পাথ ছোট হয়। প্রতিটি IC-র Vcc পিনের একদম পাশে 0.1µF ডিকাপলিং ক্যাপাসিটর বসান।\n• KiCad: ফ্রি, ওপেন-সোর্স ইন্ডাস্ট্রি-গ্রেড EDA সফটওয়্যার।',
        workingPrinciple:
          'হাই-স্পিড সিগন্যাল (যেমন ক্রিস্টাল অসিলেটর বা USB ডেটা লাইন) ও হাই-কারেন্ট সুইচিং লুপ (SMPS Buck লুপ) যতটা সম্ভব ছোট ও প্রশস্ত রাখুন। ৯০° তীক্ষ্ণ কোণের বদলে ৪৫° অ্যাঙ্গেল রাউটিং ব্যবহার করুন।',
        schematic: 'pcb-stackup',
        schematicCaption: '২-লেয়ার FR-4 পিসিবি স্ট্যাকআপ: Soldermask, Copper, FR-4 Core ও Plated Via',
        formula: {
          expression: 'A_cross = (I / (k × ΔT^0.44))^(1/0.725)  [IPC-2221 External Layer: k = 0.048]',
          variables: [
            'I = সর্বোচ্চ কারেন্ট (Ampere)',
            'ΔT = অনুমোদিত তাপমাত্রা বৃদ্ধি (সাধারণত 10°C)',
          ],
        },
        practicalExample:
          'ESP32 কাস্টম পিসিবি ডিজাইনে Wi-Fi অ্যান্টেনার নিচে কোনো কপার পোর (Keep-Out Zone) রাখবেন না — নতুবা Wi-Fi রেঞ্জ ব্যাপকভাবে কমে যাবে।',
        realWorldApplications: [
          'কমার্শিয়াল IoT প্রোডাক্ট, ইন্ডাস্ট্রিয়াল পিএলসি ও অটোমোটিভ কন্ট্রোলার',
        ],
        commonMistakes: [
          'ডিজাইন শেষে 1:1 স্কেলে কাগজে প্রিন্ট করে বাস্তব কম্পোনেন্টের সাথে ফুটপ্রিন্ট না মিলিয়ে সরাসরি অর্ডার করা।',
          'হাই-ভোল্টেজ AC ও লো-ভোল্টেজ DC ট্র্যাক খুব কাছাকাছি টানা।',
        ],
        troubleshooting: [
          'নতুন পিসিবি হাতে পাওয়ার পর কম্পোনেন্ট বসানোর আগেই পাওয়ার রেল (+5V, +3.3V ও GND) শর্ট আছে কিনা মাল্টিমিটারে চেক করুন।',
        ],
        revisionNotes: [
          'KiCad ফ্লো: Schematic → Footprint → Layout → DRC → Gerber + Excellon Drill।',
          'সর্বদা সলিড Ground Plane ও IC-র পাশে 0.1µF ক্যাপাসিটর রাখুন।',
        ],
        keyTerms: [
          { term: 'Gerber Files', meaningBn: 'পিসিবি ফ্যাক্টরিতে কপার, সোল্ডারমাস্ক ও সিল্কস্ক্রিন তৈরির স্ট্যান্ডার্ড ফাইল ফরম্যাট' },
          { term: 'DRC (Design Rule Check)', meaningBn: 'শর্ট, কম ক্লিয়ারেন্স বা আনরাউটেড নেট ধরার স্বয়ংক্রিয় যাচাই' },
        ],
        miniQuiz: [
          {
            question: 'পিসিবি ম্যানুফ্যাকচারিং ফ্যাক্টরিতে বোর্ড তৈরির জন্য কোন স্ট্যান্ডার্ড ফাইল সেট পাঠানো হয়?',
            options: ['PDF ও DOCX', 'Gerber ও Drill ফাইল', 'MP4 ও SVG', 'HEX ফাইল'],
            correctIndex: 1,
            explanation: 'প্রতিটি লেয়ারের কপার, মাস্ক, সিল্কস্ক্রিন ও ড্রিল হোল নির্দেশ করতে Gerber ও Excellon Drill ফাইল পাঠানো হয়।',
          },
        ],
        referenceSource: 'IPC-2221 Generic Standard on Printed Board Design & KiCad Official Documentation.',
      },
    ],
  },
  {
    id: 'mod-16',
    number: 16,
    titleEn: 'Systematic Troubleshooting & Repair',
    titleBn: 'সিস্টেম্যাটিক ট্রাবলশুটিং ও পিসিবি রিপেয়ার',
    summaryBn:
      'No Power, Dead Circuit, Short/Open Circuit, Low Voltage, Overheating, Blown Fuse, Damaged Capacitor/Diode/MOSFET, SMPS Failure, Charging & Intermittent Faults।',
    level: 'Advanced',
    pathwayLevel: 10,
    imageKey: 'pcbRepair',
    topicsChecklist: [
      'Visual Inspection & Cold Testing vs Hot Testing',
      'No Power, Dead Circuit & Blown Fuse Diagnosis',
      'Short Circuit Injection & Thermal Detection',
      'Low Voltage, Overheating & Voltage Regulation Failure',
      'Faulty Capacitor, Diode, Transistor, MOSFET & SMPS Repair',
      'Charging Failure, PCB Track Damage & Intermittent Faults',
    ],
    lessons: [
      {
        id: 'm16-l1',
        moduleId: 'mod-16',
        titleEn: 'The 6-Step Engineering Troubleshooting Methodology',
        titleBn: 'পেশাদার ইঞ্জিনিয়ারিং ট্রাবলশুটিংয়ের ৬টি বৈজ্ঞানিক ধাপ',
        durationMin: 22,
        level: 'Advanced',
        definitionEn:
          'Systematic Troubleshooting is an evidence-driven diagnostic workflow isolating faults from power input to signal output using visual inspection, cold resistance testing, and live rail measurements.',
        definitionBn:
          'সিস্টেম্যাটিক ট্রাবলশুটিং হলো অনুমান না করে ধাপে ধাপে (ভিজ্যুয়াল চেক → কোল্ড টেস্ট → পাওয়ার রেল ভেরিফিকেশন → সিগন্যাল ট্রেসিং) নষ্ট কম্পোনেন্টের মূল কারণ খুঁজে মেরামত করা।',
        basicConcept:
          'একজন অপেশাদার টেকনিশিয়ান আন্দাজে কম্পোনেন্ট বদলান; একজন পেশাদার ইঞ্জিনিয়ার প্রথমে জিজ্ঞাসা করেন "কেন এই ফিউজ বা MOSFET পুড়ল?" — কারণ মূল শর্ট না সারালে নতুন কম্পোনেন্টও সাথে সাথে পুড়ে যাবে!',
        detailedExplanation:
          'ধাপ ১ (Visual & Smell Check): পোড়া দাগ, ফোলা ক্যাপাসিটর, ফাটা আইসি, ভাঙা সোল্ডার জয়েন্ট বা কাটা ট্র্যাক খুঁজুন।\nধাপ ২ (Safety & Discharge): মেইনস আনপ্লাগ করুন এবং বড় ক্যাপাসিটর রেজিস্টর দিয়ে ডিসচার্জ করুন।\nধাপ ৩ (Cold Testing — Power OFF): ফিউজ কন্টিনিউটি, পাওয়ার রেল থেকে GND রেজিস্ট্যান্স (শর্ট চেক), এবং ডায়োড/MOSFET ডায়োড-মোডে মাপুন।\nধাপ ৪ (Series Bulb / Current-Limited Power-On): AC বোর্ডে Series Lamp Limiter বা DC বোর্ডে Bench Supply Current Limit ব্যবহার করুন।\nধাপ ৫ (Hot Testing — Live Voltages): ইনপুট থেকে ধাপে ধাপে 311V (সতর্কতা!), 12V, 5V, 3.3V রেগুলেটেড রেল মাপুন।\nধাপ ৬ (Root Cause Fix & Load Burn-In Test): আসল নষ্ট পার্টস বদলে লোড দিয়ে তাপমাত্রা ও আউটপুট স্থায়িত্ব যাচাই করুন।',
        workingPrinciple:
          'বোর্ডে ডেড শর্ট থাকলে (যেমন 3.3V রেলে 0.2Ω) একটি নিরাপদ লো-ভোল্টেজ কারেন্ট-লিমিটেড বেঞ্চ সাপ্লাই (যেমন 1.0V, 1A) ইনজেক্ট করলে শর্ট হওয়া SMD সিরামিক ক্যাপাসিটর বা আইসি হালকা গরম হয়ে ওঠে (IPA অ্যালকোহল দ্রুত বাষ্পীভূত হয় বা থার্মাল ক্যামেরায় ধরা পড়ে)।',
        schematic: 'fault-tree',
        schematicCaption: '৩-স্তরের সিস্টেম্যাটিক ডায়াগনস্টিক ফ্লো: Visual/Fuse → Cold Short/Diode → Live Rails',
        practicalExample:
          'একটি 12V 2A SMPS অ্যাডাপ্টারে কোনো আউটপুট নেই। কোল্ড টেস্টে দেখা গেল ইনপুট ফিউজ ওপেন এবং ব্রিজ ডায়োড D2 শর্ট। শুধু ফিউজ বদলালে আবার পুড়ত — ব্রিজ ডায়োড ও সুইচিং MOSFET যাচাই করে বদলানোর পর অ্যাডাপ্টর নিখুঁত 12.04V দিল।',
        realWorldApplications: [
          'ইন্ডাস্ট্রিয়াল ইনভার্টার, মেডিকেল ডিভাইস, ল্যাপটপ মাদারবোর্ড ও পাওয়ার সাপ্লাই রিপেয়ার',
        ],
        commonMistakes: [
          'মূল শর্ট সার্কিট না খুঁজে বারবার নতুন ফিউজ লাগানো।',
          'ক্যাপাসিটর ডিসচার্জ না করে মাল্টিমিটারে ওহম বা ডায়োড মোডে বোর্ড চেক করা।',
        ],
        troubleshooting: [
          'Intermittent Fault (কখনো চলে কখনো বন্ধ হয়) হলে ম্যাগনিফায়ার দিয়ে হেভি কম্পোনেন্ট (ট্রান্সফরমার, কানেক্টর, রেগুলেটর)-এর নিচে ফাটা (Cracked) সোল্ডার জয়েন্ট রি-ফ্লো করুন।',
        ],
        revisionNotes: [
          'সর্বদা Visual → Cold Test → Current-Limited Hot Test ক্রম অনুসরণ করুন।',
          'ট্রাবলশুটিং ল্যাব সেকশনে ১৭টি বাস্তব ফল্টের বিস্তারিত ৮-ধাপের গাইড অনুশীলন করুন।',
        ],
        keyTerms: [
          { term: 'Cold Testing', meaningBn: 'পাওয়ার বন্ধ রেখে ওহম/ডায়োড/কন্টিনিউটি মোডে বোর্ড পরীক্ষা' },
          { term: 'Hot Testing', meaningBn: 'নিরাপদ লিমিটেড পাওয়ার দিয়ে লাইভ ভোল্টেজ ও ওয়েভফর্ম পরিমাপ' },
        ],
        miniQuiz: [
          {
            question: 'একটি ডেড পাওয়ার সাপ্লাইয়ের ফিউজ ভেতর থেকে কালো হয়ে বিস্ফোরিত অবস্থায় পাওয়া গেলে প্রথম করণীয় কী?',
            options: [
              'বেশি অ্যাম্পিয়ারের ফিউজ লাগিয়ে সাথে সাথে চালু করা',
              'পাওয়ার বন্ধ রেখে ব্রিজ রেক্টিফায়ার, MOV ও সুইচিং MOSFET শর্ট আছে কিনা কোল্ড টেস্ট করা',
              'ফিউজ তার দিয়ে শর্ট করে দেওয়া',
              'সরাসরি আউটপুট ক্যাপাসিটর বদলানো',
            ],
            correctIndex: 1,
            explanation: 'কালো বিস্ফোরিত ফিউজ তীব্র শর্ট সার্কিট নির্দেশ করে — আগে কোল্ড টেস্টে শর্ট কম্পোনেন্ট খুঁজে বদলাতে হবে।',
          },
        ],
        referenceSource: 'IPC-7711/7721 Rework, Modification and Repair of Electronic Assemblies.',
      },
    ],
  },
  {
    id: 'mod-17',
    number: 17,
    titleEn: 'Advanced Power, RF & Embedded Electronics',
    titleBn: 'অ্যাডভান্সড ইলেকট্রনিক্স: পাওয়ার ইলেকট্রনিক্স, BMS, BLDC, RF ও প্রোডাক্ট ডেভেলপমেন্ট',
    summaryBn:
      'Power Electronics, MOSFET Gate Drivers, IGBT, BLDC Motor Control, BMS (Battery Management Systems), RF Fundamentals, FPGA ও Electronic Product Development।',
    level: 'Advanced',
    pathwayLevel: 11,
    imageKey: 'hero',
    topicsChecklist: [
      'Advanced Semiconductor Physics & Switching Losses',
      'Power Electronics: PWM Control, Gate Drivers (IR2110) & IGBT',
      'BLDC Motor Control (3-Phase Inverter) & DC Motor H-Bridge',
      'Battery Management Systems (BMS): Cell Balancing, UVP/OVP/OCP',
      'Advanced SMPS (PFC, LLC Resonant) & EMI/EMC Compliance',
      'RF Electronics Fundamentals, Impedance Matching (50Ω) & Communication',
      'FPGA Fundamentals, RTOS Embedded Systems & Product Development Lifecycle',
    ],
    lessons: [
      {
        id: 'm17-l1',
        moduleId: 'mod-17',
        titleEn: 'Power Electronics, Gate Drivers, BLDC Control, BMS & Product Engineering',
        titleBn: 'পাওয়ার ইলেকট্রনিক্স, গেট ড্রাইভার, BLDC মোটর কন্ট্রোল, BMS ও প্রোডাক্ট ডিজাইন',
        durationMin: 26,
        level: 'Advanced',
        definitionEn:
          'Advanced Electronics integrates high-efficiency power conversion, closed-loop motor control, lithium battery protection (BMS), RF signal integrity, and full EMI-compliant product engineering.',
        definitionBn:
          'অ্যাডভান্সড ইলেকট্রনিক্সে উচ্চ ক্ষমতার সুইচিং পাওয়ার সিস্টেম, ৩-ফেজ BLDC মোটর ড্রাইভ, লিথিয়াম ব্যাটারি ম্যানেজমেন্ট (BMS), RF কমিউনিকেশন এবং বাণিজ্যিক ইলেকট্রনিক পণ্য তৈরির পূর্ণ প্রকৌশল শেখা হয়।',
        basicConcept:
          'সাধারণ ৫ ভোল্টের প্রজেক্ট থেকে প্রফেশনাল ইঞ্জিনিয়ারিংয়ের পার্থক্য হলো দক্ষতা, তাপ নিয়ন্ত্রণ, প্রোটেকশন এবং নির্ভরযোগ্যতা। যেমন একটি ইলেকট্রিক বাইক বা সোলার ইনভার্টারে গেট ড্রাইভার আইসি, ডেড-টাইম (Dead-Time) কন্ট্রোল ও সঠিক BMS ছাড়া সিস্টেম নিরাপদ হয় না।',
        detailedExplanation:
          '• High-Side/Low-Side Gate Drivers (যেমন IR2110): H-Bridge বা ৩-ফেজ ইনভার্টারের উপরের N-MOSFET চালাতে Bootstrap ক্যাপাসিটর ব্যবহার করে সাপ্লাই ভোল্টেজের চেয়েও বেশি গেট ভোল্টেজ তৈরি করে। একই সাথে Shoot-Through (উপরের ও নিচের MOSFET একসাথে অন হওয়া) ঠেকাতে Dead-Time দেওয়া বাধ্যতামূলক।\n• BLDC Motor Control: ৬টি MOSFET (৩টি হাফ-ব্রিজ) ও Hall Sensor বা Back-EMF সেন্সিং দিয়ে U, V, W ফেজে ইলেকট্রনিক কমিউটেশন ঘটানো হয়।\n• Battery Management System (BMS): লিথিয়াম-আয়ন/LiFePO4 প্যাকের প্রতিটি সেলের ভোল্টেজ মনিটর করে Over-Charge (4.2V/cell), Over-Discharge (2.8–3.0V/cell), Over-Current, তাপমাত্রা ও Cell Balancing নিশ্চিত করে।\n• RF & FPGA: উচ্চ ফ্রিকোয়েন্সিতে (MHz–GHz) পিসিবি ট্র্যাক নিজেই ট্রান্সমিশন লাইন হিসেবে কাজ করে (50Ω Impedance Matching জরুরি)। আর FPGA হার্ডওয়্যার-লেভেল প্যারালাল লজিক (Verilog/VHDL) বাস্তবায়ন করে।',
        workingPrinciple:
          'হাই-পাওয়ার সুইচিংয়ে মোট লস = Conduction Loss (I² × R_DS(on)) + Switching Loss (½ × V × I × (t_on + t_off) × f_sw)। শক্তিশালী গেট ড্রাইভার দ্রুত গেট ক্যাপাসিট্যান্স চার্জ-ডিসচার্জ করে t_on ও t_off কমিয়ে দেয়, ফলে MOSFET কম গরম হয়।',
        schematic: 'bldc-bridge',
        schematicCaption: '৩-ফেজ BLDC মোটর ও ইনভার্টার কন্ট্রোল আর্কিটেকচার (PWM → 6× MOSFET → U/V/W)',
        formula: {
          expression: 'P_total = I_rms² × R_DS(on) + ½ × V_ds × I_d × (t_r + t_f) × f_sw',
          variables: [
            't_r, t_f = MOSFET রাইজ ও ফল সুইচিং সময় (ns)',
            'f_sw = PWM সুইচিং ফ্রিকোয়েন্সি (Hz)',
          ],
        },
        practicalExample:
          'একটি 3S (11.1V nominal, 12.6V full) Li-ion প্যাকের জন্য অবশ্যই 3S BMS (OVP ~4.25V/cell, UVP ~2.8V/cell, Balancing সহ) ব্যবহার করুন — ব্যালেন্সিং ছাড়া একটি সেল ওভারচার্জ হয়ে আগুন ধরতে পারে।',
        realWorldApplications: [
          'ইলেকট্রিক ভেহিকল (EV) মোটর কন্ট্রোলার ও BMS, সোলার হাইব্রিড ইনভার্টার',
          'ইন্ডাস্ট্রিয়াল VFD, ড্রোন ESC এবং স্মার্ট এনার্জি মিটার',
        ],
        commonMistakes: [
          'H-Bridge বা হাফ-ব্রিজে Dead-Time না দিয়ে হাই-সাইড ও লো-সাইড MOSFET একসাথে অন করা (তাৎক্ষণিক Shoot-Through বিস্ফোরণ!)।',
          'উচ্চ ভোল্টেজ/উচ্চ কারেন্ট পাওয়ার ইলেকট্রনিক্স উপযুক্ত প্রশিক্ষণ, আইসোলেশন ও PPE ছাড়া পরীক্ষা করা।',
        ],
        troubleshooting: [
          'পাওয়ার ইনভার্টার বা BLDC ড্রাইভ মেরামতে আগে গেট ড্রাইভারের PWM সিগন্যাল (MOSFET খুলে রেখে বা লো-ভোল্টেজে) অসিলোস্কোপে যাচাই করে তারপর নতুন MOSFET বসান।',
        ],
        revisionNotes: [
          'হাই-সাইড N-MOSFET ড্রাইভে Bootstrap Gate Driver লাগে।',
          'লিথিয়াম ব্যাটারি প্যাকে BMS ও সঠিক চার্জার (CC/CV) অপরিহার্য।',
          'হাই-ভোল্টেজ পাওয়ার ইলেকট্রনিক্সের জন্য প্রশিক্ষণ, আইসোলেশন ও PPE বাধ্যতামূলক।',
        ],
        keyTerms: [
          { term: 'Dead-Time', meaningBn: 'হাফ-ব্রিজের এক সুইচ বন্ধ ও অপর সুইচ চালুর মধ্যবর্তী ক্ষুদ্র নিরাপদ বিরতি' },
          { term: 'BMS (Battery Management System)', meaningBn: 'ব্যাটারি সেলের সুরক্ষা, তাপমাত্রা নিয়ন্ত্রণ ও ব্যালেন্সিং সার্কিট' },
        ],
        miniQuiz: [
          {
            question: 'হাফ-ব্রিজ বা H-Bridge MOSFET সার্কিটে "Dead-Time" কেন রাখা হয়?',
            options: [
              'মোটরের গতি দ্বিগুণ করতে',
              'হাই-সাইড ও লো-সাইড MOSFET একসাথে অন হয়ে Shoot-Through শর্ট সার্কিট ঠেকাতে',
              'ব্যাটারির ভোল্টেজ বাড়াতে',
              'ক্যাপাসিট্যান্স কমাতে',
            ],
            correctIndex: 1,
            explanation: 'Dead-Time নিশ্চিত করে যে একটি MOSFET সম্পূর্ণ বন্ধ হওয়ার পরই বিপরীত MOSFET চালু হবে।',
          },
        ],
        referenceSource: 'Mohan, Undeland & Robbins, Power Electronics (3rd Ed.) & Infineon IR2110 Application Note AN-978.',
      },
    ],
  },
];

export const ALL_MODULES: CurriculumModule[] = [
  ...CURRICULUM_PART_1,
  ...CURRICULUM_PART_2,
  ...CURRICULUM_PART_3,
];

export const ALL_LESSONS: Lesson[] = ALL_MODULES.flatMap((m) => m.lessons);

export const LEARNING_PATHWAY: LearningLevel[] = [
  {
    level: 1,
    titleEn: 'Absolute Beginner',
    titleBn: 'শূন্য থেকে শুরু (ইলেকট্রনিক্স পরিচিতি)',
    descriptionBn: 'বিদ্যুৎ, ভোল্টেজ, কারেন্ট, AC/DC, গ্রাউন্ড এবং সার্কিট ডায়াগ্রাম পড়ার ভিত্তি।',
    moduleIds: ['mod-01'],
    recommendedLab: 'safety',
    recommendedLabLabel: 'Safety Academy দেখুন',
    quizId: 'quiz-beginner-foundation',
  },
  {
    level: 2,
    titleEn: 'Electronics Fundamentals',
    titleBn: 'ইলেকট্রিক্যাল ফান্ডামেন্টালস',
    descriptionBn: 'ওহমের সূত্র, সিরিজ-প্যারালাল, KCL/KVL, ভোল্টেজ ডিভাইডার ও AC RMS।',
    moduleIds: ['mod-02'],
    recommendedLab: 'calculators',
    recommendedLabLabel: 'Ohm’s Law Calculator',
    quizId: 'quiz-numerical',
  },
  {
    level: 3,
    titleEn: 'Component Mastery',
    titleBn: 'প্যাসিভ ও সাধারণ কম্পোনেন্ট দক্ষতা',
    descriptionBn: 'রেজিস্টর কালার কোড, ক্যাপাসিটর, ইন্ডাক্টর, ট্রান্সফরমার, রিলে ও সেন্সর।',
    moduleIds: ['mod-03', 'mod-04', 'mod-05', 'mod-08'],
    recommendedLab: 'components',
    recommendedLabLabel: 'Component Encyclopedia',
    quizId: 'quiz-component-id',
  },
  {
    level: 4,
    titleEn: 'Circuit Analysis & Simulation',
    titleBn: 'সার্কিট অ্যানালাইসিস ও সিমুলেশন',
    descriptionBn: 'ভার্চুয়াল ল্যাবে সার্কিট তৈরি, ভোল্টেজ-কারেন্ট মাপা ও শর্ট/ওপেন সার্কিট পরীক্ষা।',
    moduleIds: ['mod-02', 'mod-03', 'mod-04'],
    recommendedLab: 'simulator',
    recommendedLabLabel: 'Virtual Lab ওপেন করুন',
    quizId: 'quiz-circuit-diagram',
  },
  {
    level: 5,
    titleEn: 'Semiconductor Electronics',
    titleBn: 'সেমিকন্ডাক্টর: ডায়োড ও ট্রানজিস্টর',
    descriptionBn: 'PN জংশন, Zener, LED, Schottky, BJT সুইচিং-অ্যামপ্লিফিকেশন ও MOSFET।',
    moduleIds: ['mod-06', 'mod-07'],
    recommendedLab: 'simulator',
    recommendedLabLabel: 'NPN/MOSFET সিমুলেশন',
    quizId: 'quiz-semiconductors',
  },
  {
    level: 6,
    titleEn: 'Power Supply Engineering',
    titleBn: 'পাওয়ার সাপ্লাই ইঞ্জিনিয়ারিং',
    descriptionBn: 'ব্রিজ রেক্টিফায়ার, ফিল্টারিং, 7805, LM317, SMPS এবং Buck/Boost কনভার্টার।',
    moduleIds: ['mod-09'],
    recommendedLab: 'calculators',
    recommendedLabLabel: 'Power Supply Calculators',
    quizId: 'quiz-intermediate',
  },
  {
    level: 7,
    titleEn: 'Analog & Digital Electronics',
    titleBn: 'অ্যানালগ ও ডিজিটাল ইলেকট্রনিক্স',
    descriptionBn: 'Op-Amp, ফিল্টার, বাইনারি, লজিক গেট, ফ্লিপ-ফ্লপ ও NE555 টাইমার।',
    moduleIds: ['mod-10', 'mod-11'],
    recommendedLab: 'studio',
    recommendedLabLabel: 'Circuit Design Studio',
    quizId: 'quiz-intermediate',
  },
  {
    level: 8,
    titleEn: 'Microcontrollers & IoT',
    titleBn: 'মাইক্রোকন্ট্রোলার ও IoT',
    descriptionBn: 'Arduino, ESP32, GPIO, PWM, ADC এবং UART, I2C, SPI ইন্টারফেসিং।',
    moduleIds: ['mod-12'],
    recommendedLab: 'projects',
    recommendedLabLabel: 'Microcontroller প্রজেক্ট',
    quizId: 'quiz-practical',
  },
  {
    level: 9,
    titleEn: 'Practical Workshop & Instruments',
    titleBn: 'প্র্যাকটিক্যাল ওয়ার্কশপ ও যন্ত্রপাতি',
    descriptionBn: 'মাল্টিমিটার, অসিলোস্কোপ, বেঞ্চ পাওয়ার সাপ্লাই, ব্রেডবোর্ড ও সোল্ডারিং।',
    moduleIds: ['mod-13', 'mod-14'],
    recommendedLab: 'workshop',
    recommendedLabLabel: 'Workshop & Instruments',
    quizId: 'quiz-practical',
  },
  {
    level: 10,
    titleEn: 'PCB Design & Troubleshooting',
    titleBn: 'পিসিবি ডিজাইন ও রিপেয়ার একাডেমি',
    descriptionBn: 'KiCad লেআউট, Gerber, গ্রাউন্ড প্লেন এবং সিস্টেম্যাটিক ফল্ট ডায়াগনসিস।',
    moduleIds: ['mod-15', 'mod-16'],
    recommendedLab: 'troubleshooting',
    recommendedLabLabel: 'Troubleshooting Lab',
    quizId: 'quiz-troubleshooting',
  },
  {
    level: 11,
    titleEn: 'Advanced Electronics',
    titleBn: 'অ্যাডভান্সড পাওয়ার ও RF ইলেকট্রনিক্স',
    descriptionBn: 'গেট ড্রাইভার, IGBT, BLDC কন্ট্রোল, BMS, RF ও প্রোডাক্ট ডেভেলপমেন্ট।',
    moduleIds: ['mod-17'],
    recommendedLab: 'studio',
    recommendedLabLabel: 'Advanced Schematics',
    quizId: 'quiz-advanced',
  },
  {
    level: 12,
    titleEn: 'Professional Projects & Certification',
    titleBn: 'প্রফেশনাল প্রজেক্ট ও সার্টিফিকেশন',
    descriptionBn: 'বাস্তব প্রজেক্ট সম্পন্ন করে ফাইনাল পরীক্ষায় উত্তীর্ণ হয়ে সার্টিফিকেট অর্জন করুন।',
    moduleIds: ['mod-15', 'mod-16', 'mod-17'],
    recommendedLab: 'certificates',
    recommendedLabLabel: 'Final Exam & Certificate',
    quizId: 'quiz-final-exam',
  },
];
