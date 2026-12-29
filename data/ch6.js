/**
 * Chapter 6: Mutual Exclusion of Processes & Election Algorithms
 * Covers 100% of Lecture 8 (26 Slides total + Throughput formula + Figs 1, 2, 3-8, 3-12, Ring + Notes)
 */

export const CH6 = {
  id: 'ch6',
  code: 'Ch.6',
  shortTitle: 'الاستبعاد المتبادل والانتخاب',
  title: 'الاستبعاد المتبادل وخوارزميات الانتخاب (Mutual Exclusion & Elections)',
  lectures: 'Lecture 8',
  totalSlides: 26,
  lessons: [
    // ==================== LESSON 6-1 (Lecture 8: Slides 1–20) ====================
    {
      id: 'ch6-1',
      title: 'الاستبعاد المتبادل (Mutual Exclusion): المقاييس الـ 4 والمنهجيات الثلاث',
      slides: 'Lecture 8 · Slides 1–20',
      overview: 'تعريف Critical Section و Mutual Exclusion، نموذج النظام (3 حالات)، مقاييس الأداء الأربعة ومعادلة Synchronization Throughput، والمنهجيات الثلاث: Token-Based (Logical Ring)، Non-Token-Based، و Permission-Based (Centralized vs Distributed).',
      sections: [
        {
          title: 'مفهوم Mutual Exclusion، نموذج النظام (System Model)، ومقاييس الأداء الأربعة',
          tocTitle: 'نموذج النظام ومقاييس الأداء الـ 4',
          slides: 'Lec 8 · Slides 4–7 (+ Images S6, S7)',
          html: `
            <p>عندما تتشارك عدة عمليات بيانات مشتركة (تُسمى <strong>المنطقة الحرجة — <span class="en">Critical Section / CS</span></strong>)، يجب ضمان ألا تقرأها أو تعدّلها أكثر من عملية واحدة في نفس اللحظة منعاً لعدم الاتساق؛ هذه الآلية تُسمى <strong>الاستبعاد المتبادل (<span class="en">Mutual Exclusion</span>)</strong>، ولها 3 منهجيات: <code>Token-based</code>، <code>Non-token-based</code>، و <code>Permission-based</code>.</p>
<p><strong>نموذج النظام (<span class="en">System Model</span> — سلايد 5):</strong> يتكون من $N$ مواقع $S_1, S_2, \\dots, S_N$ يعمل على كل موقع $S_i$ عملية واحدة $p_i$. لكل موقع <strong>3 حالات</strong>:</p><ol class="v-list"><li><span class="v-num">1</span><div><strong><span class="en">Requesting the CS</span></strong> (محجوب <span class="en">Blocked</span> ولا يمكنه طلب مزيد من الطلبات)</div></li><li><span class="v-num">2</span><div><strong><span class="en">Executing the CS</span></strong></div></li><li><span class="v-num">3</span><div><strong><span class="en">Idle</span></strong> (ينفذ خارج الـ CS).</div></li></ol>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> تعقيد الرسائل (<span class="en">Message Complexity</span>)</div><div class="prop-card-body">عدد الرسائل المطلوبة لكل تنفيذ واحد للـ <code>CS</code> بواسطة موقع (مثل رسائل التحقق والتأكيد والتحديث في تطبيق بنكي).</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> تأخير التزامن (<span class="en">Synchronization Delay — SD</span>)</div><div class="prop-card-body">الفترة الزمنية الفاصلة بين <strong>خروج آخر موقع من الـ CS</strong> وحتى <strong>دخول الموقع التالي للـ CS</strong> (<code>Figure 1</code>).</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> زمن الاستجابة (<span class="en">Response Time</span>)</div><div class="prop-card-body"><ul class="b-list"><li>الفترة من لحظة <strong>إرسال رسائل الطلب</strong> وحتى <strong>انتهاء التنفيذ والخروج من الـ CS</strong> (<code>Figure 2</code>).</li><li>تشمل: زمن الانتظار + زمن تنفيذ الـ <code>CS</code>.</li><li><strong>مثال:</strong> انتظار ماكينة <code>ATM</code> من الضغط حتى خروج النقود.</li></ul></div></div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">4</span> إنتاجية التزامن (<span class="en">Synchronization Throughput</span>)</div>
                <div class="prop-card-body">
                  معدل تنفيذ النظام لطلبات الـ CS (صورة سلايد 7):
                  <div class="formula-box" style="margin:0.45rem 0 0;">$$\\text{System Throughput} = \\frac{1}{SD + E}$$ حيث $SD$ هو <span class="en">Synchronization Delay</span> و $E$ هو متوسط زمن تنفيذ المنطقة الحرجة (<span class="en">Average CS Execution Time</span>).</div>
                </div>
              </div>
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 660 150" width="660">
                <defs><marker id="meArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker></defs>
                <!-- Fig 1: SD -->
                <text x="165" y="20" fill="#93c5fd" font-size="11" font-weight="700" text-anchor="middle">Figure 1: Synchronization Delay (SD)</text>
                <line x1="20" y1="88" x2="310" y2="88" stroke="#64748b" stroke-width="1.8" marker-end="url(#meArr)"/>
                <line x1="88" y1="42" x2="88" y2="112" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
                <text x="88" y="36" fill="#fde68a" font-size="9" text-anchor="middle">Last exits CS</text>
                <line x1="230" y1="42" x2="230" y2="112" stroke="#34d399" stroke-width="1.8" stroke-dasharray="4 3"/>
                <text x="230" y="36" fill="#6ee7b7" font-size="9" text-anchor="middle">Next enters CS</text>
                <rect x="88" y="96" width="142" height="24" rx="5" fill="#1e3a8a" stroke="#60a5fa"/><text x="159" y="112" fill="#fff" font-size="10" font-weight="700" text-anchor="middle">Synchronization Delay (SD)</text>
                <!-- Fig 2: Response Time -->
                <text x="500" y="20" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">Figure 2: Response Time</text>
                <line x1="350" y1="88" x2="646" y2="88" stroke="#64748b" stroke-width="1.8" marker-end="url(#meArr)"/>
                <line x1="395" y1="42" x2="395" y2="132" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/><text x="395" y="36" fill="#7dd3fc" font-size="8.8" text-anchor="middle">Req Sent</text>
                <line x1="505" y1="42" x2="505" y2="104" stroke="#34d399" stroke-width="1.6" stroke-dasharray="4 3"/><text x="505" y="36" fill="#6ee7b7" font-size="8.8" text-anchor="middle">Enters CS</text>
                <line x1="615" y1="42" x2="615" y2="132" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="4 3"/><text x="615" y="36" fill="#fda4af" font-size="8.8" text-anchor="middle">Exits CS</text>
                <rect x="505" y="72" width="110" height="16" rx="4" fill="#064e3b" stroke="#34d399"/><text x="560" y="83" fill="#a7f3d0" font-size="8.5" font-weight="700" text-anchor="middle">CS Execution (E)</text>
                <rect x="395" y="108" width="220" height="24" rx="5" fill="#451a03" stroke="#f59e0b"/><text x="505" y="124" fill="#fef3c7" font-size="10" font-weight="700" text-anchor="middle">Total Response Time</text>
              </svg>
              <div class="svg-caption">الفرق البصري بين Synchronization Delay (Fig. 1) و Response Time (Fig. 2) — Lec 8 · Slides 6–7</div>
            </div>
          `
        },
        {
          title: '1. المنهجية المعتمدة على التوكن (Token-Based / Logical Ring) و 2. Non-Token-Based',
          tocTitle: 'Token-Based و Non-Token-Based',
          slides: 'Lec 8 · Slides 8–12',
          html: `
            <p><strong>1. المنهجية المعتمدة على التوكن (<span class="en">Token-Based Approaches</span> — سلايدات 8–11):</strong></p>
            <ul>
              <li>تُشارَك <strong>علامة فريدة واحدة (<span class="en">Unique Token</span>)</strong> بين المواقع؛ لا يدخل أي موقع للـ CS إلا إذا امتلك الـ Token ← يضمن الاستبعاد المتبادل ويمنع <strong>الجمود (<span class="en">Deadlock</span>)</strong> و<strong>التجويع (<span class="en">Starvation</span>)</strong>!</li>
              <li><strong>آلية الحلقة المنطقية (<span class="en">Logical Ring</span> — سلايد 9–10):</strong> تُرتَّب العمليات برمجياً في حلقة (حتى لو متصلة فعلياً بـ <code>Bus</code>)، كل عملية تعرف خليفتها (<span class="en">Successor</span>) وتمرّر التوكن حول الحلقة. إذا لم تحتج العملية الـ CS أو كانت العقدة ميتة (<span class="en">Dead</span>)، تُتخطى وتُمرر التوكن لخليفتها!</li>
              <li><strong>نموذج النظام في Token-Based (سلايد 11):</strong> تُضاف حالة رابعة وهي <strong><span class="en">Idle Token State</span></strong> (موقع يحمل التوكن وينفذ خارج الـ CS)، ويمكن للموقع تجميع طلباته المعلقة في طابور وخدمتها واحداً تلو الآخر.</li>
            </ul>
            <div class="pros-cons-grid">
              <div class="pros-box"><div class="box-title">✓ مميزات Token-Based</div><ul><li>العدالة (<span class="en">Fairness</span>)، بلا تجويع (<span class="en">No Starvation</span>)، ولا تعارض (<span class="en">No Conflict</span>).</li><li>التعافي من أعطال العقد طالما لم يُفقد التوكن!</li></ul></div>
              <div class="cons-box"><div class="box-title">✕ عيوب Token-Based</div><ul><li>إذا <strong>ضاع التوكن (<span class="en">Token Lost</span>)</strong> يجب إعادة توليده، ويصعب اكتشاف هل ضاع أم أن عقدة تستخدمه لوقت طويل!</li><li>تعطل العملية التي تحمل التوكن حالياً!</li></ul></div>
            </div>
            <div class="note-box"><strong>2. المنهجية غير المعتمدة على التوكن (<span class="en">Non-Token-Based Approaches</span> — سلايد 12):</strong> يتم تبادل <strong>جولتين متتاليتين أو أكثر (<span class="en">Two or more successive rounds</span>)</strong> من الرسائل بين المواقع لتحديد أي موقع سيدخل الـ CS تالياً.</div>
          `
        },
        {
          title: '3. المنهجية المعتمدة على الإذن (Permission-Based): المركزية (Centralized) مقابل الموزعة (Distributed)',
          tocTitle: 'Permission-Based (Centralized vs. Distributed)',
          slides: 'Lec 8 · Slides 13–20 (+ Images S15, S19)',
          html: `
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">A</span> الإذن المركزي (<span class="en">Centralized Permission</span> — سلايد 14–16)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>تحاكي النظام أحادي المعالج: تُنتخب عملية واحدة كـ <strong>منسّق (<span class="en">Coordinator</span>)</strong> للمورد المشترك.</li>
                    <li><strong>الردود المحتملة الـ 3:</strong> <code>Okay</code> · <code>Denied (ask again later)</code> · <code>None (caller waits)</code>.</li>
                  </ul>
                  <div style="margin-top:0.45rem;font-weight:700;color:#fff;">مثال <span class="en">Fig. 3-8</span> (سلايد 15 — العملية 3 هي المنسق):</div>
                  <ol class="v-list">
                    <li><span class="v-num">a</span><div>العملية 1 تطلب الإذن فتُمنح <code>OK</code>.</div></li>
                    <li><span class="v-num">b</span><div>العملية 2 تطلب الإذن فلا يرد المنسق ويضعها في الطابور.</div></li>
                    <li><span class="v-num">c</span><div>عندما تخرج العملية 1 تُبلغ المنسق فيرد فوراً على العملية 2 لتدخل!</div></li>
                  </ol>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">B</span> الإذن الموزع (<span class="en">Distributed Permission</span> — سلايد 17–20)</div>
                <div class="prop-card-body">
                  تستخدم <strong>ساعات <span class="en">Lamport</span> المنطقية</strong>: يرسل الطالب رسالة موثوقة لكل العمليات (بما فيها نفسه) تحمل <code>(Resource Name, Process #, Logical Time)</code> وينتظر رد <code>OK</code> من <strong>الجميع</strong>!
                  <strong>حالات الرد الثلاث عند المستقبل:</strong>
                  <ol style="margin:0.25rem 0;padding-right:1.1rem;">
                    <li>غير مهتم بالمورد ← يرد <code>OK</code> فوراً.</li>
                    <li>يستخدم المورد حالياً ← <strong>لا يرد</strong> ويضع الطلب في طابوره.</li>
                    <li>مهتم بالمورد لكن لم يدخله بعد ← يقارن الطابع الزمني (<span class="en">Timestamp</span>): <strong>الأقل يفوز (<span class="en">Lowest Wins</span>)</strong>! إن كان القادم أقدم (أصغر) يرد <code>OK</code>، وإلا يضعه في الطابور!</li>
                  </ol>
                </div>
              </div>
            </div>
            <div class="example-box">
              <strong>مثال الإذن الموزع (صورة سلايد 19):</strong> العملية <code>0</code> (طابع زمني <code>8</code>) والعملية <code>2</code> (طابع زمني <code>12</code>) تريدان نفس المورد؛ العملية <code>1</code> غير مهتمة فترد <code>OK</code> للاثنين. تقارن العملية <code>2</code> الطابعين ($8 < 12$) فترد <code>OK</code> للعملية <code>0</code> ← فتدخل <strong>العملية 0</strong> أولاً، وعندما تخرج ترسل <code>OK</code> للعملية <code>2</code> فتدخل!
            </div>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>المقارنة</th><th>المركزي (<span class="en">Centralized</span>)</th><th>الموزع (<span class="en">Distributed</span>)</th></tr></thead>
                <tbody>
                  <tr><td><strong>المميزات</strong></td><td>يضمن الاستبعاد المتبادل، عادل بلا تجويع، وسهل التنفيذ.</td><td><strong>لا يوجد اختناق مركزي (<span class="en">No Central Bottleneck</span>)</strong>.</td></tr>
                  <tr><td><strong>العيوب</strong></td><td><strong>نقطة فشل وحيدة (<span class="en">Single Point of Failure</span>)</strong> لو تعطل المنسق + <strong>اختناق أداء (<span class="en">Performance Bottleneck</span>)</strong> مع كثرة الطلبات (مثل 100 عملية معاً).</td><td><strong>$n$ نقاط فشل (<span class="en">n Points of Failure</span>)</strong>: فشل عقدة واحدة في الرد يُجمّد النظام كله (<span class="en">Locks up system</span>)!</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },

    // ==================== LESSON 6-2 (Lecture 8: Slides 21–26) ====================
    {
      id: 'ch6-2',
      title: 'خوارزميات الانتخاب للتزامن: Bully Algorithm (1982) و Ring Algorithm',
      slides: 'Lecture 8 · Slides 21–26',
      overview: 'كيف تنتخب مجموعة عمليات منسقاً جديداً عند تعطل المنسق القديم: خوارزمية المتنمر (Bully Algorithm) بالخطوات والمثال المرسوم Fig. 3-12، وخوارزمية الحلقة (Ring Election Algorithm) بالخطوات والمثال المرسوم.',
      sections: [
        {
          title: '1. خوارزمية المتنمر (Bully Election Algorithm — 1982)',
          tocTitle: 'Bully Algorithm (Fig. 3-12)',
          slides: 'Lec 8 · Slides 21–23 (+ Image S23)',
          html: `
            <p>تفترض خوارزميات الانتخاب أن لكل عملية رقماً مميزاً (<span class="en">Process Number</span>)، وتهدف لانتخاب العملية الحية صاحبة <strong>أعلى رقم</strong> كـ <strong>منسق (<span class="en">Coordinator</span>)</strong> جديد عند اكتشاف توقف المنسق الحالي.</p>
            <p><strong>خطوات خوارزمية <span class="en">Bully (1982)</span> (سلايد 22):</strong></p>
            <ol>
              <li>عندما تلاحظ العملية $P$ أن المنسق لا يستجيب، ترسل رسالة <strong><code>ELECTION</code></strong> إلى <strong>جميع العمليات ذات الأرقام الأعلى منها فقط</strong>.</li>
              <li>إذا لم يرد أحد ← تفوز $P$ وتصبح هي المنسق وتعلن فوزها للجميع.</li>
              <li>إذا ردت عملية أعلى $A$ برسالة <strong><code>OK</code></strong> (أنا حية وسأتولى الأمر!) ← تنتهي مهمة $P$ وتتوقف.</li>
              <li>تقوم $A$ بدورها بإجراء انتخاب للأعلى منها وهكذا حتى تستسلم كل العمليات وتبقى عملية حية واحدة صاحبة أعلى رقم، فترسل رسالة <strong><code>COORDINATOR</code></strong> للجميع!</li>
            </ol>
            <div class="example-box">
              <strong>تتبع المثال الرسمي (<span class="en">Fig. 3-12</span> — صورة سلايد 23، العمليات 0..7 والمنسق السابق 7 تعطل):</strong>
              <ol style="margin:0.3rem 0;">
                <li><strong>(a)</strong> العملية <code>4</code> تكتشف تعطل <code>7</code> وترسل <code>ELECTION</code> إلى <code>5, 6, 7</code>.</li>
                <li><strong>(b)</strong> ترد <code>5</code> و <code>6</code> برسالة <code>OK</code> إلى <code>4</code> (فتتوقف <code>4</code>!).</li>
                <li><strong>(c)</strong> الآن تجري <code>5</code> انتخاباً إلى <code>6, 7</code>، وتجري <code>6</code> انتخاباً إلى <code>7</code> (المتعطل).</li>
                <li><strong>(d)</strong> ترد <code>6</code> برسالة <code>OK</code> على <code>5</code> (فتتوقف <code>5</code>!).</li>
                <li><strong>(e)</strong> لا أحد أعلى من <code>6</code> يرد ← <strong>تفوز <code>6</code></strong> وترسل <code>COORDINATOR</code> إلى <code>0, 1, 2, 3, 4, 5</code>!</li>
              </ol>
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 640 120" width="640">
                <defs><marker id="bulArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker></defs>
                <rect x="10" y="18" width="140" height="84" rx="10" fill="#131b2e" stroke="#3b82f6" stroke-width="1.5"/>
                <text x="80" y="44" fill="#93c5fd" font-size="11" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">(a) P4 starts</text>
                <text x="80" y="64" fill="#e2e8f0" font-size="10.5" text-anchor="middle" font-family="Inter,sans-serif">ELECTION → 5, 6, 7(X)</text>
                <text x="80" y="84" fill="#94a3b8" font-size="9.5" text-anchor="middle" font-family="Inter,sans-serif">7 has crashed</text>
                <line x1="150" y1="60" x2="176" y2="60" stroke="#38bdf8" stroke-width="2" marker-end="url(#bulArr)"/>
                <rect x="180" y="18" width="135" height="84" rx="10" fill="#131b2e" stroke="#f59e0b" stroke-width="1.5"/>
                <text x="247" y="44" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">(b) P5, P6 reply</text>
                <text x="247" y="64" fill="#e2e8f0" font-size="10.5" text-anchor="middle" font-family="Inter,sans-serif">OK → P4 stops</text>
                <text x="247" y="84" fill="#94a3b8" font-size="9.5" text-anchor="middle" font-family="Inter,sans-serif">5 &amp; 6 take over</text>
                <line x1="315" y1="60" x2="341" y2="60" stroke="#38bdf8" stroke-width="2" marker-end="url(#bulArr)"/>
                <rect x="345" y="18" width="130" height="84" rx="10" fill="#131b2e" stroke="#a78bfa" stroke-width="1.5"/>
                <text x="410" y="44" fill="#ddd6fe" font-size="11" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">(c-d) P6 &gt; P5</text>
                <text x="410" y="64" fill="#e2e8f0" font-size="10.5" text-anchor="middle" font-family="Inter,sans-serif">P6 sends OK → P5</text>
                <text x="410" y="84" fill="#94a3b8" font-size="9.5" text-anchor="middle" font-family="Inter,sans-serif">P7 does not reply</text>
                <line x1="475" y1="60" x2="501" y2="60" stroke="#38bdf8" stroke-width="2" marker-end="url(#bulArr)"/>
                <rect x="505" y="18" width="125" height="84" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="1.8"/>
                <text x="567" y="44" fill="#6ee7b7" font-size="11" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">(e) P6 Wins!</text>
                <text x="567" y="64" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">COORDINATOR → All</text>
                <text x="567" y="84" fill="#a7f3d0" font-size="9.5" text-anchor="middle" font-family="Inter,sans-serif">New Coord = P6</text>
              </svg>
              <div class="svg-caption">ملخص مراحل خوارزمية Bully (Fig. 3-12 — سلايد 23)</div>
            </div>
          `
        },
        {
          title: '2. خوارزمية الحلقة (A Ring Election Algorithm)',
          tocTitle: 'Ring Election Algorithm',
          slides: 'Lec 8 · Slides 24–25 (+ Image S25)',
          html: `
            <p>نفترض أن العمليات مرتبة في <strong>حلقة منطقية (<span class="en">Ring</span>)</strong> حيث تعرف كل عقدة خليفتها (<span class="en">Successor</span>):</p>
            <ol>
              <li>عندما تلاحظ عملية أن المنسق متوقف، تبدأ الانتخاب بإرسال رسالة <strong><code>ELECTION</code></strong> تحتوي رقمها إلى خليفتها.</li>
              <li>إذا كان الخليفة متعطلاً، <strong>تتخطاه (<span class="en">Skips</span>)</strong> إلى العقدة التالية في الحلقة.</li>
              <li>في كل خطوة، تضيف كل عقدة حية <strong>رقمها الخاص إلى القائمة</strong> داخل الرسالة وتمررها للخليفة.</li>
              <li>عندما تكتمل الدورة الكاملة وتعود الرسالة للعملية التي بدأتها، يكون الجميع قد سجّلوا أرقامهم فيتفقون على انتخاب <strong>أعلى رقم في القائمة</strong> كمنسق جديد!</li>
              <li>ترسل العملية المبادِرة رسالة <strong><code>COORDINATOR</code></strong> حول الحلقة لإبلاغ الجميع بالمنسق الجديد.</li>
            </ol>
            <div class="example-box">
              <strong>تتبع المثال الرسمي (صورة سلايد 25 — حلقة من 5 عقد <code>1, 2, 3, 4, 5</code> وتعطّل <code>5</code>):</strong>
              <ol class="v-list">
                <li><span class="v-num">1</span><div>تبدأ العقدة <code>2</code> الانتخاب وترسل <code>ELECTION: 2</code> إلى <code>3</code>.</div></li>
                <li><span class="v-num">2</span><div>ترسل <code>3</code> الرسالة <code>ELECTION: 2,3</code> إلى <code>4</code>.</div></li>
                <li><span class="v-num">3</span><div>تتخطى <code>4</code> العقدة المتعطلة <code>5</code> وترسل <code>ELECTION: 2,3,4</code> إلى <code>1</code>.</div></li>
                <li><span class="v-num">4</span><div>ترسل <code>1</code> الرسالة <code>ELECTION: 2,3,4,1</code> عائدة إلى <code>2</code>.</div></li>
                <li><span class="v-num">5</span><div>تعود القائمة كاملة لـ <code>2</code> (أعلى رقم حي هو <strong>4</strong>)، فتدور رسالة <code>COORDINATOR</code> حول الحلقة لإعلام جميع العقد الحية!</div></li>
              </ol>
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 600 175" width="600">
                <defs><marker id="rngArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker></defs>
                <!-- Ring circle nodes: 1(top), 2(right-top), 3(right-bot), 4(bot), 5(left - crashed) -->
                <circle cx="195" cy="34" r="18" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.8"/><text x="195" y="38" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">1</text>
                <circle cx="290" cy="70" r="18" fill="#064e3b" stroke="#34d399" stroke-width="2"/><text x="290" y="74" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">2</text>
                <circle cx="255" cy="144" r="18" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.8"/><text x="255" y="148" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">3</text>
                <circle cx="135" cy="144" r="18" fill="#78350f" stroke="#f59e0b" stroke-width="2.2"/><text x="135" y="148" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">4 ★</text>
                <circle cx="100" cy="70" r="18" fill="#3f111d" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="4 3"/><text x="100" y="74" fill="#fda4af" font-size="11" font-weight="700" text-anchor="middle">5 ✕</text>
                <!-- Election arrows -->
                <line x1="284" y1="88" x2="265" y2="127" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#rngArr)"/>
                <line x1="236" y1="144" x2="155" y2="144" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#rngArr)"/>
                <path d="M126,128 Q128,70 176,38" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#rngArr)"/>
                <line x1="213" y1="40" x2="272" y2="62" stroke="#38bdf8" stroke-width="1.8" marker-end="url(#rngArr)"/>
                <!-- Labels box on right -->
                <rect x="355" y="22" width="230" height="132" rx="10" fill="#131b2e" stroke="#38bdf8" stroke-width="1.4"/>
                <text x="470" y="44" fill="#93c5fd" font-size="11" font-weight="700" text-anchor="middle">Ring Election Trace (5 Crashed)</text>
                <text x="370" y="68" fill="#e2e8f0" font-size="10">1) 2 → 3 : ELECTION [2]</text>
                <text x="370" y="88" fill="#e2e8f0" font-size="10">2) 3 → 4 : ELECTION [2, 3]</text>
                <text x="370" y="108" fill="#fde68a" font-size="10">3) 4 skips 5 → 1 : [2, 3, 4]</text>
                <text x="370" y="128" fill="#e2e8f0" font-size="10">4) 1 → 2 : [2, 3, 4, 1]</text>
                <text x="370" y="146" fill="#6ee7b7" font-size="10" font-weight="700">✓ Max = 4 → COORDINATOR!</text>
              </svg>
              <div class="svg-caption">مسار خوارزمية الحلقة (Ring Election Algorithm) وتخطي العقدة المتعطلة 5 (Lec 8 · Slide 25)</div>
            </div>
          `
        }
      ]
    }
  ]
};
