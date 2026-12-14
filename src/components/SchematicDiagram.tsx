import type { SchematicKind } from '../types/academy';

interface SchematicDiagramProps {
  kind: SchematicKind;
  caption?: string;
  compact?: boolean;
}

export function SchematicDiagram({
  kind,
  caption,
  compact = false,
}: SchematicDiagramProps) {
  const heightClass = compact ? 'h-44' : 'h-64';

  const renderSvgContent = () => {
    switch (kind) {
      case 'basic-circuit':
      case 'ohms-law':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Wire loop */}
            <path d="M 90 120 L 90 60 L 185 60" />
            <path d="M 275 60 L 380 60 L 380 185 L 90 185 L 90 150" />
            {/* Battery symbol */}
            <line x1="68" y1="120" x2="112" y2="120" strokeWidth="3" className="text-blue-600 dark:text-blue-400" />
            <line x1="78" y1="132" x2="102" y2="132" strokeWidth="2" />
            <line x1="68" y1="142" x2="112" y2="142" strokeWidth="3" className="text-blue-600 dark:text-blue-400" />
            <line x1="78" y1="150" x2="102" y2="150" strokeWidth="2" />
            {/* Resistor zigzag */}
            <polyline points="185,60 195,46 210,74 225,46 240,74 255,46 268,74 275,60" className="text-amber-600 dark:text-amber-400" />
            {/* Current arrow */}
            <path d="M 135 45 L 165 45" className="text-emerald-600 dark:text-emerald-400" />
            <polyline points="158,40 165,45 158,50" className="text-emerald-600 dark:text-emerald-400" />
            {/* Ground */}
            <line x1="230" y1="185" x2="230" y2="205" />
            <line x1="214" y1="205" x2="246" y2="205" />
            <line x1="220" y1="211" x2="240" y2="211" />
            <line x1="226" y1="217" x2="234" y2="217" />
            {/* Labels */}
            <g stroke="none" fill="currentColor" fontSize="13" fontFamily="IBM Plex Mono, monospace">
              <text x="24" y="138" fontWeight="600">V = 12V</text>
              <text x="210" y="34" fontWeight="600">R = 1kΩ</text>
              <text x="122" y="36" className="fill-emerald-600 dark:fill-emerald-400" fontWeight="600">I = V/R</text>
              <text x="255" y="212" fontSize="11">GND (0V)</text>
              <text x="108" y="114" fontSize="12">+</text>
              <text x="108" y="164" fontSize="12">−</text>
            </g>
          </g>
        );

      case 'series-parallel':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Supply */}
            <line x1="60" y1="100" x2="60" y2="55" />
            <line x1="60" y1="145" x2="60" y2="195" />
            <line x1="42" y1="100" x2="78" y2="100" strokeWidth="3" className="text-blue-600 dark:text-blue-400" />
            <line x1="50" y1="114" x2="70" y2="114" />
            <line x1="42" y1="128" x2="78" y2="128" strokeWidth="3" className="text-blue-600 dark:text-blue-400" />
            <line x1="50" y1="142" x2="70" y2="142" />
            {/* R1 Series */}
            <line x1="60" y1="55" x2="115" y2="55" />
            <polyline points="115,55 123,44 134,66 145,44 156,66 167,44 176,55" className="text-amber-600 dark:text-amber-400" />
            <line x1="176" y1="55" x2="365" y2="55" />
            {/* R2 Parallel branch 1 */}
            <line x1="255" y1="55" x2="255" y2="85" />
            <polyline points="255,85 244,93 266,104 244,115 266,126 244,137 255,146" className="text-blue-600 dark:text-blue-400" />
            <line x1="255" y1="146" x2="255" y2="195" />
            {/* R3 Parallel branch 2 */}
            <line x1="365" y1="55" x2="365" y2="85" />
            <polyline points="365,85 354,93 376,104 354,115 376,126 354,137 365,146" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="365" y1="146" x2="365" y2="195" />
            {/* Return rail */}
            <line x1="60" y1="195" x2="365" y2="195" />
            <circle cx="255" cy="55" r="3.5" fill="currentColor" />
            <circle cx="255" cy="195" r="3.5" fill="currentColor" />
            <g stroke="none" fill="currentColor" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              <text x="16" y="128">Vs</text>
              <text x="128" y="34">R1 (Series)</text>
              <text x="275" y="120">R2</text>
              <text x="385" y="120">R3</text>
              <text x="252" y="216" fontSize="11">R_eq = R1 + (R2 || R3)</text>
            </g>
          </g>
        );

      case 'voltage-divider':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="150" cy="36" r="5" className="text-blue-600 dark:text-blue-400" />
            <line x1="150" y1="41" x2="150" y2="62" />
            {/* R1 */}
            <polyline points="150,62 138,70 162,80 138,90 162,100 138,110 150,118" className="text-amber-600 dark:text-amber-400" />
            <line x1="150" y1="118" x2="150" y2="145" />
            {/* Node Vout */}
            <circle cx="150" cy="130" r="4" fill="currentColor" className="text-blue-600 dark:text-blue-400" />
            <line x1="150" y1="130" x2="290" y2="130" className="text-blue-600 dark:text-blue-400" />
            <circle cx="295" cy="130" r="5" className="text-blue-600 dark:text-blue-400" />
            {/* R2 */}
            <polyline points="150,145 138,153 162,163 138,173 162,183 138,193 150,201" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="150" y1="201" x2="150" y2="215" />
            <line x1="134" y1="215" x2="166" y2="215" />
            <line x1="140" y1="221" x2="160" y2="221" />
            <g stroke="none" fill="currentColor" fontSize="13" fontFamily="IBM Plex Mono, monospace">
              <text x="165" y="40" fontWeight="600">Vin</text>
              <text x="174" y="95">R1</text>
              <text x="174" y="178">R2</text>
              <text x="308" y="134" fontWeight="600" className="fill-blue-600 dark:fill-blue-400">Vout = Vin × R2/(R1+R2)</text>
              <text x="176" y="218" fontSize="11">GND</text>
            </g>
          </g>
        );

      case 'resistor-bands':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none">
            <line x1="40" y1="115" x2="120" y2="115" strokeWidth="4" className="text-slate-400" />
            <line x1="360" y1="115" x2="440" y2="115" strokeWidth="4" className="text-slate-400" />
            <rect x="120" y="80" width="240" height="70" rx="18" fill="#d9b98b" stroke="#9a7b4f" strokeWidth="2.5" />
            {/* 4 Color Bands: Brown, Black, Red, Gold = 1kΩ ±5% */}
            <rect x="155" y="81" width="20" height="68" fill="#7c2d12" stroke="none" />
            <rect x="200" y="81" width="20" height="68" fill="#0f172a" stroke="none" />
            <rect x="245" y="81" width="20" height="68" fill="#dc2626" stroke="none" />
            <rect x="310" y="81" width="18" height="68" fill="#eab308" stroke="none" />
            {/* Callout lines */}
            <line x1="165" y1="80" x2="165" y2="52" strokeWidth="1.5" />
            <line x1="210" y1="80" x2="210" y2="52" strokeWidth="1.5" />
            <line x1="255" y1="150" x2="255" y2="182" strokeWidth="1.5" />
            <line x1="319" y1="150" x2="319" y2="182" strokeWidth="1.5" />
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
              <text x="165" y="42">1st: 1</text>
              <text x="210" y="42">2nd: 0</text>
              <text x="255" y="198">Mult: ×100</text>
              <text x="335" y="198">Tol: ±5%</text>
              <text x="240" y="220" fontSize="13" fontWeight="600">10 × 100Ω = 1.0 kΩ ±5%</text>
            </g>
          </g>
        );

      case 'rc-charging':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* RC Circuit on left */}
            <line x1="40" y1="70" x2="80" y2="70" />
            <polyline points="80,70 88,58 98,82 108,58 118,82 128,58 136,70" className="text-amber-600 dark:text-amber-400" />
            <line x1="136" y1="70" x2="180" y2="70" />
            <line x1="180" y1="70" x2="180" y2="115" />
            {/* Capacitor */}
            <line x1="160" y1="115" x2="200" y2="115" strokeWidth="3" className="text-blue-600 dark:text-blue-400" />
            <line x1="160" y1="127" x2="200" y2="127" strokeWidth="3" className="text-blue-600 dark:text-blue-400" />
            <line x1="180" y1="127" x2="180" y2="180" />
            <line x1="40" y1="180" x2="180" y2="180" />
            {/* Charging Curve on right */}
            <line x1="245" y1="180" x2="445" y2="180" />
            <line x1="245" y1="180" x2="245" y2="45" />
            <line x1="245" y1="60" x2="435" y2="60" strokeDasharray="4 4" className="text-slate-400" />
            <path d="M 245 180 Q 275 82 325 68 T 435 61" strokeWidth="2.5" className="text-blue-600 dark:text-blue-400" />
            <circle cx="284" cy="105" r="4" fill="currentColor" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="284" y1="105" x2="284" y2="180" strokeDasharray="3 3" className="text-emerald-500" />
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              <text x="102" y="48">R</text>
              <text x="206" y="126">C</text>
              <text x="252" y="54">Vs (100%)</text>
              <text x="290" y="108" className="fill-emerald-600 dark:fill-emerald-400">63.2% (1τ)</text>
              <text x="278" y="198">τ = RC</text>
              <text x="395" y="198">5τ (99.3%)</text>
            </g>
          </g>
        );

      case 'transformer':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Primary leads */}
            <line x1="55" y1="65" x2="155" y2="65" />
            <line x1="55" y1="165" x2="155" y2="165" />
            {/* Primary coil arcs */}
            <path d="M 155 65 A 12 12 0 0 1 155 90 A 12 12 0 0 1 155 115 A 12 12 0 0 1 155 140 A 12 12 0 0 1 155 165" className="text-blue-600 dark:text-blue-400" />
            {/* Iron core */}
            <line x1="225" y1="55" x2="225" y2="175" strokeWidth="3" />
            <line x1="239" y1="55" x2="239" y2="175" strokeWidth="3" />
            {/* Secondary coil arcs (fewer turns = step down) */}
            <path d="M 295 80 A 12 12 0 0 0 295 110 A 12 12 0 0 0 295 145" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="295" y1="80" x2="405" y2="80" />
            <line x1="295" y1="145" x2="405" y2="145" />
            <g stroke="none" fill="currentColor" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              <text x="45" y="48" fontWeight="600">Primary (Np)</text>
              <text x="45" y="118">220V AC</text>
              <text x="320" y="48" fontWeight="600">Secondary (Ns)</text>
              <text x="330" y="118">12V AC</text>
              <text x="155" y="206" fontSize="12">Vp / Vs = Np / Ns = Is / Ip</text>
            </g>
          </g>
        );

      case 'diode-bias':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Forward Bias Box */}
            <rect x="28" y="36" width="196" height="162" rx="8" strokeDasharray="4 4" className="text-emerald-500/50" />
            <line x1="55" y1="115" x2="105" y2="115" />
            <polygon points="105,95 105,135 142,115" className="fill-emerald-500/20 text-emerald-600 dark:text-emerald-400" />
            <line x1="142" y1="95" x2="142" y2="135" strokeWidth="3" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="142" y1="115" x2="195" y2="115" />
            {/* Reverse Bias Box */}
            <rect x="254" y="36" width="196" height="162" rx="8" strokeDasharray="4 4" className="text-red-500/50" />
            <line x1="280" y1="115" x2="330" y2="115" />
            <polygon points="330,95 330,135 367,115" className="fill-red-500/20 text-red-600 dark:text-red-400" />
            <line x1="367" y1="95" x2="367" y2="135" strokeWidth="3" className="text-red-600 dark:text-red-400" />
            <line x1="367" y1="115" x2="420" y2="115" />
            <g stroke="none" fill="currentColor" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              <text x="58" y="60" fontWeight="600" className="fill-emerald-600 dark:fill-emerald-400">Forward Bias (ON)</text>
              <text x="55" y="106">+</text>
              <text x="188" y="106">−</text>
              <text x="98" y="158">A</text>
              <text x="142" y="158">K</text>
              <text x="64" y="182" fontSize="11">Vf ≈ 0.7V (Si)</text>
              <text x="280" y="60" fontWeight="600" className="fill-red-600 dark:fill-red-400">Reverse Bias (OFF)</text>
              <text x="280" y="106">−</text>
              <text x="412" y="106">+</text>
              <text x="295" y="182" fontSize="11">Current Blocked</text>
            </g>
          </g>
        );

      case 'bridge-rectifier':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Diamond bridge */}
            <path d="M 120 115 L 200 45 L 280 115 L 200 185 Z" className="text-blue-600 dark:text-blue-400" />
            {/* AC inputs */}
            <line x1="50" y1="115" x2="120" y2="115" />
            <line x1="50" y1="185" x2="200" y2="185" />
            {/* DC output + */}
            <line x1="200" y1="45" x2="395" y2="45" className="text-red-500" />
            {/* DC output - */}
            <line x1="280" y1="115" x2="335" y2="115" />
            <line x1="335" y1="115" x2="335" y2="185" />
            <line x1="335" y1="185" x2="395" y2="185" />
            {/* Filter Capacitor */}
            <line x1="365" y1="45" x2="365" y2="105" />
            <line x1="348" y1="105" x2="382" y2="105" strokeWidth="3" />
            <line x1="348" y1="118" x2="382" y2="118" strokeWidth="3" />
            <line x1="365" y1="118" x2="365" y2="185" />
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              <text x="28" y="110">AC ~</text>
              <text x="150" y="72">D1</text>
              <text x="235" y="72">D2</text>
              <text x="150" y="166">D3</text>
              <text x="235" y="166">D4</text>
              <text x="385" y="116">C_filt</text>
              <text x="398" y="49" fontWeight="600" className="fill-red-500">+DC</text>
              <text x="398" y="189" fontWeight="600">−GND</text>
            </g>
          </g>
        );

      case 'npn-switch':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Supply rail */}
            <line x1="245" y1="30" x2="245" y2="55" />
            {/* Load Resistor + LED */}
            <polyline points="245,55 235,62 255,70 235,78 255,86 245,93" className="text-amber-600 dark:text-amber-400" />
            <line x1="245" y1="93" x2="245" y2="122" />
            {/* BJT circle */}
            <circle cx="235" cy="145" r="28" className="text-blue-600 dark:text-blue-400" />
            <line x1="224" y1="128" x2="224" y2="162" strokeWidth="3" />
            <line x1="224" y1="136" x2="245" y2="122" />
            <line x1="224" y1="154" x2="245" y2="168" />
            {/* Emitter arrow */}
            <polygon points="245,168 235,166 240,159" fill="currentColor" />
            {/* Emitter to GND */}
            <line x1="245" y1="168" x2="245" y2="200" />
            <line x1="230" y1="200" x2="260" y2="200" />
            <line x1="236" y1="206" x2="254" y2="206" />
            {/* Base resistor */}
            <line x1="70" y1="145" x2="115" y2="145" />
            <polyline points="115,145 123,135 133,155 143,135 153,155 163,135 170,145" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="170" y1="145" x2="224" y2="145" />
            <g stroke="none" fill="currentColor" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              <text x="260" y="38" fontWeight="600">+Vcc (5V/12V)</text>
              <text x="265" y="78">R_load</text>
              <text x="126" y="128">R_base</text>
              <text x="24" y="149">Vin</text>
              <text x="272" y="148" fontWeight="600">NPN (BC547)</text>
              <text x="255" y="120" fontSize="11">C</text>
              <text x="206" y="138" fontSize="11">B</text>
              <text x="255" y="182" fontSize="11">E</text>
            </g>
          </g>
        );

      case 'mosfet-driver':
      case 'relay-driver':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="265" y1="30" x2="265" y2="60" />
            {/* Inductive load / Relay coil */}
            <rect x="245" y="60" width="40" height="44" rx="4" className="text-amber-600 dark:text-amber-400" />
            {/* Flyback diode */}
            <line x1="285" y1="68" x2="325" y2="68" />
            <line x1="285" y1="96" x2="325" y2="96" />
            <line x1="325" y1="68" x2="325" y2="96" />
            <polygon points="315,87 335,87 325,75" className="fill-red-500/20 text-red-500" />
            <line x1="315" y1="75" x2="335" y2="75" className="text-red-500" />
            <line x1="265" y1="104" x2="265" y2="128" />
            {/* N-Channel MOSFET */}
            <circle cx="255" cy="148" r="28" className="text-blue-600 dark:text-blue-400" />
            <line x1="240" y1="130" x2="240" y2="166" strokeWidth="2.5" />
            <line x1="248" y1="130" x2="248" y2="139" strokeWidth="2.5" />
            <line x1="248" y1="144" x2="248" y2="152" strokeWidth="2.5" />
            <line x1="248" y1="157" x2="248" y2="166" strokeWidth="2.5" />
            <line x1="248" y1="134" x2="265" y2="134" />
            <line x1="248" y1="148" x2="265" y2="148" />
            <line x1="248" y1="162" x2="265" y2="162" />
            <line x1="265" y1="148" x2="265" y2="202" />
            <line x1="248" y1="202" x2="282" y2="202" />
            {/* Gate resistor + pull-down */}
            <line x1="80" y1="148" x2="125" y2="148" />
            <polyline points="125,148 133,138 143,158 153,138 163,158 172,148" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="172" y1="148" x2="240" y2="148" />
            <line x1="195" y1="148" x2="195" y2="202" strokeDasharray="3 3" />
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              <text x="275" y="38" fontWeight="600">+12V</text>
              <text x="250" y="86">LOAD</text>
              <text x="342" y="86" className="fill-red-500">Flyback D1</text>
              <text x="30" y="152">PWM/MCU</text>
              <text x="128" y="132">Rg 100Ω</text>
              <text x="150" y="196">10kΩ PD</text>
              <text x="292" y="152" fontWeight="600">N-MOSFET</text>
            </g>
          </g>
        );

      case 'regulator-7805':
      case 'buck-converter':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="175" y="65" width="130" height="75" rx="8" className="fill-blue-500/10 text-blue-600 dark:text-blue-400" />
            <line x1="55" y1="100" x2="175" y2="100" />
            <line x1="305" y1="100" x2="425" y2="100" />
            <line x1="240" y1="140" x2="240" y2="195" />
            <line x1="55" y1="195" x2="425" y2="195" />
            {/* Input Cap */}
            <line x1="115" y1="100" x2="115" y2="138" />
            <line x1="100" y1="138" x2="130" y2="138" strokeWidth="3" />
            <line x1="100" y1="149" x2="130" y2="149" strokeWidth="3" />
            <line x1="115" y1="149" x2="115" y2="195" />
            {/* Output Cap */}
            <line x1="365" y1="100" x2="365" y2="138" />
            <line x1="350" y1="138" x2="380" y2="138" strokeWidth="3" />
            <line x1="350" y1="149" x2="380" y2="149" strokeWidth="3" />
            <line x1="365" y1="149" x2="365" y2="195" />
            <g stroke="none" fill="currentColor" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              <text x="198" y="100" fontWeight="700">{kind === 'buck-converter' ? 'BUCK IC' : 'LM7805'}</text>
              <text x="184" y="122" fontSize="10">IN(1) GND(2) OUT(3)</text>
              <text x="35" y="88">9–15V DC</text>
              <text x="372" y="88" fontWeight="600" className="fill-emerald-600 dark:fill-emerald-400">5.0V Reg</text>
              <text x="65" y="150" fontSize="10">0.33µF</text>
              <text x="386" y="150" fontSize="10">0.1µF</text>
            </g>
          </g>
        );

      case 'opamp-inverting':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Op-amp triangle */}
            <polygon points="190,65 190,175 305,120" className="fill-blue-500/10 text-blue-600 dark:text-blue-400" />
            {/* Rin */}
            <line x1="45" y1="95" x2="82" y2="95" />
            <polyline points="82,95 90,85 100,105 110,85 120,105 130,85 138,95" className="text-amber-600 dark:text-amber-400" />
            <line x1="138" y1="95" x2="190" y2="95" />
            {/* Feedback Rf */}
            <line x1="164" y1="95" x2="164" y2="42" />
            <line x1="164" y1="42" x2="215" y2="42" />
            <polyline points="215,42 223,32 233,52 243,32 253,52 263,32 271,42" className="text-emerald-600 dark:text-emerald-400" />
            <line x1="271" y1="42" x2="345" y2="42" />
            <line x1="345" y1="42" x2="345" y2="120" />
            {/* Output */}
            <line x1="305" y1="120" x2="415" y2="120" />
            {/* Non-inverting to GND */}
            <line x1="155" y1="145" x2="190" y2="145" />
            <line x1="155" y1="145" x2="155" y2="195" />
            <line x1="140" y1="195" x2="170" y2="195" />
            <g stroke="none" fill="currentColor" fontSize="12" fontFamily="IBM Plex Mono, monospace">
              <text x="198" y="100" fontWeight="700">−</text>
              <text x="198" y="150" fontWeight="700">+</text>
              <text x="28" y="88">Vin</text>
              <text x="98" y="78">Rin</text>
              <text x="235" y="25">Rf</text>
              <text x="368" y="110" fontWeight="600">Vout</text>
              <text x="230" y="210" fontSize="12">Gain (Av) = − Rf / Rin</text>
            </g>
          </g>
        );

      case 'logic-gates':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* AND Gate */}
            <line x1="30" y1="70" x2="65" y2="70" />
            <line x1="30" y1="100" x2="65" y2="100" />
            <path d="M 65 55 L 95 55 A 30 30 0 0 1 95 115 L 65 115 Z" className="fill-blue-500/10 text-blue-600 dark:text-blue-400" />
            <line x1="125" y1="85" x2="155" y2="85" />
            {/* OR Gate */}
            <line x1="190" y1="70" x2="225" y2="70" />
            <line x1="190" y1="100" x2="225" y2="100" />
            <path d="M 218 55 Q 232 85 218 115 Q 258 115 280 85 Q 258 55 218 55 Z" className="fill-emerald-500/10 text-emerald-600 dark:text-emerald-400" />
            <line x1="280" y1="85" x2="310" y2="85" />
            {/* NOT Gate */}
            <line x1="335" y1="85" x2="365" y2="85" />
            <polygon points="365,60 365,110 412,85" className="fill-amber-500/10 text-amber-600 dark:text-amber-400" />
            <circle cx="418" cy="85" r="5" />
            <line x1="423" y1="85" x2="450" y2="85" />
            <g stroke="none" fill="currentColor" fontSize="12" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
              <text x="95" y="146" fontWeight="600">AND (A · B)</text>
              <text x="250" y="146" fontWeight="600">OR (A + B)</text>
              <text x="395" y="146" fontWeight="600">NOT (Ā)</text>
              <text x="240" y="192" fontSize="11">HIGH = 1 (5V / 3.3V)   ·   LOW = 0 (0V)</text>
            </g>
          </g>
        );

      case 'timer-555':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="170" y="45" width="140" height="140" rx="6" className="fill-slate-800/10 dark:fill-slate-100/5 text-blue-600 dark:text-blue-400" />
            {/* DIP notch */}
            <path d="M 225 45 A 15 15 0 0 0 255 45" />
            {/* Pins 1-4 left */}
            <line x1="130" y1="70" x2="170" y2="70" />
            <line x1="130" y1="100" x2="170" y2="100" />
            <line x1="130" y1="130" x2="170" y2="130" />
            <line x1="130" y1="160" x2="170" y2="160" />
            {/* Pins 8-5 right */}
            <line x1="310" y1="70" x2="350" y2="70" />
            <line x1="310" y1="100" x2="350" y2="100" />
            <line x1="310" y1="130" x2="350" y2="130" />
            <line x1="310" y1="160" x2="350" y2="160" />
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              <text x="215" y="120" fontSize="14" fontWeight="700">NE555</text>
              <text x="64" y="74">1 GND</text>
              <text x="58" y="104">2 TRIG</text>
              <text x="64" y="134">3 OUT</text>
              <text x="54" y="164">4 RESET</text>
              <text x="358" y="74">8 VCC</text>
              <text x="358" y="104">7 DISCH</text>
              <text x="358" y="134">6 THRES</text>
              <text x="358" y="164">5 CTRL</text>
              <text x="115" y="212">f = 1.44 / ((R1 + 2·R2) × C)</text>
            </g>
          </g>
        );

      case 'mcu-gpio':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="45" y="45" width="135" height="135" rx="8" className="fill-blue-500/10 text-blue-600 dark:text-blue-400" />
            {/* GPIO output to LED */}
            <line x1="180" y1="82" x2="235" y2="82" />
            <polyline points="235,82 243,72 253,92 263,72 273,92 282,82" className="text-amber-600 dark:text-amber-400" />
            <line x1="282" y1="82" x2="330" y2="82" />
            <polygon points="330,68 330,96 355,82" className="fill-emerald-500/20 text-emerald-500" />
            <line x1="355" y1="68" x2="355" y2="96" className="text-emerald-500" />
            <line x1="355" y1="82" x2="395" y2="82" />
            <line x1="395" y1="82" x2="395" y2="155" />
            <line x1="180" y1="155" x2="395" y2="155" />
            {/* I2C/UART labels */}
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              <text x="72" y="100" fontWeight="700">Arduino /</text>
              <text x="84" y="118" fontWeight="700">ESP32</text>
              <text x="188" y="72">D13 (PWM/OUT)</text>
              <text x="235" y="64">220Ω</text>
              <text x="332" y="62">LED</text>
              <text x="188" y="148">GND</text>
              <text x="72" y="160" fontSize="10">UART · I2C · SPI</text>
            </g>
          </g>
        );

      case 'multimeter-probe':
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Meter Body */}
            <rect x="45" y="34" width="128" height="164" rx="10" className="fill-amber-500/10 text-amber-600 dark:text-amber-400" />
            <rect x="61" y="48" width="96" height="36" rx="4" className="fill-slate-900/10 dark:fill-slate-100/10" />
            <circle cx="109" cy="126" r="24" />
            <line x1="109" y1="126" x2="96" y2="112" strokeWidth="3" />
            {/* Jacks */}
            <circle cx="76" cy="174" r="7" className="text-red-500" />
            <circle cx="109" cy="174" r="7" />
            <circle cx="142" cy="174" r="7" className="text-red-500" />
            {/* Probes to resistor */}
            <path d="M 142 181 C 142 208 265 208 265 138" className="text-red-500" />
            <path d="M 109 181 C 109 216 395 216 395 138" />
            {/* Component under test */}
            <line x1="255" y1="115" x2="295" y2="115" />
            <polyline points="295,115 304,102 316,128 328,102 340,128 352,102 362,115" className="text-blue-600 dark:text-blue-400" />
            <line x1="362" y1="115" x2="405" y2="115" />
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              <text x="74" y="72" fontWeight="700" fontSize="13">12.04 V</text>
              <text x="64" y="162" fontSize="9">10A</text>
              <text x="98" y="162" fontSize="9">COM</text>
              <text x="132" y="162" fontSize="9">VΩmA</text>
              <text x="262" y="78" fontWeight="600">Parallel = Voltage (V)</text>
              <text x="262" y="96" fontSize="10">Series = Current (A)</text>
            </g>
          </g>
        );

      case 'pcb-stackup':
        return (
          <g stroke="currentColor" strokeWidth="1.5" fill="none">
            <rect x="65" y="42" width="340" height="18" rx="3" fill="#16a34a" fillOpacity="0.25" stroke="#16a34a" />
            <rect x="65" y="64" width="340" height="16" rx="3" fill="#d97706" fillOpacity="0.3" stroke="#d97706" />
            <rect x="65" y="84" width="340" height="52" rx="3" fill="#64748b" fillOpacity="0.2" stroke="#64748b" />
            <rect x="65" y="140" width="340" height="16" rx="3" fill="#d97706" fillOpacity="0.3" stroke="#d97706" />
            <rect x="65" y="160" width="340" height="18" rx="3" fill="#16a34a" fillOpacity="0.25" stroke="#16a34a" />
            {/* Via */}
            <rect x="225" y="64" width="18" height="92" fill="#eab308" fillOpacity="0.35" stroke="#ca8a04" />
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              <text x="80" y="55">Top Soldermask & Silkscreen</text>
              <text x="80" y="76">Top Copper (Signal / Pads - 1 oz)</text>
              <text x="80" y="114">FR-4 Fiberglass Dielectric Core (1.6 mm)</text>
              <text x="80" y="152">Bottom Copper (Ground Plane)</text>
              <text x="80" y="173">Bottom Soldermask</text>
              <text x="252" y="114" fontWeight="600">Plated Via</text>
            </g>
          </g>
        );

      case 'fault-tree':
      case 'bldc-bridge':
      default:
        return (
          <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="35" y="76" width="95" height="56" rx="8" className="fill-blue-500/10 text-blue-600 dark:text-blue-400" />
            <line x1="130" y1="104" x2="170" y2="104" />
            <rect x="170" y="76" width="108" height="56" rx="8" className="fill-amber-500/10 text-amber-600 dark:text-amber-400" />
            <line x1="278" y1="104" x2="318" y2="104" />
            <rect x="318" y="76" width="122" height="56" rx="8" className="fill-emerald-500/10 text-emerald-600 dark:text-emerald-400" />
            <g stroke="none" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace" textAnchor="middle">
              <text x="82" y="100" fontWeight="600">{kind === 'bldc-bridge' ? '3-Phase PWM' : '1. Visual &'}</text>
              <text x="82" y="116">{kind === 'bldc-bridge' ? 'MCU Driver' : 'Fuse Check'}</text>
              <text x="224" y="100" fontWeight="600">{kind === 'bldc-bridge' ? '6× MOSFET' : '2. Cold Short'}</text>
              <text x="224" y="116">{kind === 'bldc-bridge' ? 'Half-Bridges' : '& Diode Test'}</text>
              <text x="379" y="100" fontWeight="600">{kind === 'bldc-bridge' ? 'U / V / W' : '3. Live Rail'}</text>
              <text x="379" y="116">{kind === 'bldc-bridge' ? 'BLDC Stator' : 'Voltage Verify'}</text>
            </g>
          </g>
        );
    }
  };

  return (
    <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-4">
      <svg
        viewBox="0 0 480 230"
        className={`w-full ${heightClass} text-slate-800 dark:text-slate-200`}
        role="img"
        aria-label={caption || `Circuit diagram: ${kind}`}
      >
        <defs>
          <pattern id={`grid-${kind}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="480" height="230" fill={`url(#grid-${kind})`} />
        {renderSvgContent()}
      </svg>
      {caption && (
        <figcaption className="mt-2 text-xs text-slate-500 dark:text-slate-400 text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
