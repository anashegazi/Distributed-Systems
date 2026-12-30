/**
 * Chapter 4: Task Scheduler and Task Allocation
 * Covers 100% of Lecture 6 (36 Slides total + Cost Matrices + Min-Cutset Graph + Speaker Notes)
 */

export const CH4 = {
  id: 'ch4',
  code: 'Ch.4',
  shortTitle: 'جدولة وتعيين المهام',
  title: 'جدولة وتعيين المهام (Task Scheduler & Task Allocation)',
  lectures: 'Lecture 6',
  totalSlides: 36,
  lessons: [
    // ==================== LESSON 4-1 (Lecture 6: Slides 1–16) ====================
    {
      id: 'ch4-1',
      title: 'إدارة الموارد، دوال الهدف، والتصنيفات الـ 5 للمجدولات',
      slides: 'Lecture 6 · Slides 1–16',
      overview: 'مفهوم Resource Management و Task Scheduling وصياغة المسألة، دوال الهدف (Application-Specific vs System-Specific و Resource Utilization و Makespan)، والتصنيفات الخمسة للمجدولات (Static/Dynamic، Optimal/Suboptimal، Distributed/Centralized، Cooperative/Non-cooperative، Adaptive/Nonadaptive).',
      sections: [
        {
          title: 'إدارة الموارد، تعريف جدولة المهام، وصياغة المسألة',
          tocTitle: 'إدارة الموارد وصياغة المسألة',
          slides: 'Lec 6 · Slides 4–6 (+ Images S6)',
          html: `
            <div class="note-box" style="margin-top:0;display:flex;flex-direction:column;gap:0.55rem;">
              <div style="font-weight:700;color:#7dd3fc;">🎧 استمع للشرح الصوتي المبسط للدرس الأول (Ch.4 · Lesson 4-1 — باللهجة المصرية):</div>
              <audio controls preload="metadata" style="width:100%;height:38px;border-radius:8px;">
                <source src="./audio/ch4-1-explanation.mp3?v=2" type="audio/mpeg"/>
                متصفحك لا يدعم تشغيل الصوت.
              </audio>
            </div>
            <p><strong>المورد (<span class="en">Resource</span>):</strong> قد يكون كياناً <strong>منطقياً (<span class="en">Logical Entity</span>)</strong> مثل ملف مشترك، أو كياناً <strong>فيزيائياً (<span class="en">Physical Entity</span>)</strong> مثل معالج CPU (يُسمى <code>Node</code>).</p>
            <p><strong>جدولة المهام (<span class="en">Distributed Task Scheduling</span>):</strong> هي عملية تقرير <strong>أين</strong> تُنفذ العملية في النظام الموزع (بسلطة مركزية واحدة أو موزعة بين المعالجات) لتحسين 4 عوامل: <code>Resource Usage</code>، <code>Response Time</code>، <code>Network Congestion</code>، و <code>Scheduling Overhead</code>.</p>
            <div class="note-box">
              <strong>صياغة مسألة الجدولة والتعيين (<span class="en">Problem Statement</span> — سلايد 5):</strong>
              <ul>
                <li><strong><span class="en">Given</span>:</strong> مجموعة مهام بقيود أسبقية (<span class="en">Precedence Constraints</span>) ومتطلبات حساب واتصال + مجموعة معالجات متصلة بشبكة.</li>
                <li><strong><span class="en">Find</span>:</strong> تعيين المهام للمعالجات وترتيب تنفيذها بما <strong>يُقلل الزمن الكلي للتنفيذ (<span class="en">Minimizes Total Execution Time / Makespan</span>)</strong>.</li>
              </ul>
              <strong>هيكل المجدول (صورتا سلايد 6):</strong> <code>Consumers (Tasks)</code> ↔ <code>Scheduler (Task Queue + Scheduling Algorithm/Policies)</code> ↔ <code>Processor Queues → Processors (P1..Pm) / Resources</code>.
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 680 140" width="680">
                <defs><marker id="schArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker></defs>
                <text x="26" y="42" fill="#fde68a" font-size="11" font-weight="700">T1</text>
                <text x="26" y="74" fill="#fde68a" font-size="11" font-weight="700">T2</text>
                <text x="26" y="106" fill="#fde68a" font-size="11" font-weight="700">Tn</text>
                <line x1="48" y1="38" x2="90" y2="62" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#schArr)"/>
                <line x1="48" y1="70" x2="90" y2="70" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#schArr)"/>
                <line x1="48" y1="102" x2="90" y2="78" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#schArr)"/>
                <rect x="94" y="24" width="246" height="92" rx="10" fill="#0d1526" stroke="#3b82f6" stroke-width="1.6"/>
                <text x="217" y="42" fill="#93c5fd" font-size="11" font-weight="700" text-anchor="middle">Scheduler</text>
                <rect x="108" y="52" width="96" height="48" rx="7" fill="#1e293b" stroke="#64748b"/><text x="156" y="80" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Task Queue</text>
                <line x1="204" y1="76" x2="224" y2="76" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#schArr)"/>
                <rect x="228" y="52" width="100" height="48" rx="7" fill="#1e3a8a" stroke="#60a5fa"/><text x="278" y="73" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">Scheduling</text><text x="278" y="88" fill="#bfdbfe" font-size="10" text-anchor="middle">Algorithm</text>
                <line x1="340" y1="54" x2="404" y2="34" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#schArr)"/>
                <line x1="340" y1="70" x2="404" y2="70" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#schArr)"/>
                <line x1="340" y1="86" x2="404" y2="108" stroke="#38bdf8" stroke-width="1.6" marker-end="url(#schArr)"/>
                <rect x="408" y="20" width="110" height="26" rx="5" fill="#131b2e" stroke="#a78bfa"/><text x="463" y="37" fill="#ddd6fe" font-size="9.5" text-anchor="middle">Queue 1</text>
                <rect x="408" y="57" width="110" height="26" rx="5" fill="#131b2e" stroke="#a78bfa"/><text x="463" y="74" fill="#ddd6fe" font-size="9.5" text-anchor="middle">Queue 2</text>
                <rect x="408" y="94" width="110" height="26" rx="5" fill="#131b2e" stroke="#a78bfa"/><text x="463" y="111" fill="#ddd6fe" font-size="9.5" text-anchor="middle">Queue m</text>
                <line x1="518" y1="33" x2="564" y2="33" stroke="#34d399" stroke-width="1.6" marker-end="url(#schArr)"/>
                <line x1="518" y1="70" x2="564" y2="70" stroke="#34d399" stroke-width="1.6" marker-end="url(#schArr)"/>
                <line x1="518" y1="107" x2="564" y2="107" stroke="#34d399" stroke-width="1.6" marker-end="url(#schArr)"/>
                <circle cx="592" cy="33" r="17" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/><text x="592" y="37" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">P1</text>
                <circle cx="592" cy="70" r="17" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/><text x="592" y="74" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">P2</text>
                <circle cx="592" cy="107" r="17" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/><text x="592" y="111" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Pm</text>
              </svg>
              <div class="svg-caption">آلية عمل المجدول: من طابور المهام إلى طوابير المعالجات (Lec 6 · Slide 6)</div>
            </div>
          `
        },
        {
          title: 'التصنيف الثنائي لدوال الهدف (Application-Specific vs. System-Specific) ومفاهيم أساسية',
          tocTitle: 'دوال الهدف و Resource Utilization',
          slides: 'Lec 6 · Slides 7–9 (+ Speaker Notes)',
          html: `
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">1</span> <span class="en">Application-Specific</span></div>
                <div class="prop-card-body">
هدفها تحسين زمن إتمام التطبيق وتقليل تكلفته الكلية، وتعتمد قراراتها على <strong>5 معاملات</strong> (سلايد 8):<ol class="v-list"><li><span class="v-num">1</span><div><code>Application Performance</code></div></li><li><span class="v-num">2</span><div><code>Computational Requirements</code></div></li><li><span class="v-num">3</span><div><code>Task Inter-dependency</code></div></li><li><span class="v-num">4</span><div><code>Processing Load</code></div></li><li><span class="v-num">5</span><div><code>Availability of Resources</code>.</div></li></ol>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">2</span> <span class="en">System-Specific</span></div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>هدفها الأول لمزود الموارد هو <strong>استغلال الموارد (<span class="en">Resource Utilization</span>)</strong> وخاصة المعالجات والذاكرة.</li>
                    <li>مراعاة الموارد غير المتجانسة (<span class="en">Heterogeneous Resources</span>).</li>
                    <li>أهداف إضافية: موازنة الحمل (<code>Load Balancing</code>) وتحديد عدد المعالجات (ثابت أم غير محدود).</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="warn-box">
              <strong>تعريف <span class="en">Resource Utilization</span> وخطر <span class="en">Overutilization</span> (سلايد 9):</strong> <code>Resource Utilization</code> = نسبة الوقت التي يكون فيها المورد مشغولاً. لكن <strong>الاستغلال المفرط (<span class="en">Overutilization</span>)</strong> لمورد نادر يعني عدم توفره حين يحتاجه التطبيق ← مما <strong>يزيد زمن الانتظار (<span class="en">Waiting Time</span>)</strong> وبالتالي <strong>يزيد زمن الإتمام (<span class="en">Higher Completion Time</span>)</strong>!
            </div>
            <div class="note-box">
              <strong>مصطلحات مهمة من ملاحظات الدكتورة (سلايد 2):</strong>
              <ul class="b-list">
                <li><strong><span class="en">Makespan</span>:</strong> الزمن الكلي لإنهاء جميع المهام (هدفنا تقليله).</li>
                <li><strong><span class="en">Scheduling Type</span>:</strong> نوع الجدولة (فورية / دورية / ذات أولوية).</li>
                <li><strong><span class="en">Economic Cost</span>:</strong> التكلفة المالية خصوصاً في الحوسبة السحابية.</li>
                <li><strong><span class="en">Multiplicity of Resource</span>:</strong> عدد وتنوع الموارد المتاحة.</li>
              </ul>
            </div>
          `
        },
        {
          title: 'التصنيفات الخمسة لأنواع المجدولات (5 Types of Schedulers)',
          tocTitle: 'أنواع المجدولات الخمسة',
          slides: 'Lec 6 · Slides 10–16',
          html: `
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>#</th><th>التصنيف</th><th>النوع الأول</th><th>النوع الثاني</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>1</strong></td>
                    <td><strong><span class="en">Static</span> vs. <span class="en">Dynamic</span></strong> (سلايد 10–11)</td>
                    <td><strong><span class="en">Static</span>:</strong> جميع معلومات المهام والموارد معروفة مسبقاً عند <strong>وقت الترجمة (<span class="en">Compile Time</span>)</strong>؛ <strong>غير استباقي (<span class="en">Nonpreemptive</span>)</strong> (تبقى المهمة على نفس المعالج)؛ ميزته أن كل الـ Overhead يحدث في وقت الترجمة فتكون بيئة التنفيذ أكفأ!</td>
                    <td><strong><span class="en">Dynamic</span>:</strong> تُجدول المهام <strong>أثناء التشغيل (<span class="en">Runtime</span>)</strong> لحظة وصولها؛ ممتازة عندما يكون زمن التنفيذ أو عدد المهام/التكرارات أو أوقات الوصول عشوائية (تدعم <strong><span class="en">Nondeterminism</span></strong>).</td>
                  </tr>
                  <tr>
                    <td><strong>2</strong></td>
                    <td><strong><span class="en">Optimal</span> vs. <span class="en">Suboptimal</span></strong> (سلايد 12–13)</td>
                    <td><strong><span class="en">Optimal</span>:</strong> عند معرفة كل المتطلبات مسبقاً بناءً على دالة هدف (مثل <code>Makespan</code>). <strong>المشكلة:</strong> إيجاد الجدول الأمثل مسألة <strong><span class="en">NP-complete</span></strong> قد تكون مستحيلة حسابياً!</td>
                    <td><strong><span class="en">Suboptimal</span> (تقريبي):</strong> يبحث في فضاء الحلول بـ <strong><code>DFS</code> أو <code>BFS</code></strong> ويتوقف فور الوصول لحل «جيد/مقبول» بدل البحث الشامل.</td>
                  </tr>
                  <tr>
                    <td><strong>3</strong></td>
                    <td><strong><span class="en">Distributed</span> vs. <span class="en">Non-distributed</span></strong> (سلايد 14)</td>
                    <td><strong><span class="en">Distributed / Decentralized</span>:</strong> (تحت الجدولة الديناميكية) يتغلب على مشاكل المركزية ويدعم التوسع وموازنة الحمل واستغلال الموارد.</td>
                    <td><strong><span class="en">Non-distributed / Centralized</span>:</strong> سهل التنفيذ لكنه يعاني <strong>ضعف التوسع، نقطة فشل وحيدة، واختناق الأداء</strong>.</td>
                  </tr>
                  <tr>
                    <td><strong>4</strong></td>
                    <td><strong><span class="en">Cooperative</span> vs. <span class="en">Non-cooperative</span></strong> (سلايد 15)</td>
                    <td><strong><span class="en">Cooperative</span>:</strong> المعالجات تنسّق مع بعضها لتحقيق هدف واحد مشترك وتعظيم <strong>الـ <span class="en">Throughput</span></strong> للنظام.</td>
                    <td><strong><span class="en">Non-cooperative</span>:</strong> كل معالج يعمل باستقلالية تامة ويتخذ قراره دون الاهتمام ببقية النظام.</td>
                  </tr>
                  <tr>
                    <td><strong>5</strong></td>
                    <td><strong><span class="en">Adaptive</span> vs. <span class="en">Nonadaptive</span></strong> (سلايد 16)</td>
                    <td><strong><span class="en">Adaptive</span>:</strong> يعدّل سياسته ومعاملاته أثناء التشغيل استجابة لسلوك النظام (مثلاً لو سقطت عقدة يعيد توزيع مهمتها لعقدة أخرى!).</td>
                    <td><strong><span class="en">Nonadaptive</span>:</strong> لا يغيّر آليته الأساسية مهما تغيّر نشاط النظام.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },

    // ==================== LESSON 4-2 (Lecture 6: Slides 17–36) ====================
    {
      id: 'ch4-2',
      title: 'موازنة الحمل، الخصائص الـ 7 للمجدول الجيد، مثال Task Assignment و Min Cutset، وهجرة المهام',
      slides: 'Lecture 6 · Slides 17–36',
      overview: 'مجدولات Load Balancing (المركزية والموزعة و Random) و Bidding Nodes (Cloud Brokers)، الخصائص الـ 7 ومشكلة Processor Thrashing، مثال Task Assignment الرقمي الكامل (58 مقابل 38) ورسمة Minimum Cutset، و Task Migration بخطواتها الـ 4.',
      sections: [
        {
          title: 'مجدولات موازنة الحمل (Load Balancing) ومجدول المزايدة (Bidding Nodes)',
          tocTitle: 'Load Balancing و Bidding Nodes',
          slides: 'Lec 6 · Slides 17–23',
          html: `
            <p>اختلال الحمل (<span class="en">Load Imbalance</span>) يسبب ضعف استغلال الموارد وزيادة زمن التنفيذ وهبوط الـ Throughput، وتصعب موازنته في الأنظمة غير المتجانسة (اختلاف السرعة والذاكرة والاتصال).</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">1</span> <span class="en">Centralized Load Balancing</span> (سلايد 18–20)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>عقدة رئيسية واحدة (<span class="en">Master Node / Load Scheduler</span>) تجمع أحمال كل المعالجات وتنقل المهام من المزدحم للخامل.</li>
                    <li><strong>عيبه:</strong> عند اختلال الحمل الشديد تصبح العقدة المركزية <strong>اختناقاً (<span class="en">Bottleneck</span>)</strong> بعبء كبير يدهور الأداء.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">2</span> <span class="en">Distributed Load Balancing</span> (سلايد 20–22)</div>
                <div class="prop-card-body">
                  كل معالج يحتفظ بصورة محلية لأحمال النظام:
                  <ul>
                    <li><strong><span class="en">Cooperative</span>:</strong> يرسل كل معالج حمله لجيرانه دورياً (انتشار سريع لكن <strong>اتصالات كثيرة</strong>).</li>
                    <li><strong><span class="en">Non-cooperative (Random Scheduling)</span>:</strong> المعالج المزدحم يختار عشوائياً عقدة أخرى لنقل المهمة! <strong>متى يعمل جيداً؟</strong> عندما تكون أحمال جميع المعالجات مرتفعة نسبياً!</li>
                  </ul>
                  <em>ميزة Dynamic Load Balancing:</em> لا يحتاج معرفة مسبقة ويمتاز بتعظيم استغلال قوة المعالجة بدلاً من مجرد تقليل زمن تطبيق واحد.
                </div>
              </div>
            </div>
            <div class="note-box">
              <strong>مجدول عقد المزايدة (<span class="en">Bidding Nodes Scheduler</span> — سلايد 23):</strong>
              <ul class="b-list">
                <li>يعلن المجدول عن المهمة المنتظرة للعقد المستقلة المتنافسة.</li>
                <li>تقدم العقد <strong>عروضاً (<span class="en">Bids</span> — غالباً بالمال)</strong> لتنفيذ المهمة.</li>
                <li>يختار المجدول بحرية، ويحق لأي عقدة <strong>رفض العمل</strong> إذا خالف أهداف أدائها المحلية!</li>
                <li><strong>المثال:</strong> <strong><span class="en">Cloud Brokers</span></strong> في الحوسبة السحابية.</li>
              </ul>
            </div>
          `
        },
        {
          title: 'الخصائص الـ 7 المرغوبة في خوارزمية جدولة عالمية جيدة (ومشكلة Processor Thrashing)',
          tocTitle: 'الخصائص الـ 7 للمجدول الجيد',
          slides: 'Lec 6 · Slides 24–26',
          html: `
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> <span class="en">No A Priori Knowledge</span></div><div class="prop-card-body">لا يُحمّل المستخدم عبء إدخال متطلبات وخصائص العمليات مسبقاً.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> <span class="en">Dynamic in Nature</span></div><div class="prop-card-body">القرار حسب الحمل الحالي، مع مرونة <strong>هجرة العملية أكثر من مرة</strong> لتتكيف مع تغير الحمل.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> <span class="en">Quick Decision-Making</span></div><div class="prop-card-body">تفضيل الطرق الاستدلالية (<span class="en">Heuristic Methods</span>) السريعة شبه المثلى على البحث الشامل البطيء.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">4</span> <span class="en">Balanced Perf &amp; Overhead</span></div><div class="prop-card-body">موازنة الوصول لأداء شبه مثالي بأقل عبء لجمع معلومات حالة النظام (<span class="en">CPU Load</span>).</div></div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">5</span> <span class="en">Stability (Preventing Processor Thrashing)</span></div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>منع الهجرة الفاشلة المتكررة (<strong><span class="en">Processor Thrashing</span></strong>).</li>
                    <li><strong>مثال:</strong> تلاحظ $n_1$ و $n_2$ أن $n_3$ خاملة فتُرسلا لها مهاماً معاً دون علم بعضهما ← فتتكدس $n_3$ وتبدأ بنقل مهامها لغيرها!</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">6</span> <span class="en">Scalability</span></div><div class="prop-card-body"><ul class="b-list"><li>سؤال كل العقد معاً واختيار الأخف يفشل عند زيادة $N$.</li><li>السبب: طوفان الردود المتزامنة وطول وقت معالجتها.</li></ul></div></div>
              <div class="prop-card" style="grid-column:1 / -1;"><div class="prop-card-head"><span class="prop-num">7</span> <span class="en">Fault Tolerance</span></div><div class="prop-card-body"><ul class="b-list"><li>لا يتوقف المجدول عند سقوط عقدة أو انقسام الشبكة لمجموعات (<span class="en">Link Failures</span>).</li><li>القرارات اللامركزية أعلى تحملاً للأعطال من المركزية.</li></ul></div></div>
            </div>
          `
        },
        {
          title: 'منهج تعيين المهام (Task Assignment)، المثال الرقمي الكامل (58 مقابل 38)، و Minimum Cutset',
          tocTitle: 'مثال Task Assignment و Min Cutset',
          slides: 'Lec 6 · Slides 27–33 (+ Images S29, S33)',
          html: `
<p><strong>الافتراضات الخمسة (<span class="en">5 Assumptions</span> — سلايد 27):</strong></p><ol class="v-list"><li><span class="v-num">1</span><div>تقسيم العملية لمهام عند حدود طبيعية (مثل Methods) لتقليل نقل البيانات</div></li><li><span class="v-num">2</span><div>معرفة كمية حساب كل مهمة وسرعة كل CPU</div></li><li><span class="v-num">3</span><div>معرفة تكلفة تنفيذ كل مهمة على كل عقدة</div></li><li><span class="v-num">4</span><div>معرفة علاقات الأسبقية (<span class="en">Precedence</span>)</div></li><li><span class="v-num">5</span><div><strong>عدم إمكانية إعادة تعيين المهام</strong>.</div></li></ol>
<p><strong>الأهداف الأربعة المتعارضة (سلايد 28):</strong></p><ol class="v-list"><li><span class="v-num">1</span><div>تقليل التكلفة (يميل لوضع الكل على عقدة واحدة!)</div></li><li><span class="v-num">2</span><div>سرعة الإتمام</div></li><li><span class="v-num">3</span><div>درجة توازي عالية (تُقيَّد بعلاقات الأسبقية!)</div></li><li><span class="v-num">4</span><div>استغلال كفء للموارد (يميل لتوزيع المهام بالتساوي).</div></li></ol>

            <div class="example-box">
              <strong>المثال الرقمي الكامل (سلايد 29–30 — الجدولان من صورة سلايد 29):</strong> لدينا عقدتان $\\{n_1, n_2\\}$ و 6 مهام $\\{t_1..t_6\\}$، مع معامِلَي: تكلفة التنفيذ $x_{ab}$ وتكلفة الاتصال $c_{ij}$. لاحظ أن $t_6$ لا تعمل على $n_1$ ($\\infty$) و $t_2$ لا تعمل على $n_2$ ($\\infty$) لعدم توفر الموارد!
              <div class="prop-grid" style="margin-top:0.65rem;">
                <div class="tbl-wrap" style="margin:0;">
                  <table class="doc-tbl" dir="ltr">
                    <thead><tr><th>$c_{ij}$</th><th>$t_1$</th><th>$t_2$</th><th>$t_3$</th><th>$t_4$</th><th>$t_5$</th><th>$t_6$</th></tr></thead>
                    <tbody>
                      <tr><td><strong>$t_1$</strong></td><td>0</td><td>6</td><td>4</td><td>0</td><td>0</td><td>12</td></tr>
                      <tr><td><strong>$t_2$</strong></td><td>6</td><td>0</td><td>8</td><td>12</td><td>3</td><td>0</td></tr>
                      <tr><td><strong>$t_3$</strong></td><td>4</td><td>8</td><td>0</td><td>0</td><td>11</td><td>0</td></tr>
                      <tr><td><strong>$t_4$</strong></td><td>0</td><td>12</td><td>0</td><td>0</td><td>5</td><td>0</td></tr>
                      <tr><td><strong>$t_5$</strong></td><td>0</td><td>3</td><td>11</td><td>5</td><td>0</td><td>0</td></tr>
                      <tr><td><strong>$t_6$</strong></td><td>12</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
                    </tbody>
                  </table>
                </div>
                <div class="tbl-wrap" style="margin:0;">
                  <table class="doc-tbl" dir="ltr">
                    <thead><tr><th>$x_{ab}$</th><th>$n_1$</th><th>$n_2$</th></tr></thead>
                    <tbody>
                      <tr><td><strong>$t_1$</strong></td><td>5</td><td>10</td></tr>
                      <tr><td><strong>$t_2$</strong></td><td>2</td><td>$\\infty$</td></tr>
                      <tr><td><strong>$t_3$</strong></td><td>4</td><td>4</td></tr>
                      <tr><td><strong>$t_4$</strong></td><td>6</td><td>3</td></tr>
                      <tr><td><strong>$t_5$</strong></td><td>5</td><td>2</td></tr>
                      <tr><td><strong>$t_6$</strong></td><td>$\\infty$</td><td>4</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <ul style="margin-top:0.75rem;">
                <li><strong>التعيين 1 ($t_1,t_2,t_3 \\to n_1$ و $t_4,t_5,t_6 \\to n_2$):</strong><br/>
                  تكلفة التنفيذ $x = x_{11}+x_{21}+x_{31}+x_{42}+x_{52}+x_{62} = 5+2+4+3+2+4 = \\mathbf{20}$.<br/>
                  تكلفة الاتصال بين المجموعتين $c = c_{16}(12) + c_{24}(12) + c_{25}(3) + c_{35}(11) = \\mathbf{38}$. ← <strong>الإجمالي = $20 + 38 = \\mathbf{58}$</strong>!</li>
                <li><strong>التعيين 2 — الأمثل ($t_1,t_2,t_3,t_4,t_5 \\to n_1$ و $t_6 \\to n_2$):</strong><br/>
                  تكلفة التنفيذ $x = x_{11}+x_{21}+x_{31}+x_{41}+x_{51}+x_{62} = 5+2+4+6+5+4 = \\mathbf{26}$.<br/>
                  تكلفة الاتصال $c = c_{16} = \\mathbf{12}$ (الباقي $0$). ← <strong>الإجمالي = $26 + 12 = \\mathbf{38}$</strong>!</li>
              </ul>
            </div>

            <div class="note-box">
              <strong>إيجاد التعيين الأمثل بالرسم البياني (<span class="en">Static Assignment Graph &amp; Minimum Cutset</span> — سلايد 31–33):</strong>
              <ul>
                <li><strong>قاعدة بناء الرسم (انتبه للعكس!):</strong> وزن الضلع بين مهمتين $= c_{ij}$ (تكلفة الاتصال). أما وزن الضلع الواصل بين مهمة $t_k$ والعقدة <strong>$n_1$</strong> فيساوي <strong>تكلفة تنفيذها على $n_2$ ($x_{k2}$)</strong>، والضلع الواصل لـ <strong>$n_2$</strong> يساوي <strong>تكلفة تنفيذها على $n_1$ ($x_{k1}$)</strong>!</li>
                <li><strong>لماذا العكس؟</strong> حتى عندما نقطع الرسم بـ <strong><span class="en">Cutset</span></strong> يفصل المهام المنسوبة لـ $n_1$ عن المهام المنسوبة لـ $n_2$، يكون مجموع أوزان الأضلاع المقطوعة بالضبط $= \\text{Execution Cost} + \\text{Communication Cost}$!</li>
                <li><strong>القطع الأصغر (<span class="en">Minimum Cutset</span> — صورة سلايد 33):</strong> يفصل $\\{n_1, t_1..t_5\\}$ عن $\\{t_6, n_2\\}$ بقطع الأضلاع: $(n_1,t_6)=4$, $(t_2,n_2)=2$, $(t_1,t_6)=12$, $(t_1,n_2)=5$, $(t_3,n_2)=4$, $(t_4,n_2)=6$, $(t_5,n_2)=5$ ← <strong>المجموع $= 4+2+12+5+4+6+5 = \\mathbf{38}$</strong>!</li>
<li><strong>مقياسا تقييم المجدولات (سلايد 32):</strong><ol class="v-list"><li><span class="v-num">1</span><div>أداء الجدول الناتج (<code>Schedule Length</code>)</div></li><li><span class="v-num">2</span><div>كفاءة المجدول نفسه (الوقت الذي يستغرقه لتوليد الجدول).</div></li></ol></li>
              </ul>
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 680 230" width="680">
                <rect x="14" y="14" width="400" height="202" rx="12" fill="rgba(59,130,246,0.06)" stroke="#3b82f6" stroke-width="1.2"/>
                <text x="115" y="34" fill="#93c5fd" font-size="10.5" font-weight="700" text-anchor="middle">Assigned to Node n1 ({t1..t5})</text>
                <rect x="444" y="14" width="222" height="202" rx="12" fill="rgba(16,185,129,0.06)" stroke="#10b981" stroke-width="1.2"/>
                <text x="555" y="34" fill="#6ee7b7" font-size="10.5" font-weight="700" text-anchor="middle">Assigned to Node n2 ({t6})</text>
                <path d="M74,115 Q260,18 498,74" fill="none" stroke="#fb7185" stroke-width="1.8"/><text x="428" y="42" fill="#fda4af" font-size="10" font-weight="700">4</text>
                <line x1="330" y1="68" x2="498" y2="74" stroke="#fb7185" stroke-width="2"/><text x="428" y="65" fill="#fda4af" font-size="10" font-weight="700">12</text>
                <line x1="330" y1="68" x2="606" y2="122" stroke="#fb7185" stroke-width="1.6"/><text x="428" y="92" fill="#fda4af" font-size="10" font-weight="700">5</text>
                <path d="M210,74 Q390,94 606,122" fill="none" stroke="#fb7185" stroke-width="1.5"/><text x="428" y="112" fill="#fda4af" font-size="10" font-weight="700">2</text>
                <line x1="330" y1="118" x2="606" y2="122" stroke="#fb7185" stroke-width="1.6"/><text x="428" y="131" fill="#fda4af" font-size="10" font-weight="700">4</text>
                <line x1="330" y1="158" x2="606" y2="122" stroke="#fb7185" stroke-width="1.6"/><text x="428" y="156" fill="#fda4af" font-size="10" font-weight="700">6</text>
                <line x1="330" y1="194" x2="606" y2="122" stroke="#fb7185" stroke-width="1.6"/><text x="428" y="182" fill="#fda4af" font-size="10" font-weight="700">5</text>
                <line x1="428" y1="12" x2="428" y2="218" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6 4"/>
                <rect x="352" y="200" width="152" height="22" rx="5" fill="#451a03" stroke="#f59e0b"/><text x="428" y="215" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Min Cutset = 38</text>
                <circle cx="74" cy="122" r="22" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/><text x="74" y="126" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">n1</text>
                <circle cx="210" cy="74" r="16" fill="#1e293b" stroke="#60a5fa" stroke-width="1.6"/><text x="210" y="78" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">t2</text>
                <circle cx="330" cy="68" r="16" fill="#1e293b" stroke="#60a5fa" stroke-width="1.6"/><text x="330" y="72" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">t1</text>
                <circle cx="330" cy="118" r="16" fill="#1e293b" stroke="#60a5fa" stroke-width="1.6"/><text x="330" y="122" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">t3</text>
                <circle cx="330" cy="158" r="16" fill="#1e293b" stroke="#60a5fa" stroke-width="1.6"/><text x="330" y="162" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">t4</text>
                <circle cx="330" cy="194" r="16" fill="#1e293b" stroke="#60a5fa" stroke-width="1.6"/><text x="330" y="198" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">t5</text>
                <circle cx="498" cy="74" r="16" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/><text x="498" y="78" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">t6</text>
                <circle cx="606" cy="122" r="22" fill="#047857" stroke="#6ee7b7" stroke-width="2"/><text x="606" y="126" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">n2</text>
                <line x1="514" y1="80" x2="585" y2="115" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 2"/><text x="556" y="92" fill="#94a3b8" font-size="10">∞</text>
              </svg>
              <div class="svg-caption">رسمة القطع الأصغر (Minimum Cutset = 4 + 12 + 5 + 2 + 4 + 6 + 5 = 38 — Lec 6 · Slide 33)</div>
            </div>
          `
        },
        {
          title: 'هجرة المهام (Task Migration) مقابل وضع المهام (Task Placement) والخطوات الـ 4',
          tocTitle: 'Task Migration وخطواتها الـ 4',
          slides: 'Lec 6 · Slides 34–35',
          html: `
            <ul>
              <li><strong><span class="en">Task Migration</span>:</strong> نقل مهمة <strong>قيد التنفيذ</strong> من معالج مصدر (<span class="en">Source</span>) إلى معالج وجهة (<span class="en">Destination</span>).</li>
              <li><strong><span class="en">Task Placement</span>:</strong> اختيار مضيف لمهمة <strong>جديدة</strong> وإنشاؤها عليه.</li>
            </ul>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">4</span> <span class="en">Why Task Migration?</span></div>
                <div class="prop-card-body">
                  <ol style="margin:0.2rem 0;padding-right:1.1rem;">
                    <li><strong><span class="en">Load Balancing</span>:</strong> توزيع الحمل بالتساوي لتحسين الأداء العام.</li>
                    <li><strong><span class="en">Reduction in Communication Overhead</span>:</strong> تجميع المهام كثيفة التواصل معاً على نفس الجهاز.</li>
                    <li><strong><span class="en">Resource Access</span>:</strong> الوصول لجهاز خاص أو ذاكرة فيزيائية كبيرة غير متاحة عبر الشبكة.</li>
                    <li><strong><span class="en">Fault-Tolerance</span>:</strong> تمكين العمليات الطويلة من النجاة عند إيقاف مخطط أو تعطل مضيفها.</li>
                  </ol>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">3+4</span> قضايا الهجرة الـ 3 وخطواتها الـ 4 بالترتيب</div>
                <div class="prop-card-body">
                  <strong>القضايا الـ 3:</strong>
                  <ul class="b-list" style="margin-bottom:0.45rem !important;">
                    <li><code>State Transfer</code> (نقل الحالة)</li>
                    <li><code>Location Transparency</code> (شفافية الموقع)</li>
                    <li><code>Structure of Migration Mechanism</code> (بنية آلية الهجرة)</li>
                  </ul>
                  <strong>الخطوات الـ 4 (سلايد 35):</strong>
                  <ol class="v-list">
                    <li><span class="v-num">1</span><div>تجميد/إيقاف المهمة على المصدر (<code>Suspending / Freezing</code>).</div></li>
                    <li><span class="v-num">2</span><div>استخراج ونقل حالة المهمة للوجهة (<code>Extracting &amp; Transmitting State</code>).</div></li>
                    <li><span class="v-num">3</span><div>إعادة بناء الحالة على الوجهة (<code>Reconstructing State</code>).</div></li>
                    <li><span class="v-num">4</span><div>حذف المهمة من المصدر واستئناف تنفيذها على الوجهة (<code>Deleting &amp; Resuming</code>).</div></li>
                  </ol>
                </div>
              </div>
            </div>
          `
        }
      ]
    }
  ]
};
