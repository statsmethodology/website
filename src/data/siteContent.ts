export type SoftwareKey = 'spss' | 'amos' | 'eviews' | 'stata';

export interface MethodDetail {
  name: string;
  subtitle: string;
  description: string;
}

export interface SampleTableRow {
  label: string;
  col1: string;
  col2: string;
  col3: string;
  col4: string;
}

export interface SampleTable {
  caption: string;
  headers: [string, string, string, string, string];
  rows: SampleTableRow[];
  note: string;
}

export interface SoftwareSuite {
  key: SoftwareKey;
  label: string;
  fullName: string;
  tagline: string;
  accentHex: string;
  accentSoftBg: string;
  accentTextClass: string;
  accentBorderClass: string;
  accentButtonClass: string;
  accentRingClass: string;
  summaryMetric: string;
  summaryCaption: string;
  methods: MethodDetail[];
  sampleTable: SampleTable;
}

export interface ServiceItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  accentHex: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  audience: string;
  price: string;
  featured?: boolean;
  accentHex: string;
  features: string[];
}

export interface WorkflowStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  accentHex: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewCategoryScore {
  label: string;
  score: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  comment: string;
  highlight?: boolean;
}

export const REVIEW_SUMMARY = {
  overall: 4.8,
  maxScore: 5,
  subtitle: 'รีวิวจริงจากลูกค้าจริง การันตีคุณภาพผ่าน Fastwork',
  categories: [
    {label: 'ความเร็วในการตอบ', score: 4.5},
    {label: 'ฝีมือและความเชี่ยวชาญ', score: 5.0},
    {label: 'การให้บริการและความคุ้มค่า', score: 5.0},
  ] as ReviewCategoryScore[],
  pillars: [
    {title: 'ตอบไว', detail: 'บริการรวดเร็ว ไม่ดองแชท'},
    {title: 'ใส่ใจทุกรายละเอียด', detail: 'งานเนียน คุณภาพสูง'},
    {title: 'เชี่ยวชาญ', detail: 'ให้คำปรึกษาอย่างมืออาชีพ'},
  ],
};

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'ผู้ใช้งานจริง (ไม่ระบุชื่อ)',
    date: '24/04/2026',
    rating: 5.0,
    highlight: true,
    comment:
      'ใครไม่รู้จะเริ่มยังไงสามารถมาทักขอคำแนะนำจากฟรีแลนซ์ก่อนได้เลยค่ะ ให้คำแนะนำ ไกด์ว่าควรทำอะไร หาอะไรได้เป็นอย่างดี ไม่หงุดหงิด ตอบถามเยอะๆ งานเสร็จไวภายใน 1 วัน ตอบแชทไวมากๆ ไม่มีการดอง งานเนียบ ไม่รู้สึกว่าไม่ตั้งใจทำเลย เชี่ยวชาญมากๆ',
  },
  {
    id: 'rev-2',
    author: 'ผู้ใช้งานจริง (ไม่ระบุชื่อ)',
    date: '10/05/2026',
    rating: 5.0,
    comment:
      'ทางร้านให้คำแนะนำได้ดีมากครับ ใจเย็นและคุยด้วยกันง่ายมากๆ งานไวด้วย ไม่ผิดหวังแน่นอนครับ',
  },
  {
    id: 'rev-3',
    author: 'nham',
    date: '09/05/2026',
    rating: 5.0,
    comment: 'งานเนี้ยบรวดเร็วมากค่ะ',
  },
  {
    id: 'rev-4',
    author: 'ผู้ใช้งานจริง (ไม่ระบุชื่อ)',
    date: '07/05/2026',
    rating: 4.8,
    comment: 'ให้คำปรึกษาดี ทำงานละเอียด ค่ะ',
  },
  {
    id: 'rev-5',
    author: 'รังษิมา',
    date: '28/06/2026',
    rating: 5.0,
    comment: 'ทำเร็วนตกใจ',
  },
  {
    id: 'rev-6',
    author: 'n',
    date: '14/07/2026',
    rating: 4.3,
    comment: 'ให้คะแนนความพึงพอใจจากการใช้บริการจริงบนระบบรีวิวลูกค้า',
  },
];

