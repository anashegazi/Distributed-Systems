/**
 * Chapter 1: Introduction to Distributed Systems
 * Covers 100% of Lectures 1, 2, and 3 (82 Slides total + all Speaker Notes + embedded tables/diagrams)
 */

export const CH1 = {
  id: 'ch1',
  code: 'Ch.1',
  shortTitle: 'المقدمة والأساسيات',
  title: 'مقدمة في الأنظمة الموزعة (Introduction to Distributed Systems)',
  lectures: 'Lectures 1, 2 & 3',
  totalSlides: 82,
  lessons: [
    // ==================== LESSON 1-1 (Lecture 1: Slides 1–20) ====================
    {
      id: 'ch1-1',
      title: 'تعريف النظام الموزع، دوافعه، أهدافه وتحدياته',
      slides: 'Lecture 1 · Slides 1–20',
      overview: 'البداية الكاملة للمادة: خطة الكورس وتوزيع الدرجات، فكرة التوزيع في الطبيعة، دوافع الأنظمة الموزعة الـ 7، تعريفاتها (بما فيها تعريف Enslow)، مجالات التطبيق الـ 8، الأهداف الأربعة الكبرى، والتحديات الـ 7.',
      sections: [
        {
          title: 'معلومات الكورس، المرجع الرسمي، وتوزيع الدرجات',
          tocTitle: 'خطة الكورس والدرجات',
          slides: 'Lec 1 · Slides 1–6',
          html: `
            <p>المادة: <strong>الأنظمة الموزعة (<span class="en">Distributed Systems — CCE4131</span>)</strong> — د. أسماء علي حجر. المرجع الرئيسي للمادة (سلايد 3): كتاب <span class="en">Distributed Systems: Principles and Paradigms (2nd Edition)</span> للمؤلفين <span class="en">Andrew S. Tanenbaum &amp; Maarten Van Steen</span>.</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">125</span> توزيع الدرجات الكلي</div>
                <div class="prop-card-body">
                  <ul>
                    <li><strong>الامتحان النهائي (<span class="en">Final Written Exam</span>):</strong> 85 درجة</li>
                    <li><strong>امتحان الميدتيرم (<span class="en">Midterm Written Exam</span>):</strong> 20 درجة (الأسبوع 8)</li>
                    <li><strong>السكاشن (<span class="en">Section</span>):</strong> 10 درجات</li>
                    <li><strong>الكويزات (<span class="en">Quizzes</span>):</strong> 10 درجات</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">6 Ch</span> خريطة شباتر المنهج</div>
                <div class="prop-card-body">
                  <ul>
                    <li><span class="en">Ch.1:</span> Introduction to Distributed Systems (أسابيع 1–3)</li>
                    <li><span class="en">Ch.2:</span> Communication in Distributed Systems (أسابيع 4–5)</li>
                    <li><span class="en">Ch.3:</span> Distributed File System (أسبوع 6)</li>
                    <li><span class="en">Ch.4:</span> Task Scheduler &amp; Allocation (أسبوع 9)</li>
                    <li><span class="en">Ch.5:</span> Synchronization (أسبوع 10) · <span class="en">Ch.6:</span> Mutual Exclusion (أسابيع 11–12)</li>
                  </ul>
                </div>
              </div>
            </div>
          `
        },
        {
          title: 'توزيع الأنشطة في الطبيعة (Distribution of Activities in Nature)',
          tocTitle: 'التوزيع في الطبيعة',
          slides: 'Lec 1 · Slide 8',
          html: `
            <p>الطبيعة نفسها تتبع مبدأ <strong>تقسيم وتوزيع العمل (<span class="en">Division &amp; Distribution of Work</span>)</strong> بدل أن تقوم وحدة واحدة بكل شيء:</p>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">01</span> جسم الإنسان (<span class="en">Human Body</span>)</div><div class="prop-card-body"><ul class="b-list"><li>القلب يضخ الدم.</li><li>الرئتان تتنفسان.</li><li>المخ يتحكم.</li><li>المعدة تهضم.</li></ul></div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">02</span> النباتات (<span class="en">Plants</span>)</div><div class="prop-card-body"><ul class="b-list"><li>الجذور تمتص الماء.</li><li>الأوراق تصنع الغذاء.</li><li>الساق تنقله.</li></ul></div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">03</span> النمل والنحل (<span class="en">Ants / Bees</span>)</div><div class="prop-card-body"><ul class="b-list"><li>الملكة للتكاثر.</li><li>الشغالات لجمع الطعام.</li><li>الجنود للحماية.</li></ul></div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">04</span> النظام البيئي (<span class="en">Ecosystem</span>)</div><div class="prop-card-body"><ul class="b-list"><li>المنتِجات تصنع الغذاء.</li><li>المستهلِكات تأكل.</li><li>المحلِّلات تعيد التدوير.</li></ul></div></div>
            </div>
            <div class="warn-box"><strong>القاعدة الذهبية:</strong> الطبيعة تدعم التوزيع وليس المركزية؛ <strong>المركزية المفرطة (<span class="en">Excessive Centralization</span>)</strong> تؤدي إلى الحمل الزائد (<span class="en">Overload</span>)، التأخير (<span class="en">Delay</span>)، وضعف الكفاءة (<span class="en">Inefficiency</span>). والمركزية هي عكس التوزيع.</div>
          `
        },
        {
          title: 'دوافع التحول للأنظمة الموزعة (7 Motivations)',
          tocTitle: 'دوافع الأنظمة الموزعة (7)',
          slides: 'Lec 1 · Slides 9–10',
          html: `
            <p>لماذا نتجه لبناء أنظمة موزعة بدلاً من جهاز مركزي واحد؟ هناك <strong>7 دوافع رئيسية</strong>:</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">01</span> مشاركة الموارد (<span class="en">Resource Sharing</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>تحسّن استغلال الموارد وتمنع تكرارها (<span class="en">Avoids duplication</span>).</li>
                    <li><strong>العتاد (<span class="en">Hardware</span>):</strong> مثل الطابعات والتخزين والسيرفرات.</li>
                    <li><strong>البرمجيات (<span class="en">Software</span>):</strong> مثل التطبيقات وقواعد البيانات.</li>
                    <li><strong>البيانات والمعلومات (<span class="en">Data &amp; Info</span>):</strong> مشاركتها بسهولة بين المستخدمين.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">02</span> تحسين الأداء (<span class="en">Improved Performance</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>تنفيذ أسرع من النظام المركزي الواحد.</li>
                    <li>تقسيم المهام على عدة أجهزة في آنٍ واحد.</li>
                    <li>المعالجة المتوازية (<span class="en">Parallel Processing</span>) ترفع سرعة الإنجاز.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">03</span> الاعتمادية وتحمل الأعطال (<span class="en">Reliability &amp; Fault Tolerance</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li><strong>إتاحة أعلى (<span class="en">Higher Availability</span>):</strong> لو تعطل جهاز يكمل الباقون العمل.</li>
                    <li><strong>لا توجد نقطة فشل وحيدة (<span class="en">No Single Point of Failure</span>).</strong></li>
                    <li><strong>النسخ الاحتياطي والتكرار (<span class="en">Backup &amp; Redundancy</span>)</strong> يعززان الاعتمادية.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">04</span> قابلية التوسع (<span class="en">Scalability — Easy Growth</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>سهولة إضافة أجهزة جديدة عند زيادة الطلب.</li>
                    <li>لا حاجة لإعادة تصميم النظام بالكامل (<span class="en">Without major redesign</span>).</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">05</span> الفعالية من حيث التكلفة (<span class="en">Cost Effectiveness</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>استخدام عدة أجهزة رخيصة بدلاً من كمبيوتر واحد عملاق ومكلف.</li>
                    <li>يقلل التكلفة الكلية (<span class="en">Lower Cost</span>) مع أداء ممتاز.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">06</span> تواصل وتعاون أفضل (<span class="en">Communication &amp; Collaboration</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>يرفع الإنتاجية والعمل الجماعي بين المستخدمين في أماكن مختلفة.</li>
                    <li>يتيح مشاركة الملفات والرسائل بسهولة.</li>
                    <li>يدعم العمل عن بُعد والفرق العالمية.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card" style="grid-column:1 / -1;">
                <div class="prop-card-head"><span class="prop-num">07</span> المرونة والانفتاح (<span class="en">Flexibility &amp; Openness</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>توفير التكيف والنمو المستقبلي للنظام.</li>
                    <li>تتيح لأنواع مختلفة من الأجهزة وأنظمة التشغيل العمل معاً (<span class="en">Supports Heterogeneous Environments</span>).</li>
                    <li>سهولة الترقية والتعديل على المكونات دون تعطيل.</li>
                  </ul>
                </div>
              </div>
            </div>
          `
        },
        {
          title: 'تعريفات النظام الموزع وتعريف Enslow والخصائص الثلاث الناتجة عنه',
          tocTitle: 'تعريفات النظام الموزع و Enslow',
          slides: 'Lec 1 · Slides 11–13',
          html: `
            <p>أوردت المحاضرة عدة تعريفات رسمية للنظام الموزع (<span class="en">Definition of a Distributed System</span> — سلايدات 11–12) بنصّها الأصلي:</p>
            <ol class="v-list">
              <li><span class="v-num">1</span><div><div class="ltr-box" style="font-family:'Inter',sans-serif;color:#93c5fd;font-weight:600;">A distributed system is a collection of independent computers that appear to the users of the system as a single computer.</div>مجموعة من الحواسيب المستقلة التي تظهر لمستخدمي النظام وكأنها حاسوب واحد فقط.</div></li>
              <li><span class="v-num">2</span><div><div class="ltr-box" style="font-family:'Inter',sans-serif;color:#93c5fd;font-weight:600;">A number of interconnected autonomous computers that provide services to meet the information processing needs of modern enterprises.</div>عدد من الحواسيب المستقلة المترابطة التي تقدم خدمات لتلبية احتياجات معالجة المعلومات في المؤسسات الحديثة.</div></li>
              <li><span class="v-num">3</span><div><div class="ltr-box" style="font-family:'Inter',sans-serif;color:#93c5fd;font-weight:600;">A group of connected components that are cooperating to perform a single task (in parallel).</div>مجموعة من المكونات المتصلة تتعاون معاً لإنجاز مهمة واحدة بالتوازي.</div></li>
              <li><span class="v-num">4</span><div><div class="ltr-box" style="font-family:'Inter',sans-serif;color:#93c5fd;font-weight:600;">Interconnected devices that are sharing data and resources.</div>أجهزة مترابطة تتشارك البيانات والموارد.</div></li>
              <li><span class="v-num">5</span><div><div class="ltr-box" style="font-family:'Inter',sans-serif;color:#93c5fd;font-weight:600;">A distributed system consists of a collection of autonomous computers (hosts) linked by a computer network and equipped with distributed system software (distribution middleware).</div>مجموعة حواسيب مستقلة (<span class="en">Autonomous Hosts / Nodes</span> — قد تكون أجهزة عتاد أو عمليات برمجية) مرتبطة بشبكة ومزوّدة ببرمجية وسيطة (<span class="en">Distribution Middleware</span>) تمكّن المكونات من التنسيق ومشاركة العتاد والبرمجيات والبيانات ليراه المستخدم كنظام واحد متماسك (<span class="en">Single Integrated / Coherent System</span>).</div></li>
            </ol>
            <div class="formula-box">
              <div style="font-weight:700;color:#ddd6fe;margin-bottom:0.4rem;">تعريف إنسلو (<span class="en">Enslow's Definition</span> — سلايد 13):</div>
              <div class="ltr-box" style="font-weight:700;color:#fff;margin-bottom:0.5rem;">Distributed System = Distributed Hardware + Distributed Control + Distributed Data</div>
              <ul>
                <li><strong><span class="en">Distributed Hardware</span>:</strong> عدة حواسيب متصلة عبر شبكة.</li>
                <li><strong><span class="en">Distributed Control</span>:</strong> لا توجد وحدة تحكم واحدة؛ التحكم مشترك وموزع.</li>
                <li><strong><span class="en">Distributed Data</span>:</strong> البيانات مخزّنة وموزعة عبر أجهزة مختلفة.</li>
              </ul>
            </div>
            <p><strong>الخصائص الثلاث الأساسية الناتجة مباشرةً عن تعريف <span class="en">Enslow</span>:</strong></p>
            <div class="prop-grid-3">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> تزامن المكونات (<span class="en">Concurrency</span>)</div><div class="prop-card-body">النظام ينفّذ عدة عمليات بالتوازي في نفس الوقت.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> غياب الساعة العالمية (<span class="en">Lack of Global Clock</span>)</div><div class="prop-card-body">لا يوجد مرجع زمني واحد مشترك يعتمد عليه النظام لترتيب الأحداث.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> الأعطال المستقلة (<span class="en">Independent Failures</span>)</div><div class="prop-card-body">تعطل جزء من النظام لا يوقف الكل؛ يجب التعامل مع الأعطال الجزئية (<span class="en">Partial Failures</span>) والاستمرار.</div></div>
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 680 185" width="680">
                <defs><marker id="ensArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker></defs>
                <rect x="18" y="14" width="188" height="44" rx="9" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.6"/>
                <text x="112" y="34" fill="#fff" font-size="11" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Distributed Hardware</text>
                <text x="112" y="49" fill="#bfdbfe" font-size="9.5" text-anchor="middle" font-family="IBM Plex Sans Arabic,sans-serif">عدة أجهزة متصلة بشبكة</text>
                <text x="225" y="41" fill="#fde68a" font-size="16" font-weight="700" text-anchor="middle">+</text>
                <rect x="244" y="14" width="192" height="44" rx="9" fill="#3b0764" stroke="#a78bfa" stroke-width="1.6"/>
                <text x="340" y="34" fill="#fff" font-size="11" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Distributed Control</text>
                <text x="340" y="49" fill="#ddd6fe" font-size="9.5" text-anchor="middle" font-family="IBM Plex Sans Arabic,sans-serif">تحكم مشترك بلا وحدة مركزية</text>
                <text x="455" y="41" fill="#fde68a" font-size="16" font-weight="700" text-anchor="middle">+</text>
                <rect x="474" y="14" width="188" height="44" rx="9" fill="#064e3b" stroke="#34d399" stroke-width="1.6"/>
                <text x="568" y="34" fill="#fff" font-size="11" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Distributed Data</text>
                <text x="568" y="49" fill="#a7f3d0" font-size="9.5" text-anchor="middle" font-family="IBM Plex Sans Arabic,sans-serif">بيانات موزعة عبر الأجهزة</text>
                <line x1="340" y1="58" x2="340" y2="86" stroke="#38bdf8" stroke-width="2" marker-end="url(#ensArr)"/>
                <rect x="210" y="88" width="260" height="28" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="1.4"/>
                <text x="340" y="106" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Enslow's 3 Resulting Characteristics</text>
                <line x1="250" y1="116" x2="112" y2="136" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#ensArr)"/>
                <line x1="340" y1="116" x2="340" y2="136" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#ensArr)"/>
                <line x1="430" y1="116" x2="568" y2="136" stroke="#38bdf8" stroke-width="1.5" marker-end="url(#ensArr)"/>
                <rect x="18" y="138" width="188" height="38" rx="8" fill="#131b2e" stroke="#38bdf8" stroke-width="1.3"/>
                <text x="112" y="155" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">1. Concurrency</text>
                <text x="112" y="169" fill="#94a3b8" font-size="9.5" text-anchor="middle" font-family="IBM Plex Sans Arabic,sans-serif">تنفيذ متوازٍ للمكونات</text>
                <rect x="244" y="138" width="192" height="38" rx="8" fill="#131b2e" stroke="#f59e0b" stroke-width="1.3"/>
                <text x="340" y="155" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">2. No Global Clock</text>
                <text x="340" y="169" fill="#94a3b8" font-size="9.5" text-anchor="middle" font-family="IBM Plex Sans Arabic,sans-serif">لا يوجد توقيت عالمي موحّد</text>
                <rect x="474" y="138" width="188" height="38" rx="8" fill="#131b2e" stroke="#f43f5e" stroke-width="1.3"/>
                <text x="568" y="155" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">3. Independent Failures</text>
                <text x="568" y="169" fill="#94a3b8" font-size="9.5" text-anchor="middle" font-family="IBM Plex Sans Arabic,sans-serif">أعطال جزئية مستقلة</text>
              </svg>
              <div class="svg-caption">خريطة بصرية لتعريف Enslow والخصائص الثلاث الناتجة عنه (Lec 1 · Slide 13)</div>
            </div>
          `
        },
        {
          title: 'مجالات تطبيق الأنظمة الموزعة (8 Application Domains)',
          tocTitle: 'مجالات التطبيق (8)',
          slides: 'Lec 1 · Slide 14 (Table Image)',
          html: `
            <p>الجدول الكامل لمجالات تطبيق الأنظمة الموزعة المرتبطة بالشبكات (من سلايد 14):</p>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>المجال (<span class="en">Domain</span>)</th><th>الأمثلة والتطبيقات العملية</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. المال والتجارة (<span class="en">Finance &amp; Commerce</span>)</strong></td><td>التجارة الإلكترونية مثل <span class="en">Amazon, eBay, PayPal</span>، البنوك الإلكترونية والتداول (<span class="en">Online Banking &amp; Trading</span>).</td></tr>
                  <tr><td><strong>2. مجتمع المعلومات (<span class="en">The Information Society</span>)</strong></td><td>معلومات الويب ومحركات البحث، الكتب الإلكترونية، <span class="en">Wikipedia</span>، الشبكات الاجتماعية مثل <span class="en">Facebook &amp; MySpace</span>.</td></tr>
                  <tr><td><strong>3. الصناعات الإبداعية والترفيه (<span class="en">Creative &amp; Entertainment</span>)</strong></td><td>الألعاب الأونلاين، الموسيقى والأفلام المنزلية، المحتوى الذي ينشئه المستخدمون مثل <span class="en">YouTube &amp; Flickr</span>.</td></tr>
                  <tr><td><strong>4. الرعاية الصحية (<span class="en">Healthcare</span>)</strong></td><td>المعلوماتية الصحية (<span class="en">Health Informatics</span>)، سجلات المرضى عبر الإنترنت، ومراقبة المرضى عن بُعد.</td></tr>
                  <tr><td><strong>5. التعليم (<span class="en">Education</span>)</strong></td><td>التعليم الإلكتروني (<span class="en">e-learning</span>)، بيئات التعلم الافتراضية، والتعلم عن بُعد (<span class="en">Distance Learning</span>).</td></tr>
                  <tr><td><strong>6. النقل واللوجستيات (<span class="en">Transport &amp; Logistics</span>)</strong></td><td>أنظمة تحديد المواقع <span class="en">GPS</span> لإيجاد المسارات، وخدمات الخرائط مثل <span class="en">Google Maps &amp; Google Earth</span>.</td></tr>
                  <tr><td><strong>7. العلوم (<span class="en">Science</span>)</strong></td><td>الشبكة الحاسوبية (<span class="en">The Grid</span>) كتقنية تُمكّن التعاون البحثي بين العلماء.</td></tr>
                  <tr><td><strong>8. الإدارة البيئية (<span class="en">Environmental Management</span>)</strong></td><td>تقنيات الاستشعار (<span class="en">Sensor Technology</span>) لرصد الزلازل والفيضانات وموجات التسونامي.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: 'أهداف الأنظمة الموزعة (4 Goals: Resource Sharing, Transparency, Openness, Scalability)',
          tocTitle: 'الأهداف الأربعة الكبرى',
          slides: 'Lec 1 · Slides 15–17 (+ Speaker Notes)',
          html: `
            <p><strong>الهدف الأول: دعم مشاركة الموارد (<span class="en">Support Sharing Resources</span>)</strong> — مع الأمثلة الـ 4 وشرحها من ملاحظات الدكتورة:</p>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> التخزين السحابي المشترك (<span class="en">Cloud-Based Shared Storage</span>)</div><div class="prop-card-body">تخزين الملفات والوصول إليها والتعاون عليها عبر الإنترنت (مثل <span class="en">Google Drive</span> و <span class="en">Microsoft OneDrive</span>).</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> البث بمساعدة <span class="en">P2P</span> (<span class="en">P2P Assisted Multimedia Streaming</span>)</div><div class="prop-card-body">المستخدمون يساعدون في تمرير الفيديو والصوت لبعضهم مباشرةً لتقليل الضغط على الخوادم المركزية.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> خدمات البريد المشتركة (<span class="en">Shared Mail Services</span>)</div><div class="prop-card-body">استضافة ملايين صناديق البريد على نفس البنية التحتية المشتركة (مثل <span class="en">Gmail</span> و <span class="en">Yahoo Mail</span>).</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">4</span> الاستضافة المشتركة للويب (<span class="en">Shared Web Hosting</span>)</div><div class="prop-card-body">استضافة عدة مواقع على نفس السيرفر الفيزيائي فتتشارك المعالج والذاكرة وسعة الإنترنت.</div></div>
            </div>

            <p style="margin-top:0.85rem;"><strong>الهدف الثاني: الشفافية الموزعة (<span class="en">Distributed Transparency</span>)</strong> — «الشفافية تعني أن المستخدم لا يرى تعقيد التوزيع الداخلي» (سلايد 15 يذكر 6 أنواع، وسلايد 29 من المحاضرة 3 يضيف نوعين آخرين ليصبح المجموع 8):</p>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> <span class="en">Access Transparency</span></div><div class="prop-card-body">الوصول للموارد المحلية والبعيدة بنفس الطريقة تماماً.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> <span class="en">Location Transparency</span></div><div class="prop-card-body">لا يحتاج المستخدم لمعرفة الموقع الفيزيائي للمورد.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> <span class="en">Migration Transparency</span></div><div class="prop-card-body">إمكانية نقل الموارد أو العمليات من جهاز لآخر دون التأثير على المستخدم.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">4</span> <span class="en">Replication Transparency</span></div><div class="prop-card-body">وجود عدة نسخ من البيانات لكن المستخدم يراها كمورد منطقي واحد فقط.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">5</span> <span class="en">Concurrency Transparency</span></div><div class="prop-card-body">مشاركة عدة مستخدمين لنفس المورد في وقت واحد بدون تعارض.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">6</span> <span class="en">Failure Transparency</span></div><div class="prop-card-body">استمرار عمل النظام وإخفاء الأعطال حتى عند فشل بعض المكونات.</div></div>
            </div>

            <p style="margin-top:0.85rem;"><strong>الهدف الثالث: الانفتاح (<span class="en">Openness</span> — سلايد 16):</strong> قدرة النظام على التوسع والتعديل والتكامل بسهولة باستخدام واجهات وبروتوكولات وصيغ قياسية. له <strong>4 خصائص أساسية</strong>:</p>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> واجهات قياسية (<span class="en">Standard Interfaces</span>)</div><div class="prop-card-body">توفير واجهات محددة ومنشورة بوضوح ليستطيع المطورون استخدامها.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> التوافقية (<span class="en">Interoperability</span>)</div><div class="prop-card-body">قدرة الأنظمة والمكونات المختلفة على التواصل وتبادل البيانات بلا مشاكل.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> قابلية النقل (<span class="en">Portability</span>)</div><div class="prop-card-body">تشغيل التطبيقات على منصات مختلفة بأقل تعديل ممكن.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">4</span> قابلية التوسع البرمجي (<span class="en">Extensibility</span>)</div><div class="prop-card-body">إضافة مكونات أو خدمات جديدة دون تعطيل الخدمات القائمة.</div></div>
            </div>

            <p style="margin-top:0.85rem;"><strong>الهدف الرابع: قابلية التوسع (<span class="en">Scalability</span> — سلايد 17):</strong> قدرة النظام على التعامل مع نمو الحمل والمستخدمين والبيانات دون هبوط كبير في الأداء. ولها <strong>3 أنواع</strong>:</p>
            <div class="prop-grid-3">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> التوسع الرأسي (<span class="en">Vertical / Scaling Up</span>)</div><div class="prop-card-body">زيادة قوة الأجهزة الحالية (إضافة معالج، ذاكرة RAM، أو مساحة تخزين أكبر).</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> التوسع الأفقي (<span class="en">Horizontal / Scaling Out</span>)</div><div class="prop-card-body">إضافة أجهزة أو عقد (<span class="en">Nodes</span>) جديدة للنظام.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> التوسع الجغرافي (<span class="en">Geographical Scalability</span>)</div><div class="prop-card-body">توسيع النظام عبر مواقع جغرافية مختلفة مع الحفاظ على أداء جيد.</div></div>
            </div>
          `
        },
        {
          title: 'تحديات الأنظمة الموزعة (7 Challenges & Ideal DS)',
          tocTitle: 'التحديات الـ 7 للنظام الموزع',
          slides: 'Lec 1 · Slides 18–19',
          html: `
            <p>للـوصول لـ <strong>النظام الموزع المثالي (<span class="en">Ideal Distributed System</span>)</strong> (رسمة سلايد 18: <code>Heterogeneity, Transparency, Openness, Concurrency, Security, Scalability, Resilience to Failure</code>)، لا بد من التغلب على <strong>7 تحديات رئيسية</strong> (سلايد 19):</p>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">01</span> عدم التجانس (<span class="en">Heterogeneity</span>)</div><div class="prop-card-body">وجوب عمل عتاد وأنظمة تشغيل ولغات برمجة وشبكات مختلفة معاً بسلاسة.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">02</span> التأخير ومشاكل الشبكة (<span class="en">Latency &amp; Network Issues</span>)</div><div class="prop-card-body">تأخير الاتصالات والشبكات غير الموثوقة تؤثر مباشرة على الأداء.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">03</span> الاتساق (<span class="en">Consistency</span>)</div><div class="prop-card-body">ضمان أن يرى جميع المستخدمين نفس البيانات في الوقت الصحيح حتى مع وجود نسخ مكررة (<span class="en">Replication</span>).</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">04</span> التزامن (<span class="en">Concurrency</span>)</div><div class="prop-card-body">وصول عدة مستخدمين لنفس الموارد في وقت واحد دون حدوث تعارضات.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">05</span> الأمان (<span class="en">Security</span>)</div><div class="prop-card-body">حماية البيانات والخدمات من الوصول غير المصرح به والهجمات واختراقات البيانات (<span class="en">Data Breaches</span>).</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">06</span> قابلية التوسع (<span class="en">Scalability</span>)</div><div class="prop-card-body">استيعاب النمو في المستخدمين والبيانات والحمل بدون تدهور الأداء.</div></div>
              <div class="prop-card" style="grid-column:1 / -1;"><div class="prop-card-head"><span class="prop-num">07</span> تحمل الأعطال (<span class="en">Fault Tolerance / Resilience to Failure</span>)</div><div class="prop-card-body">الأعطال قد تحدث في أي لحظة، ويجب أن يواصل النظام عمله حتى لو سقطت بعض مكوناته.</div></div>
            </div>
          `
        }
      ]
    },

    // ==================== LESSON 1-2 (Lecture 2: Slides 1–24) ====================
    {
      id: 'ch1-2',
      title: 'تصنيف فلين (Flynn\'s Taxonomy) والأنظمة المترابطة بقوة وضعف',
      slides: 'Lecture 2 · Slides 1–24',
      overview: 'تصنيف معماريات الحاسب الأربعة لـ Flynn (SISD, SIMD, MISD, MIMD)، طرق تسريع SISD والـ Pipelining، مصفوفة الذاكرة (Physically vs Logically Shared/Distributed)، والمقارنة الدقيقة بين Tightly Coupled و Loosely Coupled Systems.',
      sections: [
        {
          title: 'نظرة عامة على تصنيف فلين (Flynn\'s Taxonomy for Computer HW)',
          tocTitle: 'تصنيف فلين (الجدول 2×2)',
          slides: 'Lec 2 · Slides 4–5',
          html: `
            <p>يصنّف <strong><span class="en">Flynn's Taxonomy</span></strong> معماريات الحاسب حسب بُعدَين: عدد تيارات التعليمات (<span class="en">Instruction Stream</span>: مفرد أم متعدد) وعدد تيارات البيانات (<span class="en">Data Stream</span>: مفرد أم متعدد):</p>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>تيار التعليمات \ تيار البيانات</th><th><span class="en">Single Data Stream</span></th><th><span class="en">Multiple Data Stream</span></th></tr></thead>
                <tbody>
                  <tr><td><strong><span class="en">Single Instruction Stream</span></strong></td><td><strong><span class="en">SISD</span></strong> — الحواسيب أحادية المعالج (<span class="en">Uniprocessors / von Neumann</span>)</td><td><strong><span class="en">SIMD</span></strong> — معالجات المصفوفات والمتجهات (<span class="en">Array &amp; Vector Processors / GPUs</span>)</td></tr>
                  <tr><td><strong><span class="en">Multiple Instruction Stream</span></strong></td><td><strong><span class="en">MISD (SDMI)</span></strong> — المعالجات الأنبوبية (<span class="en">Pipelined Processors</span>)</td><td><strong><span class="en">MIMD</span></strong> — متعدد المعالجات أو الحواسيب (<span class="en">Multiprocessors &amp; Multi-computers</span>)</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: '1. معمارية SISD وطرق تسريعها الأربع (Multiprogramming → Pipelining)',
          tocTitle: 'معمارية SISD و Pipelining',
          slides: 'Lec 2 · Slides 6–7 (+ Notes)',
          html: `
            <p><strong><span class="en">Single Instruction, Single Data (SISD)</span>:</strong></p>
            <ul>
              <li>تحتوي على <strong>معالج واحد فقط (<span class="en">Single CPU</span>)</strong> وتُسمى أيضاً <strong>حواسيب فون نيومان (<span class="en">von Neumann Computers</span>)</strong> (من الكمبيوتر الشخصي PC حتى الـ Mainframes).</li>
              <li>آلة تسلسلية (<span class="en">Sequential Machine</span>) تنفّذ تعليمة واحدة في المرة على بيان واحد في عنصر معالجة واحد، والتواصل بين المعالج والذاكرة عبر <strong>ناقل (<span class="en">Bus</span>)</strong>، لذا سرعتها محدودة بسرعة المعالج والناقل.</li>
              <li><strong>خوارزميات SISD لا تحتوي أي توازي</strong> لأن هناك معالجاً واحداً فقط.</li>
            </ul>
            <div class="example-box"><strong>مثال جمع $N$ أرقام ($a_1, a_2, \dots, a_N$):</strong> يحتاج المعالج للوصول للذاكرة $N$ مرات متتالية، وتُنَفَّذ $N - 1$ عملية جمع بالتتابع ← إذن التعقيد الزمني هو <strong>$O(N)$</strong> عملية!</div>
            <p><strong>كيف نُسرّع معمارية SISD بإضافة التزامن (<span class="en">Concurrency</span>)؟ (4 طرق — سلايد 7):</strong></p>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> تعدد البرامج (<span class="en">Multiprogramming</span>)</div><div class="prop-card-body">أكثر من برنامج يتشارك الـ CPU بالتناوب؛ يأخذ كل برنامج شريحة زمنية ثم يتركه لغيره (مثل جدولة <span class="en">Round Robin</span>).</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> تداخل الإدخال والإخراج (<span class="en">Simultaneous I/O</span>)</div><div class="prop-card-body">تنفيذ عمليات الإدخال والإخراج (<span class="en">I/O</span>) بالتوازي مع تنفيذ برنامج المستخدم.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> وحدة معالجة متعددة الوظائف (<span class="en">Multifunction PU</span>)</div><div class="prop-card-body">وضع وحدات وظيفية متوازية داخل المعالج؛ لكل وحدة وظيفتها وتيار بياناتها فتعمل أكثر من وحدة معاً.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">4</span> التمرير الأنبوبي (<span class="en">Pipelining</span>)</div><div class="prop-card-body">تقسيم التعليمة لـ <strong>5 مراحل</strong> تعمل كخط تجميع:<ol class="v-list"><li><span class="v-num">1</span><div><code>Fetch</code> (جلب التعليمة)</div></li><li><span class="v-num">2</span><div><code>Decode</code> (فك التشفير)</div></li><li><span class="v-num">3</span><div><code>Operand Fetch</code> (جلب المعطيات)</div></li><li><span class="v-num">4</span><div><code>ALU Execute</code> (التنفيذ)</div></li><li><span class="v-num">5</span><div><code>Write Back</code> (كتابة النتيجة)</div></li></ol></div></div>
            </div>
            <div class="note-box"><strong>مثال الـ <span class="en">Pipeline</span> من ملاحظات الدكتورة (سلايد 11):</strong> بدون Pipeline، التعليمة 1 تنهي الـ 4 مراحل ثم تبدأ التعليمة 2. أما مع الـ Pipeline: في الدورة 1 (تعليمة 1: Fetch)، الدورة 2 (تعليمة 1: Decode + تعليمة 2: Fetch)، الدورة 3 (1: Execute + 2: Decode + 3: Fetch)، الدورة 4 (1: Write Back + 2: Execute + 3: Decode + 4: Fetch) — تماماً كخط التجميع!</div>
          `
        },
        {
          title: '2. معمارية SIMD (Array & Vector Processors / GPUs)',
          tocTitle: 'معمارية SIMD وأمثلتها',
          slides: 'Lec 2 · Slides 8–12',
          html: `
            <p><strong><span class="en">Single Instruction, Multiple Data (SIMD)</span></strong> هي نوع من الحواسيب المتوازية: <strong>جميع وحدات المعالجة تنفذ نفس التعليمة</strong> في نفس نبضة الساعة (<span class="en">Lockstep Operation</span> عبر <span class="en">Global Clock</span>)، لكن كل وحدة تعمل على <strong>عنصر بيانات مختلف</strong>!</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">★</span> الاستخدام والنوعان والأمثلة التجارية</div>
                <div class="prop-card-body">
                  <ul>
                    <li><strong>الأنسب لـ:</strong> المشاكل عالية الانتظام مثل معالجة الصور والرسوميات، وعمليات المصفوفات والمتجهات (<span class="en">Matrices &amp; Vectors</span>) ومعالجات <span class="en">GPUs</span> الحديثة.</li>
<li><strong>نوعان:</strong><ol class="v-list"><li><span class="v-num">1</span><div><strong><span class="en">Processor Arrays</span></strong> (أمثلة: <span class="en">Thinking Machines CM-2, MasPar MP-1 &amp; MP-2, ILLIAC IV</span>)</div></li><li><span class="v-num">2</span><div><strong><span class="en">Vector Pipelines</span></strong> (أمثلة: <span class="en">IBM 9000, Cray X-MP/Y-MP/C90, Fujitsu VP, NEC SX-2, Hitachi S820, ETA10</span>).</div></li></ol></li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">CU</span> دور Master CU و PEs (سلايد 10)</div>
                <div class="prop-card-body">
تعمل عناصر المعالجة (<span class="en">PEs</span>) كـ <strong>توابع (<span class="en">Slaves</span>)</strong> تحت تحكم <strong>وحدة تحكم رئيسية (<span class="en">Master CU</span>)</strong> تقوم بـ:<ol class="v-list"><li><span class="v-num">1</span><div>فك تشفير التعليمة</div></li><li><span class="v-num">2</span><div>توليد العمليات الدقيقة (<span class="en">Micro-operations</span>) للـ PEs</div></li><li><span class="v-num">3</span><div>توليد وبث عناوين الذاكرة المشتركة</div></li><li><span class="v-num">4</span><div>استقبال البيانات من PEs وإنتاج النتيجة النهائية في الذاكرة المشتركة.</div></li></ol>
                </div>
              </div>
            </div>
            <div class="example-box">
              <strong>مثال 1 — جمع مصفوفتين $2 \times 2$ ($A + B = C$) على 4 معالجات (سلايد 11):</strong><br/>
              تُصدر تعليمة الجمع مرة واحدة للـ 4 معالجات فتُحسب $C_{11}, C_{12}, C_{21}, C_{22}$ معاً في <strong>خطوة واحدة</strong> بدلاً من 4 خطوات تسلسلية! (والتعليمة قد تكون بسيطة كالجمع أو معقدة كدمج قائمتين، والبيان قد يكون رقماً واحداً أو عدة أرقام).<br/><br/>
              <strong>مثال 2 — التنفيذ الانتقائي (<span class="en">Active / Inactive Mask</span> — سلايد 12):</strong><br/>
              لدينا 8 معالجات على المصفوفة <code>[5, 12, 3, 9, 20, 1, 15, 4]</code> ونريد مضاعفة القيم الأكبر من 10 فقط: يُشفَّر داخل التعليمة أي معالج يكون <strong>نشطاً (<span class="en">Active</span>: معالجات 12, 20, 15)</strong> وأيها يكون <strong>خاملاً (<span class="en">Inactive</span>: معالجات 5, 3, 9, 1, 4 تنتظر التعليمة التالية)</strong>!
            </div>
<p><strong>التواصل بين المعالجات في SIMD و MIMD (سلايد 12):</strong> يتم بطريقتين:</p><ol class="v-list"><li><span class="v-num">1</span><div>ذاكرة ومتغيرات مشتركة (<span class="en">Shared Memory &amp; Shared Variables</span>)</div></li><li><span class="v-num">2</span><div>شبكة ترابط وتمرير رسائل (<span class="en">Interconnection Network &amp; Message Passing / Distributed Memory</span>).</div></li></ol>
          `
        },
        {
          title: '3. معمارية MISD / SDMI (المعالجات الأنبوبية)',
          tocTitle: 'معمارية MISD (SDMI)',
          slides: 'Lec 2 · Slides 13–15',
          html: `
            <p><strong><span class="en">Multiple Instruction, Single Data (MISD / SDMI)</span>:</strong> لدينا $N$ معالجات (لكل منها وحدة تحكم خاصة بها) تتشارك ذاكرة عامة؛ هناك $N$ تيارات تعليمات (خوارزميات مختلفة) تعمل جميعها في نفس الوقت على <strong>نفس تيار البيانات الواحد</strong>!</p>
            <div class="example-box">
              <strong>مثال 1 — فحص هل العدد $Z$ أولي (<span class="en">Prime Number Check</span> — سلايد 14):</strong><br/>
              إذا كان لدينا $N = Z - 2$ معالجاً، يأخذ كل معالج نفس الرقم $Z$ ويحاول قسمته على قاسم مختلف في نفس اللحظة ← نعرف في <strong>خطوة واحدة</strong> هل $Z$ أولي! (وواقعياً لو $N < Z - 2$ يأخذ كل معالج مجموعة قواسم). <em>ملاحظة: لأغلب التطبيقات لا توجد آلات تجارية مبنية بهذا التصميم.</em>
            </div>
            <p><strong>مثال 2 — المعالجات الأنبوبية (<span class="en">Pipelined Processors</span> — سلايد 15):</strong> تُقسَّم الوظيفة المعقدة الطويلة إلى سلسلة عمليات أبسط، كل عملية على معالج مستقل كخط تجميع، بحيث يكون مخرَج كل مرحلة هو مُدخَل المرحلة التالية، وتُستخدم <strong>مخازن مؤقتة (<span class="en">Buffers</span>)</strong> لحفظ المخرجات مؤقتاً حتى تنتهي المرحلة التالية:</p>
            <div class="svg-wrap">
              <svg viewBox="0 0 680 95" width="680">
                <defs><marker id="dsArr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker></defs>
                <text x="14" y="52" fill="#fde68a" font-size="12" font-weight="700" font-family="Inter,sans-serif">Input Data</text>
                <line x1="85" y1="48" x2="118" y2="48" stroke="#38bdf8" stroke-width="2" marker-end="url(#dsArr1)"/>
                <rect x="122" y="25" width="90" height="46" rx="8" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.6"/>
                <text x="167" y="52" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Processor 1</text>
                <line x1="212" y1="48" x2="240" y2="48" stroke="#38bdf8" stroke-width="2" marker-end="url(#dsArr1)"/>
                <rect x="244" y="31" width="64" height="34" rx="6" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>
                <text x="276" y="52" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Buffer 1</text>
                <line x1="308" y1="48" x2="336" y2="48" stroke="#38bdf8" stroke-width="2" marker-end="url(#dsArr1)"/>
                <rect x="340" y="25" width="90" height="46" rx="8" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.6"/>
                <text x="385" y="52" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Processor 2</text>
                <line x1="430" y1="48" x2="458" y2="48" stroke="#38bdf8" stroke-width="2" marker-end="url(#dsArr1)"/>
                <rect x="462" y="31" width="76" height="34" rx="6" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>
                <text x="500" y="52" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Buffer N-1</text>
                <line x1="538" y1="48" x2="566" y2="48" stroke="#38bdf8" stroke-width="2" marker-end="url(#dsArr1)"/>
                <rect x="570" y="25" width="92" height="46" rx="8" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.6"/>
                <text x="616" y="52" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Processor N</text>
              </svg>
              <div class="svg-caption">هيكل المعالجات الأنبوبية (MISD Pipelined Processors — سلايد 15)</div>
            </div>
          `
        },
        {
          title: '4. معمارية MIMD ومصفوفة الذاكرة (Physically vs. Logically Shared/Distributed)',
          tocTitle: 'MIMD ومصفوفة الذاكرة 2×2',
          slides: 'Lec 2 · Slides 16–18 (+ Notes)',
          html: `
            <p><strong><span class="en">Multiple Instruction, Multiple Data (MIMD)</span>:</strong> الأعم والأقوى بين التصنيفات الأربعة! لدينا $N$ معالجاً، $N$ تيار تعليمات، و $N$ تيار بيانات؛ كل معالج قابل للبرمجة بالكامل وله وحدة تحكم خاصة به ويعمل <strong>غير متزامن (<span class="en">Asynchronously</span>)</strong> لينفذ برنامجه الخاص على بياناته الخاصة. وتنقسم إلى نوعين:</p>
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> <span class="en">Multiprocessors (Tightly Coupled)</span></div><div class="prop-card-body">MIMD بذاكرة مشتركة (<span class="en">Shared Memory</span>). أمثلة: <span class="en">ENCORE, MULTIMAX, SEQUENT, BALANCE</span>.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> <span class="en">Multi-computers (Loosely Coupled)</span></div><div class="prop-card-body"><ul class="b-list"><li>MIMD بشبكة ترابط (<span class="en">Interconnection Network</span>).</li><li><strong>أمثلة:</strong> <span class="en">Cloud, Grid, Cluster</span>.</li><li><em>ملاحظة:</em> أحياناً يُسمون أنظمة موزعة إذا عملوا معاً لإنجاز مهمة واحدة.</li></ul></div></div>
            </div>

            <p style="margin-top:0.8rem;"><strong>مصفوفة الذاكرة الفيزيائية والمنطقية (سلايد 18 + ملاحظات الدكتورة):</strong></p>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>فيزيائياً \ منطقياً</th><th><span class="en">Logically Shared</span> (تبدو للمبرمج ذاكرة واحدة بمتغيرات مشتركة)</th><th><span class="en">Logically Distributed</span> (يدير المبرمج تمرير الرسائل صراحةً مثل MPI)</th></tr></thead>
                <tbody>
                  <tr><td><strong><span class="en">Physically Shared</span></strong> (مساحة ذاكرة واحدة متصلة بكل المعالجات)</td><td><strong><span class="en">Common Memory</span></strong></td><td><strong><span class="en">Simulated Message Passing</span></strong></td></tr>
                  <tr><td><strong><span class="en">Physically Distributed</span></strong> (لكل معالج ذاكرته الخاصة، في الـ Clusters والسوبركمبيوتر)</td><td><strong><span class="en">Distributed Shared Memory (DSM)</span></strong> (البرمجية تجعلها تبدو مشتركة!)</td><td><strong><span class="en">Message Passing</span></strong> (مثل <span class="en">MPI</span>)</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: 'المقارنة الكاملة: Tightly Coupled vs. Loosely Coupled Systems',
          tocTitle: 'Tightly vs. Loosely Coupled',
          slides: 'Lec 2 · Slides 19–23',
          html: `
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>وجه المقارنة</th><th><span class="en">Tightly Coupled (Multiprocessors)</span></th><th><span class="en">Loosely Coupled (Multi-computers)</span></th></tr></thead>
                <tbody>
                  <tr><td><strong>وسيلة الاتصال</strong></td><td>ذاكرة مشتركة (<span class="en">Shared Memory</span>) عبر ناقل فائق السرعة (<span class="en">High-speed Bus</span>) داخل شاسيه واحد (<span class="en">Single Chassis</span>).</td><td>شبكة ترابط وتمرير رسائل بين الأجهزة على مستوى الـ <span class="en">I/O</span> (<span class="en">Intermachine Messages</span>).</td></tr>
                  <tr><td><strong>التأخير وسرعة البيانات</strong></td><td>تأخير <strong>صغير جداً (<span class="en">Small Delay</span>)</strong> ومعدل بيانات <strong>عالٍ (<span class="en">High Data Rate</span>)</strong>.</td><td>تأخير <strong>كبير (<span class="en">Large Delay</span>)</strong> ومعدل بيانات <strong>أقل (<span class="en">Low Data Rate</span>)</strong>.</td></tr>
                  <tr><td><strong>نظام التشغيل والتفاعل</strong></td><td>تحت تحكم <strong>نظام تشغيل واحد (<span class="en">Single OS</span>)</strong>، وتفاعل قوي على مستويات: العتاد (<span class="en">HW</span>)، نظام التشغيل (<span class="en">OS</span>)، البيانات (<span class="en">Dataset</span>)، وتنفيذ البرنامج.</td><td>كل حاسوب مستقل ويحتاج تعاوناً بين المعالجين على مستوى الـ <span class="en">OS</span> لإتمام نقل البيانات.</td></tr>
                  <tr><td><strong>أمثلة الشبكات (سلايد 20 و 22)</strong></td><td><span class="en">Crossbar Switch</span> و <span class="en">Omega Switching Network</span>.</td><td><span class="en">Grid Multiprocessor</span> و <span class="en">Hypercube Multiprocessor</span> (وكذلك <span class="en">Grid &amp; Clusters</span>).</td></tr>
                  <tr><td><strong>الاستخدام الشائع</strong></td><td>تُستخدم غالباً كـ <strong>أنظمة متوازية (<span class="en">Parallel Systems</span>)</strong> لحل مشكلة واحدة.</td><td>تُستخدم غالباً كـ <strong>أنظمة موزعة (<span class="en">Distributed Systems</span>)</strong> لعدة مهام غير مرتبطة.</td></tr>
                </tbody>
              </table>
            </div>
            <div class="note-box"><strong>ملاحظة جوهرية (سلايد 23):</strong> ليس هذا التقسيم مطلقاً دائماً! يمكن بناء نظام <strong><span class="en">Physically Loosely Coupled</span></strong> لكنه <strong><span class="en">Logically Tightly Coupled</span></strong> باستخدام أدوات نظام التشغيل (مثل الـ <span class="en">Grid</span> والـ <span class="en">Clusters</span> التي تتعاون بنظام تشغيل موحّد يوزّع المهام ويضمن تزامنها لإنجاز مهمة واحدة!).</div>
            <div class="svg-wrap">
              <svg viewBox="0 0 680 185" width="680">
                <!-- Left: Tightly Coupled -->
                <rect x="12" y="10" width="318" height="165" rx="12" fill="#0d1526" stroke="#3b82f6" stroke-width="1.5"/>
                <text x="171" y="30" fill="#93c5fd" font-size="11.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Tightly Coupled (Shared Memory)</text>
                <rect x="34" y="45" width="70" height="30" rx="6" fill="#1e3a8a" stroke="#60a5fa"/><text x="69" y="64" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">CPU 1</text>
                <rect x="136" y="45" width="70" height="30" rx="6" fill="#1e3a8a" stroke="#60a5fa"/><text x="171" y="64" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">CPU 2</text>
                <rect x="238" y="45" width="70" height="30" rx="6" fill="#1e3a8a" stroke="#60a5fa"/><text x="273" y="64" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">CPU N</text>
                <line x1="69" y1="75" x2="69" y2="100" stroke="#60a5fa" stroke-width="2"/>
                <line x1="171" y1="75" x2="171" y2="100" stroke="#60a5fa" stroke-width="2"/>
                <line x1="273" y1="75" x2="273" y2="100" stroke="#60a5fa" stroke-width="2"/>
                <rect x="34" y="96" width="274" height="16" rx="4" fill="#1d4ed8"/><text x="171" y="108" fill="#fff" font-size="9.5" font-weight="700" text-anchor="middle">High-Speed Bus / Crossbar / Omega</text>
                <line x1="171" y1="112" x2="171" y2="128" stroke="#60a5fa" stroke-width="2"/>
                <rect x="66" y="128" width="210" height="34" rx="7" fill="#064e3b" stroke="#34d399"/><text x="171" y="149" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">Common Shared Memory (Single OS)</text>
                <!-- Right: Loosely Coupled -->
                <rect x="350" y="10" width="318" height="165" rx="12" fill="#0d1526" stroke="#f59e0b" stroke-width="1.5"/>
                <text x="509" y="30" fill="#fde68a" font-size="11.5" font-weight="700" text-anchor="middle" font-family="Inter,sans-serif">Loosely Coupled (Message Passing)</text>
                <rect x="372" y="45" width="76" height="48" rx="7" fill="#1e293b" stroke="#f59e0b"/><text x="410" y="65" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">P1 + M1</text><text x="410" y="82" fill="#cbd5e1" font-size="9" text-anchor="middle">Private Mem</text>
                <rect x="471" y="45" width="76" height="48" rx="7" fill="#1e293b" stroke="#f59e0b"/><text x="509" y="65" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">P2 + M2</text><text x="509" y="82" fill="#cbd5e1" font-size="9" text-anchor="middle">Private Mem</text>
                <rect x="570" y="45" width="76" height="48" rx="7" fill="#1e293b" stroke="#f59e0b"/><text x="608" y="65" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">PN + MN</text><text x="608" y="82" fill="#cbd5e1" font-size="9" text-anchor="middle">Private Mem</text>
                <line x1="410" y1="93" x2="410" y2="122" stroke="#f59e0b" stroke-width="2"/>
                <line x1="509" y1="93" x2="509" y2="122" stroke="#f59e0b" stroke-width="2"/>
                <line x1="608" y1="93" x2="608" y2="122" stroke="#f59e0b" stroke-width="2"/>
                <rect x="372" y="122" width="274" height="38" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="509" y="140" fill="#fef3c7" font-size="10.5" font-weight="700" text-anchor="middle">Message Passing Network</text><text x="509" y="154" fill="#fde68a" font-size="9" text-anchor="middle">(Grid / Hypercube / Cluster / Cloud)</text>
              </svg>
              <div class="svg-caption">الفرق البصري بين Tightly Coupled (ذاكرة مشتركة) و Loosely Coupled (تمرير رسائل — Lec 2 · Slides 18–22)</div>
            </div>
          `
        }
      ]
    },

    // ==================== LESSON 1-3 (Lecture 3: Slides 1–38) ====================
    {
      id: 'ch1-3',
      title: 'التوازي والتزامن، المركزية واللامركزية، الخصائص الـ 10، وقانون Amdahl',
      slides: 'Lecture 3 · Slides 1–38',
      overview: 'المصطلحات المشابهة (Parallel vs Concurrent، Centralized vs Decentralized)، مميزات وعيوب الأنظمة الموزعة، الخصائص الـ 10 كاملةً ومشاكل التزامن الـ 4، أنواع الشفافية الـ 8، قوانين Speedup و Efficiency، قانون Amdahl بجميع أمثلته، وعوامل تقييد التسريع.',
      sections: [
        {
          title: 'المصطلحات المشابهة: Parallel Computing vs. Concurrent Computing',
          tocTitle: 'Parallel vs. Concurrent',
          slides: 'Lec 3 · Slides 10–14 (+ Notes)',
          html: `
            <p>أربعة مصطلحات قريبة من الأنظمة الموزعة: <code>Parallel Systems</code>، <code>Concurrent Systems</code>، <code>Networked Systems</code>، و <code>Decentralized Systems</code>.</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">1</span> الحوسبة المتوازية (<span class="en">Parallel Computing</span>)</div>
                <div class="prop-card-body">
                  تنفيذ عدة عمليات <strong>في نفس اللحظة فعلياً (<span class="en">Simultaneously</span>)</strong> عبر تقسيم المشكلة الكبيرة لمهام فرعية متشابهة تُحل بالتوازي ثم تُدمج نتائجها.
                  <ul>
<li><strong>أنواع التوازي الأربعة (سلايد 11 + ملاحظات):</strong><ol class="v-list"><li><span class="v-num">1</span><div><strong><span class="en">Bit-level</span></strong> (زيادة عدد البتات مثل 64-bit مقابل 32-bit)</div></li><li><span class="v-num">2</span><div><strong><span class="en">Instruction-level</span></strong> (تنفيذ عدة تعليمات في نفس الدورة)</div></li><li><span class="v-num">3</span><div><strong><span class="en">Data Parallelism</span></strong> (نفس العملية على ملايين الصور/البيانات)</div></li><li><span class="v-num">4</span><div><strong><span class="en">Task Parallelism</span></strong> (تنفيذ مهام مختلفة كالحساب والتخزين والعرض معاً).</div></li></ol></li>
                    <li><strong>لماذا زاد الاهتمام بها حديثاً؟ (سلايد 12):</strong> قيود فيزيائية منعت الاستمرار في <strong>رفع تردد المعالج (<span class="en">Frequency Scaling</span>)</strong> بسبب <strong>استهلاك الطاقة وتوليد الحرارة وصعوبة التبريد</strong> ← فصار الحل هو <strong>المعالجات متعددة الأنوية (<span class="en">Multi-Core Processors</span>)</strong>!</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">2</span> الحوسبة المتزامنة (<span class="en">Concurrent Systems</span>)</div>
                <div class="prop-card-body">
                  إدارة وتشغيل مهمتين أو أكثر في <strong>فترات زمنية متداخلة (<span class="en">Overlapping Time Periods</span>)</strong> منطقياً (قد تتناوب على معالج واحد).
                  <ul>
                    <li><strong>أمثلتها:</strong> أنظمة التشغيل (<span class="en">OS — Multitasking</span>) وقواعد البيانات (<span class="en">DBMS</span>).</li>
                    <li><strong>خصائصها (سلايد 13):</strong> تعمل <strong>باستمرار (<span class="en">Indefinite Operation</span>)</strong> مع <strong>تعافٍ تلقائي من الأعطال (<span class="en">Automatic Recovery</span>)</strong> ولا تتوقف فجأة، وتحتاج <strong>حكَماً/منسقاً (<span class="en">Arbiter</span>)</strong> لتنظيم الموارد المشتركة ومنع التعارض.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="note-box"><strong>الفرق الحاسم (سلايد 14):</strong> يمكن وجود <strong>توازي بلا تزامن</strong> (مثل <span class="en">Bit-level Parallelism</span>)، ويمكن وجود <strong>تزامن بلا توازي</strong> (مثل تعدد المهام بالـ <span class="en">Time-Sharing</span> على معالج أحادي النواة <span class="en">Single-Core CPU</span>!). كما أن العمليات في <span class="en">Concurrent Computing</span> غالباً لا تخدم نفس المهمة، وعندما تتعاون (كما في الأنظمة الموزعة) تحتاج إلى <span class="en">Inter-Process Communication (IPC)</span>.</div>
          `
        },
        {
          title: 'الأنظمة المركزية (Centralized) مقابل اللامركزية (Decentralized)',
          tocTitle: 'Centralized vs. Decentralized',
          slides: 'Lec 3 · Slides 15–17 (+ Notes)',
          html: `
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>المعيار</th><th>النظام المركزي (<span class="en">Centralized System</span>)</th><th>النظام اللامركزي (<span class="en">Decentralized System</span>)</th></tr></thead>
                <tbody>
                  <tr><td><strong>الهيكل واتخاذ القرار</strong></td><td>معمارية <span class="en">Client/Server</span>: العملاء يتصلون مباشرة بسيرفر مركزي واحد. مكوناته: <code>Node</code> + <code>Server</code> + <code>Communication Link</code>.</td><td>كل عقدة (<span class="en">Node</span>) تتخذ قرارها بنفسها؛ السلوك النهائي هو محصلة قرارات العقد دون كيان واحد مركزي.</td></tr>
                  <tr><td><strong>قابلية التوسع (<span class="en">Scaling</span>)</strong></td><td><strong>توسع رأسي فقط (<span class="en">Vertical Scaling Only</span>)</strong>؛ التوسع الأفقي يناقض فكرة الكيان المركزي الواحد!</td><td><strong>وحدات مركزية متعددة (<span class="en">Multiple Central Units</span>)</strong> تستقبل الاتصالات وتدعم التوسع بمرونة.</td></tr>
                  <tr><td><strong>القيود / الخصائص</strong></td><td><ol class="v-list"><li><span class="v-num">1</span><div>لا يمكن التوسع الرأسي بعد حد معين</div></li><li><span class="v-num">2</span><div><strong>اختناقات (<span class="en">Bottlenecks</span>)</strong> عند ذروة الزوار (كالتخفيضات Sale) لأن للسيرفر عدداً محدوداً من الـ <span class="en">Ports</span>، مما يعرضه لهجمات <strong><span class="en">DoS</span></strong> (من جهاز واحد) و <strong><span class="en">DDoS</span></strong> (من أجهزة موزعة حول العالم).</div></li></ol></td><td><ol class="v-list"><li><span class="v-num">1</span><div><strong><span class="en">Lack of Global Clock</span></strong> (كل عقدة بساعتها الخاصة)</div></li><li><span class="v-num">2</span><div><strong><span class="en">Multiple Central Units</span></strong></div></li><li><span class="v-num">3</span><div><strong><span class="en">Dependent Failure of Components</span></strong>: سقوط عقدة مركزية يعطل <em>جزءاً</em> من النظام وليس النظام كله.</div></li></ol></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: 'مميزات وعيوب الأنظمة الموزعة مقارنة بالمركزية',
          tocTitle: 'مميزات وعيوب النظام الموزع',
          slides: 'Lec 3 · Slides 18–19',
          html: `
            <div class="pros-cons-grid">
              <div class="pros-box">
                <div class="box-title">✓ المميزات الست (<span class="en">6 Advantages</span> — سلايد 18)</div>
                <ul>
                  <li><strong>1. الأداء (<span class="en">Performance</span>):</strong> مجموعة معالجات تعطي أداءً أعلى ونسبة سعر/أداء أفضل وقد تفوق الـ Mainframe والسوبركمبيوتر.</li>
                  <li><strong>2. التوزيع المكاني (<span class="en">Distribution</span>):</strong> تطبيقات موزعة بطبيعتها مكانياً (البنوك، التجارة، أنظمة السيارات).</li>
                  <li><strong>3. الاعتمادية وتحمل الأعطال (<span class="en">Reliability / Fault Tolerance</span>):</strong> ينجو النظام عند تعطل بعض الأجهزة.</li>
                  <li><strong>4. النمو التدريجي (<span class="en">Incremental Growth</span>):</strong> إضافة أجهزة جديدة تدريجياً مع زيادة المتطلبات.</li>
                  <li><strong>5. مشاركة البيانات والموارد (<span class="en">Sharing</span>):</strong> جوهرية للبنوك والعمل التعاوني وأنظمة الحجز والطابعات الغالية.</li>
                  <li><strong>6. التواصل (<span class="en">Communication</span>):</strong> يسهّل التواصل المباشر بين البشر.</li>
                </ul>
              </div>
              <div class="cons-box">
                <div class="box-title">✕ العيوب الثلاثة (<span class="en">3 Disadvantages</span> — سلايد 19)</div>
                <ul>
                  <li><strong>1. صعوبة تطوير البرمجيات الموزعة:</strong> تعقيد تصميم أنظمة التشغيل ولغات البرمجة والتطبيقات الموزعة.</li>
                  <li><strong>2. مشاكل الشبكة (<span class="en">Networking Problems</span>):</strong> ضياع الرسائل (<span class="en">Loss of messages</span>) وزيادة الحمل (<span class="en">Overloading</span>).</li>
                  <li><strong>3. مشاكل الأمان (<span class="en">Security Problems</span>):</strong> المشاركة الواسعة تخلق تحديات كبيرة لحماية سرية البيانات.</li>
                </ul>
              </div>
            </div>
          `
        },
        {
          title: 'الخصائص الـ 10 للأنظمة الموزعة (شاملة مشاكل التزامن الـ 4 وتحمل الأعطال)',
          tocTitle: 'الخصائص الـ 10 للنظام الموزع',
          slides: 'Lec 3 · Slides 20–26 (+ Notes)',
          html: `
            <div class="prop-grid">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">01</span> مشاركة الموارد (<span class="en">Resource Sharing</span>)</div><div class="prop-card-body"><ul class="b-list"><li>استخدام أي عتاد أو برمجيات أو بيانات عبر <strong>مدير الموارد (<span class="en">Resource Manager</span>)</strong>.</li><li><strong>مدير الموارد:</strong> وحدة برمجية بسياسات إدارة توفر واجهات تفاعل بين المزود والمستخدم (<span class="en">Client/Server Model</span>).</li></ul></div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">02</span> الانفتاح (<span class="en">Openness</span>)</div><div class="prop-card-body"><ul class="b-list"><li>نشر واجهات مفصلة ودمج مكونات جديدة بسهولة.</li><li>حل اختلاف تمثيل البيانات بين الشركات المختلفة.</li><li>إضافة خدمات جديدة بلا تعطيل أو تكرار.</li></ul></div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">03</span> الشفافية (<span class="en">Transparency</span>)</div><div class="prop-card-body">إخفاء (<span class="en">Concealment</span>) جميع التفاصيل غير الضرورية عن المستخدم ليبدو كحاسوب واحد.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">04</span> القابلية للمشاركة (<span class="en">Shareability</span>)</div><div class="prop-card-body">تمكين الأنظمة المكونة للنظام الموزع من استخدام موارد بعضها البعض.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">05</span> الاستقلالية المحلية (<span class="en">Local Autonomy</span>)</div><div class="prop-card-body">قدرة كل معالج على إدارة موارده المحلية بنفسه.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">06</span> الاعتمادية والإتاحة (<span class="en">Reliability &amp; Availability</span>)</div><div class="prop-card-body">حدوث خلل (<span class="en">Disruption</span>) لا يوقف النظام كله لأن الموارد موزعة على عدة حواسيب.</div></div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">07</span> تحسين الأداء (<span class="en">Improved Performance</span>)</div>
<div class="prop-card-body">عبر <span class="en">Load Balancing</span> و <span class="en">Resource Replication</span>. يتأثر بـ <strong>4 عوامل</strong> (سلايد 23):<ol class="v-list"><li><span class="v-num">1</span><div>أداء كل محطة عمل</div></li><li><span class="v-num">2</span><div>سرعة البنية التحتية للاتصالات</div></li><li><span class="v-num">3</span><div>مدى الاعتمادية (التكرار والاتساق لهما Overhead كبير)</div></li><li><span class="v-num">4</span><div>مرونة توزيع الحمل (تخصيص المعالجات الخاملة تلقائياً).</div></li></ol></div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">08</span> قابلية التوسع (<span class="en">Scalability</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>استغلال العتاد والبرمجيات المضافة بكفاءة.</li>
                    <li>بقاء تكلفة الإضافة والتوسع معقولة.</li>
                    <li>السيطرة على فقدان الأداء مع زيادة المستخدمين والموارد.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">09</span> عدم التجانس (<span class="en">Heterogeneity</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li><strong>العتاد:</strong> <code>Mainframes, PCs</code>.</li>
                    <li><strong>البرمجيات وأنظمة التشغيل:</strong> <code>UNIX, Windows, OS/2, RTOS</code>.</li>
                    <li><strong>أجهزة غير تقليدية:</strong> <code>ATMs, Robots, Switches</code>.</li>
                    <li><strong>الشبكات والبروتوكولات:</strong> <code>Ethernet, FDDI, ATM, TCP/IP, Novell Netware</code>.</li>
                    <li><strong>الحل:</strong> طبقة <strong><span class="en">Middleware</span></strong> لإخفاء عدم التجانس!</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">10</span> تحمل الأعطال (<span class="en">Fault Tolerance</span>)</div>
                <div class="prop-card-body">
                  عبر <code>HW Redundancy</code> و <code>SW Recovery</code> بأسلوبين:
                  <ul class="b-list">
                    <li><strong>إخفاء العطل (<span class="en">Mask the fault</span>):</strong> استمرار العمل بأداء أقل دون فقد بيانات.</li>
                    <li><strong>الفشل اللطيف (<span class="en">Fail gracefully</span>):</strong> توقف متوقع مؤقت بلا فقد بيانات.</li>
                    <li><em>ملاحظة:</em> كلما زادت النسخ زادت الإتاحة وصعُب الاتساق!</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="warn-box">
              <strong>مشاكل التزامن الأربع (<span class="en">Concurrency Problems</span> — سلايد 24 + ملاحظات الدكتورة الكاملة):</strong>
              <ul>
                <li><strong>1. <span class="en">Lost Update</span> (التحديث المفقود):</strong> تعديل أجرته معاملة يضيع لأن معاملة أخرى تكتب فوقه وتلغيه.</li>
                <li><strong>2. <span class="en">Dirty Read / Temporary Update</span> (القراءة المتسخة):</strong> معاملة تعدّل قيمة ثم تفشل، لكن معاملة أخرى قرأت القيمة المعدّلة قبل التراجع عنها!</li>
                <li><strong>3. <span class="en">Incorrect Summary</span> (الملخص الخاطئ):</strong> معاملة تحسب دالة تجميعية (كالمجموع) بينما معاملة أخرى تعدّل السجلات، فتجمع قيماً قبل التحديث وأخرى بعده.</li>
                <li><strong>4. <span class="en">Unrepeatable Read</span> (القراءة غير القابلة للتكرار):</strong> نفس المعاملة تقرأ نفس المتغير مرتين فتحصل على قيمتين مختلفتين!</li>
              </ul>
            </div>
          `
        },
        {
          title: 'أنواع الشفافية الثمانية كاملةً (8 Types of Transparency — Single System Image)',
          tocTitle: 'الشفافية الـ 8 (Single System Image)',
          slides: 'Lec 3 · Slides 27–29',
          html: `
            <p>كيف نُقنع المستخدم بأن مجموعة الأجهزة هي «حاسوب واحد بسيط» (<span class="en">Single System Image</span>)؟ عبر <strong>8 أنواع من الشفافية</strong>:</p>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>#</th><th>نوع الشفافية</th><th>التعريف الدقيق</th><th>المثال من السلايد</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td><strong><span class="en">Access Transparency</span></strong></td><td>الوصول للموارد المحلية والبعيدة بنفس العمليات تماماً.</td><td>تصفح الويب · استعلامات <span class="en">SQL</span></td></tr>
                  <tr><td>2</td><td><strong><span class="en">Location Transparency</span></strong></td><td>لا يعرف المستخدم مكان الموارد ولا يتضمن اسم المورد موقعه.</td><td>صفحات الويب · جداول قواعد البيانات الموزعة</td></tr>
                  <tr><td>3</td><td><strong><span class="en">Migration (Mobility) Transparency</span></strong></td><td>حرية نقل الموارد من موقع لآخر دون تغيير أسمائها.</td><td>صفحات الويب (<span class="en">Web Pages</span>)</td></tr>
                  <tr><td>4</td><td><strong><span class="en">Replication Transparency</span></strong></td><td>إنشاء نسخ إضافية للأداء أو الاعتمادية دون ملاحظة المستخدم (يُوجَّه لأقرب نسخة).</td><td>عدة نسخ لملف يُقرأ منها الأقرب للعميل</td></tr>
                  <tr><td>5</td><td><strong><span class="en">Concurrency Transparency</span></strong></td><td>لا يشعر المستخدم بوجود مستخدمين آخرين حتى لو تشاركوا نفس المورد.</td><td>شبكة الـ <span class="en">ATM</span> · أنظمة <span class="en">DBMS</span></td></tr>
                  <tr><td>6</td><td><strong><span class="en">Failure Transparency</span></strong></td><td>إخفاء الأعطال (<span class="en">Concealment of faults</span>) وإكمال المهام رغم سقوط مكونات.</td><td><span class="en">Database Management System</span></td></tr>
                  <tr><td>7</td><td><strong><span class="en">Performance Transparency</span></strong></td><td>تغيّر الحمل لا يدهور الأداء؛ إعادة تهيئة تلقائية حسب الحمل (صعبة التحقيق).</td><td>إعادة التشكيل التلقائي (<span class="en">Automatic Reconfiguration</span>)</td></tr>
                  <tr><td>8</td><td><strong><span class="en">Scaling Transparency</span></strong></td><td>توسع النظام والتطبيقات في الحجم دون تغيير هيكل النظام أو خوارزميات التطبيق.</td><td><span class="en">World-Wide-Web</span> · قواعد البيانات الموزعة</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: 'الحاجة للحوسبة فائقة الأداء، Speedup & Efficiency، وقانون Amdahl وعوامل تقييد التسريع',
          tocTitle: 'Speedup, Efficiency و Amdahl',
          slides: 'Lec 3 · Slides 30–37',
          html: `
            <p><strong>لماذا نحتاج الحوسبة عالية الأداء (<span class="en">HPC</span> — سلايد 30)؟</strong> التنبؤ بالطقس لـ 24 ساعة يتطلب $10^{12}$ عملية، مما يستغرق <strong>2.7 ساعة</strong> على حاسوب <code>Cray-1</code> (بسرعة $10^8$ عملية/ثانية). وتصنيع مكونات إلكترونية أسرع يصطدم بحد فيزيائي وهو <strong>سرعة الضوء (<span class="en">Speed of Light</span>)</strong> ← إذن الحل الوحيد هو <strong>التوازي (<span class="en">Parallelism</span>)</strong>! <em>(يمكن لنسخة النظام الموزع أن تكون أسرع 3 مرات من الآلة التسلسلية).</em></p>

            <div class="formula-box">
              <div style="font-weight:700;color:#ddd6fe;margin-bottom:0.4rem;">قانونا <span class="en">Speedup</span> و <span class="en">Efficiency</span> (سلايد 31–32):</div>
              $$S_N = \\frac{T_s}{T_p} \\qquad , \\qquad E_N = \\frac{S_N}{N}$$
              <ul>
                <li>$T_s$: زمن <strong>أسرع خوارزمية تسلسلية</strong> على معالج واحد · $T_p$: زمن الخوارزمية المتوازية على $N$ معالجاً.</li>
                <li><strong>المثالي (<span class="en">Linear Speedup</span>):</strong> $S_N = N$ وكفاءة $E_N = 1 = 100\\%$ (وعملياً الكفاءة دائماً $\\le 1$).</li>
                <li><strong>تحذير مهم (سلايد 32):</strong> تعريف $S_N$ بقسمة «زمن الخوارزمية المتوازية على معالج واحد» على زمنها على $N$ معالجاً <strong>مُضلِّل (<span class="en">Misleading</span>)</strong> لأنه يضخّم $T_s$ بسبب عمليات التوازي والتواصل الإضافية فيبالغ في قيمة الـ Speedup!</li>
              </ul>
            </div>
            <div class="example-box"><strong>مثال محلول (سلايد 31):</strong> إذا كان $T_s = 8\\text{ s}$ و $T_p = 2\\text{ s}$ على $N = 5$ معالجات ← $S_5 = 8/2 = 4$ و $E_5 = 4/5 = 0.8 = 80\\%$.</div>

            <div class="formula-box">
              <div style="font-weight:700;color:#ddd6fe;margin-bottom:0.4rem;">قانون أمدال (<span class="en">Amdahl's Law</span> — سلايد 33–36):</div>
              $$\\text{Max Speedup} = \\frac{1}{F + \\frac{1 - F}{P}} \\qquad \\text{وصيغة الرسم (سلايد 34):} \\quad S = \\frac{T + T_O}{T + T_E}, \\quad f_I = \\frac{T_O}{T_E}$$
              <ul>
                <li>$F$: نسبة الجزء التسلسلي الذي لا يقبل التوازي · $(1 - F)$: نسبة الجزء القابل للتوازي · $P$: عدد المعالجات.</li>
                <li><strong>أمثلة السلايد ($90\\%$ متوازٍ، أي $F = 0.1$):</strong>
                  <ul>
                    <li>على $P = 5$ معالجات: $\\frac{1}{0.1 + 0.9/5} = \\mathbf{3.6}$</li>
                    <li>على $P = 10$ معالجات: $\\frac{1}{0.1 + 0.9/10} = \\mathbf{5.3}$ (مضاعفة العتاد زادت السرعة 50% فقط!)</li>
                    <li>على $P = 20$ معالجاً: $\\frac{1}{0.1 + 0.9/20} = \\mathbf{6.9}$ (مضاعفة العتاد مرة أخرى زادت السرعة 30% فقط!)</li>
                    <li>الحد الأقصى عند $P \\to \\infty$: لـ 50% متوازٍ = <strong>2×</strong> · لـ 75% = <strong>4×</strong> · لـ 90% = <strong>10×</strong> · لـ 95% = <strong>20×</strong> (كما في رسمة سلايد 35!).</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div class="svg-wrap">
              <svg viewBox="0 0 640 225" width="640">
                <!-- Axes -->
                <line x1="60" y1="190" x2="585" y2="190" stroke="#64748b" stroke-width="1.6"/>
                <line x1="60" y1="22" x2="60" y2="190" stroke="#64748b" stroke-width="1.6"/>
                <!-- Horizontal grid & Y labels (0..20) -->
                <line x1="60" y1="173" x2="580" y2="173" stroke="#1e293b" stroke-dasharray="4 4"/>
                <text x="50" y="177" fill="#94a3b8" font-size="10" text-anchor="end">2×</text>
                <line x1="60" y1="156" x2="580" y2="156" stroke="#1e293b" stroke-dasharray="4 4"/>
                <text x="50" y="160" fill="#94a3b8" font-size="10" text-anchor="end">4×</text>
                <line x1="60" y1="106" x2="580" y2="106" stroke="#1e293b" stroke-dasharray="4 4"/>
                <text x="50" y="110" fill="#94a3b8" font-size="10" text-anchor="end">10×</text>
                <line x1="60" y1="26" x2="580" y2="26" stroke="#1e293b" stroke-dasharray="4 4"/>
                <text x="50" y="30" fill="#94a3b8" font-size="10" text-anchor="end">20×</text>
                <!-- X labels -->
                <text x="65" y="207" fill="#94a3b8" font-size="9.5" text-anchor="middle">1</text>
                <text x="165" y="207" fill="#94a3b8" font-size="9.5" text-anchor="middle">5</text>
                <text x="245" y="207" fill="#94a3b8" font-size="9.5" text-anchor="middle">10</text>
                <text x="325" y="207" fill="#94a3b8" font-size="9.5" text-anchor="middle">20</text>
                <text x="440" y="207" fill="#94a3b8" font-size="9.5" text-anchor="middle">128</text>
                <text x="560" y="207" fill="#94a3b8" font-size="9.5" text-anchor="middle">∞ (65536)</text>
                <text x="325" y="221" fill="#cbd5e1" font-size="10" font-weight="700" text-anchor="middle">Number of Processors (P)</text>
                <!-- Curves: 95% (green -> 20x), 90% (violet -> 10x), 75% (rose -> 4x), 50% (sky -> 2x) -->
                <path d="M65,181 C140,165 240,120 350,65 C430,36 500,28 575,26" fill="none" stroke="#34d399" stroke-width="2.5"/>
                <text x="520" y="20" fill="#6ee7b7" font-size="10" font-weight="700">95% parallel → Max 20×</text>
                <path d="M65,181 C140,168 230,145 325,132 C410,115 490,108 575,106" fill="none" stroke="#a78bfa" stroke-width="2.5"/>
                <text x="520" y="99" fill="#ddd6fe" font-size="10" font-weight="700">90% parallel → Max 10×</text>
                <circle cx="165" cy="160" r="3.5" fill="#ddd6fe"/><text x="168" y="151" fill="#ddd6fe" font-size="9">3.6×</text>
                <circle cx="245" cy="146" r="3.5" fill="#ddd6fe"/><text x="248" y="138" fill="#ddd6fe" font-size="9">5.3×</text>
                <circle cx="325" cy="132" r="3.5" fill="#ddd6fe"/><text x="328" y="124" fill="#ddd6fe" font-size="9">6.9×</text>
                <path d="M65,181 C150,170 250,160 360,157 L575,156" fill="none" stroke="#fb7185" stroke-width="2.2" stroke-dasharray="5 3"/>
                <text x="520" y="149" fill="#fda4af" font-size="10" font-weight="700">75% parallel → Max 4×</text>
                <path d="M65,181 C140,176 240,174 350,173 L575,173" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
                <text x="520" y="185" fill="#7dd3fc" font-size="10" font-weight="700">50% parallel → Max 2×</text>
              </svg>
              <div class="svg-caption">منحنى قانون Amdahl's Law وحدود التسريع القصوى مهما زاد عدد المعالجات (Lec 3 · Slides 33–36)</div>
            </div>

            <p><strong>العوامل الثلاثة التي تُقيّد التسريع (<span class="en">Factors that Limit Speedup</span> — سلايد 37 + ملاحظات):</strong></p>
            <div class="prop-grid-3">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1</span> عبء البرمجيات (<span class="en">Software Overhead</span>)</div><div class="prop-card-body">يحتوي البرنامج المتوازي على سطور إضافية لـ:<ul class="b-list"><li>تقسيم البيانات.</li><li>حساب المؤشرات (<span class="en">Index calculations</span>).</li><li>إدارة الخيوط (<span class="en">Threads</span>) والمزامنة.</li></ul></div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2</span> موازنة الحمل (<span class="en">Load Balancing</span>)</div><div class="prop-card-body">التسريع محدود دائماً بسرعة <strong>أبطأ عقدة (<span class="en">Slowest Node</span>)</strong>؛ لذا يجب توزيع العمل بالتساوي.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">3</span> عبء الاتصالات (<span class="en">Communication Overhead</span>)</div><div class="prop-card-body">أي وقت يُستهلك في تبادل البيانات بين المعالجات (دون تداخل مع الحساب) يقلل الـ Speedup مباشرة لأن المعالجات لا تحسب أثناءه.</div></div>
            </div>
          `
        }
      ]
    }
  ]
};
