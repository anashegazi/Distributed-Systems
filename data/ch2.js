/**
 * Chapter 2: Communication in Distributed Systems
 * Covers 100% of Lecture 4 (53 Slides total + all EMF images + all Speaker Notes)
 */

export const CH2 = {
  id: 'ch2',
  code: 'Ch.2',
  shortTitle: 'الاتصالات والمعماريات',
  title: 'الاتصالات والمعماريات في الأنظمة الموزعة (Communication & Architectures)',
  lectures: 'Lecture 4',
  totalSlides: 53,
  lessons: [
    // ==================== LESSON 2-1 (Lecture 4: Slides 1–19) ====================
    {
      id: 'ch2-1',
      title: 'التواصل بالذاكرة المشتركة (EREW/CREW/ERCW/CRCW) وتمرير الرسائل',
      slides: 'Lecture 4 · Slides 1–19',
      overview: 'الفارق الأساسي في الاتصال، مشكلة عدم الحتمية (Non-Determinancy)، فئات الذاكرة المشتركة الأربع وطرق حل تعارض الكتابة، تحليل خوارزمية البحث المتوازي، مقارنة جمع m أرقام على Shared Memory و Distributed Square Mesh، وتمرير الرسائل والـ Hybrid Clusters.',
      sections: [
        {
          title: 'الفرق الجوهري في التواصل ومشكلة عدم الحتمية (Non-Determinancy)',
          tocTitle: 'Shared Memory و Non-Determinancy',
          slides: 'Lec 4 · Slides 4–7 (+ Notes)',
          html: `
            <p><strong>أهم فارق واحد</strong> بين النظام أحادي المعالج (<span class="en">Uniprocessor</span>) والنظام الموزع هو <strong>التواصل بين العمليات (<span class="en">Interprocess Communication</span>)</strong>:</p>
            <ul>
              <li>في النظام أحادي المعالج: يُفترض ضمنياً وجود <strong>ذاكرة مشتركة (<span class="en">Shared Memory</span>)</strong> سريعة جداً (بسرعة الـ RAM) يديرها الـ Kernel.</li>
              <li>في النظام الموزع: <strong>لا توجد ذاكرة مشتركة إطلاقاً</strong> ← كل التواصل مبني من الصفر على <strong>تمرير الرسائل (<span class="en">Message Passing</span>)</strong>.</li>
<li>وفي معماريات <span class="en">SIMD/MIMD</span> يتم التواصل بين المعالجات بطريقتين:<ol class="v-list"><li><span class="v-num">1</span><div><span class="en">Shared Memory &amp; Shared Variables</span></div></li><li><span class="v-num">2</span><div><span class="en">Interconnection Network</span>.</div></li></ol></li>
            </ul>
            <div class="example-box">
              <strong>مثال 1 — مشكلة <span class="en">Non-Determinancy</span> (سلايد 5):</strong> متغير مشترك $x = 0$ ينفذ عليه $P_1$ العملية $x = x + 1$ وينفذ $P_2$ العملية $x = x + 2$:
              <ul>
                <li>لو أنهى أحد المعالجين قبل أن يقرأ الآخر ← النتيجة الصحيحة <strong>$x = 3$</strong>.</li>
                <li>لو قرأ كلاهما $x = 0$ قبل التحديث: إن أنهى $P_1$ أخيراً تصبح <strong>$x = 1$</strong>، وإن أنهى $P_2$ أخيراً تصبح <strong>$x = 2$</strong>! تتغير النتيجة من تشغيل لآخر (<strong>عدم حتمية — <span class="en">Non-Determinancy</span></strong>).</li>
              </ul>
<strong>مثال 2 — عملية $x := x + 1$ في 3 مراحل (سلايد 7):</strong><ol class="v-list"><li><span class="v-num">1</span><div>نسخ $x$ للسجل <span class="en">Register</span></div></li><li><span class="v-num">2</span><div>جمع 1</div></li><li><span class="v-num">3</span><div>حفظ السجل في الذاكرة. لو نفذها $P_1$ و $P_2$ معاً على $x = 0$ بالتداخل، يقرأ كلاهما 0 ويحفظ كلاهما 1 ← النتيجة <strong>1 بدل 2</strong>!</div></li></ol>
            </div>
          `
        },
        {
          title: 'فئات الذاكرة المشتركة الأربع (PRAM Subclasses) وحل تعارض الكتابة',
          tocTitle: 'EREW / CREW / ERCW / CRCW',
          slides: 'Lec 4 · Slides 8–10',
          html: `
            <p>عندما يصل معالجان لنفس الموقع في الذاكرة في نفس اللحظة، تنقسم حواسيب الذاكرة المشتركة إلى <strong>4 فئات فرعية</strong>:</p>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> <span class="en">EREW</span> (قراءة حصرية، كتابة حصرية)</div><div class="prop-card-body"><span class="en">Exclusive Read, Exclusive Write</span>: لا يُسمح لمعالجين بالقراءة أو الكتابة في نفس الموقع معاً.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> <span class="en">CREW</span> (قراءة متزامنة، كتابة حصرية)</div><div class="prop-card-body"><span class="en">Concurrent Read, Exclusive Write</span>: عدة معالجات تقرأ معاً، لكن الكتابة حصرية لواحد فقط.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> <span class="en">ERCW</span> (قراءة حصرية، كتابة متزامنة)</div><div class="prop-card-body"><span class="en">Exclusive Read, Concurrent Write</span>: عدة معالجات تكتب معاً، لكن القراءة حصرية.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">4</span> <span class="en">CRCW</span> (قراءة متزامنة، كتابة متزامنة)</div><div class="prop-card-body"><span class="en">Concurrent Read, Concurrent Write</span>: يُسمح بتعدد القراءة وتعدد الكتابة معاً في نفس الموقع.</div></div>
            </div>
            <div class="note-box">
              <strong>طرق حل تعارض الكتابة المتزامنة الـ 3 (<span class="en">Resolving Write Conflicts</span> — سلايد 9):</strong>
              <ol>
                <li>إعطاء <strong>أولويات (<span class="en">Priorities</span>)</strong> للمعالجات وقبول القيمة من المعالج ذي الأولوية الأعلى.</li>
                <li>السماح بالكتابة <strong>بشرط تساوي القيم</strong> التي تحاول المعالجات كتابتها، وإلا يُمنع الجميع!</li>
                <li>تخزين الـ <strong><span class="en">Max / Min / Sum / Average</span></strong> للقيم الرقمية.</li>
              </ol>
              <strong>قيد عملي مهم (سلايد 10):</strong> عملياً لا ينفع وصول $P$ معالجاً معاً إلا لعدد صغير ($P < 30$) لتكلفة وحجم العتاد؛ لذا لا توجد آلات <span class="en">Shared Memory SIMD</span> تجارية، بينما توجد <span class="en">Shared Memory MIMD</span> بـ <strong>2 إلى 30 معالجاً</strong>.
            </div>
          `
        },
        {
          title: 'تحليل خوارزمية البحث المتوازي (Shared Memory Search) على الفئات الأربع',
          tocTitle: 'خوارزمية البحث المتوازي',
          slides: 'Lec 4 · Slides 10–13',
          html: `
            <p>لدينا $N$ معالجاً للبحث عن عنصر $x$ في قائمة $S = \\{L_1, \\dots, L_m\\}$ حيث $1 < N \\le m$:</p>
            <pre>Procedure Shared_Memory_Search(S, x, k)
  Step 1: FOR i = 1 to N do in parallel: read x                  // قراءة x لكل المعالجات
  Step 2: FOR i = 1 to N do in parallel:                         // تقسيم القائمة وبحث تسلسلي
          Si := { L[(i-1)m/N + 1] ... L[i*m/N] }
          Sequential search on Si → Ki = index or -1
  Step 3: FOR i = 1 to N do in parallel:                         // كتابة النتيجة في K
          if Ki > 0 then K = Ki</pre>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>الفئة</th><th>Step 1 (قراءة $x$)</th><th>Step 2 (بحث في $m/N$)</th><th>Step 3 (كتابة $K$)</th><th>التعقيد الكلي</th></tr></thead>
                <tbody>
                  <tr><td><strong><span class="en">EREW</span></strong></td><td>$O(N)$</td><td>$O(m/N)$</td><td>$O(N)$</td><td><strong>$O(N) + O(m/N)$</strong></td></tr>
                  <tr><td><strong><span class="en">ERCW</span></strong></td><td>$O(N)$</td><td>$O(m/N)$</td><td>$O(1)$ (ثابت)</td><td><strong>$O(N) + O(m/N)$</strong></td></tr>
                  <tr><td><strong><span class="en">CREW</span></strong></td><td>$O(1)$ (ثابت)</td><td>$O(m/N)$</td><td>$O(N)$</td><td><strong>$O(N) + O(m/N)$</strong></td></tr>
                  <tr><td><strong><span class="en">CRCW</span></strong></td><td>$O(1)$ (ثابت)</td><td>$O(m/N)$</td><td>$O(1)$ (ثابت)</td><td><strong style="color:#6ee7b7;">$O(m/N)$ (الأسرع!)</strong></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: 'مثال جمع m أرقام (Shared Memory vs. Distributed Square Mesh) وتمرير الرسائل',
          tocTitle: 'جمع m أرقام و Message Passing',
          slides: 'Lec 4 · Slides 14–19',
          html: `
            <p>الجمع التسلسلي لـ $m$ أرقام يستغرق $O(m)$. باستخدام $N$ معالجاً يحسب كل معالج مجموع $m/N$ أرقام ثم نجمع المجاميع الجزئية:</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">A</span> بالذاكرة المشتركة (<span class="en">Shared Memory</span> — سلايد 15)</div>
                <div class="prop-card-body">
                  كل معالج يحسب <code>Local_sum</code>، ثم يدخل منطقة محمية بـ <strong><code>LOCK</code> / <code>UNLOCK</code></strong> ليضيفه لـ <code>Global_sum</code> (حماية Mutual Exclusion).
                  <div class="formula-box" style="margin:0.5rem 0 0;">$$T = O\\left(\\frac{m}{N} + N\\right) + S$$ حيث $S$ زمن المزامنة (<span class="en">Synchronization</span>).</div>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">B</span> بالذاكرة الموزعة (<span class="en">Square Mesh</span> — سلايد 16–17)</div>
                <div class="prop-card-body">
شبكة مربعة $\\sqrt{N} \\times \\sqrt{N}$:<ol class="v-list"><li><span class="v-num">1</span><div>كل معالج $P_{ij}$ يحسب <code>local_sum</code></div></li><li><span class="v-num">2</span><div>نجمع الأعمدة نحو العمود 1 ($j = \\sqrt{N} \\to 2$): $(\\sqrt{N}-1)$ خطوة</div></li><li><span class="v-num">3</span><div>نجمع الصفوف نحو $P_{11}$ ($i = \\sqrt{N} \\to 2$): $(\\sqrt{N}-1)$ خطوة.</div></li></ol>
                  <div class="formula-box" style="margin:0.5rem 0 0;">$$T = O\\left(\\frac{m}{N} + 2\\sqrt{N} - 2 + C\\right)$$ حيث $C$ زمن الاتصالات (<span class="en">Communication</span>).</div>
                </div>
              </div>
            </div>
            <div class="note-box">
              <strong>تمرير الرسائل والتصميم الهجين (سلايد 18–19):</strong>
              <ul class="b-list">
                <li><strong>في الذاكرة الموزعة:</strong> كل معالج له ذاكرته الخاصة، والتبادل يتم صراحةً بدوال <code>send(x, P1)</code> من $P_2$ و <code>receive(x, P2)</code> في $P_1$.</li>
                <li><strong>التصميم الهجين (<span class="en">Hybrid Design</span>) مثل الـ <span class="en">Clusters</span>:</strong> ناقل سريع (<span class="en">High-speed Bus</span>) للتواصل داخل الكلاستر (<span class="en">Intracluster</span>)، وشبكة ترابط (<span class="en">Interconnection Network</span>) للتواصل بين الكلاسترز (<span class="en">Intercluster</span>)!</li>
              </ul>
            </div>
          `
        }
      ]
    },

    // ==================== LESSON 2-2 (Lecture 4: Slides 20–37) ====================
    {
      id: 'ch2-2',
      title: 'النماذج المعمارية: Client/Server مقابل Peer-to-Peer (Napster, Gnutella, Kazaa)',
      slides: 'Lecture 4 · Slides 20–37',
      overview: 'معيارا التمييز بين المعماريات، الشرح والمميزات الـ 6 والعيوب الـ 3 لكل من Client/Server و P2P، جدول المقارنة الكامل بـ 7 صفوف، وأنظمة P2P الثلاثة بالتفصيل: Napster و Gnutella و FastTrack/Kazaa.',
      sections: [
        {
          title: 'النماذج المعمارية ومعيارا الاختلاف ونموذج Client/Server',
          tocTitle: 'Client/Server (المميزات والعيوب)',
          slides: 'Lec 4 · Slides 20–24 (+ Image S23)',
          html: `
<p>تختلف كل معمارية للأنظمة الموزعة في <strong>خاصيتين أساسيتين (سلايد 20)</strong>:</p><ol class="v-list"><li><span class="v-num">1</span><div><strong>موضع المكونات</strong> (توزيع البيانات وحمل العمل عبر الشبكة)</div></li><li><span class="v-num">2</span><div><strong>العلاقة المتبادلة بين المكونات</strong> (دور كل مكون ونمط الاتصال).</div></li></ol>
            <p><strong>نموذج <span class="en">Client/Server</span> (الأكثر استخداماً):</strong> الـ <strong><span class="en">Server</span></strong> عملية تستقبل الطلبات وترد بالخدمة، والـ <strong><span class="en">Client</span></strong> عملية تستدعي الخدمة عبر رسائل <span class="en">Request/Response</span>. <strong>ملاحظة مهمة (سلايد 22 + ملاحظات):</strong> قد يكون السيرفر نفسه <strong>عميلاً لسيرفر آخر</strong>؛ فمثلاً الـ <span class="en">Web Server</span> يعمل كعميل لـ <span class="en">Local File Server</span> (لجلب ملفات الصفحات) وعميل لخدمة <strong><span class="en">DNS</span></strong> (لتحويل أسماء النطاقات إلى IPs)!</p>
            <div class="pros-cons-grid">
              <div class="pros-box">
                <div class="box-title">✓ المميزات الست لـ Client/Server (صورة سلايد 23)</div>
                <ul>
                  <li><strong>01. <span class="en">Centralized Control</span>:</strong> يبسط إدارة الشبكة ويعزز الأمان من نقطة تحكم مركزية.</li>
                  <li><strong>02. <span class="en">Enhanced Security</span>:</strong> تركيز إجراءات الأمان عند السيرفر يقلل مخاطر الاختراق والوصول غير المصرح به.</li>
                  <li><strong>03. <span class="en">Scalability</span>:</strong> التكيف مع نمو العملاء بإضافة أو ترقية السيرفرات.</li>
                  <li><strong>04. <span class="en">Efficient Resource Sharing</span>:</strong> تسهيل التخزين المركزي والطباعة وإدارة البرمجيات.</li>
                  <li><strong>05. <span class="en">Centralized Data Backup</span>:</strong> ضمان حفظ البيانات واستعادتها عند تلف العتاد.</li>
                  <li><strong>06. <span class="en">High Performance</span>:</strong> السيرفرات تعالج الأحمال الثقيلة بكفاءة فتُحسّن أداء الشبكة.</li>
                </ul>
              </div>
              <div class="cons-box">
                <div class="box-title">✕ العيوب الثلاثة لـ Client/Server (سلايد 24)</div>
                <ul>
                  <li><strong>1. الاعتماد على السيرفر المركزي (<span class="en">Dependency</span>):</strong> سقوطه أو زيادة الحمل عليه يعطل الشبكة (مشكلة الـ <span class="en">Scale-up</span>).</li>
                  <li><strong>2. تكلفة تأسيس أعلى (<span class="en">Higher Installation Cost</span>):</strong> يتطلب شراء سيرفر مخصص غالي الثمن.</li>
                  <li><strong>3. تكلفة صيانة أعلى (<span class="en">Higher Maintenance Cost</span>):</strong> يحتاج صيانة مستمرة وإدارة متخصصة للسيرفر.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          title: 'نموذج Peer-to-Peer (P2P) والمقارنة الكاملة بـ 7 صفوف مع Client/Server',
          tocTitle: 'P2P ومقارنته مع Client/Server',
          slides: 'Lec 4 · Slides 25–29 (+ Images S27, S29)',
          html: `
            <p>في <strong><span class="en">Peer-to-Peer (P2P)</span></strong> تلعب جميع العمليات أدواراً متماثلة وتتعامل كأنداد دون تفرقة بين عميل وسيرفر، لاستغلال عتاد وبيانات الأجهزة الشخصية الحديثة وحل مشكلة <strong><span class="en">Scale-up Overload</span></strong> في الـ Client/Server.</p>
            <div class="pros-cons-grid">
              <div class="pros-box">
                <div class="box-title">✓ المميزات الست لـ P2P (صورة سلايد 27)</div>
                <ul>
                  <li><strong>01. <span class="en">Simplicity &amp; Minimal Infrastructure</span>:</strong> سهل الإعداد والصيانة بلا سيرفر مركزي.</li>
                  <li><strong>02. <span class="en">Data Redundancy</span>:</strong> تكرار البيانات يضمن استعادتها لو سقط أحد الأنداد.</li>
                  <li><strong>03. <span class="en">Cost-Effective</span>:</strong> اقتصادي للإعدادات الصغيرة بلا سيرفرات غالية أو طاقم IT مخصص.</li>
                  <li><strong>04. <span class="en">No Single Point of Failure</span>:</strong> اللامركزية ترفع اعتمادية الشبكة.</li>
                  <li><strong>05. <span class="en">Scalable</span>:</strong> سهل التوسيع بإضافة أو إزالة أجهزة بدون تعطيل.</li>
                  <li><strong>06. <span class="en">Resource Sharing</span>:</strong> فعّال لمشاركة الملفات والطابعات واتصالات الإنترنت.</li>
                </ul>
              </div>
              <div class="cons-box">
                <div class="box-title">✕ العيوب الثلاثة لـ P2P (سلايد 28)</div>
                <ul>
                  <li><strong>1. توزيع غير متساوٍ للموارد (<span class="en">Unequal Resource Distribution</span>):</strong> بعض الأنداد يملكون موارد أكثر من غيرهم.</li>
                  <li><strong>2. مخاوف أمنية (<span class="en">Security Concerns</span>):</strong> أقل أماناً لأن الأمان يُدار فردياً على كل جهاز.</li>
                  <li><strong>3. قيود الأداء (<span class="en">Performance Limitations</span>):</strong> توزيع حركة المرور عبر عدة أجهزة قد يضعف الأداء.</li>
                </ul>
              </div>
            </div>
            <p><strong>جدول المقارنة الرسمي الكامل (صورة سلايد 29):</strong></p>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>وجه المقارنة</th><th><span class="en">Client-Server Network</span></th><th><span class="en">Peer-to-Peer Network</span></th></tr></thead>
                <tbody>
                  <tr><td><strong>تفرقة الأدوار</strong></td><td>يُفرّق بين العميل والسيرفر (سيرفر محدد وعملاء).</td><td>لا توجد تفرقة بين العميل والسيرفر.</td></tr>
                  <tr><td><strong>التركيز الأساسي</strong></td><td>يركز على <strong>مشاركة المعلومات (<span class="en">Information Sharing</span>)</strong>.</td><td>يركز على <strong>التوصيل (<span class="en">Connectivity</span>)</strong>.</td></tr>
                  <tr><td><strong>تخزين البيانات</strong></td><td>سيرفر مركزي يخزن البيانات.</td><td>كل ندّ (<span class="en">Peer</span>) يملك بياناته الخاصة.</td></tr>
                  <tr><td><strong>الطلب والرد</strong></td><td>السيرفر يرد على الخدمات التي يطلبها العميل.</td><td>كل عقدة تستطيع <strong>الطلب والرد معاً</strong>.</td></tr>
                  <tr><td><strong>التكلفة</strong></td><td>أغلى (<span class="en">Costlier</span>).</td><td>أرخص (<span class="en">Less costlier</span>).</td></tr>
                  <tr><td><strong>الاستقرار (<span class="en">Stability</span>)</strong></td><td>أكثر استقراراً.</td><td>يقل استقرارها مع زيادة عدد الأنداد.</td></tr>
                  <tr><td><strong>حجم الشبكة المناسب</strong></td><td>تناسب الشبكات الصغيرة والكبيرة معاً.</td><td>تناسب عموماً الشبكات الصغيرة (أقل من 10 أجهزة).</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: 'أمثلة أنظمة P2P الثلاثة: Napster و Gnutella و FastTrack/Kazaa',
          tocTitle: 'Napster و Gnutella و Kazaa',
          slides: 'Lec 4 · Slides 30–37 (+ Images S34, S35)',
          html: `
            <div class="prop-grid-3">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">1</span> <span class="en">Napster</span> (دليل مركزي)</div>
                <div class="prop-card-body">
                  تطبيق لمشاركة الموسيقى والفيديو:
                  <ol style="padding-right:1.1rem;margin:0.3rem 0;">
                    <li>يتصل العميل بسيرفر Napster ويرفع <strong>أسماء الملفات فقط</strong> (وليس الملفات!).</li>
                    <li>يحفظ السيرفر أزواج <code>&lt;filename, ip_address, portnum&gt;</code>.</li>
                    <li>عند البحث: يرسل العميل كلمات مفتاحية ← يعيد السيرفر قائمة <code>&lt;ip, port&gt;</code>.</li>
                    <li>يعمل العميل <strong><span class="en">Ping</span></strong> لكل جهاز لقياس زمن الاستجابة (<span class="en">Latency</span>) ومعدل النقل، ثم يحمّل الملف مباشرة من أسرع جهاز!</li>
                  </ol>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">2</span> <span class="en">Gnutella</span> (<span class="en">Query Flooding</span>)</div>
                <div class="prop-card-body">
                  نظام P2P بلا سيرفر مركزي يعتمد على <strong>إغراق الاستعلامات (<span class="en">Query Flooding</span>)</strong>:
                  <ul style="padding-right:1.1rem;margin:0.3rem 0;">
                    <li><strong><span class="en">Peer Join</span>:</strong> يتصل بعقدة واحدة على الأقل ويسألها عن أصدقائها ليصبحوا <code>connected nodes</code>.</li>
                    <li><strong><span class="en">Search</span>:</strong> يسأل جيرانه؛ إن لم يجدوا الملف يمررون السؤال لجيرانهم، وعند إيجاد الملف يعود الرد (<span class="en">Reply</span>) على نفس المسار.</li>
                    <li><strong>معلومة هامة (صورة سلايد 34):</strong> لكل استعلام <strong><span class="en">Hop Count (Time to Live)</span></strong> لمنع <strong>حلقات التمرير اللانهائية (<span class="en">Forwarding Loops</span>)</strong>!</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">3</span> <span class="en">FastTrack / Kazaa</span> (<span class="en">Supernodes</span>)</div>
                <div class="prop-card-body">
                  أُنشئ في <strong>2001</strong> بواسطة فريق مبرمجين إستونيين (نفس الفريق الذي صنع <span class="en">Skype</span> لاحقاً! استُخدم بروتوكول <span class="en">FastTrack</span> الخاص أيضاً في <span class="en">Grokster, iMesh, Morpheus</span>).
                  <ul style="padding-right:1.1rem;margin:0.3rem 0;">
                    <li><strong>الفكرة الكبرى (<span class="en">Selective Flooding</span>):</strong> بعض الأجهزة أسرع اتصالاً وتخزيناً ومعالجة ← تُستخدم كـ <strong><span class="en">Supernodes</span></strong> (شبيهة بـ <span class="en">Ultrapeers</span> في Gnutella) تعمل كسيرفرات فهرسة للأجهزة الأبطأ وتعرف الـ Supernodes الأخرى.</li>
                    <li><strong>الخطوات:</strong> <span class="en">Join</span> (يتصل بـ Supernode) ← <span class="en">Publish</span> (يرسل قائمة ملفاته للـ Supernode) ← <span class="en">Search</span> (الـ Supernodes تغرق السؤال بينها فقط!).</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 680 175" width="680">
                <!-- 1. Napster -->
                <rect x="8" y="8" width="212" height="158" rx="10" fill="#0d1526" stroke="#3b82f6" stroke-width="1.4"/>
                <text x="114" y="28" fill="#93c5fd" font-size="11" font-weight="700" text-anchor="middle">1. Napster (Central Index)</text>
                <rect x="64" y="40" width="100" height="28" rx="6" fill="#1e3a8a" stroke="#60a5fa"/><text x="114" y="58" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">Index Server</text>
                <circle cx="48" cy="126" r="16" fill="#1e293b" stroke="#38bdf8"/><text x="48" y="130" fill="#fff" font-size="9.5" text-anchor="middle">Peer A</text>
                <circle cx="180" cy="126" r="16" fill="#1e293b" stroke="#38bdf8"/><text x="180" y="130" fill="#fff" font-size="9.5" text-anchor="middle">Peer B</text>
                <line x1="56" y1="111" x2="96" y2="68" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="3 2"/>
                <line x1="172" y1="111" x2="132" y2="68" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="3 2"/>
                <line x1="65" y1="126" x2="163" y2="126" stroke="#34d399" stroke-width="2.2"/>
                <text x="114" y="120" fill="#6ee7b7" font-size="8.8" font-weight="700" text-anchor="middle">Direct File Transfer</text>
                <text x="114" y="156" fill="#94a3b8" font-size="8.8" text-anchor="middle">&lt;filename, IP, port&gt; + Ping</text>
                <!-- 2. Gnutella -->
                <rect x="234" y="8" width="212" height="158" rx="10" fill="#0d1526" stroke="#f59e0b" stroke-width="1.4"/>
                <text x="340" y="28" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">2. Gnutella (Query Flooding)</text>
                <circle cx="340" cy="122" r="16" fill="#78350f" stroke="#f59e0b"/><text x="340" y="126" fill="#fff" font-size="9.5" text-anchor="middle">Start</text>
                <circle cx="274" cy="74" r="14" fill="#1e293b" stroke="#fbbf24"/><text x="274" y="78" fill="#fff" font-size="9" text-anchor="middle">P1</text>
                <circle cx="340" cy="54" r="14" fill="#064e3b" stroke="#34d399"/><text x="340" y="58" fill="#fff" font-size="9" text-anchor="middle">Hit!</text>
                <circle cx="406" cy="74" r="14" fill="#1e293b" stroke="#fbbf24"/><text x="406" y="78" fill="#fff" font-size="9" text-anchor="middle">P3</text>
                <line x1="327" y1="112" x2="286" y2="83" stroke="#f59e0b" stroke-width="1.6"/>
                <line x1="340" y1="106" x2="340" y2="69" stroke="#34d399" stroke-width="2"/>
                <line x1="353" y1="112" x2="394" y2="83" stroke="#f59e0b" stroke-width="1.6"/>
                <line x1="288" y1="70" x2="326" y2="57" stroke="#f59e0b" stroke-width="1.3" stroke-dasharray="3 2"/>
                <text x="340" y="156" fill="#fde68a" font-size="8.8" text-anchor="middle">Hop Count (TTL) prevents loops</text>
                <!-- 3. Kazaa -->
                <rect x="460" y="8" width="212" height="158" rx="10" fill="#0d1526" stroke="#a78bfa" stroke-width="1.4"/>
                <text x="566" y="28" fill="#ddd6fe" font-size="11" font-weight="700" text-anchor="middle">3. Kazaa (Supernodes)</text>
                <circle cx="520" cy="64" r="18" fill="#4c1d95" stroke="#a78bfa" stroke-width="2"/><text x="520" y="68" fill="#fff" font-size="9" font-weight="700" text-anchor="middle">SN 1</text>
                <circle cx="612" cy="64" r="18" fill="#4c1d95" stroke="#a78bfa" stroke-width="2"/><text x="612" y="68" fill="#fff" font-size="9" font-weight="700" text-anchor="middle">SN 2</text>
                <line x1="538" y1="64" x2="594" y2="64" stroke="#a78bfa" stroke-width="2.4"/>
                <circle cx="490" cy="126" r="11" fill="#1e293b" stroke="#94a3b8"/><text x="490" y="130" fill="#cbd5e1" font-size="8.5" text-anchor="middle">P</text>
                <circle cx="534" cy="126" r="11" fill="#1e293b" stroke="#94a3b8"/><text x="534" y="130" fill="#cbd5e1" font-size="8.5" text-anchor="middle">P</text>
                <circle cx="598" cy="126" r="11" fill="#1e293b" stroke="#94a3b8"/><text x="598" y="130" fill="#cbd5e1" font-size="8.5" text-anchor="middle">P</text>
                <circle cx="640" cy="126" r="11" fill="#1e293b" stroke="#94a3b8"/><text x="640" y="130" fill="#cbd5e1" font-size="8.5" text-anchor="middle">P</text>
                <line x1="512" y1="81" x2="494" y2="115" stroke="#64748b" stroke-width="1.4"/>
                <line x1="524" y1="82" x2="532" y2="115" stroke="#64748b" stroke-width="1.4"/>
                <line x1="608" y1="82" x2="600" y2="115" stroke="#64748b" stroke-width="1.4"/>
                <line x1="620" y1="81" x2="636" y2="115" stroke="#64748b" stroke-width="1.4"/>
                <text x="566" y="156" fill="#ddd6fe" font-size="8.8" text-anchor="middle">Selective Flooding among Supernodes</text>
              </svg>
              <div class="svg-caption">مقارنة بصرية لأنظمة P2P الثلاثة: Napster و Gnutella و FastTrack/Kazaa (Lec 4 · Slides 30–37)</div>
            </div>
          `
        }
      ]
    },

    // ==================== LESSON 2-3 (Lecture 4: Slides 38–53) ====================
    {
      id: 'ch2-3',
      title: 'التنويعات المعمارية الخمس: Multiple Servers, Proxy, Mobile Code, Agents & Thin Client',
      slides: 'Lecture 4 · Slides 38–53',
      overview: 'شرح كامل للتنويعات الخمس على المعماريات الموزعة: تعدد السيرفرات (Partition vs Replicate، Active vs Passive، Clusters و Microsoft HPC Pack)، الـ Proxy Server، الكود المتنقل (Pull vs Push)، الوكلاء المتنقلون (Mobile Agents و Xerox Worm)، و Thin Client / Compute Server.',
      sections: [
        {
          title: 'A. تعدد السيرفرات (Multiple Servers): Partition vs. Replicate، Clusters و Microsoft HPC Pack',
          tocTitle: 'A. Multiple Servers و HPC Pack',
          slides: 'Lec 4 · Slides 38–45 (+ Images & Notes)',
          html: `
            <p>يمكن تنفيذ الخدمة عبر عدة سيرفرات منفصلة بإحدى طريقتين: <strong>التقسيم (<span class="en">Partitioning</span>)</strong> (مثل <strong>الويب</strong> حيث يدير كل سيرفر ملفاته)، أو <strong>النسخ/التكرار (<span class="en">Replication</span>)</strong> (مثل <strong><span class="en">NIS — Network Information Service</span></strong> في الشبكات المحلية حيث تُخزَّن نسخة من أسماء المستخدمين وكلمات المرور على كل سيرفر للتحقق من الدخول).</p>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>المقارنة (سلايد 39)</th><th>التقسيم (<span class="en">PARTITION</span>)</th><th>التكرار (<span class="en">REPLICATE</span>)</th></tr></thead>
                <tbody>
                  <tr><td><strong>الفكرة</strong></td><td>تقسيم المهام/البيانات وتوزيعها على سيرفرات مختلفة.</td><td>نسخ نفس المهام/الخدمات وتوزيع النسخ على عدة سيرفرات.</td></tr>
                  <tr><td><strong>المميزات</strong></td><td>تسريع التنفيذ بالتوازي (<span class="en">Speed up</span>) + موازنة الحمل (<span class="en">Load Balance</span>) + تحمل أعطال جزئي (<span class="en">Partial Fault</span>).</td><td>إتاحة عالية وتحمل أعطال + تجنب الاختناق والتأخير (<span class="en">Avoids Contention</span>) ← زيادة الـ <span class="en">Throughput</span>.</td></tr>
                  <tr><td><strong>المشاكل والتحديات</strong></td><td>كيفية التقسيم، عدد السيرفرات، عدم تجانس سرعة السيرفرات، وتوازن الحمل.</td><td><strong>الحفاظ على اتساق البيانات المكررة (<span class="en">Data Consistency</span>)</strong> عند حدوث تعديل.</td></tr>
                </tbody>
              </table>
            </div>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">Rep</span> <span class="en">Passive vs. Active Replication</span> (سلايد 40 + ملاحظات)</div>
                <div class="prop-card-body">
                  <ul>
                    <li><strong><span class="en">Passive (Primary-Backup)</span>:</strong> سيرفر رئيسي واحد يعالج كل الطلبات والاحتياطية تحفظ التحديثات فقط ← أبسط، لكنه أبطأ في الاستعادة (<span class="en">Failover</span>) وله نقطة فشل وحيدة.</li>
                    <li><strong><span class="en">Active Replication</span>:</strong> جميع السيرفرات تعالج الطلبات معاً ← بلا نقطة فشل وحيدة واستعادة أسرع، لكنه أعقد وأثقل على الموارد.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">Cluster</span> العنقود (<span class="en">Cluster</span>) و <span class="en">Round-Robin</span> (سلايد 42–45)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>مجموعة سيرفرات قياسية مستقلة مهيأة لتظهر على الشبكة كـ <strong>آلة واحدة (<span class="en">Single System Image</span>)</strong> لخدمات الويب عالية التوسع.</li>
                    <li><strong>في صورة سلايد 45a:</strong> يستقبل <strong><span class="en">Front-end</span></strong> الطلبات ويوزعها بنظام <strong><span class="en">Round-Robin</span></strong> على سيرفرات الويب المكررة!</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="note-box">
              <strong>معمارية <span class="en">Microsoft HPC Pack</span> (صورة سلايد 45b) — 3 أنواع عقد:</strong>
              <ul>
                <li><strong>1. <span class="en">Head Node</span>:</strong> إدارة الكلاستر + توفير الـ <span class="en">Failover</span> + الوساطة للوصول للكلاستر + <strong><span class="en">Job Scheduler</span></strong> (وضع المهام في طابور، تشغيلها على عقد الحوسبة، ومراقبة حالتها).</li>
                <li><strong>2. <span class="en">Broker Nodes</span>:</strong> موازنة الحمل لطلبات الخدمة وإرجاع النتائج للعميل.</li>
                <li><strong>3. <span class="en">Compute Nodes</span>:</strong> تنفيذ العمل الفعلي المُسنَد من الـ Job Scheduler.</li>
              </ul>
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 680 140" width="680">
                <defs><marker id="hpcArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker></defs>
                <rect x="14" y="42" width="110" height="54" rx="9" fill="#1e293b" stroke="#94a3b8"/><text x="69" y="66" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Clients</text><text x="69" y="83" fill="#94a3b8" font-size="9" text-anchor="middle">Enterprise Net</text>
                <line x1="124" y1="69" x2="162" y2="69" stroke="#38bdf8" stroke-width="2" marker-end="url(#hpcArr)"/>
                <rect x="166" y="34" width="136" height="70" rx="10" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.6"/>
                <text x="234" y="56" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Broker Nodes</text>
                <text x="234" y="73" fill="#bfdbfe" font-size="9" text-anchor="middle">Load balances requests</text>
                <text x="234" y="88" fill="#bfdbfe" font-size="9" text-anchor="middle">&amp; returns results</text>
                <line x1="302" y1="69" x2="340" y2="69" stroke="#38bdf8" stroke-width="2" marker-end="url(#hpcArr)"/>
                <rect x="344" y="24" width="146" height="90" rx="10" fill="#3b0764" stroke="#a78bfa" stroke-width="1.6"/>
                <text x="417" y="46" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Head Node</text>
                <text x="417" y="63" fill="#ddd6fe" font-size="9" text-anchor="middle">• Cluster Management</text>
                <text x="417" y="77" fill="#ddd6fe" font-size="9" text-anchor="middle">• Failover &amp; Access</text>
                <text x="417" y="91" fill="#fde68a" font-size="9" font-weight="700" text-anchor="middle">• Job Scheduler</text>
                <line x1="490" y1="69" x2="528" y2="69" stroke="#38bdf8" stroke-width="2" marker-end="url(#hpcArr)"/>
                <rect x="532" y="24" width="134" height="90" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/>
                <text x="599" y="48" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Compute Nodes</text>
                <text x="599" y="67" fill="#a7f3d0" font-size="9" text-anchor="middle">Execute tasks assigned</text>
                <text x="599" y="82" fill="#a7f3d0" font-size="9" text-anchor="middle">by Job Scheduler</text>
                <text x="599" y="98" fill="#6ee7b7" font-size="8.5" text-anchor="middle">(Private Network)</text>
              </svg>
              <div class="svg-caption">معمارية Microsoft HPC Pack بأدوار عقدها الثلاث (Lec 4 · Slide 45)</div>
            </div>
          `
        },
        {
          title: 'B. الخادم الوكيل (Proxy Server) و C. الكود المتنقل (Mobile Code: Pull vs. Push)',
          tocTitle: 'B. Proxy & C. Mobile Code',
          slides: 'Lec 4 · Slides 46–49 (+ Notes)',
          html: `
            <p><strong>B. الخادم الوكيل (<span class="en">Proxy Server</span> — سلايد 46–47):</strong></p>
            <ul>
              <li>يوفر <strong>كاشاً مشتركاً (<span class="en">Shared Cache</span>)</strong> لموارد الويب الحديثة ليكون أقرب للعملاء (إذا امتلأ الكاش يستبدل الكائن الجديد بقديم؛ وإذا وُجد الكائن محدثاً يرده فوراً وإلا يجلبه من المصدر).</li>
              <li><strong>الأهداف والأدوار:</strong> زيادة الإتاحة والأداء بتقليل الحمل على شبكة الـ <strong><span class="en">WAN</span></strong> وسيرفرات الويب، وكذلك <strong>الوصول لسيرفرات الويب البعيدة عبر جدار الحماية (<span class="en">Firewall</span>)</strong> وتطبيق سياسات السماح والمنع.</li>
            </ul>
            <p style="margin-top:0.75rem;"><strong>C. الكود المتنقل (<span class="en">Mobile Code / Code Migration</span> — سلايد 48–49):</strong></p>
            <ul>
              <li>يضغط المستخدم على رابط ← يُنزَّل الكود من سيرفر الويب ويعمل <strong>محلياً على متصفح المستخدم</strong> (أمثلة: <code>Cookies, Scripts, ActiveX, Java Applets</code>).</li>
<li><strong>أسباب هجرة الكود (<span class="en">Reasons of Code Migration</span> — ملاحظات سلايد 32):</strong><ol class="v-list"><li><span class="v-num">1</span><div><span class="en">Load Balancing</span></div></li><li><span class="v-num">2</span><div><span class="en">Computation Speed Up</span></div></li><li><span class="v-num">3</span><div><span class="en">Software Preference</span></div></li><li><span class="v-num">4</span><div><span class="en">Hardware Preference</span> (نقل العمل من نظام مزدحم إلى نظام خفيف).</div></li></ol></li>
              <li><strong>الميزة الذهبية:</strong> «<strong>نقل الكود إلى البيانات بدلاً من نقل البيانات إلى الكود</strong>» ← استجابة تفاعلية ممتازة لأنها لا تتأثر بتأخير أو تذبذب سرعة الشبكة!</li>
              <li><strong><span class="en">Pull Model</span> vs. <span class="en">Push Model</span> (مثال إشعارات التحديث <span class="en">Applet</span> — سلايد 49):</strong> في الطريقة التقليدية (<strong><span class="en">Pull Model</span></strong>) العميل هو من يطلب كل مرة؛ أما في الـ Applet (مثل منبّه تحديثات مضاد الفيروسات) فيتواصل تلقائياً مع السيرفر أو يرسل السيرفر الإشعارات تلقائياً (<strong><span class="en">Push Model</span></strong>).</li>
            </ul>
          `
        },
        {
          title: 'D. الوكلاء المتنقلون (Mobile Agents) و E. العميل النحيف (Thin Client / Compute Server)',
          tocTitle: 'D. Mobile Agents & E. Thin Client',
          slides: 'Lec 4 · Slides 50–52',
          html: `
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">D</span> الوكيل المتنقل (<span class="en">Mobile Agent</span> — سلايد 50–51)</div>
                <div class="prop-card-body">
                  <ul>
                    <li><strong>التعريف:</strong> يدمج بين <span class="en">DS</span> و <span class="en">AI</span> — هو برنامج قيد التشغيل يحمل <strong>الكود والبيانات معاً (<span class="en">Code + Data</span>)</strong> وينتقل من جهاز لآخر عبر الشبكة لإنجاز مهمة بالنيابة عن العميل ثم يعود بالنتيجة!</li>
                    <li><strong>الفكرة العبقرية:</strong> يحوّل الاستدعاء البعيد (<span class="en">Remote Invocation</span>) إلى <strong>استدعاء محلي (<span class="en">Local Invocation</span>)</strong> عند كل موقع يزوره (كالوصول لقواعد بياناته) ← يقلل تكلفة وزمن الاتصال بشكل هائل!</li>
<li><strong>الاستخدامات:</strong><ol class="v-list"><li><span class="v-num">1</span><div>تثبيت وصيانة البرمجيات في المؤسسة</div></li><li><span class="v-num">2</span><div>مقارنة أسعار المنتجات بزيارة مواقع البائعين</div></li><li><span class="v-num">3</span><div>مثال تاريخي في <span class="en">Xerox</span>: برنامج <strong><span class="en">Worm Program</span></strong> لاستغلال الأجهزة الخاملة في حسابات مكثفة.</div></li></ol></li>
                    <li><strong>القيد الأمني:</strong> يثير خطر أمن الموارد المحلية، لذا يجب تضمين هوية المستخدم بشكل آمن؛ وإذا رفض موقع منحه الصلاحية قد يفشل في إكمال عمله ← لذلك <strong>تطبيقاته محدودة (<span class="en">Limited Applicability</span>)</strong>.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">E</span> العميل النحيف (<span class="en">Thin Client / Compute Server</span> — سلايد 52)</div>
                <div class="prop-card-body">
                  <ul>
                    <li><strong><span class="en">Thin Client</span>:</strong> طبقة برمجية تعرض واجهة مستخدم رسومية (<span class="en">Windows-based UI</span>) على جهاز المستخدم المحلي، بينما تعمل البرامج الفعلية على <strong>سيرفر حوسبة بعيد (<span class="en">Compute Server</span>)</strong>.</li>
                    <li><strong><span class="en">Compute Server</span>:</strong> حاسوب قوي (قد يكون <span class="en">Multiprocessor</span> أو <span class="en">Cluster</span>) قادر على تشغيل عدد كبير من التطبيقات بالتوازي.</li>
                    <li><strong>العيب الرئيسي:</strong> في الأنشطة الرسومية عالية التفاعل (مثل <strong>معالجة الصور — <span class="en">Image Processing</span></strong>) يعاني المستخدم من <strong>التأخير (<span class="en">Delay</span>)</strong> بسبب الحاجة لنقل بيانات الصور والمتجهات (<span class="en">Image &amp; Vector Info</span>) عبر الشبكة باستمرار!</li>
                  </ul>
                </div>
              </div>
            </div>
          `
        }
      ]
    }
  ]
};