export const CONTACT_INFO = {
  brand: 'STATSMETHODOLOGY',
  telDisplay: '094-9388567',
  telHref: 'tel:0949388567',
  email: 'statsmethodology@gmail.com',
  emailHref: 'mailto:statsmethodology@gmail.com',
  lineId: 'statsmethodology',
  lineHref: 'https://line.me/ti/p/~statsmethodology',
  facebookLabel: 'facebook.com/statsmethodology',
  facebookHref: 'https://www.facebook.com/statsmethodology',
  fastworkLabel: 'fastwork.co/user/statsmethodology',
  fastworkHref: 'https://fastwork.co/user/statsmethodology',
};

export const HERO_COMMITMENTS = [
  {
    value: '0 บาท',
    label: 'ปรึกษาเบื้องต้นฟรี',
    detail: 'ประเมินกรอบแนวคิดและแนะนำสถิติก่อนเริ่มงาน',
  },
  {
    value: '1,000+ ฿',
    label: 'ราคาเริ่มต้นโปร่งใส',
    detail: 'ครอบคลุมทั้งปรับแก้ไขเนื้อหาและวิเคราะห์สถิติ',
  },
  {
    value: '24 ชม.',
    label: 'รองรับงานเร่งด่วน',
    detail: 'วางแผนรันผลและจัดทำตารางส่งมอบตรงเวลา',
  },
  {
    value: 'TH / EN',
    label: 'บริการทั้ง 2 ภาษา',
    detail: 'เขียนอภิปรายผลและบทคัดย่อตามมาตรฐานวิชาการ',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'ปรึกษางานวิจัย วิทยานิพนธ์ และ IS',
    subtitle: 'ระดับปริญญาตรี · โท · เอก',
    description:
      'ช่วยวางโครงสร้างงานวิจัย ออกแบบวัตถุประสงค์ คำถามวิจัย สมมติฐาน และเครื่องมือแบบสอบถามให้สอดคล้องกับทฤษฎีที่เกี่ยวข้อง',
    highlights: [
      'ปรึกษาหัวข้อ บทนำ และที่มาความสำคัญของปัญหา',
      'จัดระเบียบชุดข้อมูล (Data Cleaning) ก่อนเข้าโปรแกรมสถิติ',
      'ตรวจความสอดคล้องของกรอบแนวคิดและตัวแปรวิจัย',
    ],
    accentHex: '#2563EB',
  },
  {
    index: '02',
    title: 'วิเคราะห์ข้อมูลเชิงปริมาณครบวงจร',
    subtitle: 'SPSS · AMOS · EVIEWS · STATA',
    description:
      'ดำเนินการวิเคราะห์สถิติตั้งแต่ระดับพื้นฐานจนถึงโมเดลสมการโครงสร้างและเศรษฐมิติขั้นสูง พร้อมจัดทำตารางผลลัพธ์มาตรฐาน APA',
    highlights: [
      'รันผลจริงพร้อมส่งมอบไฟล์ Output และ Syntax ตรวจสอบได้',
      'ปรับ Model Fit และตรวจสอบเงื่อนไขทางสถิติให้ครบเกณฑ์',
      'สรุปผลให้อ่านเข้าใจง่าย นำไปใส่ในบทที่ 4 ได้ทันที',
    ],
    accentHex: '#059669',
  },
  {
    index: '03',
    title: 'ทบทวนวรรณกรรมและแก้ไขตามคอมเมนต์',
    subtitle: 'ปรับโครงสร้าง · เสริมเนื้อหา · อภิปรายผล',
    description:
      'ช่วยแก้ไขรายงานวิจัยตามข้อเสนอแนะของอาจารย์ที่ปรึกษาและกรรมการสอบ เติมงานวิจัยอ้างอิงที่ขาดหาย และเรียงลำดับเนื้อหาให้ต่อเนื่อง',
    highlights: [
      'สืบค้นงานวิจัยและทฤษฎีอ้างอิงทั้งภาษาไทยและสากล',
      'สรุปและอภิปรายผลให้กระชับ ตรงประเด็นตามสมมติฐาน',
      'จัดทำบทคัดย่อ (Abstract) ภาษาไทยและภาษาอังกฤษ',
    ],
    accentHex: '#EA580C',
  },
  {
    index: '04',
    title: 'งานเร่งด่วนและมาตรฐานการส่งมอบ',
    subtitle: 'ส่งไวภายใน 24 ชม. · ดูแลจนผ่านเล่ม',
    description:
      'สำหรับงานที่ใกล้กำหนดส่งหรือเตรียมขึ้นสอบป้องกันวิทยานิพนธ์ ทีมงานพร้อมจัดลำดับความสำคัญเพื่อส่งมอบผลวิเคราะห์และคำอธิบายอย่างรวดเร็ว',
    highlights: [
      'ประเมินขอบเขตและแจ้งระยะเวลาส่งมอบชัดเจนตั้งแต่แรก',
      'อธิบายวิธีอ่านค่าสถิติเตรียมพร้อมก่อนวันสอบปากเปล่า',
      'รักษาความลับของข้อมูลและไฟล์งานวิจัยของผู้วิจัยอย่างเคร่งครัด',
    ],
    accentHex: '#4F46E5',
  },
];

