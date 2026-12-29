/**
 * Chapter 5: Synchronization in Distributed Systems
 * Covers 100% of Lecture 7 (28 Slides total + Lamport Examples + Cristian + Berkeley + NTP + Speaker Notes)
 */

export const CH5 = {
  id: 'ch5',
  code: 'Ch.5',
  shortTitle: 'التزامن والساعات',
  title: 'التزامن في الأنظمة الموزعة (Synchronization in Distributed Systems)',
  lectures: 'Lecture 7',
  totalSlides: 28,
  lessons: [
    // ==================== LESSON 5-1 (Lecture 7: Slides 1–13) ====================
    {
      id: 'ch5-1',
      title: 'الساعات المنطقية، Clock Skew، وعلاقة وخوارزمية Lamport بالتفصيل',
      slides: 'Lecture 7 · Slides 1–13',
      overview: 'لماذا نحتاج التزامن ومثال output.o، تركيب مؤقت الحاسوب (Quartz Crystal) و Clock Tick و Clock Skew، علاقة Happens-Before (<) لـ Lamport، كلا المثالين الرقميين لخوارزمية Lamport، وتطبيقها في طبقة الـ Middleware.',
      sections: [
        {
          title: 'لماذا نحتاج التزامن؟ وميكانيكية ساعة الحاسوب (Timer) و Clock Skew',
          tocTitle: 'Timer و Clock Tick و Clock Skew',
          slides: 'Lec 7 · Slides 4–7',
          html: `
            <p>الوصول للملفات، جدولة العمليات، وتشغيل خوارزميات على أجهزة مختلفة كلها تتطلب ضبط وتزامن الوقت! <strong>مثال المشكلة (سلايد 5):</strong> ملف <code>output.o</code> أُنشئ عند العميل A في اللحظة <code>2144</code> وأُرسل للعميل B فوصله عند اللحظة <code>2143</code> (قبل أن يُنشأ!) بسبب اختلاف ساعتي الجهازين.</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">HW</span> كيف يعمل مؤقت الحاسوب (<span class="en">Timer</span> — سلايد 6)</div>
                <div class="prop-card-body">
                  مبني من <strong>بلورة كوارتز (<span class="en">Quartz Crystal</span>)</strong> تتذبذب بتردد محدد، متصلة بـ <strong>عدّاد (<span class="en">Counter</span>)</strong> و<strong>سجل حفظ (<span class="en">Holding Register</span>)</strong>:
                  <ol style="margin:0.25rem 0;padding-right:1.1rem;">
                    <li>كل ذبذبة تنقص العداد بمقدار 1.</li>
                    <li>عندما يصل العداد لصفر يحدث <strong>مقاطعة (<span class="en">Interrupt</span>)</strong> تعيد تحميل القيمة من الـ Holding Register إلى العداد (مثلاً 60 مرة/ثانية).</li>
                    <li>كل نداء مقاطعة يُسمى <strong>نبضة ساعة (<span class="en">Clock Tick</span>)</strong>.</li>
                  </ol>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">SW</span> الساعة البرمجية و <span class="en">Clock Skew</span> (سلايد 7)</div>
                <div class="prop-card-body">
                  عند إقلاع الجهاز يُدخل المستخدم الوقت الابتدائي ويُحفظ في الذاكرة؛ ومع كل <code>Clock Tick</code> يضيف إجراء المقاطعة 1 للوقت المحفوظ (هذه هي <strong><span class="en">Software Clock</span></strong>). وبسبب اختلاف ترددات الكوارتز والحرارة وجودة العتاد بين الأجهزة، تبتعد الساعات تدريجياً عن بعضها ويُسمى الفرق بينها <strong>انحراف الساعة (<span class="en">Clock Skew</span>)</strong>!
                </div>
              </div>
            </div>
          `
        },
        {
          title: 'ترتيب الأحداث: علاقة Happens-Before (<) وخوارزمية Lamport (بالمثالين + Middleware)',
          tocTitle: 'علاقة وخوارزمية Lamport',
          slides: 'Lec 7 · Slides 8–13 (+ Images S11–S13)',
          html: `
            <p>عرّف <strong><span class="en">Lamport (1978 — modified 1990)</span></strong> علاقة <strong>«يحدث قبل» (<span class="en">Happens-Before: &lt;</span>)</strong> بـ 3 قواعد:</p>
            <ol>
              <li>إذا كان الحدثان $a, b$ في <strong>نفس العملية</strong> وحدث $a$ قبل $b$ ← إذن <strong>$a < b$</strong>.</li>
              <li>إذا كان $a$ لحظة <strong>إرسال رسالة</strong> من عملية و $b$ لحظة <strong>استقبالها</strong> في عملية أخرى ← إذن <strong>$a < b$</strong> (لا يمكن استقبال رسالة قبل إرسالها!).</li>
              <li>إذا كان $a$ و $b$ على جهازين مختلفين لا يتواصلان معاً ← فترتيبهما <strong>غير معروف (<span class="en">Not Known / Concurrent</span>)</strong>.</li>
            </ol>

            <div class="formula-box">
              <div style="font-weight:700;color:#ddd6fe;margin-bottom:0.35rem;">حل خوارزمية <span class="en">Lamport</span> وتنفيذها في طبقة <span class="en">Middleware</span> (سلايد 10 و 13):</div>
              <p style="font-size:0.88rem;color:#cbd5e1;margin-bottom:0.45rem;">بين كل حدثين على جهازين مختلفين يجب أن تدق الساعة مرة واحدة على الأقل (زيادة الوقت الخاطئ ليصبح <strong>على الأقل $+1$</strong> عن الحدث السابق). وتُنفّذ التعديلات في طبقة <strong><span class="en">Middleware Layer</span></strong>:</p>
              <ul>
                <li><strong>عند إرسال رسالة $m$ من العملية $i$:</strong> تزيد ساعتها <code>C_i = C_i + 1</code> وتختم الرسالة بـ <code>ts(m) = C_i</code> ثم ترسلها عبر طبقة الشبكة.</li>
                <li><strong>عند استقبال الرسالة $m$ في العملية $j$:</strong> تضبط ساعتها بالمعادلة: $$C_j = \\max\\{C_j,\\; ts(m)\\} + 1$$ ثم تسلمها للتطبيق!</li>
              </ul>
            </div>

            <div class="example-box">
              <strong>المثال الرقمي 1 من السلايد (صورة سلايد 11 — معدلات $P_1:+6,\\; P_2:+8,\\; P_3:+10$):</strong>
              <ul>
                <li>رسالة $m_1$: أُرسلت من $P_1$ عند <code>6</code> ووصلت $P_2$ عند <code>16</code> ($16 > 6$ ✓ سليم).</li>
                <li>رسالة $m_2$: أُرسلت من $P_2$ عند <code>24</code> ووصلت $P_3$ عند <code>40</code> ($40 > 24$ ✓ سليم).</li>
                <li>رسالة $m_3$: أُرسلت من $P_3$ عند <code>60</code> ووصلت $P_2$ عند <code>56</code> ($56 < 60$ ✕ خطأ!) ← <strong>تضبط $P_2$ ساعتها فوراً إلى $60 + 1 = \\mathbf{61}$</strong> (ثم تكمل بزيادة $+8$: <code>69, 77, 85</code>).</li>
                <li>رسالة $m_4$: أُرسلت من $P_2$ عند <code>69</code> ووصلت $P_1$ عند <code>54</code> ($54 < 69$ ✕ خطأ!) ← <strong>تضبط $P_1$ ساعتها إلى $69 + 1 = \\mathbf{70}$</strong> (ثم تكمل بزيادة $+6$: <code>76</code>)!</li>
              </ul>
              <strong>المثال الرقمي 2 من السلايد (صورة سلايد 12 — معدلات $P_1:+4,\\; P_2:+5,\\; P_3:+3$):</strong>
              <ul>
                <li>رسالة من $P_1(0) \\to P_2(5)$ ✓ سليم.</li>
                <li>رسالة من $P_2(10) \\to P_3(9)$ ✕ خطأ! ← <strong>تضبط $P_3$ ساعتها إلى $10 + 1 = \\mathbf{11}$</strong> (فتصبح القيم التالية في $P_3$: <code>14, 17, 20, 23, 26</code>).</li>
                <li>رسالة من $P_3(17) \\to P_2(30)$ ✓ سليم.</li>
                <li>رسالة من $P_2(35) \\to P_1(32)$ ✕ خطأ! ← <strong>تضبط $P_1$ ساعتها إلى $35 + 1 = \\mathbf{36}$</strong>!</li>
              </ul>
            </div>
          `
        }
      ]
    },

    // ==================== LESSON 5-2 (Lecture 7: Slides 14–28) ====================
    {
      id: 'ch5-2',
      title: 'تزامن الساعات الفيزيائية: Atomic/UTC، Cristian، Berkeley، اللامركزي، و NTP',
      slides: 'Lecture 7 · Slides 14–28',
      overview: 'تاريخ قياس الزمن (Solar → Atomic Cesium-133 → TAI → UTC + Leap Seconds)، دقة ساعات الكمبيوتر (0.86s/day)، خوارزمية Cristian (مع UTC)، خوارزمية Berkeley (بلا UTC بالمثال الرقمي)، التوسط اللامركزي، وبروتوكول NTP وتصميم Strata.',
      sections: [
        {
          title: 'الساعات الفيزيائية، الساعات الذرية (Cesium-133)، TAI، UTC، ودقة الكمبيوتر',
          tocTitle: 'Atomic Clocks, TAI, UTC ودقة الساعات',
          slides: 'Lec 7 · Slides 15–18 (+ Speaker Notes)',
          html: `
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">17th c</span> الزمن الشمسي (<span class="en">Solar Time</span>)</div>
                <div class="prop-card-body">اليوم الشمسي (<span class="en">Solar Day</span>) = دورة الأرض بالنسبة للشمس؛ الثانية الشمسية $= \\text{Solar Day} / (3600 \\times 24)$. في <strong>1940</strong> اكتشفوا أن دوران الأرض يتباطأ ← فاستخدموا <strong>متوسط الثانية الشمسية (<span class="en">Mean Solar Second</span>)</strong> عبر أيام كثيرة.</div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">1948</span> الساعات الذرية و <span class="en">TAI</span> و <span class="en">UTC</span></div>
                <div class="prop-card-body">تعتمد على انتقالات ذرة <strong><span class="en">Cesium-133</span></strong> (دقيقة جداً). يُحسب <strong><span class="en">TAI</span></strong> كمتوسط حوالي <strong>50 ساعة ذرية</strong> حول العالم. للبقاء متوافقين مع الشمس نتخطى ثانية كبيسة (<strong><span class="en">Leap Second</span></strong> — أكثر من <strong>30 مرة منذ 1958</strong>) لننتج <strong><span class="en">UTC</span></strong> الذي يُبث عبر موجات الراديو القصيرة والأقمار الصناعية (GPS) بدقة <strong>$\\pm 0.5\\text{ ms}$</strong>!</div>
              </div>
            </div>
            <div class="warn-box">
              <strong>دقة شرائح التوقيت الحديثة (سلايد 18 + ملاحظات الدكتورة):</strong> نسبة الخطأ النسبي $= 1 / 100{,}000$. وبما أن اليوم $= 24 \\times 60 \\times 60 = 86{,}400$ ثانية، فإن الخطأ اليومي $= 86{,}400 / 100{,}000 \\approx \\mathbf{0.86\\text{ seconds/day}}$! للحفاظ على التزامن لدينا حلان: <strong>(Sol 1)</strong> استخدام مصدر <code>UTC</code> (سيرفر وقت)، أو <strong>(Sol 2)</strong> حلول بدون <code>UTC</code>.
            </div>
          `
        },
        {
          title: 'Sol 1: خوارزمية Cristian (1989) و Sol 2: خوارزمية Berkeley UNIX والتوسط اللامركزي',
          tocTitle: 'Cristian, Berkeley و Decentralized',
          slides: 'Lec 7 · Slides 19–24 (+ Images S20, S21, S23)',
          html: `
            <div class="prop-card" style="margin-bottom:0.85rem;">
              <div class="prop-card-head"><span class="prop-num">Sol 1</span> خوارزمية <span class="en">Cristian (1989)</span> — سيرفر وقت سلبي (<span class="en">Passive Time Server</span>) لديه <span class="en">UTC</span></div>
              <div class="prop-card-body">
                <ul>
                  <li>يطلب العميل الوقت عند $T_0$ ← يعالجه السيرفر في زمن <code>I</code> (<span class="en">Interrupt Handling Time</span>) ويرد بالوقت $C_{\\text{UTC}}$ ← يستلمه العميل عند $T_1$ (يُقاس $T_0$ و $T_1$ بنفس ساعة العميل، حيث $\\text{RTT} = T_1 - T_0$).</li>
                  <li><strong>معادلة زمن الانتشار (<span class="en">Propagation Time</span> — صورة سلايد 21):</strong> $$\\text{Propagation Time} = \\frac{T_1 - T_0 - I}{2}$$ (وتتحسن بالقياس المتكرر وأخذ المتوسط؛ فيضبط العميل ساعته على $C_{\\text{UTC}} + \\frac{T_1 - T_0 - I}{2}$).</li>
                  <li><strong>قاعدة ذهبية حرجة (صورة سلايد 21):</strong> لو كان $T_1 > C_{\\text{UTC}}$ <strong>ممنوع إرجاع الساعة للخلف أبداً (<span class="en">Time must never run backwards</span>)!</strong> بل تُدخَل التعديلات <strong>تدريجياً</strong> بإضافة وقت أقل (أو أكثر) مع كل <code>Interrupt</code>!</li>
                </ul>
              </div>
            </div>

            <div class="prop-card" style="margin-bottom:0.85rem;">
              <div class="prop-card-head"><span class="prop-num">Sol 2</span> خوارزمية <span class="en">Berkeley UNIX</span> — خادم نشط (<span class="en">Active Daemon</span>) بدون <span class="en">UTC</span></div>
              <div class="prop-card-body">
                <ul>
                  <li>يقوم الخادم النشط (<span class="en">Time Daemon</span>) دورياً بسؤال جميع الأجهزة عن وقتها ← ترد الأجهزة <strong>بالفرق</strong> عن وقته ← يحسب <strong>المتوسط</strong> ← يرسل لكل جهاز (ولنفسه) مقدار التقديم أو التأخير (وليكون دقيقاً يجب أن يضبط المدير ساعة السيرفر يدوياً على UTC).</li>
                </ul>
                <div class="example-box" style="margin:0.5rem 0 0;">
                  <strong>المثال الرقمي من السلايد (صورة سلايد 23 — <span class="en">Fig. 3-7</span>):</strong><br/>
                  ساعة الـ Daemon = <code>3:00</code>، جهاز 1 = <code>3:25</code>، جهاز 2 = <code>2:50</code>.<br/>
                  (1) الفروق بالنسبة للـ Daemon: <code>0</code>، <code>+25</code>، <code>-10</code>.<br/>
                  (2) المتوسط: $(0 + 25 - 10) / 3 = \\mathbf{+5\\text{ min}}$ ← إذن الوقت المستهدف للجميع هو <strong><code>3:05</code></strong>!<br/>
                  (3) أوامر التعديل: الـ Daemon <code>+5</code>، جهاز 1 يبطّئ <code>-20</code>، جهاز 2 يسرّع <code>+15</code> ← يصبح الكل <strong><code>3:05</code></strong>!
                </div>
              </div>
            </div>

            <div class="prop-card">
              <div class="prop-card-head"><span class="prop-num">Sol 2+</span> الخوارزمية اللامركزية (<span class="en">Decentralized Averaging</span> — سلايد 24)</div>
              <div class="prop-card-body">
                كل جهاز مسؤول عن حساب وقته: يُقسَّم الزمن لفترات، وفي بداية كل فترة يبث كل جهاز وقته المحلي للجميع، ويجمع كل جهاز الأوقات الواردة خلال فترة <code>S</code> ويحسب المتوسط. <strong>التحسينات:</strong> (1) حذف أعلى $m$ قيم وأقل $m$ قيم قبل أخذ المتوسط (لتجاهل الساعات المعطوبة!)، (2) أخذ الـ <code>RTT</code> في الحسبان قبل المتوسط.
              </div>
            </div>
          `
        },
        {
          title: 'بروتوكول وقت الشبكة (NTP — Network Time Protocol) وتصميم Strata الهرمي',
          tocTitle: 'بروتوكول NTP وتصميم Strata',
          slides: 'Lec 7 · Slides 25–27 (+ Speaker Notes)',
          html: `
            <p><strong><span class="en">NTP (Network Time Protocol)</span></strong> هو البروتوكول الأكثر انتشاراً لتزامن الساعات الفيزيائية على الإنترنت (<strong>10–20 مليون</strong> سيرفر وعميل عبر <code>ntp.org</code>).</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">Acc</span> مستويات الدقة الأربعة في <span class="en">NTP</span> (سلايد 25 + ملاحظات)</div>
                <div class="prop-card-body">
                  <ul>
                    <li>على شبكات <strong><span class="en">WAN</span></strong>: بدقة <strong>المللي ثانية (<span class="en">Milliseconds</span>)</strong>.</li>
                    <li>على شبكات <strong><span class="en">LAN</span></strong>: أقل من مللي ثانية (<span class="en">Sub-milliseconds</span>).</li>
                    <li>باستخدام مصدر وقت دقيق (ساعة ذرية أو GPS): أقل من ميكرو ثانية (<span class="en">Sub-microseconds</span>).</li>
                    <li>قيد التطوير مستقبلاً: <strong><span class="en">Nanosecond NTP</span></strong> (أجزاء من المليار من الثانية)!</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">Tree</span> التصميم الهرمي (<span class="en">Strata</span>) وتحمل الأعطال (سلايد 26–27)</div>
                <div class="prop-card-body">
                  <ul>
                    <li>شجرة هرمية (<span class="en">Layered Client-Server</span>): في الجذر <strong><span class="en">Primary Server (Stratum 1)</span></strong> متزامن مباشرةً مع <span class="en">UTC</span> ← تحته سيرفرات ثانوية (<strong><span class="en">Strata 2, 3...</span></strong>) تعمل كاحتياطي ← وفي الأسفل <strong><span class="en">Synchronization Subnet</span></strong> (العملاء).</li>
                    <li>كلما زاد رقم الـ <code>Stratum</code> قلّت الدقة بسبب زيادة التأخير (<span class="en">Latency</span>) نحو <code>Stratum 1</code>.</li>
                    <li><strong>متانة الأعطال (<span class="en">Failure Robustness</span>):</strong> إذا تعطل سيرفر <code>Stratum 1</code> (فقد اتصاله بالـ UTC)، يمكن أن يتحول تلقائياً إلى <code>Stratum 2</code> يتزامن عبر سيرفر <code>Stratum 1</code> آخر!</li>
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
