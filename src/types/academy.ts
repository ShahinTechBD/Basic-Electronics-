export type NavSection =
  | 'home'
  | 'dashboard'
  | 'pathway'
  | 'curriculum'
  | 'components'
  | 'simulator'
  | 'studio'
  | 'calculators'
  | 'workshop'
  | 'troubleshooting'
  | 'projects'
  | 'quiz'
  | 'reference'
  | 'safety'
  | 'progress'
  | 'certificates'
  | 'settings'
  | 'about';

export type SchematicKind =
  | 'basic-circuit'
  | 'ohms-law'
  | 'series-parallel'
  | 'voltage-divider'
  | 'resistor-bands'
  | 'rc-charging'
  | 'transformer'
  | 'diode-bias'
  | 'bridge-rectifier'
  | 'npn-switch'
  | 'mosfet-driver'
  | 'relay-driver'
  | 'regulator-7805'
  | 'buck-converter'
  | 'opamp-inverting'
  | 'logic-gates'
  | 'timer-555'
  | 'mcu-gpio'
  | 'multimeter-probe'
  | 'pcb-stackup'
  | 'fault-tree'
  | 'bldc-bridge';

export interface MiniQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  titleEn: string;
  titleBn: string;
  durationMin: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  definitionEn: string;
  definitionBn: string;
  basicConcept: string;
  detailedExplanation: string;
  workingPrinciple: string;
  schematic: SchematicKind;
  schematicCaption: string;
  formula?: {
    expression: string;
    variables: string[];
  };
  practicalExample: string;
  realWorldApplications: string[];
  commonMistakes: string[];
  troubleshooting: string[];
  revisionNotes: string[];
  keyTerms: { term: string; meaningBn: string }[];
  miniQuiz: MiniQuizQuestion[];
  referenceSource: string;
}

export interface CurriculumModule {
  id: string;
  number: number;
  titleEn: string;
  titleBn: string;
  summaryBn: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  pathwayLevel: number;
  imageKey: MediaKey;
  topicsChecklist: string[];
  lessons: Lesson[];
}

export type MediaKey =
  | 'hero'
  | 'passive'
  | 'semiconductor'
  | 'instruments'
  | 'pcbRepair'
  | 'projects';

export interface LearningLevel {
  level: number;
  titleEn: string;
  titleBn: string;
  descriptionBn: string;
  moduleIds: string[];
  recommendedLab: NavSection;
  recommendedLabLabel: string;
  quizId: string;
}

export interface ProjectItem {
  id: string;
  titleEn: string;
  titleBn: string;
  tier: 'Beginner' | 'Intermediate' | 'Advanced';
  voltageSpec: string;
  safetyLevel: 'Low Voltage Safe' | 'Isolated Supply Required' | 'Advanced Supervision Required';
  imageKey: MediaKey;
  schematic: SchematicKind;
  summaryBn: string;
  components: { name: string; spec: string; qty: string }[];
  pinConfiguration: string[];
  wiringInstructions: string[];
  constructionSteps: string[];
  workingPrinciple: string;
  testingMethod: string[];
  expectedOutput: string;
  troubleshooting: { issue: string; fix: string }[];
  safetyGuidelines: string[];
  assessmentQuestion: MiniQuizQuestion;
}

export interface TroubleshootingCase {
  id: string;
  titleEn: string;
  titleBn: string;
  severity: 'Low Risk' | 'Caution' | 'High Energy Warning';
  symptoms: string[];
  possibleCauses: string[];
  safetyPrecautions: string[];
  testingStrategy: string[];
  expectedMeasurements: string[];
  diagnosticSteps: string[];
  repairProcedure: string[];
  finalVerification: string[];
}

export interface InstrumentGuide {
  id: string;
  nameEn: string;
  nameBn: string;
  purposeBn: string;
  controlsAndPorts: { label: string; functionBn: string }[];
  displayReading: string;
  measurementRanges: string[];
  probeConnections: string;
  correctUsage: string[];
  practicalExercise: string;
  commonErrors: string[];
  safetyPrecautions: string[];
}

export interface ComponentRef {
  id: string;
  name: string;
  category: 'Passive' | 'Semiconductor' | 'IC' | 'Transistor/MOSFET' | 'Electromechanical' | 'Sensor & Protection';
  packageType: string;
  summaryBn: string;
  keySpecs: { label: string; value: string }[];
  pinout?: { pin: string; name: string; role: string }[];
  testingTipBn: string;
  datasheetRef: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  lessonId: string;
  question: string;
  codeOrFormula?: string;
  schematic?: SchematicKind;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizExam {
  id: string;
  titleEn: string;
  titleBn: string;
  category:
    | 'Topic MCQ'
    | 'Component ID'
    | 'Circuit Diagram'
    | 'Numerical'
    | 'Practical'
    | 'Troubleshooting'
    | 'Level Assessment'
    | 'Final Examination';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  passPercent: number;
  questions: QuizQuestion[];
}

export interface StudioComponent {
  id: string;
  type:
    | 'battery'
    | 'ground'
    | 'resistor'
    | 'capacitor'
    | 'inductor'
    | 'diode'
    | 'led'
    | 'npn'
    | 'mosfet'
    | 'switch'
    | 'ic555'
    | 'opamp'
    | 'relay';
  label: string;
  value: string;
  x: number;
  y: number;
  rotation: number;
}

export interface StudioWire {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface SavedCircuitDesign {
  id: string;
  name: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  components: StudioComponent[];
  wires: StudioWire[];
  updatedAtIso: string;
}

export interface LessonProgressState {
  lessonId: string;
  moduleId: string;
  completed: boolean;
  bookmarked: boolean;
  note: string;
  updatedAtIso: string;
}

export interface QuizAttemptRecord {
  id: string;
  quizId: string;
  quizTitle: string;
  category: string;
  score: number;
  correctCount: number;
  totalCount: number;
  weakTopics: string[];
  createdAtIso: string;
}

export interface CertificateRecord {
  id: string;
  studentName: string;
  trackTitle: string;
  completionPercent: number;
  examScore: number;
  certificateCode: string;
  issuedAtIso: string;
}