export const SOFTWARE_SUITES: Record<SoftwareKey, SoftwareSuite> = {
  spss: {
    key: 'spss',
    label: 'SPSS',
    fullName: 'IBM SPSS Statistics',
    tagline: 'สถิติพรรณนา ทดสอบสมมติฐาน แบบสอบถาม และจัดกลุ่มข้อมูล',
    accentHex: '#2563EB',
    accentSoftBg: 'bg-blue-50',
    accentTextClass: 'text-blue-700',
    accentBorderClass: 'border-blue-200',
    accentButtonClass: 'bg-blue-600 hover:bg-blue-700 text-white',
    accentRingClass: 'focus-visible:ring-blue-500',
    summaryMetric: 'p < 0.05 · α ≥ 0.70',
    summaryCaption: 'Descriptive, Hypothesis Testing & Factor Extraction',
    methods: [
      {
        name: 't-test / F-test / One-Way ANOVA',
        subtitle: 'เปรียบเทียบค่าเฉลี่ยและความแปรปรวน',
        description:
          'ทดสอบความแตกต่างระหว่างค่าเฉลี่ยของสองกลุ่มที่มีการกระจายแบบปกติและอิสระต่อกัน หรือเปรียบเทียบความแปรปรวนของข้อมูลตั้งแต่สองกลุ่มขึ้นไป',
      },
      {
        name: 'Factor Analysis (EFA)',
        subtitle: 'วิเคราะห์องค์ประกอบเชิงสำรวจ',
        description:
          'ศึกษาโครงสร้างความสัมพันธ์ของตัวแปร ลดจำนวนตัวแปรเดิมที่มีความสัมพันธ์กันสูงให้รวมกลุ่มเป็นองค์ประกอบหลักที่ชัดเจน',
      },
      {
        name: 'Clustering Analysis',
        subtitle: 'Two-Step · K-means · Hierarchical',
        description:
          'จำแนกกลุ่มตัวอย่างที่มีคุณลักษณะใกล้เคียงกันออกเป็นคลัสเตอร์ เพื่อนำไปใช้วางกลยุทธ์หรือแบ่งส่วนประชากรวิจัย',
      },
      {
        name: 'Survival & Seasonal Decomposition',
        subtitle: 'ระยะปลอดเหตุการณ์ & อนุกรมเวลา',
        description:
          'วิเคราะห์ระยะปลอดเหตุการณ์ตั้งแต่จุดเริ่มต้นจนเกิดเหตุการณ์ รวมถึงแยกอิทธิพลอนุกรมเวลาด้วยตัวแบบการคูณ (Multiplicative) และการบวก (Additive)',
      },
    ],
    sampleTable: {
      caption: 'ตัวอย่างตารางสรุปผล Multiple Regression (รูปแบบ APA)',
      headers: ['ตัวแปรพยากรณ์', 'B', 'SE', 'β', 'p-value'],
      rows: [
        {label: 'Service Quality (SQ)', col1: '0.418', col2: '0.072', col3: '0.394', col4: '< .001*'},
        {label: 'Perceived Value (PV)', col1: '0.312', col2: '0.068', col3: '0.287', col4: '< .001*'},
        {label: 'Brand Trust (BT)', col1: '0.225', col2: '0.061', col3: '0.214', col4: '.002*'},
      ],
      note: 'R² = 0.642, Adjusted R² = 0.635, F = 94.18, p < .001 (*นัยสำคัญทางสถิติที่ระดับ .05)',
    },
  },
  amos: {
    key: 'amos',
    label: 'AMOS',
    fullName: 'Structural Equation Modeling',
    tagline: 'โมเดลสมการโครงสร้าง เส้นทางอิทธิพล และตัวแปรส่งผ่าน',
    accentHex: '#059669',
    accentSoftBg: 'bg-emerald-50',
    accentTextClass: 'text-emerald-700',
    accentBorderClass: 'border-emerald-200',
    accentButtonClass: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    accentRingClass: 'focus-visible:ring-emerald-500',
    summaryMetric: 'CFI ≥ 0.95 · RMSEA ≤ 0.06',
    summaryCaption: 'CFA, Path Analysis & Mediation Modeling',
    methods: [
      {
        name: 'Confirmatory Factor Analysis (CFA)',
        subtitle: 'วิเคราะห์องค์ประกอบเชิงยืนยัน',
        description:
          'ตรวจสอบโครงสร้างความสัมพันธ์ของตัวแปรแฝงและตัวแปรสังเกตได้ตามกรอบทฤษฎี เพื่อยืนยันความเที่ยงตรงเชิงโครงสร้างของเครื่องมือวัด',
      },
      {
        name: 'Path Analysis & SEM Regression',
        subtitle: 'วิเคราะห์เส้นทางอิทธิพลทางตรงและทางอ้อม',
        description:
          'ตรวจสอบโมเดลเชิงสาเหตุที่ผู้วิจัยกำหนดขึ้นจากทฤษฎีและงานวิจัยที่เกี่ยวข้อง เพื่อวัดขนาดอิทธิพลทางตรง (Direct) และทางอ้อม (Indirect)',
      },
      {
        name: 'Mediating Effects',
        subtitle: 'Partial Mediation & Full Mediation',
        description:
          'วิเคราะห์บทบาทของตัวแปรคั่นกลางในการถ่ายทอดอิทธิพลจากตัวแปรอิสระสู่ตัวแปรตาม ทั้งกรณีส่งผ่านบางส่วนและส่งผ่านทั้งหมด',
      },
      {
        name: 'Model Fit Modification',
        subtitle: 'ปรับโมเดลให้ผ่านเกณฑ์ดัชนีความสอดคล้อง',
        description:
          'ตรวจสอบค่า Chi-Square/df, GFI, AGFI, CFI, TLI และ RMSEA พร้อมปรับแต่งดัชนีให้สอดคล้องกับเกณฑ์มาตรฐานงานวิจัย',
      },
    ],
    sampleTable: {
      caption: 'ตัวอย่างดัชนีความสอดคล้องกลมกลืนของโมเดล (Model Fit Indices)',
      headers: ['ดัชนีวัดความกลมกลืน', 'เกณฑ์มาตรฐาน', 'ก่อนปรับโมเดล', 'หลังปรับโมเดล', 'ผลประเมิน'],
      rows: [
        {label: 'χ² / df', col1: '≤ 2.00', col2: '3.48', col3: '1.62', col4: 'ผ่านเกณฑ์'},
        {label: 'CFI / TLI', col1: '≥ 0.95', col2: '0.884', col3: '0.972', col4: 'ผ่านเกณฑ์'},
        {label: 'RMSEA', col1: '≤ 0.06', col2: '0.089', col3: '0.041', col4: 'ผ่านเกณฑ์'},
      ],
      note: 'หมายเหตุ: รายงานพร้อมค่า AVE, CR, Direct / Indirect / Total Effects และ Bootstrap p-value',
    },
  },
  eviews: {
    key: 'eviews',
    label: 'EVIEWS',
    fullName: 'Econometrics & Time Series',
    tagline: 'เศรษฐมิติขั้นสูง อนุกรมเวลา และแบบจำลองความผันผวนทางการเงิน',
    accentHex: '#EA580C',
    accentSoftBg: 'bg-orange-50',
    accentTextClass: 'text-orange-700',
    accentBorderClass: 'border-orange-200',
    accentButtonClass: 'bg-orange-600 hover:bg-orange-700 text-white',
    accentRingClass: 'focus-visible:ring-orange-500',
    summaryMetric: 'ADF · Joh. Coint · R²',
    summaryCaption: 'Time-Series Volatility, 2SLS/3SLS & Diagnostics',
    methods: [
      {
        name: 'Regression & Binary Choice',
        subtitle: 'Multiple Linear · Multivariate · Probit / Logit',
        description:
          'ประมาณค่าสมการถดถอยเชิงพหุนาม กรณีมีตัวแปรตามมากกว่า 1 ตัว รวมถึงตัวแปรตามแบบ 2 ทางเลือก (Probit / Logit)',
      },
      {
        name: 'Two / Three-Stage Least Squares',
        subtitle: '2SLS / 3SLS Simultaneous Equations',
        description:
          'ประมาณค่าพารามิเตอร์สำหรับระบบสมการที่มีความเกี่ยวเนื่องกันของตัวแปรภายใน (Endogenous Variables) มากกว่า 1–2 สมการขึ้นไป',
      },
      {
        name: 'ARCH / GARCH / TARCH / EARCH / PARCH',
        subtitle: 'แบบจำลองความผันผวนของอนุกรมเวลา',
        description:
          'วิเคราะห์ข้อมูลอนุกรมเวลาทางการเงินหรือเศรษฐศาสตร์ที่ความแปรปรวนของส่วนคลาดเคลื่อนขึ้นกับความคลาดเคลื่อนในอดีต',
      },
      {
        name: 'Cointegration, ECM & Diagnostics',
        subtitle: 'ดุลยภาพระยะยาวและตรวจปัญหาทางเศรษฐมิติ',
        description:
          'ทดสอบการร่วมไปด้วยกัน (Cointegration) และการปรับตัวระยะสั้น (ECM) พร้อมตรวจสอบ Multicollinearity, Heteroskedasticity และ Autocorrelation',
      },
    ],
    sampleTable: {
      caption: 'ตัวอย่างผลประมาณค่า GARCH(1,1) & Cointegration ECM',
      headers: ['พารามิเตอร์', 'Coeff.', 'Std. Error', 'z-Stat', 'Prob.'],
      rows: [
        {label: 'RESID(-1)² (ARCH)', col1: '0.148', col2: '0.031', col3: '4.774', col4: '0.0000*'},
        {label: 'GARCH(-1)', col1: '0.766', col2: '0.044', col3: '17.409', col4: '0.0000*'},
        {label: 'ECT(-1) Speed Adj.', col1: '-0.342', col2: '0.089', col3: '-3.843', col4: '0.0002*'},
      ],
      note: 'ADF Unit Root Stationary at I(1), Breusch-Godfrey LM & ARCH-LM p > 0.05 (ปราศจากปัญหาทางเศรษฐมิติ)',
    },
  },
  stata: {
    key: 'stata',
    label: 'STATA',
    fullName: 'Advanced Panel & Biostatistics',
    tagline: 'ข้อมูลภาคตัดขวาง พาเนลหลายระดับ และสถิติขั้นสูงเฉพาะทาง',
    accentHex: '#4F46E5',
    accentSoftBg: 'bg-indigo-50',
    accentTextClass: 'text-indigo-700',
    accentBorderClass: 'border-indigo-200',
    accentButtonClass: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    accentRingClass: 'focus-visible:ring-indigo-500',
    summaryMetric: 'Panel · MCMC · IRT',
    summaryCaption: 'Multilevel Survival, Hurdle & Bayesian Estimation',
    methods: [
      {
        name: 'Hurdle Model',
        subtitle: 'ตัวแปรตามที่มีค่าศูนย์และจำนวนบวก',
        description:
          'รูปแบบจำลองที่แยกกระบวนการประมาณค่าระหว่างค่าศูนย์และจำนวนบวกที่มีการแจกแจงแบบทวินาม (Binomial Probability) คล้ายคลึงกับ Tobit',
      },
      {
        name: 'Multilevel Survival Models',
        subtitle: 'ข้อมูลเชิงกลุ่มและโครงสร้างหลายระดับ',
        description:
          'วิเคราะห์ปัจจัยระดับกลุ่มตัวอย่างที่มีโครงสร้างซ้อนทับกัน เช่น ผู้ป่วยในโรงพยาบาลเดียวกัน นักเรียนในโรงเรียนเดียวกัน หรือโรงงานผลิตเดียวกัน',
      },
      {
        name: 'Bayesian Analysis',
        subtitle: 'การประมาณค่าด้วยวิธีของเบย์',
        description:
          'ทางเลือกสำหรับการวิเคราะห์สมการถดถอยแทนวิธี OLS โดยกำหนดการแจกแจงของตัวแปรและฟังก์ชัน Likelihood ของตัวแปรตามอย่างแม่นยำ',
      },
      {
        name: 'Item Response Theory (IRT)',
        subtitle: 'ทฤษฎีการตอบสนองข้อสอบ',
        description:
          'วิเคราะห์ความสัมพันธ์เชิงฟังก์ชันคณิตศาสตร์ระหว่างผลการตอบข้อสอบที่สังเกตได้กับความสามารถแฝงที่แท้จริงของผู้สอบ',
      },
    ],
    sampleTable: {
      caption: 'ตัวอย่างผลประมาณค่า Multilevel & Panel Estimation',
      headers: ['โมเดล / ปัจจัย', 'Hazard / β', 'Robust SE', '95% CI', 'p-value'],
      rows: [
        {label: 'Intervention Group', col1: '0.682', col2: '0.094', col3: '0.52 – 0.89', col4: '0.005*'},
        {label: 'Cluster Random Var.', col1: '0.214', col2: '0.067', col3: '0.11 – 0.40', col4: '0.001*'},
        {label: 'Hausman / LR Test', col1: 'χ² = 19.4', col2: 'df = 4', col3: 'Fixed Eff.', col4: '0.0006*'},
      ],
      note: 'ส่งมอบ Do-file (.do), Log file (.smcl) และตารางสรุปผลพร้อมคำอธิบายครบถ้วน',
    },
  },
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'ส่งหัวข้อและขอบเขตงาน',
    duration: 'ปรึกษาฟรี 100%',
    description:
      'ส่งกรอบแนวคิด ตัวแปร สมมติฐาน หรือไฟล์ข้อมูลเบื้องต้นทาง LINE หรือ Email เพื่อประเมินแนวทางสถิติที่เหมาะสมโดยไม่มีค่าใช้จ่าย',
    accentHex: '#2563EB',
  },
  {
    step: '02',
    title: 'เสนอแผนวิเคราะห์และราคา',
    duration: 'แจ้งผลภายใน 1–2 ชม.',
    description:
      'สรุปรายการทดสอบทางสถิติ โปรแกรมที่ใช้ (SPSS, AMOS, EVIEWS, STATA) กำหนดส่งมอบ และค่าบริการชัดเจนก่อนเริ่มดำเนินการ',
    accentHex: '#059669',
  },
  {
    step: '03',
    title: 'รันผลจริงและจัดทำบทที่ 4',
    duration: 'ส่งไวสุดภายใน 24 ชม.',
    description:
      'ทำความสะอาดข้อมูล ตรวจสอบเงื่อนไขสถิติ รันผลพร้อมปรับ Model Fit ให้ผ่านเกณฑ์ และจัดทำตารางมาตรฐาน APA พร้อมคำอธิบายไทย–อังกฤษ',
    accentHex: '#EA580C',
  },
  {
    step: '04',
    title: 'ส่งมอบไฟล์ครบและเตรียมสอบ',
    duration: 'ดูแลหลังส่งมอบ',
    description:
      'รับไฟล์ข้อมูล Output, Syntax/Do-file และรายงานฉบับสมบูรณ์ พร้อมช่วยอธิบายวิธีอ่านค่าเพื่อเตรียมความพร้อมก่อนสอบป้องกันเล่ม',
    accentHex: '#4F46E5',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'content-rewrite',
    name: 'Content Rewrite & Structural Polish',
    audience: 'บริการปรับแก้ไขเนื้อหางานวิจัย',
    price: '฿1,000',
    accentHex: '#059669',
    features: [
      'แก้ตามคอมเมนต์กรรมการและอาจารย์ที่ปรึกษา',
      'ช่วยเสริมเนื้อหาและงานวิจัยอ้างอิงที่ขาดหาย',
      'ปรับลำดับเนื้อหาให้มีความต่อเนื่องเป็นระบบ',
      'สรุปและอภิปรายผลให้กระชับตรงประเด็น',
      'จัดทำบทคัดย่อภาษาไทยและภาษาอังกฤษ',
    ],
  },
  {
    id: 'basic-stats',
    name: 'Basic Stats & Survey',
    audience: 'เหมาะสำหรับระดับปริญญาตรี',
    price: '฿1,000',
    accentHex: '#2563EB',
    features: [
      'สถิติพรรณนา เช่น Mean, S.D., Percentage',
      'ทดสอบสมมติฐาน T-test, F-test หรือ ANOVA',
      'ตรวจสอบคุณภาพเครื่องมือ (Cronbach’s Alpha)',
      'จัดทำตารางผลลัพธ์มาตรฐานวิชาการ',
      'เขียนอธิบายผลการวิเคราะห์ครบทุกตาราง',
    ],
  },
  {
    id: 'professional-analysis',
    name: 'Professional Analysis',
    audience: 'วิทยานิพนธ์ / IS ปริญญาโท–เอก',
    price: '฿2,000',
    featured: true,
    accentHex: '#4F46E5',
    features: [
      'ซอฟต์แวร์: SPSS, AMOS, EVIEWS, STATA',
      'วิเคราะห์ Multiple Regression และ Path Analysis',
      'วิเคราะห์ CFA, SEM หรือ Factor Analysis',
      'ส่งไฟล์ Output พร้อมคำอธิบายละเอียด',
      'เขียนรายงานผลได้ทั้งภาษาไทยและภาษาอังกฤษ',
    ],
  },
  {
    id: 'advanced-econometrics',
    name: 'Advanced Econometrics',
    audience: 'ป.โท–เอก / งานวิจัยเฉพาะทาง',
    price: '฿3,000',
    accentHex: '#EA580C',
    features: [
      'โมเดลเศรษฐศาสตร์ขั้นสูงและวิศวกรรมการเงิน',
      'วิเคราะห์ Time Series หรือข้อมูลแนวตัดขวาง',
      'Advanced SEM / CFA และ Multilevel Models',
      'ปรับ Model ให้ผ่านเกณฑ์สถิติและตรวจสมมติฐาน',
      'รองรับงานเร่งด่วนและให้คำปรึกษาก่อนสอบ',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'ปรึกษาก่อนเริ่มงานมีค่าใช้จ่ายหรือไม่?',
    answer:
      'ไม่มีค่าใช้จ่ายครับ สามารถส่งหัวข้อวิจัย กรอบแนวคิด หรือคำถามวิจัยมาให้ทีมงานช่วยประเมินและแนะนำสถิติที่เหมาะสมเบื้องต้นได้ฟรี ก่อนตัดสินใจใช้บริการ',
  },
  {
    question: 'จะได้รับไฟล์อะไรบ้างหลังวิเคราะห์ข้อมูลเสร็จสิ้น?',
    answer:
      'ผู้วิจัยจะได้รับไฟล์ผลลัพธ์จริงจากโปรแกรม (เช่น .spv, .amw, .wf1, .do/.smcl) ไฟล์ชุดข้อมูลที่ทำความสะอาดแล้ว ตารางผลลัพธ์รูปแบบ APA พร้อมคำอธิบายผลทั้งภาษาไทยหรือภาษาอังกฤษตามที่ตกลงไว้',
  },
  {
    question: 'หากมีงานเร่งด่วนที่ต้องส่งภายใน 24 ชั่วโมง สามารถรับทำได้หรือไม่?',
    answer:
      'รับดำเนินการครับ สำหรับงานวิเคราะห์ข้อมูลหรือแก้ไขเร่งด่วนที่ข้อมูลพร้อมแล้ว สามารถแจ้งกำหนดเวลาล่วงหน้าผ่าน LINE (statsmethodology) หรือโทร 094-9388567 เพื่อจัดคิวเร่งด่วนได้ทันที',
  },
  {
    question: 'ข้อมูลงานวิจัยและไฟล์แบบสอบถามจะถูกเก็บเป็นความลับหรือไม่?',
    answer:
      'ไฟล์ข้อมูล ผลวิเคราะห์ และรายละเอียดงานวิจัยทั้งหมดของลูกค้าจะถูกเก็บเป็นความลับอย่างเคร่งครัด ไม่มีการนำไปเผยแพร่หรือใช้งานต่อในกรณีอื่นใดทั้งสิ้น',
  },
  {
    question: 'ถ้าอาจารย์หรือกรรมการสอบให้แก้ไขเพิ่มเติม สามารถปรับแก้ได้ไหม?',
    answer:
      'ได้ครับ ทีมงานพร้อมช่วยปรับแก้ไขตามข้อเสนอแนะของอาจารย์ที่ปรึกษาและกรรมการสอบ รวมถึงอธิบายเหตุผลทางสถิติประกอบเพื่อให้นำไปชี้แจงในวันสอบได้อย่างมั่นใจ',
  },
];
