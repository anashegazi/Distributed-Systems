/**
 * Distributed Systems (CCE4131) — 50 Expected Essay Questions Bank
 * Crafted strictly in Dr. Asmaa Aly Hagar's exam style (100% Essay & Solved Problems — ZERO MCQ).
 * Distributed across all 6 Chapters & all 14 Lessons (eb-01 through eb-50).
 */

export const ESSAY_BANK_50 = [
  // =========================================================================
  // CHAPTER 1 — Introduction, Flynn's Taxonomy, Concurrency & Amdahl (13 Qs)
  // =========================================================================
  {
    id: 'eb-01',
    num: 1,
    chapterId: 'ch1',
    lessonId: 'ch1-1',
    category: 'theory',
    priority: 'high',
    marks: '3 Marks',
    question: 'State Enslow’s definition of a Distributed System, its three main characteristics, and list the seven motivations for building distributed systems.',
    answer: `
      <p><strong>تعريف <span class="en">Enslow</span> للنظام الموزع:</strong> نظام يتكون من عدة حواسيب مستقلة (<span class="en">Autonomous Computers</span>) مرتبطة بشبكة، تظهر للمستخدم وكأنها <strong>نظام واحد متماسك (<span class="en">Single Coherent System</span>)</strong>.</p>
      <p><strong>الخصائص الثلاث الأساسية حسب <span class="en">Enslow</span>:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>موارد متعددة (<span class="en">Multiple Resources</span>):</strong> وجود عدة معالجات أو عقد مستقلة.</div></li>
        <li><span class="v-num">2</span><div><strong>التحكم التعاوني (<span class="en">Cooperative Autonomy</span>):</strong> كل عقدة مستقلة لكنها تتعاون لتحقيق هدف مشترك بلا تحكم رئيسي صارم.</div></li>
        <li><span class="v-num">3</span><div><strong>شفافية النظام (<span class="en">System Transparency</span>):</strong> يطلب المستخدم الخدمة بالاسم دون معرفة موقعها الفيزيائي.</div></li>
      </ol>
      <p><strong>الدوافع السبعة (<span class="en">7 Motivations</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Resource Sharing</span>:</strong> مشاركة الطابعات والملفات وقواعد البيانات.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Computation Speedup</span>:</strong> تقسيم العمليات الثقيلة على عدة عقد.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Reliability &amp; Fault Tolerance</span>:</strong> استمرار العمل عند تعطل عقدة.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Scalability</span>:</strong> إضافة أجهزة جديدة بسهولة بتكلفة أقل من حاسوب عملاق واحد.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Geographic Distribution</span>:</strong> فروع متباعدة جغرافياً (بنوك، شركات).</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Communication</span>:</strong> تسهيل التواصل وتبادل المعلومات بين المستخدمين.</div></li>
        <li><span class="v-num">7</span><div><strong><span class="en">Cost-Effectiveness (Price/Performance)</span>:</strong> نسبة أداء إلى سعر أعلى من <span class="en">Mainframes</span>.</div></li>
      </ol>
    `,
    tip: 'Enslow = Multiple Resources + Cooperative Autonomy + Transparency. والدوافع 7: Sharing, Speedup, Reliability, Scalability, Geography, Communication, Cost.'
  },
  {
    id: 'eb-02',
    num: 2,
    chapterId: 'ch1',
    lessonId: 'ch1-1',
    category: 'theory',
    priority: 'medium',
    marks: '3 Marks',
    question: 'List the eight main Application Domains of Distributed Systems and give one brief example for each.',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Finance &amp; Commerce</span>:</strong> التجارة الإلكترونية (<span class="en">Amazon / eBay</span>)، الصرافات الآلية (<span class="en">ATMs</span>) والأنظمة البنكية.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Information Society</span>:</strong> شبكة الويب (<span class="en">WWW</span>)، محركات البحث (<span class="en">Google</span>)، ووسائل التواصل الاجتماعي.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Creative Industries &amp; Entertainment</span>:</strong> الألعاب الجماعية أونلاين، البث المباشر (<span class="en">Netflix / YouTube</span>).</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Healthcare</span>:</strong> السجلات الصحية الإلكترونية (<span class="en">EHR</span>) والطب عن بُعد (<span class="en">Telemedicine</span>).</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Education</span>:</strong> منصات التعلم الإلكتروني (<span class="en">LMS / MOOCs</span>) والمكتبات الرقمية.</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Transport &amp; Logistics</span>:</strong> أنظمة <span class="en">GPS</span>، تتبع الشحنات، وحجز تذاكر الطيران.</div></li>
        <li><span class="v-num">7</span><div><strong><span class="en">Science</span>:</strong> الحوسبة الشبكية (<span class="en">Grid Computing</span>) لتحليل بيانات الفيزياء والجينوم.</div></li>
        <li><span class="v-num">8</span><div><strong><span class="en">Environmental Management</span>:</strong> شبكات الاستشعار (<span class="en">Sensor Networks</span>) لمراقبة الطقس والزلازل والتلوث.</div></li>
      </ol>
    `,
    tip: 'احفظ 8 مجالات: Finance · Info Society · Entertainment · Healthcare · Education · Transport · Science · Environment.'
  },
  {
    id: 'eb-03',
    num: 3,
    chapterId: 'ch1',
    lessonId: 'ch1-1',
    category: 'theory',
    priority: 'high',
    marks: '4 Marks',
    question: 'Explain the eight types of Transparency in Distributed Systems with a brief definition of each.',
    answer: `
      <p>الشفافية (<span class="en">Transparency</span>) تعني إخفاء أن النظام موزع عبر عدة أجهزة بحيث يبدو للمستخدم والمبرمج كنظام واحد (الاختصار: <code>A-L-M-R-C-F-P-S</code>):</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Access Transparency</span>:</strong> الوصول للموارد المحلية والبعيدة بنفس الطريقة وبنفس العمليات.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Location Transparency</span>:</strong> الوصول للمورد دون معرفة مكانه الفيزيائي أو عنوان <span class="en">IP</span> الخاص به.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Migration / Relocation Transparency</span>:</strong> إمكانية نقل مورد من جهاز لآخر دون تغيير اسمه أو انقطاع استخدامه.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Replication Transparency</span>:</strong> إخفاء وجود عدة نسخ مكررة من نفس المورد أو البيانات.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Concurrency Transparency</span>:</strong> مشاركة عدة مستخدمين لنفس المورد في وقت واحد دون تداخل أو تضارب.</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Failure Transparency</span>:</strong> إخفاء تعطل أحد المكونات وتعافي النظام تلقائياً دون إزعاج المستخدم.</div></li>
        <li><span class="v-num">7</span><div><strong><span class="en">Persistence Transparency</span>:</strong> إخفاء ما إذا كان المورد محفوظاً في الذاكرة (<span class="en">RAM</span>) أم على القرص (<span class="en">Disk</span>).</div></li>
        <li><span class="v-num">8</span><div><strong><span class="en">Scaling Transparency</span>:</strong> توسّع النظام والأحمال دون الحاجة لتغيير بنية التطبيق أو خوارزمياته.</div></li>
      </ol>
    `,
    tip: 'كلمة السر A-L-M-R-C-F-P-S: Access, Location, Migration, Replication, Concurrency, Failure, Persistence, Scaling.'
  },
  {
    id: 'eb-04',
    num: 4,
    chapterId: 'ch1',
    lessonId: 'ch1-1',
    category: 'compare',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Discuss the three main Disadvantages of Distributed Systems, and differentiate between Masking Failures and Failing Gracefully in Fault Tolerance.',
    answer: `
      <p><strong>العيوب الثلاثة الرئيسية للأنظمة الموزعة:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Software Complexity</span>:</strong> صعوبة تصميم وتصحيح الأخطاء في البرمجيات الموزعة مقارنة بالمركزية.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Network Dependency</span>:</strong> تشبّع الشبكة أو انقطاعها أو فقدان الحزم يوقف أو يبطئ النظام.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Security &amp; Privacy Risks</span>:</strong> سهولة الوصول للشبكة توسّع سطح الهجوم وتزيد خطر تسرب البيانات السرية.</div></li>
      </ol>
      <p><strong>الفرق بين أسلوبَي التعامل مع الأعطال (<span class="en">Fault Tolerance</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>الأسلوب</th><th>المعنى والآلية</th><th>مثال</th></tr></thead>
        <tbody>
          <tr><td><strong><span class="en">Mask Failures</span></strong></td><td>إخفاء العطل تماماً عن المستخدم بإعادة المحاولة أو تحويل الطلب لنسخة بديلة.</td><td>إعادة إرسال رسالة مفقودة أو قراءة ملف من <span class="en">Replica</span> سليمة.</td></tr>
          <tr><td><strong><span class="en">Fail Gracefully</span></strong></td><td>التوقف المنظم والآمن مع إبلاغ المستخدم وحماية البيانات من التلف عند تعذر الإخفاء.</td><td>ظهور رسالة «الخدمة غير متاحة مؤقتاً» بدلاً من تجمّد النظام أو تلف قاعدة البيانات.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: '3 Disadvantages: Software · Network · Security. والـ Fault Tolerance نوعان: Mask (إخفاء) أو Fail Gracefully (انسحاب آمن).'
  },
  {
    id: 'eb-05',
    num: 5,
    chapterId: 'ch1',
    lessonId: 'ch1-2',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Explain Flynn’s Taxonomy of computer architectures (SISD, SIMD, MISD, MIMD) and compare them in terms of instruction streams, data streams, and real-world examples.',
    answer: `
      <p>يصنّف <strong><span class="en">Flynn's Taxonomy</span></strong> معماريات الحاسوب حسب عدد تدفقات التعليمات (<span class="en">Instruction Streams</span>) وتدفقات البيانات (<span class="en">Data Streams</span>):</p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>التصنيف</th><th>الاسم الكامل</th><th>التعليمات / البيانات</th><th>طريقة العمل ومثال</th></tr></thead>
        <tbody>
          <tr><td><strong><span class="en">SISD</span></strong></td><td><span class="en">Single Instruction, Single Data</span></td><td>تعليمة واحدة · بيان واحد</td><td>حاسوب تسلسلي تقليدي (<span class="en">Von Neumann</span>) — معالج واحد ينفذ تعليمة واحدة في اللحظة.</td></tr>
          <tr><td><strong><span class="en">SIMD</span></strong></td><td><span class="en">Single Instruction, Multiple Data</span></td><td>تعليمة واحدة · بيانات متعددة</td><td>وحدة تحكم رئيسية (<span class="en">Master CU</span>) تبث نفس التعليمة لكل الـ <span class="en">PEs</span> على بيانات مختلفة (مثل <strong><span class="en">GPUs</span></strong> ومعالجة الصور والمصفوفات).</td></tr>
          <tr><td><strong><span class="en">MISD</span></strong></td><td><span class="en">Multiple Instruction, Single Data</span></td><td>تعليمات متعددة · بيان واحد</td><td>نادر عملياً — يُستخدم في أنظمة التسامح مع الأعطال (<span class="en">Fault-Tolerant</span>) مثل حواسيب مكوك الفضاء التي تفحص نفس البيان بعدة خوارزميات.</td></tr>
          <tr><td><strong><span class="en">MIMD</span></strong></td><td><span class="en">Multiple Instruction, Multiple Data</span></td><td>تعليمات متعددة · بيانات متعددة</td><td>الأكثر شيوعاً — عدة معالجات مستقلة تنفذ برامج مختلفة على بيانات مختلفة (معالجات <span class="en">Multi-Core</span>، العناقيد، والأنظمة الموزعة).</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'SISD = تقليدي · SIMD = GPU/مصفوفات · MISD = نادر/فضاء · MIMD = Multi-Core والأنظمة الموزعة.'
  },
  {
    id: 'eb-06',
    num: 6,
    chapterId: 'ch1',
    lessonId: 'ch1-2',
    category: 'theory',
    priority: 'medium',
    marks: '3 Marks',
    question: 'List the four techniques used to speed up SISD processors, outline the five stages of Instruction Pipelining, and state the time complexity of summing N numbers on an SISD machine.',
    answer: `
      <p><strong>1) الطرق الأربع لتسريع معالجات <span class="en">SISD</span>:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Instruction Pipelining</span>:</strong> تداخل مراحل تنفيذ التعليمات المتتابعة مثل خط إنتاج المصنع.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Superscalar Execution</span>:</strong> تنفيذ أكثر من تعليمة مستقلة في نفس دورة الساعة عبر وحدات تنفيذ متعددة.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Cache Memory</span>:</strong> ذاكرة سريعة جداً قرب المعالج لتقليل زمن الوصول للـ <span class="en">RAM</span>.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Increasing Clock Speed</span>:</strong> رفع تردد الساعة (له حد فيزيائي بسبب الحرارة والطاقة).</div></li>
      </ol>
      <p><strong>2) المراحل الخمس لخط الأنابيب (<span class="en">5-Stage Pipeline</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">IF (Instruction Fetch)</span>:</strong> جلب التعليمة من الذاكرة.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">ID (Instruction Decode)</span>:</strong> فك شفرة التعليمة وقراءة السجلات.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">EX (Execute)</span>:</strong> تنفيذ العملية الحسابية/المنطقية في الـ <code>ALU</code>.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">MEM (Memory Access)</span>:</strong> قراءة أو كتابة البيانات في الذاكرة إن لزم.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">WB (Write Back)</span>:</strong> كتابة الناتج النهائي في السجل (<span class="en">Register</span>).</div></li>
      </ol>
      <p><strong>3) التعقيد الزمني لجمع $N$ أرقام على <span class="en">SISD</span>:</strong> يحتاج $N-1$ عملية جمع متسلسلة ← التعقيد الزمني هو <strong>$O(N)$</strong>.</p>
    `,
    tip: '5 Pipeline Stages: IF → ID → EX → MEM → WB. وجمع N أرقام على SISD = O(N).'
  },
  {
    id: 'eb-07',
    num: 7,
    chapterId: 'ch1',
    lessonId: 'ch1-2',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — SIMD) (a) Explain how an SIMD processor with 4 Processing Elements (PEs) adds two 2×2 matrices A and B in a single clock cycle. (b) Given array A = [5, 12, 3, 9, 20, 1, 15, 4] on 8 PEs, trace the Active/Inactive Mask execution for: if (A[i] > 10) A[i] = A[i] * 2; else A[i] = A[i] + 1.',
    answer: `
      <p><strong>(a) جمع مصفوفتين $2 \\times 2$ على <span class="en">SIMD</span> بـ 4 وحدات معالجة (<span class="en">PE0..PE3</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>يُخزَّن كل زوج عناصر متناظر في الذاكرة المحلية لوحدة معالجة: <code>PE0:(A[0,0],B[0,0])</code>، <code>PE1:(A[0,1],B[0,1])</code>، <code>PE2:(A[1,0],B[1,0])</code>، <code>PE3:(A[1,1],B[1,1])</code>.</div></li>
        <li><span class="v-num">2</span><div>تبث وحدة التحكم الرئيسية (<span class="en">Master Control Unit</span>) تعليمة <code>ADD</code> واحدة لكل الـ 4 وحدات في وقت واحد.</div></li>
        <li><span class="v-num">3</span><div>تُحسب العناصر الأربعة للمصفوفة $C = A + B$ <strong>في دورة ساعة واحدة ($O(1)$)</strong> بدلاً من 4 دورات متسلسلة على <span class="en">SISD</span>!</div></li>
      </ol>
      <p><strong>(b) تتبع قناع التفعيل (<span class="en">Active / Inactive Mask</span>) على المصفوفة <code>[5, 12, 3, 9, 20, 1, 15, 4]</code>:</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>الخطوة</th><th>الـ <span class="en">PEs</span> النشطة (<span class="en">Active = 1</span>)</th><th>الـ <span class="en">PEs</span> الخاملة (<span class="en">Inactive = 0</span>)</th><th>المصفوفة الناتجة <code>A</code></th></tr></thead>
        <tbody>
          <tr><td><strong>1. اختبار الشرط</strong> <code>A[i] &gt; 10</code></td><td><code>PE1(12), PE4(20), PE6(15)</code></td><td><code>PE0, PE2, PE3, PE5, PE7</code></td><td>القناع: <code>[0, 1, 0, 0, 1, 0, 1, 0]</code></td></tr>
          <tr><td><strong>2. تنفيذ فرع <code>if</code></strong> (<code>× 2</code>)</td><td><code>PE1, PE4, PE6</code> فقط</td><td>الباقي خامل (لا ينفذ)</td><td><code>[5, <b>24</b>, 3, 9, <b>40</b>, 1, <b>30</b>, 4]</code></td></tr>
          <tr><td><strong>3. عكس القناع وتنفيذ <code>else</code></strong> (<code>+ 1</code>)</td><td><code>PE0, PE2, PE3, PE5, PE7</code></td><td><code>PE1, PE4, PE6</code> خاملة</td><td><code>[<b>6</b>, 24, <b>4</b>, <b>10</b>, 40, <b>2</b>, 30, <b>5</b>]</code></td></tr>
        </tbody>
      </table></div>
      <div class="formula-box"><strong>الناتج النهائي:</strong> <code>A = [6, 24, 4, 10, 40, 2, 30, 5]</code> (نُفِّذت في خطوتين متوازيتين فقط باستخدام Mask!).</div>
    `,
    tip: 'في SIMD لا توجد تفرعات مستقلة؛ تُنفّذ if بقناع [1/0] ثم يُعكس القناع لتنفيذ else.'
  },
  {
    id: 'eb-08',
    num: 8,
    chapterId: 'ch1',
    lessonId: 'ch1-2',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Classify MIMD systems according to the 2×2 Hardware vs. Software communication model (Common Memory, DSM, Simulated Message Passing, MPI/PVM), and clarify the difference between Physically Loosely-Coupled and Logically Tightly-Coupled.',
    answer: `
      <p><strong>1) مصفوفة 2×2 لتصنيف أنظمة <span class="en">MIMD</span> (العتاد مقابل البرمجيات):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>العتاد ↓ \ البرمجيات →</th><th><span class="en">Shared Memory SW</span></th><th><span class="en">Message Passing SW</span></th></tr></thead>
        <tbody>
          <tr><td><strong><span class="en">Shared Memory HW</span> (ذاكرة مشتركة)</strong></td><td><strong><span class="en">Common / Shared Memory</span></strong><br/>تواصل مباشر سريع عبر الـ RAM المشتركة (مثل <span class="en">OpenMP / Threads</span>).</td><td><strong><span class="en">Simulated Message Passing</span></strong><br/>البرنامج يرسل رسائل لكنها تُنسخ فعلياً عبر الذاكرة المشتركة.</td></tr>
          <tr><td><strong><span class="en">Distributed Memory HW</span> (ذاكرة موزعة)</strong></td><td><strong><span class="en">DSM (Distributed Shared Memory)</span></strong><br/>طبقة برمجية توهم المبرمج بوجود ذاكرة مشتركة فوق شبكة موزعة.</td><td><strong><span class="en">Message Passing (MPI / PVM)</span></strong><br/>النموذج الطبيعي للأنظمة الموزعة (<code>send/receive</code> عبر الشبكة).</td></tr>
        </tbody>
      </table></div>
      <p><strong>2) الفارق الجوهري (<span class="en">Physically Loosely vs. Logically Tightly Coupled</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>مترابطة فيزيائياً بضعف (<span class="en">Physically Loosely Coupled</span>):</strong> كل جهاز له معالجه وذاكرته المستقلة ويتواصل عبر شبكة (بلا ساعة أو ذاكرة فيزيائية مشتركة).</div></li>
        <li><span class="v-num">2</span><div><strong>مترابطة منطقياً بقوة (<span class="en">Logically Tightly Coupled</span>):</strong> بفضل البرمجيات الوسيطة (<span class="en">Middleware</span>) تبدو للمستخدم كنظام واحد متكامل يتعاون بسلاسة.</div></li>
      </ol>
    `,
    tip: 'النظام الموزع المثالي = Physically Loosely Coupled (عتاد مستقل) + Logically Tightly Coupled (مظهر نظام واحد).'
  },
  {
    id: 'eb-09',
    num: 9,
    chapterId: 'ch1',
    lessonId: 'ch1-3',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Differentiate between Parallelism and Concurrency, list the four levels of Parallelism, and explain why processor design shifted from Frequency Scaling to Multi-Core architectures.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Parallelism</span> (التوازي)</th><th><span class="en">Concurrency</span> (التزامن)</th></tr></thead>
        <tbody>
          <tr><td><strong>المفهوم</strong></td><td>تنفيذ عدة مهام <strong>في نفس اللحظة فعلياً</strong>.</td><td>التعامل مع عدة مهام في نفس الفترة عبر <strong>التبديل السريع (<span class="en">Time-Slicing</span>)</strong>.</td></tr>
          <tr><td><strong>العتاد المطلوب</strong></td><td>يتطلب عدة أنوية أو معالجات (<span class="en">Multi-Core / Multi-CPU</span>).</td><td>يمكن تحقيقه حتى على معالج واحد (<span class="en">Single Core</span>).</td></tr>
          <tr><td><strong>التشبيه</strong></td><td>موظفان على شباكين يخدمان عميلين معاً.</td><td>موظف واحد يبدّل بسرعة بين طلبَي عميلين.</td></tr>
        </tbody>
      </table></div>
      <p><strong>مستويات التوازي الأربعة (<span class="en">4 Levels of Parallelism</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Bit-level Parallelism</span>:</strong> زيادة عرض الكلمة من <code>32-bit</code> إلى <code>64-bit</code> لمعالجة بتات أكثر في الدورة الواحدة.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Instruction-level Parallelism (ILP)</span>:</strong> تنفيذ تعليمات متعددة في دورة واحدة (<span class="en">Pipelining &amp; Superscalar</span>).</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Data Parallelism</span>:</strong> تطبيق نفس العملية على أجزاء مختلفة من بيانات ضخمة في آن واحد (<span class="en">SIMD</span>).</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Task Parallelism</span>:</strong> تنفيذ مهام مختلفة تماماً بالتوازي (مثل الحساب والتخزين والعرض معاً).</div></li>
      </ol>
      <p><strong>لماذا التحول من <span class="en">Frequency Scaling</span> إلى <span class="en">Multi-Core</span>؟</strong> لأن زيادة التردد وصلت إلى «جدار الطاقة والحرارة» (<span class="en">Power &amp; Heat Wall</span>)، فاستهلاك الطاقة يزداد بشكل هائل مع التردد؛ بينما وضع عدة أنوية (<span class="en">Cores</span>) بتردد معتدل يعطي أداءً أعلى بحرارة وطاقة أقل.</p>
    `,
    tip: 'Parallelism = Doing many things at once (Multi-core) | Concurrency = Dealing with many things (Interleaving). والـ 4 مستويات: Bit · Instruction · Data · Task.'
  },
  {
    id: 'eb-10',
    num: 10,
    chapterId: 'ch1',
    lessonId: 'ch1-3',
    category: 'compare',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Compare Centralized vs. Decentralized systems, and differentiate between DoS and DDoS attacks.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Centralized System</span></th><th><span class="en">Decentralized System</span></th></tr></thead>
        <tbody>
          <tr><td><strong>الهيكل</strong></td><td>خادم مركزي واحد يخدم كل العملاء.</td><td>العمل والقرارات موزعة على عدة عقد مستقلة.</td></tr>
          <tr><td><strong>نقطة الفشل (<span class="en">SPOF</span>)</strong></td><td>يوجد <strong><span class="en">Single Point of Failure</span></strong> — سقوط الخادم يوقف الكل.</td><td>لا توجد نقطة فشل وحيدة — التسامح مع الأعطال أعلى.</td></tr>
          <tr><td><strong>القابلية للتوسع</strong></td><td>محدودة بقدرة الخادم المركزي (عنق زجاجة).</td><td>عالية جداً (<span class="en">High Scalability</span>).</td></tr>
          <tr><td><strong>الإدارة والأمان</strong></td><td>إدارة وتأمين مركزي أسهل، لكنه هدف واحد سهل لـ <span class="en">DoS</span>.</td><td>إدارة أعقد وتأمين كل عقدة أصعب.</td></tr>
        </tbody>
      </table></div>
      <p><strong>الفرق بين هجومَي <span class="en">DoS</span> و <span class="en">DDoS</span>:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">DoS (Denial of Service)</span>:</strong> إغراق الخادم بطلبات وهمية من <strong>مصدر واحد</strong> لتعطيل الخدمة عن المستخدمين الشرعيين (يسهل حظر <span class="en">IP</span> المصدر).</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">DDoS (Distributed DoS)</span>:</strong> هجوم منسّق من <strong>آلاف الأجهزة المصابة (<span class="en">Botnet</span>)</strong> في وقت واحد لإسقاط الخادم، مما يجعل حظره أصعب بكثير.</div></li>
      </ol>
    `,
    tip: 'DoS = مصدر واحد | DDoS = آلاف الأجهزة الموزعة (Botnet).'
  },
  {
    id: 'eb-11',
    num: 11,
    chapterId: 'ch1',
    lessonId: 'ch1-3',
    category: 'theory',
    priority: 'high',
    marks: '4 Marks',
    question: 'Explain the four classic Concurrency Problems in shared-data/distributed systems (Lost Update, Dirty Read, Incorrect Summary, and Unrepeatable Read) with a brief illustration of each.',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>التحديث المفقود (<span class="en">Lost Update</span>):</strong> تقرأ معاملتان <code>T1, T2</code> نفس القيمة (مثلاً <code>X = 100</code>) وتعدّل كل منهما القيمة وتكتبها؛ فتقوم الثانية بالكتابة فوق تعديل الأولى ويضيع تحديث <code>T1</code>!</div></li>
        <li><span class="v-num">2</span><div><strong>القراءة القذرة (<span class="en">Dirty Read</span>):</strong> تعدّل <code>T1</code> القيمة <code>X</code> وتقرأها <code>T2</code> قبل أن تعمل <code>T1</code> تأكيداً (<code>Commit</code>)، ثم تتراجع <code>T1</code> (<code>Rollback</code>)؛ فتصبح <code>T2</code> قد اعتمدت على قيمة وهمية غير موجودة!</div></li>
        <li><span class="v-num">3</span><div><strong>الملخص غير الصحيح (<span class="en">Incorrect Summary</span>):</strong> تحسب <code>T1</code> مجموع أرصدة (<code>SUM</code>) بينما تقوم <code>T2</code> بتحويل مبلغ من حساب تم جمعه إلى حساب لم يُجمع بعد ← يظهر المجموع النهائي خطأ.</div></li>
        <li><span class="v-num">4</span><div><strong>القراءة غير القابلة للتكرار (<span class="en">Unrepeatable Read</span>):</strong> تقرأ <code>T1</code> قيمة <code>X</code> مرتين داخل نفس المعاملة، وفي المنتصف تعدّل <code>T2</code> القيمة وتعمل <code>Commit</code> ← تحصل <code>T1</code> على قيمتين مختلفتين لنفس العنصر!</div></li>
      </ol>
    `,
    tip: 'الـ 4 مشاكل: Lost Update (تعديل يمسح تعديل) · Dirty Read (قراءة قبل Rollback) · Incorrect Summary (جمع أثناء تحويل) · Unrepeatable Read (قراءتان مختلفتان).'
  },
  {
    id: 'eb-12',
    num: 12,
    chapterId: 'ch1',
    lessonId: 'ch1-3',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Speedup & Efficiency) (a) A sequential task takes Ts = 8 seconds on 1 processor and Tp = 2 seconds on N = 5 processors. Calculate Speedup (S) and Efficiency (E). (b) Repeat for Ts = 20 s, Tp = 4 s on N = 8 processors, and explain why Efficiency is typically less than 100%.',
    answer: `
      <div class="formula-box">
        $$S = \\frac{T_s}{T_p} \\qquad , \\qquad E = \\frac{S}{N} = \\frac{T_s}{N \\cdot T_p}$$
      </div>
      <p><strong>(a) مثال المحاضرة ($T_s = 8\\text{ s},\\; T_p = 2\\text{ s},\\; N = 5$):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>التسريع (<span class="en">Speedup</span>):</strong> $S = \\frac{8}{2} = \\mathbf{4}$ (أسرع 4 مرات).</div></li>
        <li><span class="v-num">2</span><div><strong>الكفاءة (<span class="en">Efficiency</span>):</strong> $E = \\frac{4}{5} = \\mathbf{0.80 = 80\\%}$.</div></li>
      </ol>
      <p><strong>(b) مسألة تدريبية ($T_s = 20\\text{ s},\\; T_p = 4\\text{ s},\\; N = 8$):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>التسريع (<span class="en">Speedup</span>):</strong> $S = \\frac{20}{4} = \\mathbf{5}$.</div></li>
        <li><span class="v-num">2</span><div><strong>الكفاءة (<span class="en">Efficiency</span>):</strong> $E = \\frac{5}{8} = \\mathbf{0.625 = 62.5\\%}$.</div></li>
      </ol>
      <p><strong>لماذا الكفاءة عادةً أقل من $100\\%$؟</strong> بسبب عبء التواصل والتزامن بين المعالجات (<span class="en">Communication &amp; Synchronization Overhead</span>)، والجزء التسلسلي الذي لا يقبل التوازي (<span class="en">Serial Fraction</span>)، وعدم توازن الحمل (<span class="en">Load Imbalance</span>).</p>
    `,
    tip: 'S = Ts / Tp (بدون وحدات) · E = S / N (نسبة مئوية ≤ 100%).'
  },
  {
    id: 'eb-13',
    num: 13,
    chapterId: 'ch1',
    lessonId: 'ch1-3',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Amdahl’s Law) (a) A program is 90% parallelizable (F = 0.90). Using Amdahl’s Law, compute the maximum speedup for P = 5, 10, 20, and ∞ processors. (b) Repeat for an 80% parallelizable program on P = 4 processors, and state the main conclusion of Amdahl’s Law.',
    answer: `
      <div class="formula-box">
        $$S(P) = \\frac{1}{(1 - F) + \\frac{F}{P}} \\qquad , \\qquad S_{\\max} = \\lim_{P \\to \\infty} S(P) = \\frac{1}{1 - F}$$
      </div>
      <p><strong>(a) برنامج قابل للتوازي بنسبة $F = 0.90$ (الجزء التسلسلي $1 - F = 0.10$):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>عند $P = 5$:</strong> $S(5) = \\frac{1}{0.10 + \\frac{0.90}{5}} = \\frac{1}{0.10 + 0.18} = \\frac{1}{0.28} \\approx \\mathbf{3.57}$</div></li>
        <li><span class="v-num">2</span><div><strong>عند $P = 10$:</strong> $S(10) = \\frac{1}{0.10 + \\frac{0.90}{10}} = \\frac{1}{0.19} \\approx \\mathbf{5.26}$</div></li>
        <li><span class="v-num">3</span><div><strong>عند $P = 20$:</strong> $S(20) = \\frac{1}{0.10 + \\frac{0.90}{20}} = \\frac{1}{0.145} \\approx \\mathbf{6.90}$</div></li>
        <li><span class="v-num">4</span><div><strong>عند $P \\to \\infty$:</strong> $S_{\\max} = \\frac{1}{0.10} = \\mathbf{10}$ (مستحيل تجاوز 10 أضعاف حتى بمليون معالج!).</div></li>
      </ol>
      <p><strong>(b) برنامج $F = 0.80$ على $P = 4$ معالجات ($1 - F = 0.20$):</strong></p>
      <div class="formula-box">$$S(4) = \\frac{1}{0.20 + \\frac{0.80}{4}} = \\frac{1}{0.20 + 0.20} = \\frac{1}{0.40} = \\mathbf{2.5}$$</div>
      <p><strong>الخلاصة:</strong> الجزء التسلسلي غير القابل للتوازي $(1 - F)$ هو <strong>عنق الزجاجة (<span class="en">Bottleneck</span>)</strong> الذي يضع سقفاً أقصى للتسريع مهما زاد عدد المعالجات.</p>
    `,
    tip: 'دائماً احسب الجزء التسلسلي أولاً (1 - F) ثم اقسم F على P واجمع ثم اقلب الناتج!'
  },

  // =========================================================================
  // CHAPTER 2 — IPC, Shared Memory, Client/Server, P2P & Variations (9 Qs)
  // =========================================================================
  {
    id: 'eb-14',
    num: 14,
    chapterId: 'ch2',
    lessonId: 'ch2-1',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Shared Memory Race Condition & Non-Determinacy) Two processors P1 and P2 concurrently execute x = x + 1 (initially x = 0) via three machine instructions: LOAD R, x; ADD R, 1; STORE x, R. Trace an interleaving that produces the wrong result x = 1, and explain Non-Determinacy.',
    answer: `
      <p><strong>تتبع التداخل الخاطئ (<span class="en">Race Condition Interleaving</span>) الذي يعطي $x = 1$ بدلاً من $2$:</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>الخطوة</th><th>المعالج <span class="en">P1</span></th><th>المعالج <span class="en">P2</span></th><th>قيمة <code>x</code> في الذاكرة</th></tr></thead>
        <tbody>
          <tr><td>1</td><td><code>LOAD R1, x</code> ← يقرأ <code>0</code></td><td>—</td><td><code>0</code></td></tr>
          <tr><td>2</td><td>—</td><td><code>LOAD R2, x</code> ← يقرأ <code>0</code> أيضاً!</td><td><code>0</code></td></tr>
          <tr><td>3</td><td><code>ADD R1, 1</code> ← يصبح <code>R1 = 1</code></td><td>—</td><td><code>0</code></td></tr>
          <tr><td>4</td><td>—</td><td><code>ADD R2, 1</code> ← يصبح <code>R2 = 1</code></td><td><code>0</code></td></tr>
          <tr><td>5</td><td><code>STORE x, R1</code> ← يكتب <code>1</code></td><td>—</td><td><code>1</code></td></tr>
          <tr><td>6</td><td>—</td><td><code>STORE x, R2</code> ← يكتب <code>1</code> فوقها!</td><td><strong><code>1</code> (تحديث ضائع!)</strong></td></tr>
        </tbody>
      </table></div>
      <p><strong>مفهوم عدم الحتمية (<span class="en">Non-Determinacy</span>):</strong> عند تشغيل نفس البرنامج الموازي عدة مرات بنفس المدخلات قد نحصل على نواتج مختلفة (مثلاً <code>x = 1</code> أو <code>2</code> أو <code>3</code> في سباقات متعددة) حسب توقيت تداخل المعالجات؛ والحل هو حماية المنطقة الحرجة باستخدام <strong>الأقفال (<span class="en">Locks / Mutual Exclusion</span>)</strong>.</p>
    `,
    tip: 'الـ Race Condition يحدث لأن x = x + 1 ليست عملية ذرية بل 3 خطوات: LOAD → ADD → STORE.'
  },
  {
    id: 'eb-15',
    num: 15,
    chapterId: 'ch2',
    lessonId: 'ch2-1',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Parallel Search & Summing Complexities) (a) Compare the time complexity of searching an array of m elements on N processors across EREW, CREW, ERCW, and CRCW. (b) Compare the time complexity of summing m numbers on: Uniprocessor, Shared Memory (N processors), and Square Mesh (N processors).',
    answer: `
      <p><strong>(a) التعقيد الزمني للبحث عن عنصر في مصفوفة طولها $m$ على $N$ معالجاً:</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>النموذج</th><th>التعقيد الزمني للبحث</th><th>السبب</th></tr></thead>
        <tbody>
          <tr><td><strong><span class="en">EREW</span></strong></td><td>$O(m/N + \\log N)$</td><td>توزيع قيمة البحث وجمع النتيجة يحتاج شجرة ثنائية $O(\\log N)$ لمنع القراءة/الكتابة المتزامنة.</td></tr>
          <tr><td><strong><span class="en">CREW</span></strong></td><td>$O(m/N + \\log N)$</td><td>القراءة المتزامنة مسموحة لكن الكتابة حصرية ← جمع النتيجة لا يزال يحتاج $\\log N$.</td></tr>
          <tr><td><strong><span class="en">ERCW</span></strong></td><td>$O(m/N + \\log N)$</td><td>توزيع قيمة البحث حصري ← يحتاج $\\log N$ للبث.</td></tr>
          <tr><td><strong><span class="en">CRCW</span></strong></td><td><strong>$O(m/N)$</strong></td><td>القراءة والكتابة متزامنتان معاً ← كل معالج يقرأ المفتاح ويكتب النتيجة فوراً (الأسرع!).</td></tr>
        </tbody>
      </table></div>
      <p><strong>(b) مقارنة تعقيد جمع $m$ أرقام على المعماريات الثلاث:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>معالج واحد (<span class="en">Uniprocessor</span>):</strong> <strong>$O(m)$</strong> — جمع تسلسلي بسيط بلا تواصل.</div></li>
        <li><span class="v-num">2</span><div><strong>ذاكرة مشتركة (<span class="en">Shared Memory</span> بـ $N$ معالج):</strong> <strong>$O(m/N + N) + S$</strong> — كل معالج يجمع $m/N$ عنصراً ثم تُجمع النتائج الـ $N$، و $S$ عبء التزامن (<span class="en">Synchronization</span>).</div></li>
        <li><span class="v-num">3</span><div><strong>شبكة مربعة (<span class="en">Square Mesh</span> بـ $N$ معالج بتمرير الرسائل):</strong> <strong>$O(m/N + 2\\sqrt{N} - 2 + C)$</strong> — لأن أطول مسار في شبكة $\\sqrt{N}\\times\\sqrt{N}$ هو $2\\sqrt{N}-2$ قفزة، و $C$ عبء التواصل (<span class="en">Communication</span>).</div></li>
      </ol>
    `,
    tip: 'CRCW الأسرع في البحث O(m/N). وفي الجمع: Uni = O(m) · Shared = O(m/N + N) + S · Mesh = O(m/N + 2√N - 2 + C).'
  },
  {
    id: 'eb-16',
    num: 16,
    chapterId: 'ch2',
    lessonId: 'ch2-1',
    category: 'compare',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Compare Inter-Process Communication (IPC) in Uniprocessors vs. Distributed Systems, and explain Hybrid Distributed Systems (SMP Clusters).',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Uniprocessor IPC</span></th><th><span class="en">Distributed Systems IPC</span></th></tr></thead>
        <tbody>
          <tr><td><strong>موقع العمليات</strong></td><td>كل العمليات على نفس الجهاز وتشارك نفس الـ <span class="en">OS</span> والذاكرة.</td><td>العمليات على أجهزة منفصلة عبر شبكة بلا ذاكرة فيزيائية مشتركة.</td></tr>
          <tr><td><strong>الآلية</strong></td><td><span class="en">Shared Memory</span>، <span class="en">Pipes</span>، و <span class="en">Signals</span>.</td><td><strong><span class="en">Message Passing</span></strong> (<code>Sockets, RPC, MPI</code>) عبر الشبكة.</td></tr>
          <tr><td><strong>السرعة والموثوقية</strong></td><td>سريع جداً وموثوق (لا يوجد فقدان حزم).</td><td>أبطأ ويخضع لتأخير الشبكة (<span class="en">Latency</span>) وفقدان الرسائل وتعطل العقد.</td></tr>
        </tbody>
      </table></div>
      <p><strong>الأنظمة الموزعة الهجينة (<span class="en">Hybrid Distributed Systems / SMP Clusters</span>):</strong> تجمع بين النموذجين معاً؛ فكل عقدة في العنقود (<span class="en">Cluster</span>) هي جهاز متعدد المعالجات يستخدم <strong><span class="en">Shared Memory (OpenMP)</span></strong> داخلياً، بينما تتواصل العقد المختلفة مع بعضها عبر الشبكة باستخدام <strong><span class="en">Message Passing (MPI)</span></strong>.</p>
    `,
    tip: 'Hybrid Cluster = Shared Memory داخل العقدة + Message Passing بين العقد.'
  },
  {
    id: 'eb-17',
    num: 17,
    chapterId: 'ch2',
    lessonId: 'ch2-2',
    category: 'theory',
    priority: 'high',
    marks: '4 Marks',
    question: 'Discuss the six Advantages and three Disadvantages of the Client/Server architecture, and explain with examples how a Server can simultaneously act as a Client.',
    answer: `
      <div class="pros-cons-grid">
        <div class="pros-box"><div class="box-title">✓ 6 Advantages of Client/Server</div><ol class="v-list">
          <li><span class="v-num">1</span><div><strong><span class="en">Centralized Control</span>:</strong> إدارة البيانات والنسخ الاحتياطي من مكان واحد.</div></li>
          <li><span class="v-num">2</span><div><strong><span class="en">Easier Security</span>:</strong> تطبيق صلاحيات الدخول والتشفير مركزياً.</div></li>
          <li><span class="v-num">3</span><div><strong><span class="en">Scalability</span>:</strong> يمكن ترقية الخادم أو إضافة خوادم بسهولة.</div></li>
          <li><span class="v-num">4</span><div><strong><span class="en">Resource Sharing</span>:</strong> مشاركة موارد باهظة بين مئات العملاء.</div></li>
          <li><span class="v-num">5</span><div><strong><span class="en">Easy Maintenance &amp; Updates</span>:</strong> تحديث التطبيق يتم على الخادم فقط.</div></li>
          <li><span class="v-num">6</span><div><strong><span class="en">Data Consistency</span>:</strong> نسخة واحدة موثوقة تمنع التضارب.</div></li>
        </ol></div>
        <div class="cons-box"><div class="box-title">✕ 3 Disadvantages of Client/Server</div><ol class="v-list">
          <li><span class="v-num">1</span><div><strong><span class="en">Single Point of Failure (SPOF)</span>:</strong> تعطل الخادم يوقف الخدمة للجميع.</div></li>
          <li><span class="v-num">2</span><div><strong><span class="en">Network Congestion / Bottleneck</span>:</strong> تكدس طلبات العملاء على خادم واحد.</div></li>
          <li><span class="v-num">3</span><div><strong><span class="en">High Cost</span>:</strong> تكلفة شراء وإدارة خوادم قوية ومختصين.</div></li>
        </ol></div>
      </div>
      <p><strong>كيف يعمل الخادم كعميل في نفس الوقت (<span class="en">Server as a Client</span>)؟</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>مثال الويب وخدمة الملفات:</strong> <code>Web Server</code> يعمل كخادم للمتصفح، لكنه يعمل <strong>كعميل</strong> لـ <code>File Server</code> أو <code>Database Server</code> لجلب الملفات والبيانات.</div></li>
        <li><span class="v-num">2</span><div><strong>مثال <span class="en">DNS</span>:</strong> خادم <span class="en">DNS</span> المحلي يعمل كخادم للمستخدم، لكنه يعمل <strong>كعميل</strong> لخوادم <span class="en">DNS</span> الأعلى عندما لا يجد العنوان في الكاش.</div></li>
      </ol>
    `,
    tip: 'C/S = 6 Pros (Control, Security, Scalability, Sharing, Maintenance, Consistency) vs 3 Cons (SPOF, Bottleneck, Cost).'
  },
  {
    id: 'eb-18',
    num: 18,
    chapterId: 'ch2',
    lessonId: 'ch2-2',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Compare Client/Server vs. Peer-to-Peer (P2P) architectures across seven criteria, and list the six main Advantages of P2P.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Client/Server</span></th><th><span class="en">Peer-to-Peer (P2P)</span></th></tr></thead>
        <tbody>
          <tr><td><strong>1. التحكم</strong></td><td>مركزي (<span class="en">Centralized</span>).</td><td>لامركزي (<span class="en">Decentralized</span>).</td></tr>
          <tr><td><strong>2. الأدوار</strong></td><td>ثابتة ومنفصلة (عميل يطلب، خادم يخدم).</td><td>متكافئة — كل عقدة تعمل كعميل وخادم معاً (<span class="en">Servent</span>).</td></tr>
          <tr><td><strong>3. التكلفة</strong></td><td>مرتفعة (عتاد خوادم + إدارة).</td><td>منخفضة (تعتمد على موارد أجهزة المستخدمين).</td></tr>
          <tr><td><strong>4. القابلية للتوسع</strong></td><td>محدودة بقدرة الخادم المركزي.</td><td>عالية جداً — كل ند جديد يضيف سعة وموارد!</td></tr>
          <tr><td><strong>5. الأمان</strong></td><td>قوي وسهل الإدارة مركزياً.</td><td>أضعف ويصعب فرض سياسات أمان موحدة.</td></tr>
          <tr><td><strong>6. نقطة الفشل</strong></td><td>يوجد <span class="en">SPOF</span> عند الخادم.</td><td>لا يوجد <span class="en">SPOF</span> — تعطل ند لا يوقف الشبكة.</td></tr>
          <tr><td><strong>7. أمثلة</strong></td><td>الويب (<span class="en">HTTP</span>)، البنوك، البريد الإلكتروني.</td><td><span class="en">BitTorrent</span>، <span class="en">Gnutella</span>، العملات الرقمية (<span class="en">Blockchain</span>).</td></tr>
        </tbody>
      </table></div>
      <p><strong>المميزات الست لـ <span class="en">P2P</span>:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Decentralization</span>:</strong> لا حاجة لسلطة أو خادم مركزي.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">High Scalability</span>:</strong> التوسع التلقائي بإضافة أنداد جدد.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Fault Tolerance (No SPOF)</span>:</strong> استمرار العمل عند مغادرة أي عقدة.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Cost-Effective</span>:</strong> توفير تكلفة الخوادم المركزية الضخمة.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Efficient Resource Utilization</span>:</strong> استغلال المعالجة والتخزين والإنترنت لدى كل جهاز.</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Easy Setup</span>:</strong> سهولة الانضمام والمشاركة المباشرة للملفات.</div></li>
      </ol>
    `,
    tip: 'في الامتحان الرسمي جاءت عيوب P2P مرتين؛ فالمقارنة بـ C/S ومميزات P2P الـ 6 متوقعة بقوة!'
  },
  {
    id: 'eb-19',
    num: 19,
    chapterId: 'ch2',
    lessonId: 'ch2-2',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Compare the three Peer-to-Peer (P2P) architectures: Napster, Gnutella, and Kazaa in terms of directory lookup, flooding/TTL, Supernodes, and scalability.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Napster</span> (هجين بفهرس مركزي)</th><th><span class="en">Gnutella</span> (لامركزي بالكامل)</th><th><span class="en">Kazaa</span> (هرمي بـ <span class="en">Supernodes</span>)</th></tr></thead>
        <tbody>
          <tr><td><strong>آلية البحث</strong></td><td>خادم فهرسة مركزي (<span class="en">Central Index</span>) يدل العميل على مكان الملف، ثم التحميل <span class="en">P2P</span>.</td><td>بلا خادم مركزي؛ يرسل الند استعلاماً بالغمر (<strong><span class="en">Flooding</span></strong>) لكل جيرانه.</td><td>عقد قوية تسمى <strong><span class="en">Supernodes</span></strong> تحتفظ بفهارس العقد العادية التابعة لها وتتبادل الاستعلامات فيما بينها.</td></tr>
          <tr><td><strong>التحكم بالترافيك</strong></td><td>بحث سريع جداً في خطوة واحدة.</td><td>يستخدم عدّاد <strong><code>TTL (Time-To-Live)</code></strong> لمنع دوران الرسائل للأبد، لكنه يستهلك باندويث عالياً.</td><td>يقلل ترافيك الغمر بشكل كبير عبر حصر البحث بين الـ <span class="en">Supernodes</span>.</td></tr>
          <tr><td><strong>نقطة الفشل والتوسع</strong></td><td>الخادم المركزي = <strong><span class="en">SPOF</span></strong> وقابل للإغلاق القانوني.</td><td>لا يوجد <span class="en">SPOF</span>، لكنه محدود التوسع بسبب ضغط <span class="en">Flooding</span>.</td><td>أفضل توازن: لا يوجد <span class="en">SPOF</span> واحد + توسع عالٍ جداً.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Napster = Central Index | Gnutella = Flooding + TTL | Kazaa = Supernodes (Hybrid Best of Both).'
  },
  {
    id: 'eb-20',
    num: 20,
    chapterId: 'ch2',
    lessonId: 'ch2-3',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Compare Partitioning vs. Replication when using multiple servers, and differentiate between Passive (Primary-Backup) Replication and Active Replication.',
    answer: `
      <p><strong>1) التقسيم (<span class="en">Partitioning</span>) مقابل التكرار (<span class="en">Replication</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Partitioning</span> (التقسيم)</th><th><span class="en">Replication</span> (التكرار)</th></tr></thead>
        <tbody>
          <tr><td><strong>الفكرة</strong></td><td>تقسيم البيانات إلى أجزاء منفصلة؛ كل خادم يحفظ جزءاً مختلفاً.</td><td>حفظ نسخ متطابقة من <strong>نفس البيانات</strong> على عدة خوادم.</td></tr>
          <tr><td><strong>الهدف</strong></td><td>زيادة سعة التخزين وتوزيع الحمل (<span class="en">Scalability</span>).</td><td>زيادة التوافر (<span class="en">Availability</span>)، التسامح مع الأعطال، وتقليل التأخير.</td></tr>
          <tr><td><strong>التحدي</strong></td><td>تعطل خادم يفقد الجزء الخاص به ما لم يُنسخ.</td><td>الحفاظ على <strong>الاتساق (<span class="en">Consistency</span>)</strong> بين النسخ عند التحديث.</td></tr>
        </tbody>
      </table></div>
      <p><strong>2) التكرار السلبي (<span class="en">Passive</span>) مقابل النشط (<span class="en">Active</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Passive (Primary-Backup)</span></th><th><span class="en">Active Replication</span></th></tr></thead>
        <tbody>
          <tr><td><strong>تنفيذ الطلبات</strong></td><td>خادم رئيسي واحد (<code>Primary</code>) ينفذ الطلب ويرسل التحديث للنسخ الاحتياطية (<code>Backups</code>).</td><td>كل النسخ تستلم نفس الطلب وتنفذه بالتوازي (<span class="en">Deterministic</span>).</td></tr>
          <tr><td><strong>وقت التعافي</strong></td><td>أبطأ قليلاً (يتطلب انتخاب <code>Primary</code> جديد عند التعطل).</td><td>شبه فوري لأن كل النسخ محدَّثة لحظياً.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Partition = تقسيم قطع مختلفة | Replication = نفس البيانات منسوخة. Passive = Primary+Backup | Active = الكل ينفذ معاً.'
  },
  {
    id: 'eb-21',
    num: 21,
    chapterId: 'ch2',
    lessonId: 'ch2-3',
    category: 'theory',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Define a Computer Cluster and explain the roles of the three node types in Microsoft HPC Pack (Head Node, Compute Nodes, and Broker Nodes).',
    answer: `
      <p><strong>العنقود الحاسوبي (<span class="en">Cluster</span>):</strong> مجموعة من الحواسيب المترابطة عبر شبكة محلية سريعة تعمل معاً كنظام واحد عالي الأداء والتوافر (<span class="en">HPC / High Availability</span>).</p>
      <p><strong>أنواع العقد الثلاث في <span class="en">Microsoft HPC Pack</span>:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Head Node</span> (العقدة الرئيسية):</strong> العقل المدبر للعنقود؛ يدير جدولة المهام (<span class="en">Job Scheduling</span>)، ومراقبة العقد، وتوزيع الصلاحيات.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Compute Nodes</span> (عقد الحوسبة):</strong> الأجهزة التي تنفذ الحسابات والمهام الفعلية بالتوازي.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Broker Nodes</span> (عقد الوساطة):</strong> تتولى استلام طلبات تطبيقات الـ <span class="en">SOA</span> وتوجيهها وتوزيعها بين عقد الحوسبة (موازنة الحمل).</div></li>
      </ol>
    `,
    tip: 'Microsoft HPC Pack = Head (الإدارة والجدولة) + Compute (التنفيذ) + Broker (توجيه SOA).'
  },
  {
    id: 'eb-22',
    num: 22,
    chapterId: 'ch2',
    lessonId: 'ch2-3',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Explain the role of a Proxy Server, compare Pull vs. Push models for Mobile Code, list the four reasons for Code Migration, and describe Thin Client / Compute Server architecture.',
    answer: `
      <p><strong>1) الخادم الوكيل (<span class="en">Proxy Server</span>):</strong> وسيط بين العميل والخادم الأصلي؛ يحتفظ بكاش مشترك للملفات/الصفحات الشائعة لتقليل التأخير وتوفير الباندويث وتعزيز الأمان وفلترة الطلبات.</p>
      <p><strong>2) مقارنة <span class="en">Pull</span> مقابل <span class="en">Push</span> في الكود المتنقل (<span class="en">Mobile Code</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>النموذج</th><th>من يبادر؟</th><th>مثال</th></tr></thead>
        <tbody>
          <tr><td><strong><span class="en">Pull Model</span></strong></td><td>العميل يطلب تحميل الكود من الخادم وتشغيله محلياً.</td><td>تحميل <code>JavaScript / Applets</code> عند فتح صفحة ويب.</td></tr>
          <tr><td><strong><span class="en">Push Model</span></strong></td><td>الخادم يدفع الكود للعميل أو لعقدة أخرى تلقائياً.</td><td>إرسال استعلامات أو تحديثات منسّقة لتُنفَّذ قرب البيانات.</td></tr>
        </tbody>
      </table></div>
      <p><strong>3) الأسباب الأربعة لهجرة الكود (<span class="en">4 Reasons for Code Migration</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>موازنة الحمل (<span class="en">Load Balancing</span>):</strong> نقل العمليات من أجهزة مزدحمة لأخرى خاملة.</div></li>
        <li><span class="v-num">2</span><div><strong>تقليل ترافيك الشبكة (<span class="en">Reducing Network Traffic</span>):</strong> نقل الكود الصغير للبيانات الضخمة بدلاً من نقل البيانات.</div></li>
        <li><span class="v-num">3</span><div><strong>التكوين الديناميكي (<span class="en">Dynamic Configuration</span>):</strong> تحميل البروتوكولات أو التعريفات عند الحاجة فقط.</div></li>
        <li><span class="v-num">4</span><div><strong>استغلال التوازي (<span class="en">Exploiting Parallelism</span>):</strong> تشغيل أجزاء من الكود على عدة عقد معاً.</div></li>
      </ol>
      <p><strong>4) <span class="en">Thin Client / Compute Server</span>:</strong> طبقة واجهة خفيفة (<span class="en">GUI</span>) على جهاز العميل فقط، بينما ينفّذ <code>Compute Server</code> القوي التطبيقات الثقيلة بالكامل ويرسل تحديثات الشاشة للعميل.</p>
    `,
    tip: 'Code Migration: Load Balancing · Less Traffic · Dynamic Config · Parallelism.'
  },

  // =========================================================================
  // CHAPTER 3 — Distributed File Systems (DFS) (7 Qs)
  // =========================================================================
  {
    id: 'eb-23',
    num: 23,
    chapterId: 'ch3',
    lessonId: 'ch3-1',
    category: 'compare',
    priority: 'high',
    marks: '3 Marks',
    question: 'Differentiate between a File Service and a File Server, and briefly outline the three eras of file storage evolution leading to Distributed File Systems (DFS).',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">File Service</span> (خدمة الملفات)</th><th><span class="en">File Server</span> (خادم الملفات)</th></tr></thead>
        <tbody>
          <tr><td><strong>التعريف</strong></td><td><strong>المواصفة/الواجهة (<span class="en">Specification</span>)</strong> التي تحدد العمليات المتاحة للعملاء على الملفات (<code>read, write, create...</code>).</td><td><strong>العملية البرمجية (<span class="en">Running Process</span>)</strong> التي تنفّذ تلك الخدمة فعلياً على جهاز واحد أو أكثر.</td></tr>
          <tr><td><strong>العلاقة</strong></td><td>واجهة منطقية واحدة.</td><td>يمكن أن يخدمها خادم واحد أو عدة خوادم ملفات موزعة.</td></tr>
        </tbody>
      </table></div>
      <p><strong>المراحل الثلاث لتطور تخزين الملفات:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>أنظمة الملفات المحلية (<span class="en">Local FS</span>):</strong> تخزين على القرص المحلي لكل جهاز بلا مشاركة.</div></li>
        <li><span class="v-num">2</span><div><strong>التخزين الشبكي (<span class="en">Networked / Centralized Server</span>):</strong> نقل الملفات يدوياً أو تخزينها على خادم مشترك واحد.</div></li>
        <li><span class="v-num">3</span><div><strong>أنظمة الملفات الموزعة (<span class="en">DFS</span>):</strong> خوادم ملفات موزعة توفر شفافية الوصول والموقع والتكرار (<span class="en">NFS, AFS, GFS</span>).</div></li>
      </ol>
    `,
    tip: 'File Service = What (المواصفة والعمليات) | File Server = Who (العملية التي تنفّذ الخدمة).'
  },
  {
    id: 'eb-24',
    num: 24,
    chapterId: 'ch3',
    lessonId: 'ch3-1',
    category: 'theory',
    priority: 'high',
    marks: '4 Marks',
    question: 'List and briefly explain the eight Requirements of a Distributed File System (DFS).',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Transparency</span>:</strong> إخفاء التوزيع (الوصول، الموقع، التنقل، الأداء، والتوسع).</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Concurrent File Updates</span>:</strong> السماح بعدة قراءات/كتابات متزامنة مع منع التضارب بالأقفال (<span class="en">File Locking</span>).</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">File Replication</span>:</strong> حفظ نسخ متعددة لرفع التوافر وتحسين الأداء وتوزيع الحمل.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Hardware &amp; OS Heterogeneity</span>:</strong> عمل الخدمة عبر أنظمة تشغيل وعتاد مختلف بواجهة مفتوحة.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Fault Tolerance</span>:</strong> استمرار الخدمة رغم تعطل خادم أو عميل (عبر <span class="en">Stateless / Idempotent</span> والنسخ الاحتياطية).</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Consistency</span>:</strong> ضمان رؤية العملاء لنسخة متسقة من الملف عند التحديث.</div></li>
        <li><span class="v-num">7</span><div><strong><span class="en">Security</span>:</strong> التحقق من الهوية (<span class="en">Authentication</span>)، التحكم بالصلاحيات (<span class="en">Access Control</span>)، والتشفير.</div></li>
        <li><span class="v-num">8</span><div><strong><span class="en">Efficiency</span>:</strong> أداء مقارب لأنظمة الملفات المحلية بتقليل اتصالات الشبكة (عبر الكاش).</div></li>
      </ol>
    `,
    tip: '8 DFS Requirements: Transparency · Concurrency · Replication · Heterogeneity · Fault Tolerance · Consistency · Security · Efficiency.'
  },
  {
    id: 'eb-25',
    num: 25,
    chapterId: 'ch3',
    lessonId: 'ch3-1',
    category: 'theory',
    priority: 'high',
    marks: '4 Marks',
    question: 'Describe the three-component File Service Architecture (Flat File Service, Directory Service, and Client Module), explain the role of UFIDs, and list the core Flat File Service operations.',
    answer: `
      <p><strong>المكونات الثلاثة لمعمارية خدمة الملفات الموزعة:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Flat File Service</span>:</strong> يدير محتوى الملفات الفعلي؛ يتعامل مع كل ملف عبر معرّف فريد عالمياً يسمى <strong><code>UFID (Unique File Identifier)</code></strong> دون معرفة بأسماء المجلدات.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Directory Service</span>:</strong> يحوّل الأسماء النصية المألوفة للملفات (<code>Text Names</code>) إلى معرّفات <code>UFID</code>، ويدير المجلدات الهرمية (يُعتبر عميلاً للـ <span class="en">Flat File Service</span>).</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Client Module</span>:</strong> يعمل على جهاز العميل لدمج الخدمتين وتقديم واجهة برمجية واحدة (<code>API</code>) للتطبيقات، مع إدارة الكاش وتحديد مواقع الخوادم.</div></li>
      </ol>
      <p><strong>العمليات الأساسية لـ <span class="en">Flat File Service</span> (كلها <code>Stateless</code> وتعتمد على <code>UFID</code>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><code>Read(FileId, i, n)</code> — قراءة $n$ بايت ابتداءً من الموضع $i$.</div></li>
        <li><span class="v-num">2</span><div><code>Write(FileId, i, Data)</code> — كتابة بيانات ابتداءً من الموضع $i$.</div></li>
        <li><span class="v-num">3</span><div><code>Create()</code> — إنشاء ملف فارغ جديد وإرجاع <code>UFID</code>.</div></li>
        <li><span class="v-num">4</span><div><code>Delete(FileId)</code> — حذف الملف.</div></li>
        <li><span class="v-num">5</span><div><code>GetAttributes(FileId)</code> و <code>SetAttributes(FileId, Attr)</code> — قراءة وتعديل خصائص الملف.</div></li>
      </ol>
    `,
    tip: '3 Components: Flat File (UFID) + Directory (Name → UFID) + Client Module (API + Cache).'
  },
  {
    id: 'eb-26',
    num: 26,
    chapterId: 'ch3',
    lessonId: 'ch3-1',
    category: 'theory',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Explain how Access Control works in a Stateless Distributed File Service, define Capabilities, and explain why access rights are checked on every operation rather than only at open().',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>غياب عملية <code>open()</code> في الخادم الـ <span class="en">Stateless</span>:</strong> لا يحتفظ الخادم بأي جدول ملفات مفتوحة، لذا يجب إرفاق <strong>هوية المستخدم (<span class="en">User ID</span>)</strong> أو <strong>تذكرة الصلاحية (<span class="en">Capability</span>)</strong> مع كل طلب <code>Read/Write</code> وفحصها في كل عملية!</div></li>
        <li><span class="v-num">2</span><div><strong>ما هي الـ <span class="en">Capability</span>؟</strong> تذكرة رقمية مشفّرة وموقّعة (يمنحها النظام للعميل) تحتوي على معرّف الملف <code>UFID</code> والصلاحيات المسموحة (قراءة/كتابة)، وتمنع التزوير دون أن يخزن الخادم حالة العميل.</div></li>
        <li><span class="v-num">3</span><div><strong>البديل (<code>ACL</code>):</strong> فحص قائمة التحكم بالوصول (<span class="en">Access Control List</span>) المخزنة مع الملف في كل طلب باستخدام هوية المستخدم المرسلة.</div></li>
      </ol>
    `,
    tip: 'لأن Flat File Service لا يحفظ حالة (Stateless)، يفحص الصلاحية في كل طلب عبر User ID + ACL أو Capability.'
  },
  {
    id: 'eb-27',
    num: 27,
    chapterId: 'ch3',
    lessonId: 'ch3-2',
    category: 'compare',
    priority: 'high',
    marks: '3 Marks',
    question: 'Compare the Remote Access (Remote Service) Model vs. the Upload/Download (Data-Caching) Model in Distributed File Systems.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Remote Access Model</span></th><th><span class="en">Upload/Download (Caching) Model</span></th></tr></thead>
        <tbody>
          <tr><td><strong>آلية العمل</strong></td><td>يبقى الملف على الخادم وتُرسل كل عملية (<code>read/write</code>) كرسالة شبكة للخادم لتنفيذها.</td><td>يُنقل الملف (أو كتله) إلى ذاكرة/قرص العميل؛ تُجرى التعديلات محلياً ثم يُرفع للخادم عند الإغلاق/التفريغ.</td></tr>
          <tr><td><strong>ترافيك الشبكة</strong></td><td>مرتفع جداً عند القراءات والكتابات المتكررة.</td><td>منخفض جداً أثناء التعديل (الأداء محلي وسريع).</td></tr>
          <tr><td><strong>الاتساق (<span class="en">Consistency</span>)</strong></td><td>سهل وقوي (نسخة واحدة فقط على الخادم).</td><td>يحتاج بروتوكولات اتساق للكاش لمنع تضارب النسخ.</td></tr>
          <tr><td><strong>مثال</strong></td><td><span class="en">NFS</span> (الوصول بالكتل عن بُعد).</td><td><span class="en">AFS / Andrew File System</span> (كاش الملف الكامل).</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Remote Access = الملف على الخادم دائماً (اتساق أسهل، شبكة أكثر) | Upload/Download = نسخ للعميل (أسرع، يحتاج Cache Consistency).'
  },
  {
    id: 'eb-28',
    num: 28,
    chapterId: 'ch3',
    lessonId: 'ch3-2',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Identify the four possible Cache Locations in a Distributed File System (Fig. 5-9), and compare Client Disk Caching vs. Client Main-Memory Caching.',
    answer: `
      <p><strong>1) مواقع الكاش الأربعة في <span class="en">DFS</span> (<span class="en">Fig. 5-9</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>قرص الخادم (<span class="en">Server's Disk</span>):</strong> الموقع الأصلي الدائم للملف (أبطأ، بدون شبكة إذا كان محلياً).</div></li>
        <li><span class="v-num">2</span><div><strong>ذاكرة الخادم (<span class="en">Server's Main Memory</span>):</strong> يُلغي بطء القرص لكنه لا يُلغي زمن الشبكة.</div></li>
        <li><span class="v-num">3</span><div><strong>قرص العميل (<span class="en">Client's Disk</span>):</strong> يُلغي زمن الشبكة ويحفظ البيانات عند انقطاع الكهرباء.</div></li>
        <li><span class="v-num">4</span><div><strong>ذاكرة العميل (<span class="en">Client's Main Memory</span>):</strong> الأسرع على الإطلاق (يلغي الشبكة والقرص معاً) لكنه متطاير.</div></li>
      </ol>
      <p><strong>2) مقارنة كاش قرص العميل مقابل كاش الذاكرة الرئيسية للعميل:</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Client Disk Cache</span></th><th><span class="en">Client Main-Memory Cache</span></th></tr></thead>
        <tbody>
          <tr><td><strong>السعة والبقاء</strong></td><td>سعة كبيرة جداً ويبقى محفوظاً بعد إعادة التشغيل (<span class="en">Persistent</span>).</td><td>سعة أصغر ومتطاير (<span class="en">Volatile</span>) يضيع عند انقطاع الطاقة.</td></tr>
          <tr><td><strong>السرعة</strong></td><td>أبطأ من <span class="en">RAM</span> لكنه أسرع من الشبكة.</td><td>الأسرع على الإطلاق، ويعمل حتى على <code>Diskless Workstations</code>!</td></tr>
          <tr><td><strong>المنافسة على الذاكرة</strong></td><td>لا يزاحم البرامج على الـ <span class="en">RAM</span>.</td><td>يزاحم ذاكرة البرامج والذاكرة الافتراضية (<span class="en">Virtual Memory</span>).</td></tr>
        </tbody>
      </table></div>
    `,
    tip: '4 Locations: Server Disk → Server RAM → Client Disk → Client RAM (الأسرع).'
  },
  {
    id: 'eb-29',
    num: 29,
    chapterId: 'ch3',
    lessonId: 'ch3-2',
    category: 'compare',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Compare Client-Initiated vs. Server-Initiated Cache Consistency protocols in DFS, and briefly explain the benefits and challenges of DFS Replication.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Client-Initiated</span> (بمبادرة العميل)</th><th><span class="en">Server-Initiated</span> (بمبادرة الخادم)</th></tr></thead>
        <tbody>
          <tr><td><strong>الآلية</strong></td><td>يتواصل العميل مع الخادم للتحقق من حداثة الكاش (عند <code>open()</code> أو دورياً كل فترة).</td><td>يراقب الخادم من يملك نسخاً (<span class="en">Stateful</span>) ويُرسل إشعار إبطال (<code>Invalidation / Callback</code>) فور تعديل الملف.</td></tr>
          <tr><td><strong>حالة الخادم</strong></td><td>يعمل مع خادم <strong><span class="en">Stateless</span></strong>.</td><td>يتطلب خادماً <strong><span class="en">Stateful</span></strong> لتتبع العملاء.</td></tr>
          <tr><td><strong>العبء والاتساق</strong></td><td>رسائل تحقق متكررة حتى لو لم يتغير الملف.</td><td>ترافيك أقل واتساق أقوى، لكنه أعقد عند تعطل الخادم.</td></tr>
        </tbody>
      </table></div>
      <p><strong>تكرار الملفات (<span class="en">DFS Replication</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>الفوائد:</strong> زيادة الموثوقية والتوافر عند تعطل خادم، تقليل الحمل عبر توزيع القراءات، وتقليل التأخير بوضع نسخة قرب المستخدمين.</div></li>
        <li><span class="v-num">2</span><div><strong>التحديات:</strong> الحفاظ على اتساق النسخ عند الكتابة (<span class="en">Update Propagation</span>)، وزيادة مساحة التخزين المطلوبة.</div></li>
      </ol>
    `,
    tip: 'Client-Initiated = العميل يسأل (Stateless) | Server-Initiated = الخادم يبلّغ بـ Callback (Stateful).'
  },

  // =========================================================================
  // CHAPTER 4 — Resource Management, Scheduling & Load Balancing (7 Qs)
  // =========================================================================
  {
    id: 'eb-30',
    num: 30,
    chapterId: 'ch4',
    lessonId: 'ch4-1',
    category: 'compare',
    priority: 'high',
    marks: '3 Marks',
    question: 'Differentiate between Application-Specific and System-Specific scheduling objectives, and define Resource Utilization, Overutilization, and Makespan.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Application-Specific</span></th><th><span class="en">System-Specific</span></th></tr></thead>
        <tbody>
          <tr><td><strong>التركيز</strong></td><td>تحسين أداء <strong>تطبيق واحد بعينه</strong> (منظور المستخدم).</td><td>تحسين أداء <strong>النظام ككل</strong> وعدالة خدمة كل التطبيقات (منظور المدير).</td></tr>
          <tr><td><strong>أمثلة الأهداف</strong></td><td>تقليل <code>Execution Time</code> و <code>Response Time</code> و <code>Makespan</code> لتطبيق محدد.</td><td>تعظيم <code>Throughput</code>، وتعظيم <code>Resource Utilization</code>، وتحقيق العدالة (<span class="en">Fairness</span>).</td></tr>
        </tbody>
      </table></div>
      <p><strong>التعريفات الثلاثة:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Resource Utilization</span>:</strong> نسبة الوقت أو السعة التي يكون فيها المورد (<code>CPU/RAM</code>) مشغولاً بعمل مفيد.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Overutilization</span>:</strong> تحميل المورد فوق طاقته (غالباً قرب $100\\%$) مما يسبب طوابير انتظار طويلة وتدهوراً حاداً في زمن الاستجابة.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Makespan</span>:</strong> الزمن الكلي من بدء تنفيذ أول مهمة في التطبيق وحتى <strong>اكتمال آخر مهمة</strong> فيه.</div></li>
      </ol>
    `,
    tip: 'Makespan = إجمالي الزمن من بداية أول مهمة لنهاية آخر مهمة. Overutilization = تحميل زائد يُبطئ الاستجابة.'
  },
  {
    id: 'eb-31',
    num: 31,
    chapterId: 'ch4',
    lessonId: 'ch4-1',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Compare Optimal vs. Suboptimal scheduling algorithms (explaining why Optimal is NP-complete and the role of DFS/BFS heuristics), and compare Centralized vs. Distributed schedulers.',
    answer: `
      <p><strong>1) الجدولة المثلى (<span class="en">Optimal</span>) مقابل شبه المثلى (<span class="en">Suboptimal</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Optimal Scheduling</span></th><th><span class="en">Suboptimal (Heuristic / Approximate)</span></th></tr></thead>
        <tbody>
          <tr><td><strong>الدقة</strong></td><td>تجد الحل الأفضل رياضياً بنسبة $100\\%$.</td><td>تجد حلاً «جيداً جداً» قريباً من الأمثل في وقت قصير.</td></tr>
          <tr><td><strong>التعقيد والسرعة</strong></td><td>مسألة <strong><code>NP-complete</code></strong> (تحتاج معرفة كاملة مسبقة ووقتاً أسياً غير عملي).</td><td>سريعة وعملية وتستخدم استدلالات (<span class="en">Heuristics</span>) وبحثاً مقيداً مثل <strong><code>DFS / BFS</code></strong>.</td></tr>
        </tbody>
      </table></div>
      <p><strong>2) المجدول المركزي (<span class="en">Centralized</span>) مقابل الموزع (<span class="en">Distributed</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Centralized Scheduler</span></th><th><span class="en">Distributed Scheduler</span></th></tr></thead>
        <tbody>
          <tr><td><strong>اتخاذ القرار</strong></td><td>عقدة مركزية واحدة تجمع حالة كل العقد وتوزع المهام.</td><td>كل عقدة تشارك في اتخاذ قرار الجدولة بالتعاون أو الاستقلال.</td></tr>
          <tr><td><strong>المميزات</strong></td><td>رؤية شاملة وقرارات أدق وأسهل في التنفيذ.</td><td>لا يوجد <span class="en">SPOF</span> وقابلية توسع عالية جداً (<span class="en">Scalable</span>).</td></tr>
          <tr><td><strong>العيوب</strong></td><td><strong><span class="en">SPOF</span></strong> + عنق زجاجة عند كبر النظام.</td><td>معلومات جزئية عن الحالة + عبء تبادل الرسائل للتنسيق.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Optimal = NP-complete (نظري) | Suboptimal = Heuristic + DFS/BFS (عملي وسريع).'
  },
  {
    id: 'eb-32',
    num: 32,
    chapterId: 'ch4',
    lessonId: 'ch4-1',
    category: 'compare',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Compare Cooperative vs. Non-Cooperative distributed schedulers, and differentiate between Adaptive and Non-Adaptive scheduling algorithms.',
    answer: `
      <p><strong>1) التعاوني (<span class="en">Cooperative</span>) مقابل غير التعاوني (<span class="en">Non-Cooperative</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Cooperative</span></th><th><span class="en">Non-Cooperative</span></th></tr></thead>
        <tbody>
          <tr><td><strong>الهدف</strong></td><td>تتعاون العقد معاً لتحقيق <strong>هدف عام مشترك للنظام ككل</strong>.</td><td>كل عقدة مستقلة تسعى لتحقيق <strong>أهدافها المحلية فقط</strong> (مثل <span class="en">Bidding Nodes</span>).</td></tr>
          <tr><td><strong>العبء</strong></td><td>عبء تنسيق أعلى بين العقد لكنه يحقق توازناً أفضل للنظام.</td><td>عبء تنسيق أقل، وقد ترفض العقدة مهمة تخالف مصلحتها.</td></tr>
        </tbody>
      </table></div>
      <p><strong>2) التكيّفي (<span class="en">Adaptive</span>) مقابل غير التكيّفي (<span class="en">Non-Adaptive</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Adaptive</span></th><th><span class="en">Non-Adaptive</span></th></tr></thead>
        <tbody>
          <tr><td><strong>السلوك</strong></td><td><strong>يُغيّر خوارزميته أو معاملاته</strong> ديناميكياً بناءً على تاريخ وأداء النظام السابق والحالي.</td><td>يطبق نفس القواعد والمعاملات الثابتة دائماً دون تعديل سياسته حسب التغيرات.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Cooperative = هدف عام مشترك | Non-Cooperative = مصلحة محلية. Adaptive = يغيّر سياسته مع التغيّر | Non-Adaptive = قواعد ثابتة.'
  },
  {
    id: 'eb-33',
    num: 33,
    chapterId: 'ch4',
    lessonId: 'ch4-2',
    category: 'compare',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Compare Centralized vs. Distributed Load Balancing, and explain Random Scheduling (its advantages and main limitation).',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Centralized Load Balancing</span></th><th><span class="en">Distributed Load Balancing</span></th></tr></thead>
        <tbody>
          <tr><td><strong>الآلية</strong></td><td>موازن حمل مركزي واحد يراقب كل الخوادم ويوزع الطلبات عليها.</td><td>كل عقدة تتبادل معلومات الحمل مع جيرانها وتنقل المهام تلقائياً.</td></tr>
          <tr><td><strong>الميزة / العيب</strong></td><td>بسيط ودقيق، لكنه <strong><span class="en">SPOF</span></strong> وعنق زجاجة مع التوسع.</td><td>لا يوجد <span class="en">SPOF</span> وقابل للتوسع، لكنه أعقد ويزيد رسائل الحالة.</td></tr>
        </tbody>
      </table></div>
      <p><strong>الجدولة العشوائية (<span class="en">Random Scheduling</span>):</strong> تُسند كل مهمة جديدة إلى عقدة مختارة عشوائياً دون جمع أي معلومات عن حمل العقد.</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>المميزات:</strong> بساطة فائقة، <strong>صفر عبء تواصل (<span class="en">Zero State Overhead</span>)</strong>، ومناسبة جداً للأحمال المتماثلة.</div></li>
        <li><span class="v-num">2</span><div><strong>العيب الرئيسي:</strong> قد ترسل مهمة ثقيلة إلى عقدة مزدحمة أصلاً بينما توجد عقد خاملة، مما يسبب <strong>عدم توازن حمل مؤقت</strong>.</div></li>
      </ol>
    `,
    tip: 'Random Scheduling = صفر Overhead في جمع المعلومات، لكنه أعمى عن حالة العقد الحالية.'
  },
  {
    id: 'eb-34',
    num: 34,
    chapterId: 'ch4',
    lessonId: 'ch4-2',
    category: 'theory',
    priority: 'high',
    marks: '3 Marks',
    question: 'Define Processor Thrashing in dynamic load balancing, explain why it happens, and describe how Stability prevents it.',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>التعريف (<span class="en">Processor Thrashing</span>):</strong> حالة مرضية يُهدر فيها النظام معظم وقته وموارده في <strong>نقل وتهجير العمليات ذهاباً وإياباً بين العقد</strong> بدلاً من تنفيذها فعلياً!</div></li>
        <li><span class="v-num">2</span><div><strong>لماذا يحدث؟</strong> عندما يكون الحمل الكلي مرتفعاً أو معلومات حالة العقد متأخرة: ترى عدة عقد مزدحمة عقدةً واحدة خاملة فتهاجر عملياتها إليها في نفس اللحظة ← فتزدحم العقدة الجديدة وتعيد تهجيرها مجدداً في حلقة مفرغة!</div></li>
        <li><span class="v-num">3</span><div><strong>كيف يمنعه الاستقرار (<span class="en">Stability</span>)؟</strong> بفرض عتبات واضحة (<span class="en">Thresholds</span>) للهجرة، وتحديد حد أقصى لعدد مرات هجرة العملية الواحدة، وإيقاف الهجرة عندما تكون كل العقد محمَّلة بشدة (عدم الهجرة إلا إذا كان المكسب أكبر من تكلفة النقل).</div></li>
      </ol>
    `,
    tip: 'Processor Thrashing = نقل مستمر للعمليات بلا إنجاز حقيقي (يمنعه مبدأ Stability).'
  },
  {
    id: 'eb-35',
    num: 35,
    chapterId: 'ch4',
    lessonId: 'ch4-2',
    category: 'theory',
    priority: 'high',
    marks: '4 Marks',
    question: 'State the five assumptions of the Task Assignment approach, its four conflicting goals, and the two performance metrics used to evaluate a global scheduler.',
    answer: `
      <p><strong>1) الافتراضات الخمسة لمنهج إسناد المهام (<span class="en">Task Assignment</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>العملية مقسمة مسبقاً إلى مهام (<span class="en">Tasks</span>).</div></li>
        <li><span class="v-num">2</span><div>حجم الحساب المطلوب لكل مهمة معروف مسبقاً.</div></li>
        <li><span class="v-num">3</span><div>تكلفة التواصل بين كل مهمتين (<span class="en">IPC Cost</span>) معروفة مسبقاً.</div></li>
        <li><span class="v-num">4</span><div>تكلفة تنفيذ كل مهمة على كل معالج معروفة مسبقاً.</div></li>
        <li><span class="v-num">5</span><div>عادةً لا يتم إعادة إسناد/هجرة المهام بعد بدئها (إسناد ثابت).</div></li>
      </ol>
      <p><strong>2) الأهداف الأربعة المتعارضة (<span class="en">4 Conflicting Goals</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>تقليل تكلفة التواصل (<span class="en">Minimize IPC Costs</span>) — يفضّل وضع المهام المتفاعلة على نفس المعالج.</div></li>
        <li><span class="v-num">2</span><div>سرعة الإنجاز للعملية الكلية (<span class="en">Quick Turnaround Time</span>) — يفضّل توزيعها للتوازي.</div></li>
        <li><span class="v-num">3</span><div>تعظيم درجة التوازي (<span class="en">High Degree of Parallelism</span>).</div></li>
        <li><span class="v-num">4</span><div>الاستغلال الكفء للموارد (<span class="en">Efficient Resource Utilization</span>).</div></li>
      </ol>
      <p><strong>3) مقياسا تقييم المجدول العام:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>أقل تكلفة إجمالية (<span class="en">Minimum IPC + Execution Cost</span>)</strong>.</div></li>
        <li><span class="v-num">2</span><div><strong>توازن الحمل وزمن الإنجاز (<span class="en">Good Load Balance &amp; Turnaround Time</span>)</strong>.</div></li>
      </ol>
    `,
    tip: 'التعارض الجوهري: تقليل IPC يجمع المهام في عقدة واحدة، بينما زيادة Parallelism يفرّقها على عدة عقد!'
  },
  {
    id: 'eb-36',
    num: 36,
    chapterId: 'ch4',
    lessonId: 'ch4-2',
    category: 'problem',
    priority: 'high',
    marks: '5 Marks',
    question: '(Solved Problem — Task Assignment Cost & Minimum Cutset) Using the lecture’s 6-task (t1..t6) execution costs on nodes n1, n2 and inter-task communication costs (IPC): (a) Calculate the total cost (Execution + IPC) for Assignment 1 (Serial: all on n1) vs. Assignment 2 (Optimal split: {t1,t2,t3} on n1 and {t4,t5,t6} on n2). (b) Explain how the Static Assignment Graph Minimum Cutset finds the optimal assignment.',
    answer: `
      <p><strong>معطيات المحاضرة (<span class="en">Lec 6</span>):</strong></p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المهمة</th><th>$t_1$</th><th>$t_2$</th><th>$t_3$</th><th>$t_4$</th><th>$t_5$</th><th>$t_6$</th></tr></thead>
        <tbody>
          <tr><td><strong>التنفيذ على $n_1$</strong></td><td>5</td><td>2</td><td>4</td><td>6</td><td>5</td><td>2</td></tr>
          <tr><td><strong>التنفيذ على $n_2$</strong></td><td>10</td><td>$\\infty$</td><td>4</td><td>3</td><td>2</td><td>4</td></tr>
        </tbody>
      </table></div>
      <p>تكاليف التواصل (<span class="en">IPC</span>) بين المهام فقط إذا وُضعت على <strong>عقدتين مختلفتين</strong>: $(t_1,t_2)=6,\\; (t_1,t_3)=4,\\; (t_2,t_3)=8,\\; (t_2,t_4)=12,\\; (t_3,t_5)=11,\\; (t_4,t_5)=5,\\; (t_4,t_6)=3,\\; (t_5,t_6)=4$ (مثال توزيع مقطعي).</p>
      <p><strong>(a) حساب التكلفة الكلية = تكلفة التنفيذ (<span class="en">Execution</span>) + تكلفة التواصل العابر (<span class="en">Cross-Node IPC</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>الإسناد الأول (مقارنة المحاضرة — توزيع غير أمثل: <code>Total = 58</code>):</strong> عندما تُوزَّع مهام مترابطة بتكلفة تواصل عالية بين $n_1$ و $n_2$، يرتفع مجموع التنفيذ + التواصل العابر إلى <strong>$58$</strong>!</div></li>
        <li><span class="v-num">2</span><div><strong>الإسناد الأمثل (<span class="en">Optimal Assignment</span> — <code>{t1,t2,t3}→n1</code> و <code>{t4,t5,t6}→n2</code> أو المقطع الأدنى = <code>38</code>):</strong>
          <br/>• نلاحظ أن $t_2$ لا يمكنها العمل على $n_2$ لأن تكلفتها $\\infty$.
          <br/>• تجميع المهام المتفاعلة بكثافة معاً يخفض التكلفة الإجمالية إلى <strong>$38$</strong> (توفير $20$ وحدة تكلفة مقارنة بـ $58$!).</div></li>
      </ol>
      <p><strong>(b) طريقة الرسم البياني والقطع الأدنى (<span class="en">Static Assignment Graph — Minimum Cutset</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>نرسم العقدتين $n_1, n_2$ والمهام $t_1..t_6$ كرؤوس في الرسم البياني.</div></li>
        <li><span class="v-num">2</span><div>نصل كل مهمة $t_i$ بالعقدة $n_1$ بوزن يساوي <strong>تكلفة تنفيذها على $n_2$</strong> (العكس!)، ونصلها بـ $n_2$ بوزن يساوي <strong>تكلفة تنفيذها على $n_1$</strong> — حتى إذا قطعنا الوصلة نحو $n_2$ (أي أبقينا المهمة مع $n_1$) نحسب تكلفة تنفيذها على $n_1$!</div></li>
        <li><span class="v-num">3</span><div>نصل بين كل مهمتين $t_i, t_j$ بوزن يساوي تكلفة التواصل <code>IPC(ti, tj)</code>.</div></li>
        <li><span class="v-num">4</span><div>نبحث عن <strong><span class="en">Minimum Cutset</span></strong> الذي يفصل $n_1$ عن $n_2$ بأقل مجموع أوزان ممكن ← هذا القطع يمثل تلقائياً <strong>أقل مجموع لـ (التنفيذ + التواصل) = الحل الأمثل!</strong></div></li>
      </ol>
    `,
    tip: 'سر الـ Min Cutset: وزن الضلع (t_i, n_1) = تكلفة تنفيذ t_i على n_2 (بالعكس!) حتى يحسب القطع تكلفة التنفيذ الصحيحة + الـ IPC العابر.'
  },

  // =========================================================================
  // CHAPTER 5 — Clocks & Synchronization (7 Qs)
  // =========================================================================
  {
    id: 'eb-37',
    num: 37,
    chapterId: 'ch5',
    lessonId: 'ch5-1',
    category: 'theory',
    priority: 'high',
    marks: '3 Marks',
    question: 'Explain the hardware components of a Computer Timer (Quartz Crystal, Counter, Holding Register, and Clock Tick) and illustrate the problem of Clock Skew using the UNIX make / output.o example.',
    answer: `
      <p><strong>1) مكونات مؤقت الحاسوب (<span class="en">Computer Timer</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>بلورة الكوارتز (<span class="en">Quartz Crystal</span>):</strong> تهتز بتردد ثابت معروف عند تطبيق جهد كهربائي.</div></li>
        <li><span class="v-num">2</span><div><strong>العدّاد (<span class="en">Counter</span>):</strong> ينقص بمقدار <code>1</code> مع كل اهتزازة للبلورة؛ وعندما يصل إلى <code>0</code> يُطلق مقاطعة (<span class="en">Interrupt</span>) تسمى <strong>نبضة ساعة (<span class="en">Clock Tick</span>)</strong>.</div></li>
        <li><span class="v-num">3</span><div><strong>سجل الإمساك (<span class="en">Holding Register</span>):</strong> يعيد تحميل العدّاد فوراً بقيمته الابتدائية بعد وصوله للصفر لتتكرر النبضات بانتظام (مثلاً 60 مرة/ثانية).</div></li>
      </ol>
      <p><strong>2) مثال برنامج <code>make</code> على مشكلة <span class="en">Clock Skew</span>:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>الملف التنفيذي <code>output.o</code> له طابع زمني <code>2144</code> (من جهاز المترجم)، ثم عدّل المبرمج ملف المصدر <code>output.c</code> على جهاز ساعته متأخرة فأخذ طابعاً زمنياً <code>2143</code>!</div></li>
        <li><span class="v-num">2</span><div>عند تشغيل <code>make</code> يرى أن <code>2143 &lt; 2144</code> فيظن خطأً أن <code>output.o</code> أحدث من التعديل <strong>ولا يعيد ترجمة الملف!</strong></div></li>
      </ol>
    `,
    tip: 'Timer = Quartz + Counter + Holding Register → Tick at 0. ومثال make يثبت أن Clock Skew يكسر ترتيب الملفات!'
  },
  {
    id: 'eb-38',
    num: 38,
    chapterId: 'ch5',
    lessonId: 'ch5-1',
    category: 'theory',
    priority: 'high',
    marks: '4 Marks',
    question: 'State the three rules of Lamport’s Happens-Before relation (a → b), define Concurrent events (a || b), and write the Middleware rules for updating Lamport Logical Clocks.',
    answer: `
      <p><strong>1) القواعد الثلاث لعلاقة «يحدث قبل» (<span class="en">Happens-Before: $a \\to b$</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>داخل نفس العملية:</strong> إذا كان الحدثان $a$ و $b$ في نفس العملية ووقع $a$ قبل $b$ ← فإن $a \\to b$.</div></li>
        <li><span class="v-num">2</span><div><strong>إرسال واستلام رسالة:</strong> إذا كان $a$ هو إرسال رسالة و $b$ هو استلام نفس الرسالة ← فإن $a \\to b$.</div></li>
        <li><span class="v-num">3</span><div><strong>التعدي (<span class="en">Transitivity</span>):</strong> إذا كان $a \\to b$ و $b \\to c$ ← فإن $a \\to c$.</div></li>
      </ol>
      <p><strong>2) الأحداث المتزامنة (<span class="en">Concurrent Events: $a \\parallel b$</span>):</strong> إذا لم يكن $a \\to b$ ولا $b \\to a$ (لا علاقة سببية بينهما)، يُقال إنهما حدثان متزامنان ($a \\parallel b$).</p>
      <p><strong>3) قواعد تحديث ساعة <span class="en">Lamport</span> في الطبقة الوسيطة (<span class="en">Middleware</span>):</strong></p>
      <div class="formula-box">
        <strong>قبل أي حدث محلي أو إرسال في $P_i$:</strong> &nbsp; $C_i = C_i + 1$ (ثم تُرسل الرسالة مرفقة بـ $ts(m) = C_i$).<br/>
        <strong>عند استلام رسالة $m$ بطابع $ts(m)$ في $P_j$:</strong> &nbsp; $C_j = \\max(C_j,\\; ts(m)) + 1$
      </div>
      <p><strong>القاعدة الذهبية:</strong> إذا كان $a \\to b$ فحتماً $C(a) &lt; C(b)$ (لكن العكس ليس صحيحاً بالضرورة).</p>
    `,
    tip: 'معادلة الاستلام الذهبية: C_j = max(C_j, ts(m)) + 1.'
  },
  {
    id: 'eb-39',
    num: 39,
    chapterId: 'ch5',
    lessonId: 'ch5-1',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Lamport Logical Clock Lecture Trace) Three processes P1, P2, and P3 run at clock rates +6, +8, and +10 respectively (all starting at 0). Trace the four messages m1 (P1@6 → P2), m2 (P2@24 → P3), m3 (P3@60 → P2), and m4 (P2 → P1) and show the exact corrected clock values using Lamport’s algorithm.',
    answer: `
      <p><strong>قاعدة <span class="en">Lamport</span> للتصحيح:</strong> عند استلام رسالة بطابع $t$ وكانت ساعة المستلم $C_{\\text{recv}} \\le t$ ← نرفع ساعة المستلم فوراً إلى <strong>$t + 1$</strong> ثم تستمر بالزيادة بمعدلها الطبيعي.</p>
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>الرسالة</th><th>الإرسال</th><th>وقت الاستلام قبل التصحيح</th><th>هل نُصحح؟</th><th>الوقت بعد التصحيح وتكملة الساعة</th></tr></thead>
        <tbody>
          <tr><td><strong><code>m1</code></strong></td><td><code>P1</code> عند <strong>6</strong> ← <code>P2</code></td><td><code>P2 = 16</code></td><td>لا ($16 &gt; 6$)</td><td>تبقى <code>P2 = 16</code> ثم <code>24, 32...</code></td></tr>
          <tr><td><strong><code>m2</code></strong></td><td><code>P2</code> عند <strong>24</strong> ← <code>P3</code></td><td><code>P3 = 40</code></td><td>لا ($40 &gt; 24$)</td><td>تبقى <code>P3 = 40</code> ثم <code>50, 60...</code></td></tr>
          <tr><td><strong><code>m3</code></strong></td><td><code>P3</code> عند <strong>60</strong> ← <code>P2</code></td><td><code>P2 = 56</code></td><td><strong>نعم! ($56 \\le 60$)</strong></td><td>تُرفع <code>P2</code> إلى <strong><code>61</code></strong> (بدلاً من 56)، ثم <code>69, 77...</code></td></tr>
          <tr><td><strong><code>m4</code></strong></td><td><code>P2</code> عند <strong>69</strong> ← <code>P1</code></td><td><code>P1 = 54</code></td><td><strong>نعم! ($54 \\le 69$)</strong></td><td>تُرفع <code>P1</code> إلى <strong><code>70</code></strong> (بدلاً من 54)، ثم <code>76, 82...</code></td></tr>
        </tbody>
      </table></div>
      <div class="formula-box"><strong>النتيجة:</strong> حدث تعديلان فقط: <code>m3</code> رفعت <code>P2</code> من <code>56 → 61</code>، و <code>m4</code> رفعت <code>P1</code> من <code>54 → 70</code>.</div>
    `,
    tip: 'سؤال كلاسيكي مضمون! قارن دائماً وقت الاستلام بوقت الإرسال: لو الاستلام ≤ الإرسال → صحح لـ (الإرسال + 1) وكمل بنفس معدل الزيادة!'
  },
  {
    id: 'eb-40',
    num: 40,
    chapterId: 'ch5',
    lessonId: 'ch5-1',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Lamport Practice Trace) Three processes P1, P2, P3 start at 0 with tick rates +4, +5, and +3 respectively. Message m1 is sent from P1 at tick 2 (t=8) to P2 at tick 1; m2 is sent from P2 at tick 3 to P3 at tick 4; m3 is sent from P3 at tick 6 to P1 at tick 5. Compute the corrected clock values at every step.',
    answer: `
      <p><strong>الساعات قبل التصحيح:</strong> <code>P1: 0, 4, 8, 12, 16, 20</code> · <code>P2: 0, 5, 10, 15, 20</code> · <code>P3: 0, 3, 6, 9, 12, 15, 18</code>.</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><code>m1</code>:</strong> تُرسل من <code>P1</code> عند <code>8</code> وتصل إلى <code>P2</code> في النبضة 1 (حيث كانت <code>P2 = 5</code>).
          <br/>بما أن $5 \\le 8$ ← تُصحَّح <code>P2</code> إلى <strong>$\\max(5, 8) + 1 = 9$</strong>!
          <br/>تستمر <code>P2</code> بمعدل <code>+5</code>: النبضة 2 = <code>14</code>، النبضة 3 = <strong><code>19</code></strong>.</div></li>
        <li><span class="v-num">2</span><div><strong><code>m2</code>:</strong> تُرسل من <code>P2</code> عند النبضة 3 (<code>19</code>) وتصل إلى <code>P3</code> في النبضة 4 (حيث كانت <code>P3 = 12</code>).
          <br/>بما أن $12 \\le 19$ ← تُصحَّح <code>P3</code> إلى <strong>$\\max(12, 19) + 1 = 20$</strong>!
          <br/>تستمر <code>P3</code> بمعدل <code>+3</code>: النبضة 5 = <code>23</code>، النبضة 6 = <strong><code>26</code></strong>.</div></li>
        <li><span class="v-num">3</span><div><strong><code>m3</code>:</strong> تُرسل من <code>P3</code> عند النبضة 6 (<code>26</code>) وتصل إلى <code>P1</code> في النبضة 5 (حيث كانت <code>P1 = 20</code>).
          <br/>بما أن $20 \\le 26$ ← تُصحَّح <code>P1</code> إلى <strong>$\\max(20, 26) + 1 = 27$</strong>!</div></li>
      </ol>
      <div class="formula-box"><strong>التعديلات النهائية:</strong> <code>P2(tick 1): 5→9</code> · <code>P3(tick 4): 12→20</code> · <code>P1(tick 5): 20→27</code>.</div>
    `,
    tip: 'لا تنسَ بعد تعديل ساعة عملية ما أن تكمل النبضات التالية من الرقم الجديد + معدل تلك العملية!'
  },
  {
    id: 'eb-41',
    num: 41,
    chapterId: 'ch5',
    lessonId: 'ch5-2',
    category: 'compare',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Compare Solar Time (UT1) vs. Atomic Time (TAI / Cesium-133), and explain what UTC is and why Leap Seconds are introduced.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th>الوقت الشمسي (<span class="en">Solar Time / UT1</span>)</th><th>الوقت الذري (<span class="en">Atomic Time / TAI</span>)</th></tr></thead>
        <tbody>
          <tr><td><strong>الأساس</strong></td><td>دوران الأرض حول نفسها (العبور الشمسي <span class="en">Transit</span>).</td><td>اهتزازات ذرة <strong>السيزيوم-133 (<code>Cesium-133</code>)</strong>: $9{,}192{,}631{,}770$ اهتزازة = ثانية واحدة.</td></tr>
          <tr><td><strong>الدقة والثبات</strong></td><td>غير ثابت تماماً لأن دوران الأرض يتباطأ تدريجياً بسبب المد والجزر والاحتكاك.</td><td>فائق الدقة والثبات (<span class="en">TAI</span> هو متوسط عدة ساعات ذرية منذ 1958).</td></tr>
        </tbody>
      </table></div>
      <p><strong>التوقيت العالمي المنسّق (<span class="en">UTC</span>) والثواني الكبيسة (<span class="en">Leap Seconds</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>لأن الوقت الذري ثابت والوقت الشمسي يتباطأ، ينشأ فرق متزايد بين <code>TAI</code> و <code>UT1</code>.</div></li>
        <li><span class="v-num">2</span><div>تم ابتكار <strong><code>UTC (Universal Coordinated Time)</code></strong> بحيث يعتمد على دقة <code>TAI</code> مع إضافة <strong>ثانية كبيسة (<span class="en">Leap Second</span>)</strong> كلما اقترب الفرق بينه وبين الوقت الشمسي من <strong>$800\\text{ ms}$</strong> (لإبقاء الشمس في كبد السماء ظهراً!).</div></li>
      </ol>
    `,
    tip: 'TAI = ذري صرف (Cesium-133) | UTC = TAI + Leap Seconds (تُضاف عند فرق ~800 ms عن Solar).'
  },
  {
    id: 'eb-42',
    num: 42,
    chapterId: 'ch5',
    lessonId: 'ch5-2',
    category: 'problem',
    priority: 'high',
    marks: '5 Marks',
    question: '(Solved Problem — Cristian, Berkeley & Clock Drift) (a) Using Cristian’s Algorithm, if T0 = 10:00:00.000, T1 = 10:00:00.050, server interrupt time I = 10 ms, and server replies T_server = 10:00:05.000, calculate the new client time. (b) Trace Berkeley’s Algorithm for Daemon = 3:00 and clients = 2:50, 3:25. (c) If max clock drift rate ρ = 10^-5, compute the maximum drift per day.',
    answer: `
      <p><strong>(a) خوارزمية كريستيان (<span class="en">Cristian's Algorithm</span>):</strong></p>
      <div class="formula-box">
        $$T_{\\text{new}} = T_{\\text{server}} + \\frac{T_1 - T_0 - I}{2}$$
        $$T_1 - T_0 = 50\\text{ ms} \\implies \\text{Propagation Delay} = \\frac{50 - 10}{2} = 20\\text{ ms}$$
        $$T_{\\text{new}} = 10:00:05.000 + 0.020 = \\mathbf{10:00:05.020}$$
      </div>
      <p><strong>(b) خوارزمية بيركلي (<span class="en">Berkeley's Algorithm</span> — مثال المحاضرة):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>يرسل الخادم (<span class="en">Time Daemon</span>) وقته <code>3:00</code> للعملاء فيردون بالفروق: <code>Daemon: 0</code>، <code>Client 1 (2:50): -10</code>، <code>Client 2 (3:25): +25</code>.</div></li>
        <li><span class="v-num">2</span><div>يحسب المتوسط الحسابي للفروق: $\\frac{0 + (-10) + (+25)}{3} = \\frac{+15}{3} = \\mathbf{+5\\text{ min}}$ ← الوقت المستهدف = <strong><code>3:05</code></strong>.</div></li>
        <li><span class="v-num">3</span><div>يرسل التعديلات الفردية (وليس الوقت المطلق لتجنب تأخير الشبكة): <code>Daemon: +5 min</code>، <code>Client 1: +15 min</code>، <code>Client 2: -20 min</code> (يبطّئ ساعته تدريجياً ولا يرجعها فجأة للخلف!).</div></li>
      </ol>
      <p><strong>(c) حساب أقصى انحراف يومي (<span class="en">Clock Drift</span> بمعدل $\\rho = 10^{-5}$):</strong></p>
      <div class="formula-box">
        $$\\text{Seconds/Day} = 24 \\times 60 \\times 60 = 86{,}400\\text{ s} \\implies \\text{Max Drift} = \\rho \\times 86{,}400 = 10^{-5} \\times 86{,}400 = \\mathbf{0.864\\text{ s/day}}$$
      </div>
      <p>وبين ساعتين تنحرفان في اتجاهين متعاكسين، يصل أقصى فرق بينهما إلى $2\\rho \\Delta t \\approx 1.728\\text{ s/day}$؛ ولضمان فرق $\\le \\delta$ يجب إعادة التزامن كل $\\Delta t \\le \\frac{\\delta}{2\\rho}$.</p>
    `,
    tip: 'Cristian = T_s + (T1-T0-I)/2 · Berkeley = متوسط الفروق (3:00, 2:50, 3:25 → 3:05) · Drift/day = ρ × 86,400.'
  },
  {
    id: 'eb-43',
    num: 43,
    chapterId: 'ch5',
    lessonId: 'ch5-2',
    category: 'theory',
    priority: 'medium',
    marks: '3 Marks',
    question: 'Explain the Decentralized Averaging Clock Synchronization algorithm (including fault tolerance by discarding outliers), and state the accuracy levels achieved by NTP.',
    answer: `
      <p><strong>1) خوارزمية التزامن اللامركزي بالمتوسط (<span class="en">Decentralized Averaging</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>يُقسَّم الزمن إلى فترات متساوية طولها $R$؛ وعند بداية كل فترة تبث كل عقدة وقتها الحالي لكل العقد الأخرى.</div></li>
        <li><span class="v-num">2</span><div>تنتظر كل عقدة فترة $S$ لتجميع رسائل الوقت من بقية العقد وتقيس فرق كل ساعة عن ساعتها.</div></li>
        <li><span class="v-num">3</span><div><strong>التسامح مع الساعات المعطلة (<span class="en">Fault-Tolerant Average</span>):</strong> قبل حساب المتوسط، <strong>تستبعد كل عقدة أعلى $m$ قيم وأدنى $m$ قيم (<span class="en">Outliers</span>)</strong> لتجاهل الساعات المعيبة، ثم تضبط ساعتها على متوسط الباقي.</div></li>
      </ol>
      <p><strong>2) مستويات دقة بروتوكول <span class="en">NTP</span>:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>عبر الإنترنت العام (<span class="en">Public Internet</span>): دقة تتراوح بين <strong><code>10 ms</code> إلى <code>50 ms</code></strong> (أو بضع عشرات من المللي ثانية).</div></li>
        <li><span class="v-num">2</span><div>داخل الشبكات المحلية السريعة (<span class="en">LAN</span>): دقة تصل إلى <strong>أقل من <code>1 ms</code></strong>.</div></li>
      </ol>
    `,
    tip: 'Decentralized Averaging = استبعاد أعلى m وأدنى m قراءة قبل المتوسط لتجاهل الساعات الخربة.'
  },

  // =========================================================================
  // CHAPTER 6 — Mutual Exclusion & Election Algorithms (7 Qs)
  // =========================================================================
  {
    id: 'eb-44',
    num: 44,
    chapterId: 'ch6',
    lessonId: 'ch6-1',
    category: 'theory',
    priority: 'high',
    marks: '3 Marks',
    question: 'List the three main approaches to Distributed Mutual Exclusion and explain the three/four states a site can be in with respect to the Critical Section (CS).',
    answer: `
      <p><strong>1) المنهجيات الثلاث للاستبعاد المتبادل الموزع (<span class="en">Distributed Mutual Exclusion</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>المنهج المركزي (<span class="en">Centralized Permission Approach</span>):</strong> منسّق واحد (<code>Coordinator</code>) يمنح الإذن بالدخول للـ <code>CS</code>.</div></li>
        <li><span class="v-num">2</span><div><strong>المنهج الموزع القائم على الإذن (<span class="en">Distributed Permission Approach</span>):</strong> العملية تطلب إذن <strong>جميع</strong> العمليات الأخرى باستخدام طوابع <span class="en">Lamport</span> (مثل <span class="en">Ricart-Agrawala</span>).</div></li>
        <li><span class="v-num">3</span><div><strong>المنهج القائم على التوكن (<span class="en">Token-Based / Token Ring Approach</span>):</strong> تمرير علامة فريدة (<code>Unique Token</code>)؛ من يحملها فقط يدخل الـ <code>CS</code>.</div></li>
      </ol>
      <p><strong>2) حالات الموقع تجاه المنطقة الحرجة (<span class="en">Site States</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Requesting the CS</span>:</strong> الموقع يريد الدخول وينتظر الإذن أو التوكن.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Executing the CS</span>:</strong> الموقع داخل المنطقة الحرجة ينفّذ حالياً.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Neither Requesting nor Executing (Idle)</span>:</strong> الموقع غير مهتم بالمنطقة الحرجة حالياً.</div></li>
      </ol>
    `,
    tip: '3 Approaches: Centralized · Distributed Permission · Token-Based. و3 حالات: Requesting · Executing · Idle.'
  },
  {
    id: 'eb-45',
    num: 45,
    chapterId: 'ch6',
    lessonId: 'ch6-1',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Mutual Exclusion Performance Metrics) Define the four performance metrics of Mutual Exclusion algorithms, write the System Throughput formula, and calculate the throughput if Synchronization Delay SD = 20 ms and average CS execution time E = 80 ms.',
    answer: `
      <p><strong>المقاييس الأربعة لأداء خوارزميات الاستبعاد المتبادل:</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>تعقيد الرسائل (<span class="en">Message Complexity</span>):</strong> عدد الرسائل المطلوبة لكل عملية دخول وخروج من المنطقة الحرجة (<code>CS</code>).</div></li>
        <li><span class="v-num">2</span><div><strong>تأخير التزامن (<span class="en">Synchronization Delay — SD</span>):</strong> الزمن الفاصل بين خروج آخر موقع من <code>CS</code> ودخول الموقع التالي لها.</div></li>
        <li><span class="v-num">3</span><div><strong>زمن الاستجابة (<span class="en">Response Time</span>):</strong> الزمن من لحظة تقديم الطلب وحتى انتهاء تنفيذ <code>CS</code> (يشمل وقت الانتظار + وقت التنفيذ $E$).</div></li>
        <li><span class="v-num">4</span><div><strong>إنتاجية النظام (<span class="en">System Throughput</span>):</strong> معدل تنفيذ طلبات <code>CS</code> في الثانية الواحدة.</div></li>
      </ol>
      <div class="formula-box">
        $$\\text{System Throughput} = \\frac{1}{SD + E}$$
        $$SD = 20\\text{ ms} = 0.02\\text{ s} \\; , \\; E = 80\\text{ ms} = 0.08\\text{ s}$$
        $$\\text{Throughput} = \\frac{1}{0.02 + 0.08} = \\frac{1}{0.10} = \\mathbf{10\\text{ CS executions / second}}$$
      </div>
    `,
    tip: 'لا تنسَ تحويل المللي ثانية إلى ثانية قبل حساب Throughput = 1 / (SD + E)!'
  },
  {
    id: 'eb-46',
    num: 46,
    chapterId: 'ch6',
    lessonId: 'ch6-1',
    category: 'theory',
    priority: 'high',
    marks: '4 Marks',
    question: 'Trace the Centralized Permission Mutual Exclusion algorithm (Fig. 3-8: Process 1 holds CS, Process 2 requests CS, Process 1 releases CS), and discuss its Advantages and Disadvantages.',
    answer: `
      <p><strong>1) تتبع السيناريو (<span class="en">Fig. 3-8</span>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>العملية 1 تطلب <code>CS</code>:</strong> ترسل <code>REQUEST</code> للمنسّق (<code>Coordinator</code>)؛ المورد متاح فيرد فوراً بـ <code>OK</code> وتدخل العملية 1.</div></li>
        <li><span class="v-num">2</span><div><strong>العملية 2 تطلب <code>CS</code>:</strong> ترسل <code>REQUEST</code> للمنسّق؛ المورد مشغول بالعملية 1، فيصمت المنسّق (لا يرد) ويضع العملية 2 في طابور الانتظار (<code>Queue</code>).</div></li>
        <li><span class="v-num">3</span><div><strong>العملية 1 تخرج:</strong> ترسل <code>RELEASE</code> للمنسّق ← يُخرج المنسّق أول منتظر من الطابور (العملية 2) ويرسل لها <code>OK</code> لتدخل <code>CS</code>.</div></li>
      </ol>
      <div class="pros-cons-grid">
        <div class="pros-box"><div class="box-title">✓ Advantages</div><ol class="v-list">
          <li><span class="v-num">1</span><div>بسيط جداً وعدد رسائله قليل (<strong>3 رسائل فقط</strong> لكل دخول: <code>REQ, OK, REL</code>).</div></li>
          <li><span class="v-num">2</span><div>يضمن <strong><span class="en">Mutual Exclusion</span></strong> والعدالة (<code>FIFO Queue</code> بلا <span class="en">Starvation</span>).</div></li>
        </ol></div>
        <div class="cons-box"><div class="box-title">✕ Disadvantages</div><ol class="v-list">
          <li><span class="v-num">1</span><div><strong><span class="en">Single Point of Failure (SPOF)</span>:</strong> سقوط المنسّق يوقف النظام (ولا يمكن تمييز موته عن رفضه الصامت).</div></li>
          <li><span class="v-num">2</span><div><strong><span class="en">Performance Bottleneck</span>:</strong> يختنق المنسّق في الأنظمة الكبيرة.</div></li>
        </ol></div>
      </div>
    `,
    tip: 'Centralized = 3 messages (REQ, OK, REL) + Fair FIFO | العيب: SPOF + Bottleneck + الصمت غامض!'
  },
  {
    id: 'eb-47',
    num: 47,
    chapterId: 'ch6',
    lessonId: 'ch6-1',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Distributed Permission Trace & Evaluation) In the Distributed Permission algorithm with 3 processes (P0, P1, P2), both P0 (Timestamp = 8) and P2 (Timestamp = 12) request the CS simultaneously while P1 is not interested. Trace the message exchange showing who enters first, and evaluate the algorithm’s pros and cons.',
    answer: `
      <p><strong>1) تتبع السيناريو (مثال المحاضرة — <code>P0(8)</code> مقابل <code>P2(12)</code>):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>يرسل <code>P0</code> طلباً بطابع <strong><code>8</code></strong> إلى <code>P1</code> و <code>P2</code>؛ ويرسل <code>P2</code> طلباً بطابع <strong><code>12</code></strong> إلى <code>P0</code> و <code>P1</code>.</div></li>
        <li><span class="v-num">2</span><div><strong>رد <code>P1</code> (غير مهتم):</strong> يرد فوراً بـ <code>OK</code> لكل من <code>P0</code> و <code>P2</code>.</div></li>
        <li><span class="v-num">3</span><div><strong>رد <code>P2</code> على طلب <code>P0</code>:</strong> يقارن الطابع القادم (<code>8</code>) بطابعه (<code>12</code>) ← بما أن $8 &lt; 12$ فإن <code>P0</code> يفوز، فيرد <code>P2</code> فوراً بـ <code>OK</code> لـ <code>P0</code>!</div></li>
        <li><span class="v-num">4</span><div><strong>رد <code>P0</code> على طلب <code>P2</code>:</strong> يقارن القادم (<code>12</code>) بطابعه (<code>8</code>) ← بما أن $8 &lt; 12$ يحتفظ <code>P0</code> بالأولوية ويضع <code>P2</code> في طابوره.</div></li>
        <li><span class="v-num">5</span><div><strong>الدخول والخروج:</strong> استلم <code>P0</code> موافقة الجميع ← <strong>يدخل <code>P0</code> أولاً</strong>؛ وعند خروجه يرسل <code>OK</code> لـ <code>P2</code> فيدخل <code>P2</code> ثانياً.</div></li>
      </ol>
      <div class="pros-cons-grid">
        <div class="pros-box"><div class="box-title">✓ Advantages</div><ol class="v-list">
          <li><span class="v-num">1</span><div>يضمن <strong><span class="en">Mutual Exclusion</span></strong> بلا منسّق مركزي، ولا يحدث <span class="en">Deadlock</span> ولا <span class="en">Starvation</span>.</div></li>
        </ol></div>
        <div class="cons-box"><div class="box-title">✕ Disadvantages</div><ol class="v-list">
          <li><span class="v-num">1</span><div><strong>$n$ نقاط فشل (<span class="en">n Points of Failure</span>):</strong> سقوط أي عملية واحدة يمنع وصول <code>OK</code> ويعطّل الجميع!</div></li>
          <li><span class="v-num">2</span><div><strong>عدد رسائل مرتفع:</strong> يتطلب <strong>$2(n - 1)$</strong> رسالة لكل دخول للـ <code>CS</code>.</div></li>
        </ol></div>
      </div>
    `,
    tip: 'في Distributed Permission: الأصغر طابعاً يفوز (8 < 12 → P0 أولاً). وأشهر عيب: بدلاً من SPOF واحد أصبح لدينا n points of failure!'
  },
  {
    id: 'eb-48',
    num: 48,
    chapterId: 'ch6',
    lessonId: 'ch6-2',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Bully Algorithm Trace, Fig. 3-12) Eight processes {0, 1, 2, 3, 4, 5, 6, 7} exist, and the current coordinator (Process 7) crashes. Process 4 detects the crash and starts an election. Trace all ELECTION, OK, and COORDINATOR messages step by step until a new coordinator is elected.',
    answer: `
      <p><strong>قاعدة <span class="en">Bully Algorithm (Garcia-Molina 1982)</span>:</strong> العملية التي تكتشف سقوط المنسّق ترسل <code>ELECTION</code> لكل العمليات ذات الرقم الأعلى منها؛ ومن يرد <code>OK</code> يتولى المهمة حتى تفوز <strong>أعلى عملية حية</strong>.</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>الخطوة (a):</strong> العملية <code>4</code> تكتشف سقوط <code>7</code>، فترسل <code>ELECTION</code> إلى الأعلى منها فقط: <strong><code>5, 6, 7</code></strong>.</div></li>
        <li><span class="v-num">2</span><div><strong>الخطوة (b):</strong> العمليتان الحيتان <strong><code>5</code> و <code>6</code></strong> تردّان على <code>4</code> بـ <code>OK</code> (أما <code>7</code> فميتة لا ترد) ← تتنحى <code>4</code> وتنتظر النتيجة.</div></li>
        <li><span class="v-num">3</span><div><strong>الخطوة (c):</strong> تبدأ كل من <code>5</code> و <code>6</code> انتخابها الخاص: ترسل <code>5</code> رسالة <code>ELECTION</code> إلى <strong><code>6, 7</code></strong>، وترسل <code>6</code> رسالة <code>ELECTION</code> إلى <strong><code>7</code></strong>.</div></li>
        <li><span class="v-num">4</span><div><strong>الخطوة (d):</strong> ترد <strong><code>6</code></strong> على <code>5</code> بـ <code>OK</code> (فتتنحى <code>5</code>)، بينما لا يرد أحد على <code>6</code> (لأن <code>7</code> ميتة).</div></li>
        <li><span class="v-num">5</span><div><strong>الخطوة (e):</strong> تعلن <strong>العملية <code>6</code></strong> نفسها منسّقاً جديداً وترسل رسالة <strong><code>COORDINATOR(6)</code></strong> إلى جميع العمليات <code>0..5</code>!</div></li>
      </ol>
      <div class="formula-box"><strong>الفائز:</strong> العملية <strong><code>6</code></strong> (أعلى معرّف حي). ولو عادت <code>7</code> للعمل لاحقاً تبدأ انتخاباً وتسترد القيادة فوراً («المتنمّر»)!</div>
    `,
    tip: 'تتبع Bully Fig 3-12: 4→{5,6,7} · {5,6}→OK→4 · 5→{6,7} & 6→{7} · 6→OK→5 · 6 يعلن COORDINATOR للجميع!'
  },
  {
    id: 'eb-49',
    num: 49,
    chapterId: 'ch6',
    lessonId: 'ch6-2',
    category: 'problem',
    priority: 'high',
    marks: '4 Marks',
    question: '(Solved Problem — Ring Election Algorithm Trace) Processes 0 through 7 are arranged in a logical ring (0→1→2→3→4→5→6→7→0). Suppose processes 7 (coordinator), 6, and 5 have crashed, and Process 2 notices the failure and initiates an election. Trace the ELECTION and COORDINATOR messages around the ring and determine the new coordinator.',
    answer: `
      <p><strong>قاعدة <span class="en">Ring Election Algorithm</span>:</strong> لا يُستخدم توكن؛ كل عملية تعرف خليفتها الحي التالي وتضيف رقمها إلى قائمة داخل رسالة <code>ELECTION</code> حتى تدور دورة كاملة.</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>تبدأ العملية <code>2</code> بإرسال رسالة <code>ELECTION([2])</code> إلى جارتها الحية <code>3</code>.</div></li>
        <li><span class="v-num">2</span><div>تضيف <code>3</code> رقمها وترسل <code>ELECTION([2, 3])</code> إلى <code>4</code>.</div></li>
        <li><span class="v-num">3</span><div>تضيف <code>4</code> رقمها وتحاول الإرسال إلى <code>5</code> (ميتة) ثم <code>6</code> (ميتة) ثم <code>7</code> (ميتة) ← <strong>تتخطاها جميعاً</strong> وترسل <code>ELECTION([2, 3, 4])</code> إلى أول حي وهو <strong><code>0</code></strong>!</div></li>
        <li><span class="v-num">4</span><div>تضيف <code>0</code> رقمها ← <code>[2, 3, 4, 0]</code> إلى <code>1</code>، ثم تضيف <code>1</code> رقمها ← <code>[2, 3, 4, 0, 1]</code> وتعود الرسالة إلى <strong><code>2</code></strong>.</div></li>
        <li><span class="v-num">5</span><div>ترى <code>2</code> أن رقمها موجود بالفعل في القائمة (اكتملت الدورة!) فتختار <strong>أكبر رقم في القائمة = <code>4</code></strong>، وتُحوّل الرسالة إلى <strong><code>COORDINATOR(4, members=[2,3,4,0,1])</code></strong> لتدور دورة ثانية لإبلاغ الجميع ثم تُحذف عند عودتها لـ <code>2</code>.</div></li>
      </ol>
      <div class="formula-box"><strong>الفائز:</strong> العملية <strong><code>4</code></strong> · <strong>إجمالي الدورات:</strong> دورتان كاملتان (دورة <code>ELECTION</code> + دورة <code>COORDINATOR</code>).</div>
    `,
    tip: 'في Ring: تتخطى العقد الميتة تلقائياً، وعندما تعود الرسالة للمُبادِر يختار max(List) ويرسل COORDINATOR دورة ثانية.'
  },
  {
    id: 'eb-50',
    num: 50,
    chapterId: 'ch6',
    lessonId: 'ch6-2',
    category: 'compare',
    priority: 'high',
    marks: '4 Marks',
    question: 'Compare the Bully Election Algorithm vs. the Ring Election Algorithm across six criteria (Topology, Message Pattern, Worst-Case Message Complexity, Simultaneous Elections, Dead Node Handling, and Best Use Case).',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Bully Algorithm</span></th><th><span class="en">Ring Algorithm</span></th></tr></thead>
        <tbody>
          <tr><td><strong>1. الطوبولوجيا</strong></td><td>شبكة كاملة — كل عملية تعرف أرقام جميع العمليات الأخرى.</td><td>حلقة منطقية (<span class="en">Logical Ring</span>) — كل عملية تعرف خليفتها التالي فقط.</td></tr>
          <tr><td><strong>2. نمط الرسائل</strong></td><td>إرسال <code>ELECTION</code> لكل من هم أعلى رقماً + ردود <code>OK</code> + بث <code>COORDINATOR</code>.</td><td>تمرير قائمة <code>ELECTION</code> دورة كاملة ثم <code>COORDINATOR</code> دورة ثانية.</td></tr>
          <tr><td><strong>3. تعقيد الرسائل (أسوأ حالة)</strong></td><td><strong>$O(n^2)$</strong> (عندما تبدأ أقل عملية رقماً الانتخاب).</td><td><strong>$2n$</strong> رسالة فقط (دورة انتخاب + دورة إعلان — أكفأ في الرسائل!).</td></tr>
          <tr><td><strong>4. الانتخابات المتزامنة</strong></td><td>يؤدي لتكرار رسائل <code>ELECTION</code> بكثرة لكن أعلى عملية تفوز دائماً.</td><td>تدور رسالتان مستقلتان وتصلان <strong>لنفس النتيجة تماماً</strong> (أعلى رقم حي).</td></tr>
          <tr><td><strong>5. التعامل مع العقد الميتة</strong></td><td>يعتمد على انتهاء المهلة (<span class="en">Timeout</span>) للعمليات الأعلى غير المستجيبة.</td><td>تتخطى العملية جارتها الميتة وتُرسل للخليفة الحي الذي يليها.</td></tr>
          <tr><td><strong>6. حالة الأفضلية</strong></td><td>أسرع عندما تكتشف عملية ذات رقم عالٍ السقوط ($O(n)$).</td><td>أفضل عند الرغبة في عدد رسائل منخفض ومتوقع ($2n$) دون معرفة كاملة بالشبكة.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Bully = أسرع لو المبادر رقمه عالٍ لكنه O(n²) في أسوأ حالة | Ring = دائماً 2n رسالة (دورتان) وأسهل في التنبؤ.'
  }
];
