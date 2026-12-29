/**
 * Official Final Exams — Dr. Asmaa Aly Hagar (Distributed Systems)
 * 1) Final Exam 15/06/2026 (CCE 313 · Max Grade: 50 Marks · 18 Essay Questions)
 * 2) Final Exam 26/12/2026 (CCE 351 / AI Program · Max Grade: 40 Marks · 15 Essay Questions)
 * Total: 33 Verified Official Essay Questions mapped directly to their lessons!
 */

export const OFFICIAL_EXAMS = [
  // ===================== EXAM 1: FINAL 15/06/2026 (CCE 313 — 50 Marks) =====================
  {
    id: 'ex1-q1a',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q1-A',
    marks: '4 Marks',
    chapterId: 'ch5',
    lessonId: 'ch5-2',
    question: "Compare Cristian's Algorithm and Berkeley Algorithm.",
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>وجه المقارنة</th><th><span class="en">Cristian's Algorithm</span></th><th><span class="en">Berkeley Algorithm</span></th></tr></thead>
        <tbody>
          <tr><td><strong>مصدر <span class="en">UTC</span></strong></td><td>يعتمد على سيرفر وقت لديه <span class="en">UTC</span>.</td><td>لا يعتمد على <span class="en">UTC</span> (يضبطه المدير يدوياً).</td></tr>
          <tr><td><strong>طبيعة السيرفر</strong></td><td><strong>سلبي (<span class="en">Passive</span>)</strong>: يرد فقط عند سؤاله.</td><td><strong>نشط (<span class="en">Active Daemon</span>)</strong>: يستطلع جميع الأجهزة دورياً.</td></tr>
          <tr><td><strong>مَن يبدأ؟</strong></td><td>العميل (<span class="en">Client</span>) يطلب الوقت.</td><td>الـ <span class="en">Time Daemon</span> يسأل كل الأجهزة عن وقتها.</td></tr>
          <tr><td><strong>آلية الحساب</strong></td><td>يأخذ العميل وقت السيرفر + زمن الانتشار $\\frac{T_1 - T_0 - I}{2}$ (مع مراعاة <span class="en">RTT</span>).</td><td>يحسب الـ Daemon <strong>متوسط</strong> فروق جميع الساعات ويبث التعديل.</td></tr>
          <tr><td><strong>ضبط الساعة</strong></td><td>يُعدّل العميل ساعته <strong>تدريجياً</strong> (لا يعود الزمن للخلف أبداً).</td><td>يُخبر كل جهاز بالتقديم (<span class="en">Advance</span>) أو التبطيء (<span class="en">Slow down</span>).</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Cristian = Passive + UTC + Client asks + (T1 − T0 − I)/2 · Berkeley = Active Daemon + No UTC + Average.'
  },
  {
    id: 'ex1-q1b',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q1-B',
    marks: '3 Marks',
    chapterId: 'ch5',
    lessonId: 'ch5-2',
    question: 'Explain NTP Architecture.',
    answer: `
      <p><strong><span class="en">Network Time Protocol (NTP)</span></strong> هو أكثر بروتوكولات تزامن الساعات الفيزيائية انتشاراً على الإنترنت، ويعتمد على <strong>شجرة هرمية من سيرفرات الوقت (<span class="en">Hierarchical Tree / Layered Client-Server</span>)</strong>:</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Primary Server (Stratum 1)</span>:</strong> يقع في الجذر (<span class="en">Root</span>) ومتزامن مباشرةً مع <span class="en">UTC</span>.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Secondary Servers (Strata 2, 3, ...)</span>:</strong> تستقبل الوقت من المستوى الأعلى وتعمل كاحتياطي (<span class="en">Backup</span>) للسيرفر الرئيسي.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Synchronization Subnet</span>:</strong> المستوى الأدنى ويحتوي على العملاء (<span class="en">Clients</span>) الذين يزامنون ساعاتهم مع السيرفرات.</div></li>
      </ol>
      <p><strong>ملاحظتان مهمتان:</strong> (أ) تقل الدقة كلما زاد رقم الـ <span class="en">Stratum</span> بسبب زيادة تأخير الشبكة نحو <code>Stratum 1</code>. (ب) للتعافي من الأعطال: إذا تعطل سيرفر <code>Stratum 1</code> يتحول إلى <code>Stratum 2</code> ليتزامن عبر سيرفر <code>Stratum 1</code> آخر.</p>
    `,
    tip: 'Stratum 1 (Root / UTC) → Secondary Strata (2, 3...) → Synchronization Subnet (Clients).'
  },
  {
    id: 'ex1-q1c',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q1-C',
    marks: '3 Marks',
    chapterId: 'ch6',
    lessonId: 'ch6-1',
    question: 'List the main advantages and disadvantages of Centralized Permission Approach.',
    answer: `
      <p>تُنتخب عملية واحدة كـ <strong>منسق (<span class="en">Coordinator</span>)</strong> تطلب منه باقي العمليات الإذن قبل دخول المنطقة الحرجة.</p>
      <div class="pros-cons-grid">
        <div class="pros-box"><div class="box-title">✓ Advantages</div><ol class="v-list"><li><span class="v-num">1</span><div><strong><span class="en">Mutual exclusion is guaranteed</span></strong> بواسطة المنسق.</div></li><li><span class="v-num">2</span><div><strong><span class="en">Fair sharing without starvation</span></strong> (مشاركة عادلة بلا تجويع).</div></li><li><span class="v-num">3</span><div><strong><span class="en">Simple to implement</span></strong> (سهل التنفيذ).</div></li></ol></div>
        <div class="cons-box"><div class="box-title">✕ Disadvantages</div><ol class="v-list"><li><span class="v-num">1</span><div><strong><span class="en">Single point of failure</span></strong> (توقف النظام لو تعطل المنسق).</div></li><li><span class="v-num">2</span><div><strong><span class="en">Performance bottleneck</span></strong> (تكدس جميع الطلبات عند منسق واحد).</div></li></ol></div>
      </div>
    `,
    tip: 'Pros: Guaranteed · Fair/No starvation · Simple | Cons: Single Point of Failure · Performance Bottleneck.'
  },
  {
    id: 'ex1-q1d',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q1-D',
    marks: '4 Marks',
    chapterId: 'ch6',
    lessonId: 'ch6-2',
    question: 'Compare between Bully and Ring Election Algorithms.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>وجه المقارنة</th><th><span class="en">Bully Algorithm</span></th><th><span class="en">Ring Algorithm</span></th></tr></thead>
        <tbody>
          <tr><td><strong>الهيكل (<span class="en">Structure</span>)</strong></td><td>لكل عملية رقم فريد ويمكنها التواصل مع أي عملية أعلى منها.</td><td>العمليات مرتبة في <strong>حلقة منطقية (<span class="en">Logical Ring</span>)</strong>؛ كل عقدة تعرف خليفتها (<span class="en">Successor</span>).</td></tr>
          <tr><td><strong>بداية الانتخاب</strong></td><td>ترسل العملية <code>ELECTION</code> إلى <strong>جميع العمليات ذات الأرقام الأعلى</strong>.</td><td>ترسل <code>ELECTION</code> برقمها إلى <strong>خليفتها</strong> في الحلقة.</td></tr>
          <tr><td><strong>آلية الاستمرار</strong></td><td>إن ردت عملية أعلى بـ <code>OK</code> تتولى هي الانتخاب وتتوقف المبادِرة.</td><td>تضيف كل عقدة حية رقمها للقائمة (وتُتخطى العقد الميتة) حتى تعود للمبادِرة.</td></tr>
          <tr><td><strong>الفائز والإعلان</strong></td><td>أعلى عملية حية تفوز وترسل <code>COORDINATOR</code> للجميع.</td><td>أعلى رقم في القائمة يفوز، وترسل المبادِرة <code>COORDINATOR</code> حول الحلقة.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Bully = sends to ALL higher IDs, highest live replies OK & wins | Ring = circulates list to successor, skips dead nodes, max in list wins.'
  },
  {
    id: 'ex1-q1e',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q1-E',
    marks: '1 Mark',
    chapterId: 'ch5',
    lessonId: 'ch5-1',
    question: 'What is clock skew?',
    answer: `<p><strong><span class="en">Clock Skew</span> (انحراف الساعة):</strong> هو الفرق بين قيم الوقت في ساعات الحواسيب المختلفة داخل النظام الموزع، نتيجة عمل بلورات الكوارتز بترددات مختلفة قليلاً مما يجعل الساعات البرمجية تبتعد تدريجياً عن بعضها.</p>`,
    tip: 'Clock Skew = difference between the time values of clocks in different computers.'
  },
  {
    id: 'ex1-q2a',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q2-A',
    marks: '5 Marks',
    chapterId: 'ch4',
    lessonId: 'ch4-2',
    question: 'Explain the concept of task migration in distributed systems. Discuss its objectives, issues, and the steps involved in the migration process.',
    answer: `
      <p><strong>التعريف:</strong> <span class="en">Task Migration</span> هي نقل مهمة <strong>قيد التنفيذ</strong> من معالج مصدر (<span class="en">Source</span>) إلى معالج وجهة (<span class="en">Destination</span>).</p>
      <p><strong>الأهداف (<span class="en">Objectives</span> — 4):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Load Balancing</span>:</strong> توزيع الحمل بالتساوي لتحسين الأداء العام.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Reduction in Communication Overhead</span>:</strong> تجميع المهام كثيفة التواصل على نفس المضيف.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Resource Access</span>:</strong> الوصول لجهاز خاص أو ذاكرة فيزيائية كبيرة غير متاحة عبر الشبكة.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Fault Tolerance</span>:</strong> تمكين العمليات الطويلة من النجاة عند إيقاف أو تعطل المضيف.</div></li>
      </ol>
      <p><strong>القضايا (<span class="en">Issues</span> — 3):</strong> <code>1. State Transfer</code> · <code>2. Location Transparency</code> · <code>3. Structure of a Migration Mechanism</code>.</p>
      <p><strong>الخطوات (<span class="en">Steps</span> — 4):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>تجميد/إيقاف المهمة على المصدر (<span class="en">Suspending / Freezing</span>).</div></li>
        <li><span class="v-num">2</span><div>استخراج ونقل حالة المهمة للوجهة (<span class="en">Extracting &amp; Transmitting State</span>).</div></li>
        <li><span class="v-num">3</span><div>إعادة بناء الحالة على الوجهة (<span class="en">Reconstructing State</span>).</div></li>
        <li><span class="v-num">4</span><div>حذف المهمة من المصدر واستئناف تنفيذها على الوجهة (<span class="en">Deleting &amp; Resuming</span>).</div></li>
      </ol>
    `,
    tip: '4 Objectives (Load, Comm, Resource, Fault) · 3 Issues (State, Location, Structure) · 4 Steps (Freeze → Transfer → Rebuild → Delete & Resume).'
  },
  {
    id: 'ex1-q2b',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q2-B',
    marks: '3 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-1',
    question: 'Explain the concept of openness in distributed systems and discuss the four key characteristics of openness.',
    answer: `
      <p><strong><span class="en">Openness</span>:</strong> قدرة النظام الموزع على التوسع والتعديل والتكامل بسهولة مع أنظمة أخرى باستخدام واجهات وبروتوكولات وصيغ بيانات قياسية.</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Standard Interfaces</span>:</strong> توفير واجهات محددة ومنشورة بوضوح ليستطيع المطورون استخدامها.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Interoperability</span>:</strong> قدرة الأنظمة والمكونات المختلفة على التواصل وتبادل البيانات بلا مشاكل.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Portability</span>:</strong> تشغيل التطبيقات على منصات مختلفة بأقل تعديلات ممكنة.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Extensibility</span>:</strong> إضافة مكونات أو خدمات جديدة دون تعطيل الخدمات القائمة.</div></li>
      </ol>
    `,
    tip: 'S-I-P-E: Standard Interfaces · Interoperability · Portability · Extensibility.'
  },
  {
    id: 'ex1-q2c',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q2-C',
    marks: '2 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-1',
    question: 'Explain the types of scalability in distributed systems.',
    answer: `
      <p><strong><span class="en">Scalability</span>:</strong> قدرة النظام على استيعاب نمو الحمل والمستخدمين والبيانات دون هبوط كبير في الأداء:</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Vertical Scalability (Scaling Up)</span>:</strong> زيادة قوة الأجهزة الحالية (إضافة CPU، ذاكرة RAM، أو تخزين).</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Horizontal Scalability (Scaling Out)</span>:</strong> إضافة أجهزة أو عقد (<span class="en">Nodes</span>) جديدة للنظام.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Geographical Scalability</span>:</strong> توسيع النظام عبر مواقع جغرافية مختلفة مع الحفاظ على أداء جيد.</div></li>
      </ol>
    `,
    tip: 'Up = stronger machine · Out = more machines · Geo = more locations.'
  },
  {
    id: 'ex1-q2d',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q2-D',
    marks: '3 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-2',
    question: 'Differentiate between Tightly Coupled and Loosely Coupled Systems.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Tightly Coupled</span></th><th><span class="en">Loosely Coupled</span></th></tr></thead>
        <tbody>
          <tr><td><strong>التواصل</strong></td><td>ذاكرة مشتركة (<span class="en">Shared Memory / High-speed Bus</span>).</td><td>تمرير رسائل عبر شبكة (<span class="en">Message Passing Network</span>).</td></tr>
          <tr><td><strong>التسمية</strong></td><td><span class="en">Multiprocessors</span>.</td><td><span class="en">Multi-computers</span>.</td></tr>
          <tr><td><strong>التأخير والسرعة</strong></td><td>تأخير صغير ومعدل بيانات عالٍ.</td><td>تأخير أكبر ومعدل بيانات أقل.</td></tr>
          <tr><td><strong>نظام التشغيل</strong></td><td>نظام تشغيل واحد وتفاعل قوي في الـ HW و OS.</td><td>تعاون على مستوى الـ OS بين أجهزة مستقلة.</td></tr>
          <tr><td><strong>الاستخدام والأمثلة</strong></td><td>أنظمة متوازية (<span class="en">ENCORE, SEQUENT, Crossbar, Omega</span>).</td><td>أنظمة موزعة (<span class="en">Cloud, Grid, Cluster, Hypercube</span>).</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Tightly = Shared Memory + Small Delay + High Rate + Single OS | Loosely = Message Passing + Large Delay + Low Rate.'
  },
  {
    id: 'ex1-q2e',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q2-E',
    marks: '2 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-2',
    question: 'Explain the MISD architecture.',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Multiple Instruction, Single Data</span>:</strong> $N$ معالجات (لكل منها وحدة تحكم خاصة) تنفذ تعليمات/خوارزميات مختلفة بالتوازي على <strong>نفس تيار البيانات الواحد</strong>.</div></li>
        <li><span class="v-num">2</span><div><strong>مثال نظري:</strong> فحص هل العدد $Z$ أولي عبر $N = Z - 2$ معالج يقسم كل منها $Z$ على قاسم مختلف في خطوة واحدة (لا توجد آلات تجارية بهذا التصميم).</div></li>
        <li><span class="v-num">3</span><div><strong>مثال عملي (<span class="en">Pipelined Processors</span>):</strong> تقسيم عملية معقدة لمراحل متتابعة كخط تجميع بحيث يكون مخرج كل مرحلة مدخل التالية مع استخدام <code>Buffers</code> بين المراحل.</div></li>
      </ol>
    `,
    tip: 'MISD = N instructions on 1 data stream · Prime number check · Pipelined processors with buffers.'
  },
  {
    id: 'ex1-q3a',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q3-A',
    marks: '3 Marks',
    chapterId: 'ch4',
    lessonId: 'ch4-2',
    question: 'Explain the concept of a Bidding Nodes Scheduler in distributed systems. Describe how tasks are assigned to nodes through the bidding process.',
    answer: `
      <p>نظام جدولة يعمل كـ <strong>مزاد (<span class="en">Auction</span>)</strong> على مجموعة عقد مستقلة تماماً (ومثاله <strong><span class="en">Cloud Brokers</span></strong>):</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div>يُعلن المجدول تفاصيل المهمة المنتظرة للعقد المتنافسة.</div></li>
        <li><span class="v-num">2</span><div>تقدم العقد المحتملة عروضاً (<span class="en">Bids</span> — غالباً تتضمن تكلفة مالية) لتنفيذ المهمة.</div></li>
        <li><span class="v-num">3</span><div>يستقبل المجدول العروض ويقيّمها ثم يختار العقدة المناسبة ويسند لها المهمة.</div></li>
        <li><span class="v-num">4</span><div><strong>حق الرفض:</strong> يُسمح لأي عقدة برفض العمل المُسنَد إذا خالف أهداف أدائها المحلية!</div></li>
      </ol>
    `,
    tip: 'Announce → Submit Bids (money) → Evaluate & Select → Node may reject · Example: Cloud Brokers.'
  },
  {
    id: 'ex1-q3b',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q3-B',
    marks: '3 Marks',
    chapterId: 'ch4',
    lessonId: 'ch4-1',
    question: 'Differentiate between Static and Dynamic Schedulers.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Static Scheduler</span></th><th><span class="en">Dynamic Scheduler</span></th></tr></thead>
        <tbody>
          <tr><td><strong>وقت اتخاذ القرار</strong></td><td>قبل التنفيذ (<span class="en">Compile Time</span>).</td><td>أثناء التشغيل (<span class="en">Runtime</span>) لحظة وصول المهام.</td></tr>
          <tr><td><strong>المعلومات المطلوبة</strong></td><td>كل معلومات المهام والموارد معروفة مسبقاً.</td><td>لا يشترط معرفتها مسبقاً (يدعم العشوائية و <span class="en">Nondeterminism</span>).</td></tr>
          <tr><td><strong>الانتقال (<span class="en">Preemption</span>)</strong></td><td><span class="en">Nonpreemptive</span> (تبقى المهمة على نفس المعالج).</td><td>مرن ويمكنه نقل/هجرة المهام لموازنة الحمل.</td></tr>
          <tr><td><strong>العبء (<span class="en">Overhead</span>)</strong></td><td>يحدث في وقت الترجمة ← بيئة تنفيذ أكفأ.</td><td>يحدث أثناء التشغيل.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Static = Compile time + Known info + Nonpreemptive | Dynamic = Runtime + Random arrivals + Adaptive.'
  },
  {
    id: 'ex1-q3c',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q3-C',
    marks: '2 Marks',
    chapterId: 'ch2',
    lessonId: 'ch2-1',
    question: 'Discuss the different methods used to resolve concurrent write conflicts in shared-memory parallel systems.',
    answer: `
      <p>لحسم الكتابة المتزامنة (<span class="en">Concurrent Write</span>) بطريقة حتمية توجد <strong>3 طرق</strong>:</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>طريقة الأولوية (<span class="en">Priority</span>):</strong> إعطاء أولويات للمعالجات وقبول قيمة المعالج ذي الأولوية الأعلى.</div></li>
        <li><span class="v-num">2</span><div><strong>طريقة القيم المتساوية (<span class="en">Equal Values</span>):</strong> السماح بالكتابة فقط إذا كانت القيم متساوية، وإلا يُمنع الجميع.</div></li>
        <li><span class="v-num">3</span><div><strong>طريقة الدمج الرقمي (<span class="en">Combine</span>):</strong> تخزين <code>Max / Min / Sum / Average</code> للقيم الرقمية.</div></li>
      </ol>
    `,
    tip: '3 Rules: Priority · Equal Values Only · Max/Min/Sum/Average.'
  },
  {
    id: 'ex1-q3d',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q3-D',
    marks: '2 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-3',
    question: 'List the main advantages of distributed systems over centralized systems.',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Performance</span>:</strong> قوة حوسبة أعلى ونسبة سعر/أداء أفضل.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Distribution</span>:</strong> ملائمة للتطبيقات الموزعة مكانياً بطبيعتها (البنوك، السيارات).</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Reliability (Fault Tolerance)</span>:</strong> استمرار العمل عند تعطل بعض الأجهزة.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Incremental Growth</span>:</strong> إضافة أجهزة جديدة تدريجياً عند الحاجة.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Sharing of Data/Resources</span>:</strong> مشاركة البيانات والموارد الغالية كالطابعات.</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Communication</span>:</strong> تسهيل التواصل بين البشر.</div></li>
      </ol>
    `,
    tip: '6 Advantages: Performance · Distribution · Reliability · Incremental Growth · Sharing · Communication.'
  },
  {
    id: 'ex1-q4a',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q4-A',
    marks: '2 Marks',
    chapterId: 'ch3',
    lessonId: 'ch3-2',
    question: 'Compare between Write-Through and Delayed-Write.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Write-Through</span></th><th><span class="en">Delayed-Write</span></th></tr></thead>
        <tbody>
          <tr><td><strong>وقت الكتابة للسيرفر</strong></td><td>فوراً لحظة وضع البيانات في أي كاش.</td><td>تُكتب في الكاش أولاً ثم تُرسل للسيرفر لاحقاً (مسح دوري أو <code>Write-on-Close</code>).</td></tr>
          <tr><td><strong>الاعتمادية (<span class="en">Reliability</span>)</strong></td><td>موثوق (<span class="en">Reliable</span>) — الكل يرى أحدث نسخة فوراً.</td><td>ضعيف الاعتمادية — تضيع البيانات غير المكتوبة لو سقط جهاز العميل.</td></tr>
          <tr><td><strong>الأداء (<span class="en">Performance</span>)</strong></td><td>أداء ضعيف (كتابة بطيئة).</td><td>كتابة سريعة جداً (وقد تُستبدل تعديلات قبل إرسالها أصلاً).</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Write-Through = Immediate + Reliable + Slow | Delayed-Write = Later (Periodic / Write-on-Close) + Fast + Risk on crash.'
  },
  {
    id: 'ex1-q4b',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q4-B',
    marks: '2 Marks',
    chapterId: 'ch2',
    lessonId: 'ch2-2',
    question: 'Discuss the disadvantages of the Peer-to-Peer (P2P) architecture.',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Unequal Resource Distribution</span>:</strong> توزيع غير متساوٍ للموارد (بعض الأنداد تملك موارد أكثر من غيرها).</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Security Concerns</span>:</strong> أقل أماناً لأن الأمان يُدار فردياً على كل جهاز لا مركزياً على الشبكة.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Performance Limitations</span>:</strong> قيود في الأداء بسبب توزيع حركة المرور عبر عدة أجهزة.</div></li>
      </ol>
    `,
    tip: '3 words from Lecture 4 Slide 28: Unequal Resource Distribution · Security Concerns · Performance Limitations.'
  },
  {
    id: 'ex1-q4c',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q4-C',
    marks: '3 Marks',
    chapterId: 'ch3',
    lessonId: 'ch3-2',
    question: 'Discuss the advantages and disadvantages of Upload/download model.',
    answer: `
      <p>يُنقل <strong>الملف كاملاً</strong> من السيرفر للعميل (<code>read file</code>) للعمل عليه محلياً ثم يُعاد كاملاً (<code>write file</code>).</p>
      <div class="pros-cons-grid">
        <div class="pros-box"><div class="box-title">✓ Advantages</div><ol class="v-list">
          <li><span class="v-num">1</span><div>أغلب عمليات الوصول محلية وسريعة جداً عبر الكاش.</div></li>
          <li><span class="v-num">2</span><div>التواصل مع السيرفر نادر ← يقلل حمل السيرفر وترافيك الشبكة.</div></li>
          <li><span class="v-num">3</span><div>يرفع قابلية التوسع ويقلل العبء الشبكي الكلي ويوفر واجهة بسيطة.</div></li>
        </ol></div>
        <div class="cons-box"><div class="box-title">✕ Disadvantages</div><ol class="v-list">
          <li><span class="v-num">1</span><div>قد لا تكفي مساحة العميل للملف الكامل، ونقله كاملاً يهدر الوقت والـ BW لو احتاج جزءاً صغيراً فقط.</div></li>
          <li><span class="v-num">2</span><div><strong>مشكلة اتساق الكاش (<span class="en">Cache-Consistency Problem</span>)</strong> مع النسخة الأصلية.</div></li>
        </ol></div>
      </div>
    `,
    tip: 'Pros: Fast local cache, low server/network load, scalable, simple | Cons: Whole-file waste/storage + Cache consistency.'
  },
  {
    id: 'ex1-q4d',
    examId: 'jun2026',
    examLabel: 'Final 15/06/2026 (CCE 313)',
    qCode: 'Q4-D',
    marks: '3 Marks',
    chapterId: 'ch2',
    lessonId: 'ch2-3',
    question: 'Differentiate between Mobile Code and Mobile Agent.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Mobile Code</span></th><th><span class="en">Mobile Agent</span></th></tr></thead>
        <tbody>
          <tr><td><strong>ما الذي ينتقل؟</strong></td><td><strong>الكود فقط (<span class="en">Code only</span>)</strong> من السيرفر للعميل.</td><td>برنامج قيد التشغيل يحمل <strong>الكود والبيانات معاً (<span class="en">Code + Data</span>)</strong>.</td></tr>
          <tr><td><strong>مكان التنفيذ</strong></td><td>يعمل محلياً على جهاز العميل (داخل المتصفح).</td><td>يسافر من حاسوب لآخر عبر الشبكة لإنجاز مهمة ويعود بالنتيجة.</td></tr>
          <tr><td><strong>أمثلة</strong></td><td><code>Cookies, Scripts, ActiveX, Java Applets</code>.</td><td>جمع المعلومات والبحث، مقارنة الأسعار، تثبيت البرمجيات، و <code>Xerox Worm</code>.</td></tr>
          <tr><td><strong>الفائدة / القيد</strong></td><td>استجابة تفاعلية سريعة بلا تأخير شبكة.</td><td>يحوّل الاستدعاء البعيد لاستدعاء محلي (يقلل الكلفة والزمن)، لكنه مقيد بمخاطر الأمان والهوية.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Mobile Code = Code only (Server → Client browser) | Mobile Agent = Running Code + Data traveling across multiple computers.'
  },

  // ===================== EXAM 2: FINAL 26/12/2026 (CCE 351 / AI — 40 Marks) =====================
  {
    id: 'ex2-q1a',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q1-A',
    marks: '3 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-1',
    question: 'Explain the types of scalability in distributed systems.',
    answer: `
      <p><em>(تكرر في الامتحانين!)</em> <strong><span class="en">Scalability</span></strong> هي قدرة النظام على استيعاب نمو الحمل والمستخدمين والبيانات بلا هبوط كبير في الأداء:</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Vertical Scalability (Scaling Up)</span>:</strong> تقوية الأجهزة الحالية (CPU, RAM, Storage).</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Horizontal Scalability (Scaling Out)</span>:</strong> إضافة أجهزة/عقد جديدة.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Geographical Scalability</span>:</strong> التوسع عبر مواقع جغرافية مختلفة مع بقاء الأداء جيداً.</div></li>
      </ol>
    `,
    tip: 'سؤال مكرر في الامتحانين! Up · Out · Geographical.'
  },
  {
    id: 'ex2-q1b',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q1-B',
    marks: '3 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-2',
    question: 'Differentiate between Tightly Coupled and Loosely Coupled Systems.',
    answer: `
      <p><em>(تكرر في الامتحانين!)</em> <strong><span class="en">Tightly Coupled (Multiprocessors)</span>:</strong> ذاكرة مشتركة بناقل سريع، تأخير صغير ومعدل بيانات عالٍ، نظام تشغيل واحد وتفاعل قوي في الـ HW/OS، للأنظمة المتوازية (<code>ENCORE, SEQUENT, Crossbar, Omega</code>).<br/>
      <strong><span class="en">Loosely Coupled (Multi-computers)</span>:</strong> تمرير رسائل عبر شبكة، تأخير كبير ومعدل بيانات أقل، تعاون على مستوى OS، للأنظمة الموزعة (<code>Cloud, Grid, Cluster, Hypercube</code>).</p>
    `,
    tip: 'سؤال مكرر في الامتحانين!'
  },
  {
    id: 'ex2-q1c',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q1-C',
    marks: '3 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-3',
    question: 'What are the factors that limit speedup?',
    answer: `
      <p>المثالي هو $S_N = N$ لكن التسريع الفعلي يتقيد بالعوامل التالية (Lecture 3 · Slides 33 &amp; 37):</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Software Overhead</span>:</strong> البرنامج المتوازي يحتاج كوداً إضافياً لتقسيم البيانات وحساب المؤشرات والمزامنة.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Load Balancing</span>:</strong> التسريع محدود دائماً بسرعة <strong>أبطأ عقدة</strong>، لذا يجب توزيع العمل بالتساوي.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Communication Overhead</span>:</strong> الوقت المستغرق في إرسال البيانات بين المعالجات يخصم من وقت الحساب.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Sequential Portion (Amdahl's Law)</span>:</strong> الجزء التسلسلي $F$ يضع سقفاً أقصى للتسريع $= \\frac{1}{F + (1-F)/P} \\le \\frac{1}{F}$.</div></li>
      </ol>
    `,
    tip: '3 core slide factors: Software Overhead · Load Balancing · Communication Overhead (+ Amdahl sequential fraction F).'
  },
  {
    id: 'ex2-q1d',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q1-D',
    marks: '4 Marks',
    chapterId: 'ch2',
    lessonId: 'ch2-1',
    question: 'Explain the subclasses of shared memory computers.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>الفئة (<span class="en">Subclass</span>)</th><th>القراءة (<span class="en">Read</span>)</th><th>الكتابة (<span class="en">Write</span>)</th><th>المعنى</th></tr></thead>
        <tbody>
          <tr><td><strong><span class="en">EREW</span></strong></td><td>حصرية (واحد)</td><td>حصرية (واحد)</td><td>لا يُسمح بقراءة أو كتابة متزامنة في نفس الموقع.</td></tr>
          <tr><td><strong><span class="en">CREW</span></strong></td><td>متزامنة (عدة)</td><td>حصرية (واحد)</td><td>عدة معالجات تقرأ معاً، والكتابة حصرية لواحد.</td></tr>
          <tr><td><strong><span class="en">ERCW</span></strong></td><td>حصرية (واحد)</td><td>متزامنة (عدة)</td><td>عدة معالجات تكتب معاً، والقراءة حصرية لواحد.</td></tr>
          <tr><td><strong><span class="en">CRCW</span></strong></td><td>متزامنة (عدة)</td><td>متزامنة (عدة)</td><td>يُسمح بالقراءة والكتابة المتزامنتين معاً (الأسرع في البحث: $O(m/N)$).</td></tr>
        </tbody>
      </table></div>
      <p><strong>ملاحظة:</strong> الكتابة المتزامنة تحتاج قاعدة لحل التعارض: الأولوية (<span class="en">Priority</span>)، أو القيم المتساوية فقط، أو <code>Max/Min/Sum/Avg</code>.</p>
    `,
    tip: 'E = Exclusive · C = Concurrent · الحرف 1 = Read، الحرف 3 = Write.'
  },
  {
    id: 'ex2-q1e',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q1-E',
    marks: '3 Marks',
    chapterId: 'ch2',
    lessonId: 'ch2-2',
    question: 'Discuss the disadvantages of the Peer-to-Peer (P2P) architecture.',
    answer: `
      <p><em>(تكرر في الامتحانين!)</em></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Unequal Resource Distribution</span>:</strong> بعض الأنداد يملكون موارد أكثر من غيرهم.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Security Concerns</span>:</strong> أقل أماناً لأن الأمان يُدار فردياً على كل جهاز بلا سلطة مركزية.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Performance Limitations</span>:</strong> قيود أداء بسبب توزيع الترافيك عبر عدة أجهزة، وصعوبة الإدارة وتذبذب الإتاحة.</div></li>
      </ol>
    `,
    tip: 'سؤال مكرر في الامتحانين! Unequal · Security · Performance.'
  },
  {
    id: 'ex2-q2a',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q2-A',
    marks: '3 Marks',
    chapterId: 'ch3',
    lessonId: 'ch3-2',
    question: 'Compare between Stateless and Stateful Services.',
    answer: `
      <div class="tbl-wrap"><table class="doc-tbl">
        <thead><tr><th>المعيار</th><th><span class="en">Stateless Server</span></th><th><span class="en">Stateful Server</span></th></tr></thead>
        <tbody>
          <tr><td><strong>حالة العميل</strong></td><td>لا يحتفظ بأي معلومات بين الطلبات.</td><td>يحتفظ بحالة العميل والملفات المفتوحة في الذاكرة.</td></tr>
          <tr><td><strong>الطلب</strong></td><td>مكتفٍ بذاته (اسم الملف الكامل + <code>Offset</code>) بلا <code>open/close</code>.</td><td>يستخدم <code>Connection ID</code> يُمنح عند <code>open()</code>.</td></tr>
          <tr><td><strong>الأداء والأقفال</strong></td><td>أداء أقل ودعم ضعيف للأقفال والتزامن.</td><td>أداء أعلى، وصول أقل للقرص، ودعم <code>Read-ahead</code> والأقفال.</td></tr>
          <tr><td><strong>بعد التعطل</strong></td><td>التعافي شبه غير محسوس.</td><td>يفقد الحالة المتطايرة ← يحتاج بروتوكول استعادة و <code>Orphan Detection</code>.</td></tr>
        </tbody>
      </table></div>
    `,
    tip: 'Stateless = Self-contained + Easy recovery + Poor locking | Stateful = Connection ID + Read-ahead + Orphan detection.'
  },
  {
    id: 'ex2-q2b',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q2-B',
    marks: '3 Marks',
    chapterId: 'ch3',
    lessonId: 'ch3-1',
    question: 'What are the main modules of a file system?',
    answer: `
      <p><strong>الوحدات الست لنظام الملفات (سلايد 12 — من أعلى لأسفل):</strong></p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Directory Module</span>:</strong> يربط أسماء الملفات بمعرّفاتها (<code>File IDs</code>).</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">File Module</span>:</strong> يربط معرّفات الملفات بالملفات الفعلية.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Access Control Module</span>:</strong> يفحص الصلاحيات للعملية المطلوبة.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">File Access Module</span>:</strong> يقرأ/يكتب بيانات الملف أو خصائصه.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Block Module</span>:</strong> يصل لكتل القرص ويخصصها.</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Device Module</span>:</strong> يدير عمليات <code>Disk I/O &amp; Buffering</code>.</div></li>
      </ol>
      <p><strong>وبالنسبة لمعمارية خدمة الملفات الموزعة (سلايد 15–17):</strong> 3 مكونات: <code>Flat File Service (UFIDs)</code> + <code>Directory Service</code> + <code>Client Module</code>.</p>
    `,
    tip: '6 Modules (Top→Bottom): Directory → File → Access Control → File Access → Block → Device (+ 3 DFS components).'
  },
  {
    id: 'ex2-q2c',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q2-C',
    marks: '3 Marks',
    chapterId: 'ch4',
    lessonId: 'ch4-2',
    question: 'What are the desirable features of a good global scheduling algorithm?',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">No A Priori Knowledge</span>:</strong> لا يُحمّل المستخدم إدخال خصائص العمليات مسبقاً.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Dynamic in Nature</span>:</strong> يعتمد على الحمل الحالي ويسمح بهجرة العملية أكثر من مرة.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Quick Decision-Making</span>:</strong> استخدام طرق استدلالية (<span class="en">Heuristics</span>) سريعة شبه مثلى.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Balanced Performance &amp; Overhead</span>:</strong> أداء ممتاز بأقل عبء لجمع معلومات حالة النظام.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Stability</span>:</strong> منع <strong><span class="en">Processor Thrashing</span></strong> (الهجرة الفاشلة المتكررة).</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Scalability</span>:</strong> العمل بكفاءة مع زيادة عدد العقد $N$.</div></li>
        <li><span class="v-num">7</span><div><strong><span class="en">Fault Tolerance</span>:</strong> الاستمرار رغم سقوط عقد أو انقسام الشبكة.</div></li>
      </ol>
    `,
    tip: '7 Features: No a priori · Dynamic · Quick (Heuristic) · Balanced Overhead · Stability (No Thrashing) · Scalability · Fault Tolerance.'
  },
  {
    id: 'ex2-q2d',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q2-D',
    marks: '1 Mark',
    chapterId: 'ch6',
    lessonId: 'ch6-1',
    question: 'What is Synchronization Delay?',
    answer: `<p><strong><span class="en">Synchronization Delay (SD)</span>:</strong> هو الفترة الزمنية الفاصلة بين <strong>خروج موقع من المنطقة الحرجة (<span class="en">CS</span>)</strong> وحتى <strong>دخول الموقع التالي للمنطقة الحرجة</strong>.</p>`,
    tip: 'SD = time from last site exits CS until next site enters CS.'
  },
  {
    id: 'ex2-q3a',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q3-A',
    marks: '3 Marks',
    chapterId: 'ch5',
    lessonId: 'ch5-2',
    question: 'Explain NTP Architecture.',
    answer: `<p><em>(تكرر في الامتحانين!)</em> شجرة هرمية من 3 مستويات: <strong><code>Stratum 1 (Primary/UTC)</code></strong> في الجذر ← <strong><code>Secondary Servers (Strata 2, 3...)</code></strong> كاحتياطي ← <strong><code>Synchronization Subnet (Clients)</code></strong> في الأسفل؛ وتقل الدقة بزيادة رقم Stratum، وإذا تعطل Stratum 1 يمكنه التحول إلى Stratum 2 عبر Stratum 1 آخر.</p>`,
    tip: 'سؤال مكرر في الامتحانين!'
  },
  {
    id: 'ex2-q3b',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q3-B',
    marks: '3 Marks',
    chapterId: 'ch6',
    lessonId: 'ch6-1',
    question: 'List the main advantages and disadvantages of token-based algorithms.',
    answer: `
      <p>علامة فريدة (<code>Unique Token</code>) تدور في حلقة منطقية؛ لا يدخل للـ CS إلا من يحملها.</p>
      <div class="pros-cons-grid">
        <div class="pros-box"><div class="box-title">✓ Advantages</div><ol class="v-list">
          <li><span class="v-num">1</span><div>ضمان <strong><span class="en">Mutual Exclusion</span></strong> (لأن التوكن فريد) بلا تعارض (<span class="en">No Conflict</span>).</div></li>
          <li><span class="v-num">2</span><div>العدالة (<strong><span class="en">Fairness</span></strong>) وعدم حدوث <strong><span class="en">Deadlock</span></strong> أو <strong><span class="en">Starvation</span></strong>.</div></li>
          <li><span class="v-num">3</span><div>تخطي العقد الميتة والتعافي من الأعطال طالما لم يضِع التوكن.</div></li>
        </ol></div>
        <div class="cons-box"><div class="box-title">✕ Disadvantages</div><ol class="v-list">
          <li><span class="v-num">1</span><div><strong>ضياع التوكن (<span class="en">Token Loss</span>):</strong> يجب إعادة توليده، ويصعب اكتشاف ضياعه.</div></li>
          <li><span class="v-num">2</span><div><strong>تعطل العملية الحاملة للتوكن (<span class="en">Crash of Token Holder</span>)</strong>.</div></li>
        </ol></div>
      </div>
    `,
    tip: 'Pros: Mutual exclusion, Fair/No starvation/No deadlock, Skips dead nodes | Cons: Token loss (hard to detect) + Holder crash.'
  },
  {
    id: 'ex2-q3c',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q3-C',
    marks: '3 Marks',
    chapterId: 'ch6',
    lessonId: 'ch6-1',
    question: 'What are the three possible actions taken by a receiving process when it receives a resource request?',
    answer: `
      <p>في خوارزمية <strong>الإذن الموزع (<span class="en">Distributed Permission Approach</span>)</strong> باستخدام ساعات <span class="en">Lamport</span>:</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>غير مهتمة بالمورد (<span class="en">Not interested</span>):</strong> ترد فوراً برسالة <code>OK</code>.</div></li>
        <li><span class="v-num">2</span><div><strong>تستخدم المورد حالياً (<span class="en">Already using</span>):</strong> <strong>لا ترد</strong>، وتضع الطلب في طابورها (<code>Queues the request</code>) وترد لاحقاً عند الخروج.</div></li>
        <li><span class="v-num">3</span><div><strong>مهتمة بالمورد ولم تدخله بعد (<span class="en">Also interested</span>):</strong> تقارن الطابع الزمني (<code>Timestamp</code>) — <strong>الأصغر يفوز</strong>: إن كان القادم أقدم (أصغر) ترد <code>OK</code>، وإلا تضعه في الطابور!</div></li>
      </ol>
    `,
    tip: '1) Not interested → OK · 2) Using → Queue · 3) Wants it → Compare timestamps (lowest wins!).'
  },
  {
    id: 'ex2-q3d',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q3-D',
    marks: '2 Marks',
    chapterId: 'ch1',
    lessonId: 'ch1-1',
    question: 'Discuss the major challenges faced by distributed systems.',
    answer: `
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong><span class="en">Heterogeneity</span>:</strong> تكامل عتاد وأنظمة تشغيل ولغات وشبكات مختلفة.</div></li>
        <li><span class="v-num">2</span><div><strong><span class="en">Latency &amp; Network Issues</span>:</strong> تأخير الشبكة وضياع الرسائل وزيادة الحمل.</div></li>
        <li><span class="v-num">3</span><div><strong><span class="en">Consistency</span>:</strong> ضمان رؤية جميع المستخدمين لنفس البيانات رغم التكرار.</div></li>
        <li><span class="v-num">4</span><div><strong><span class="en">Concurrency</span>:</strong> إدارة الوصول المتزامن لنفس الموارد بلا تعارض.</div></li>
        <li><span class="v-num">5</span><div><strong><span class="en">Security</span>:</strong> الحماية من الاختراق والوصول غير المصرح به.</div></li>
        <li><span class="v-num">6</span><div><strong><span class="en">Scalability</span>:</strong> استيعاب النمو بلا تدهور أداء.</div></li>
        <li><span class="v-num">7</span><div><strong><span class="en">Fault Tolerance</span>:</strong> الاستمرار في العمل رغم تعطل بعض المكونات.</div></li>
      </ol>
    `,
    tip: '7 Challenges: Heterogeneity · Latency · Consistency · Concurrency · Security · Scalability · Fault Tolerance.'
  },
  {
    id: 'ex2-q3e',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q3-E',
    marks: '3 Marks',
    chapterId: 'ch4',
    lessonId: 'ch4-2',
    question: 'Explain the concept of a Bidding Nodes Scheduler in distributed systems. Describe how tasks are assigned to nodes through the bidding process.',
    answer: `
      <p><em>(تكرر في الامتحانين!)</em> يعمل كمزاد على عقد مستقلة لها أهداف أداء محلية (مثال: <strong><span class="en">Cloud Brokers</span></strong>):</p>
      <ol class="v-list">
        <li><span class="v-num">1</span><div><strong>الإعلان عن المهمة:</strong> يعلن المجدول عن المهمة المطلوب تنفيذها.</div></li>
        <li><span class="v-num">2</span><div><strong>تقديم العروض (<span class="en">Bidding</span>):</strong> تقدم العقد المتنافسة عروضاً (<code>Bids</code> غالباً على أساس المال/التكلفة).</div></li>
        <li><span class="v-num">3</span><div><strong>التقييم والاختيار:</strong> يقيّم المجدول العروض ويختار العقدة المناسبة.</div></li>
        <li><span class="v-num">4</span><div><strong>استقلالية العقدة:</strong> يحق للعقدة رفض العمل إذا تعارض مع أهداف أدائها المحلية.</div></li>
      </ol>
    `,
    tip: 'سؤال مكرر في الامتحانين!'
  },
  {
    id: 'ex2-q3f',
    examId: 'dec2026',
    examLabel: 'Final 26/12/2026 (CCE 351 · AI)',
    qCode: 'Q3-F',
    marks: '1 Mark',
    chapterId: 'ch5',
    lessonId: 'ch5-1',
    question: 'What is Clock Skew?',
    answer: `<p><em>(تكرر في الامتحانين!)</em> <strong><span class="en">Clock Skew</span></strong> هو الفرق بين قيم الوقت في ساعات الحواسيب المختلفة داخل النظام الموزع نتيجة اختلاف ترددات مؤقتات الكوارتز.</p>`,
    tip: 'سؤال مكرر في الامتحانين!'
  }
];
