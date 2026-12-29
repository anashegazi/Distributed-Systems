/**
 * Chapter 3: Distributed File System (DFS)
 * Covers 100% of Lecture 5 (35 Slides total + Fig. 5-9 + all Speaker Notes)
 */

export const CH3 = {
  id: 'ch3',
  code: 'Ch.3',
  shortTitle: 'نظام الملفات الموزع',
  title: 'نظام الملفات الموزع (Distributed File System — DFS)',
  lectures: 'Lecture 5',
  totalSlides: 35,
  lessons: [
    // ==================== LESSON 3-1 (Lecture 5: Slides 1–18) ====================
    {
      id: 'ch3-1',
      title: 'أساسيات DFS، الفرق بين File Service و File Server، المتطلبات الـ 8 والمعمارية',
      slides: 'Lecture 5 · Slides 1–18',
      overview: 'الحاجة إلى DFS وتطور أنظمة التخزين عبر 3 حقب، تعريف File System ومهامه الـ 4 ووحداته، الفرق بين File Service و File Server، المتطلبات الـ 8 الكاملة، المعمارية ثلاثية المكونات (Flat File + UFIDs، Directory، Client Module)، والتحكم في الوصول (Capability).',
      sections: [
        {
          title: 'لماذا نحتاج DFS وتطور أنظمة التخزين (1974 → الآن)',
          tocTitle: 'الحاجة لـ DFS وتطور التخزين',
          slides: 'Lec 5 · Slides 4–8',
          html: `
            <p>الهدف الأساسي للنظام الموزع هو ربط المستخدمين بالموارد (والبيانات/الملفات هي أهم الموارد). في سيناريو <code>Server A, B, C</code> (سلايد 5–7): بدون <span class="en">DFS</span> يضطر المستخدمون لتذكّر على أي سيرفر حفظوا ملفاتهم! أما مع <strong><span class="en">Distributed File System (DFS)</span></strong> فيصل المستخدم لملفاته من أي مكان بـ <strong>شفافية الموقع (<span class="en">Location Transparency</span>)</strong> وإتاحة عالية وتحمل أعطال.</p>
            <div class="prop-grid-3">
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1974–1995</span> الجيل الأول</div><div class="prop-card-body">كانت أنظمة الملفات الشبكية مثل <strong><span class="en">NFS</span> (<span class="en">Network File System</span>)</strong> هي أنظمة التخزين الشبكية الوحيدة.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">1995–2007</span> الجيل الثاني</div><div class="prop-card-body">ظهور أنظمة الكائنات الموزعة (<strong><span class="en">CORBA, Java</span></strong>) وانتشار <strong>الويب</strong> فزادت الصورة تعقيداً.</div></div>
              <div class="prop-card"><div class="prop-card-head"><span class="prop-num">2007–Now</span> الجيل الحديث</div><div class="prop-card-body">التركيز على التخزين الضخم القابل للتوسع: <strong><span class="en">Google File System (GFS)</span></strong>، <strong><span class="en">Amazon S3</span></strong>، والتخزين السحابي مثل <strong><span class="en">DropBox</span></strong>.</div></div>
            </div>
          `
        },
        {
          title: 'تعريف نظام الملفات (File System) والفرق الدقيق بين File Service و File Server',
          tocTitle: 'File System و Service vs. Server',
          slides: 'Lec 5 · Slides 9–13',
          html: `
            <p><strong>نظام الملفات (<span class="en">File System</span>):</strong> يخزّن مجموعات بيانات دائمة (<span class="en">Persistent Stored Datasets</span>) بفضاء أسماء هرمي (<span class="en">Hierarchic Namespace</span>) ويوفر واجهة برمجية (<span class="en">API</span>) للوصول والتحديث (تسلسلي مع دعم عشوائي) ومشاركة محمية والوصول المتزامن.</p>
            <ul>
              <li><strong>الملف (<span class="en">File</span>):</strong> مجموعة بيانات لها <strong>رؤية مستخدم (<span class="en">User View / File Structure</span>)</strong> و<strong>رؤية فيزيائية (<span class="en">Physical View / Blocks</span>)</strong>.</li>
              <li><strong>الدليل (<span class="en">Directory</span>):</strong> ملف يربط الأسماء النصية بمعرّفات الملفات الداخلية (<span class="en">Internal File Identifiers</span>).</li>
<li><strong>المهام الأربع لنظام الملفات (سلايد 10):</strong><ol class="v-list"><li><span class="v-num">1</span><div>التسمية وتحديد الموقع (<span class="en">Naming &amp; Locating</span>)</div></li><li><span class="v-num">2</span><div>الوصول للملف (<code>create, delete, open, close, read, write, append</code>)</div></li><li><span class="v-num">3</span><div>التخصيص الفيزيائي (<span class="en">Physical Allocation</span>)</div></li><li><span class="v-num">4</span><div>الأمان والحماية (<span class="en">Security &amp; Protection</span>).</div></li></ol></li>
              <li><strong>وحدات التنفيذ الست لنظام الملفات (<span class="en">6 File System Modules</span> — سلايد 12):</strong>
                <ol class="v-list">
                  <li><span class="v-num">1</span><div><strong><span class="en">Directory Module</span>:</strong> يربط أسماء الملفات بمعرّفاتها (<code>File IDs</code>).</div></li>
                  <li><span class="v-num">2</span><div><strong><span class="en">File Module</span>:</strong> يربط معرّفات الملفات بالملفات الفعلية.</div></li>
                  <li><span class="v-num">3</span><div><strong><span class="en">Access Control Module</span>:</strong> يتحقق من صلاحية العملية المطلوبة.</div></li>
                  <li><span class="v-num">4</span><div><strong><span class="en">File Access Module</span>:</strong> يقرأ أو يكتب بيانات الملف أو خصائصه (<span class="en">Attributes</span>).</div></li>
                  <li><span class="v-num">5</span><div><strong><span class="en">Block Module</span>:</strong> يصل إلى كتل القرص (<span class="en">Disk Blocks</span>) ويخصصها.</div></li>
                  <li><span class="v-num">6</span><div><strong><span class="en">Device Module</span>:</strong> يدير الإدخال والإخراج للقرص (<span class="en">Disk I/O &amp; Buffering</span>).</div></li>
                </ol>
              </li>
            </ul>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>المصطلح</th><th>التعريف الدقيق والفرق (سلايد 13)</th></tr></thead>
                <tbody>
                  <tr><td><strong><span class="en">File Service</span> (خدمة الملفات)</strong></td><td>هي <strong>المواصفة/الواجهة (<span class="en">Specification / Interface</span>)</strong> لما يقدمه نظام الملفات للعملاء (العمليات المتاحة، معاملاتها، وما تفعله) دون معرفة كيف تُنفذ داخلياً (مثل خدمات ملفات Windows).</td></tr>
                  <tr><td><strong><span class="en">File Server</span> (خادم الملفات)</strong></td><td>هو <strong>العملية الفعلية (<span class="en">Process</span>)</strong> التي تعمل على جهاز لتنفيذ وتطبيق خدمة الملفات.</td></tr>
                  <tr><td><strong><span class="en">DFS</span> (مثل <span class="en">SUN NFS &amp; AFS</span>)</strong></td><td>نظام ملفات بتخزين موزع ومستخدمين موزعين؛ قد يحتوي سيرفراً أو أكثر لكنه يظهر كنظام أحادي المعالج. <em>(مثال: سيرفر لـ Unix وآخر لـ DOS، ويمكن لنفس العميل فتح نافذتين لكل منهما معاً بلا تعارض!).</em></td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: 'المتطلبات الثمانية لنظام الملفات الموزع (8 DFS Requirements)',
          tocTitle: 'متطلبات DFS الثمانية',
          slides: 'Lec 5 · Slide 14',
          html: `
            <p>خدمة الملفات هي الأكثر تحميلاً في أي شبكة داخلية (<span class="en">Intranet</span>)، ويجب أن تحقق <strong>8 متطلبات رئيسية</strong>:</p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">1</span> الشفافيات الخمس (<span class="en">Transparencies</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li><strong><span class="en">Access</span>:</strong> نفس العمليات للملفات المحلية والبعيدة.</li>
                    <li><strong><span class="en">Location</span>:</strong> نفس فضاء الأسماء حتى بعد نقل الملف.</li>
                    <li><strong><span class="en">Mobility</span>:</strong> نقل تلقائي بلا تعديل برامج أو جداول العملاء.</li>
                    <li><strong><span class="en">Performance</span>:</strong> أداء مرضٍ عبر أحمال مختلفة.</li>
                    <li><strong><span class="en">Scaling</span>:</strong> توسع سلس لاستيعاب النمو.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">2</span> التزامن (<span class="en">Concurrency</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>تعديلات عميل لا تتعارض مع عملاء آخرين.</li>
                    <li>يُحقَّق عبر العزل (<strong><span class="en">Isolation</span></strong>).</li>
                    <li>أقفال على مستوى الملف أو السجل (<strong><span class="en">File-level / Record-level Locking</span></strong>) لتقليل التنافس.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">3</span> التكرار (<span class="en">Replication</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>الاحتفاظ بعدة نسخ متطابقة لمشاركة الحمل (توسع)، واستجابة محلية أسرع، وتحمل أعطال.</li>
                    <li>بما أن التكرار الكامل صعب، يعطي الـ <strong><span class="en">Caching</span></strong> معظم الفوائد (<strong>ما عدا تحمل الأعطال!</strong>).</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">4</span> عدم التجانس (<span class="en">Heterogeneity</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>وصول العملاء من أي نظام تشغيل (OS) أو عتاد.</li>
                    <li>التوافق مع أنظمة الملفات المختلفة.</li>
                    <li>واجهات <strong><span class="en">API</span> مفتوحة ومنشورة بدقة</strong>.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">5</span> تحمل الأعطال (<span class="en">Fault Tolerance</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>استمرار الخدمة رغم أخطاء أو سقوط العملاء.</li>
                    <li>استئناف العمل بعد تعطل السيرفر.</li>
                    <li>الاستمرار حتى أثناء العطل إذا كانت الخدمة مكررة.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">6</span> الاتساق (<span class="en">Consistency</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>يوفر Unix دلالات التحديث للنسخة الواحدة (<strong><span class="en">One-copy update semantics</span></strong>) محلياً.</li>
                    <li>تحقيقها في DFS مع أداء وتوسع عاليين يمثل تحدياً صعباً.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">7</span> الأمان (<span class="en">Security</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>تحكم بالوصول وخصوصية كما في الملفات المحلية.</li>
                    <li>توثيق هوية المستخدم البعيد وتواصل آمن.</li>
                    <li>حماية الواجهات المفتوحة من <strong>انتحال الهوية (<span class="en">Impersonation</span>)</strong> والهجمات.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">8</span> الكفاءة (<span class="en">Efficiency</span>)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>الهدف الوصول لأداء مقارب لأداء نظام الملفات المحلي (<span class="en">Local File System</span>).</li>
                  </ul>
                </div>
              </div>
            </div>
          `
        },
        {
          title: 'معمارية خدمة الملفات (3 مكونات) والتحكم في الوصول (Capability)',
          tocTitle: 'المعمارية ثلاثية المكونات و Access Control',
          slides: 'Lec 5 · Slides 15–18',
          html: `
            <p>لفصل المسؤوليات بوضوح، تُبنى خدمة الملفات من <strong>3 مكونات رئيسية</strong>:</p>
            <div class="prop-grid-3">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">1</span> <span class="en">Flat File Service</span> (السيرفر)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>ينفذ العمليات على <strong>محتوى الملفات</strong> عبر <strong><span class="en">UFID (Unique File Identifier)</span></strong> (سلسلة بتات طويلة فريدة على مستوى النظام كله).</li>
                    <li><strong>عملياته (6):</strong> <code>Read, Write, Create, Delete, GetAttributes, SetAttributes</code>.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">2</span> <span class="en">Directory Service</span> (السيرفر)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>يربط بين <strong>الأسماء النصية</strong> للملفات وبين <strong><span class="en">UFIDs</span></strong> ويدعم إنشاء المجلدات وإضافة الملفات لها.</li>
                    <li><strong>عملياته (4):</strong> <code>Lookup, AddName, UnName, GetNames</code>.</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">3</span> <span class="en">Client Module</span> (جهاز العميل)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>يدمج الخدمتين في <strong>API موحدة</strong> للتطبيقات (يحاكي عمليات ملفات UNIX).</li>
                    <li>يحتفظ بمواقع السيرفرات على الشبكة.</li>
                    <li>يحسّن الأداء بـ <strong>كاش للكتل الحديثة (<span class="en">Client Cache</span>)</strong>.</li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="svg-wrap">
              <svg viewBox="0 0 680 185" width="680">
                <defs><marker id="dfsArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#38bdf8"/></marker></defs>
                <!-- Client Computer -->
                <rect x="14" y="14" width="230" height="156" rx="12" fill="#0d1526" stroke="#3b82f6" stroke-width="1.5"/>
                <text x="129" y="34" fill="#93c5fd" font-size="11" font-weight="700" text-anchor="middle">Client Computer</text>
                <rect x="34" y="48" width="190" height="36" rx="7" fill="#1e293b" stroke="#64748b"/><text x="129" y="70" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Application Program</text>
                <line x1="129" y1="84" x2="129" y2="104" stroke="#38bdf8" stroke-width="2" marker-end="url(#dfsArr)"/>
                <rect x="34" y="108" width="190" height="46" rx="8" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.6"/>
                <text x="129" y="128" fill="#fff" font-size="11" font-weight="700" text-anchor="middle">Client Module</text>
                <text x="129" y="144" fill="#bfdbfe" font-size="9" text-anchor="middle">Unified API + Local Block Cache</text>
                <!-- Network arrows -->
                <line x1="244" y1="120" x2="364" y2="68" stroke="#38bdf8" stroke-width="2" marker-end="url(#dfsArr)"/>
                <text x="302" y="84" fill="#fde68a" font-size="9" font-weight="700" text-anchor="middle">Name → UFID</text>
                <line x1="244" y1="138" x2="364" y2="138" stroke="#34d399" stroke-width="2" marker-end="url(#dfsArr)"/>
                <text x="304" y="153" fill="#6ee7b7" font-size="9" font-weight="700" text-anchor="middle">File Ops (UFID)</text>
                <!-- Server Computer -->
                <rect x="368" y="14" width="298" height="156" rx="12" fill="#0d1526" stroke="#10b981" stroke-width="1.5"/>
                <text x="517" y="34" fill="#6ee7b7" font-size="11" font-weight="700" text-anchor="middle">Server Computer</text>
                <rect x="386" y="44" width="262" height="48" rx="8" fill="#3b0764" stroke="#a78bfa" stroke-width="1.5"/>
                <text x="517" y="63" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Directory Service (Text Name ↔ UFID)</text>
                <text x="517" y="80" fill="#ddd6fe" font-size="9" text-anchor="middle">Lookup · AddName · UnName · GetNames</text>
                <rect x="386" y="106" width="262" height="50" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>
                <text x="517" y="126" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">Flat File Service (Uses UFIDs)</text>
                <text x="517" y="143" fill="#a7f3d0" font-size="9" text-anchor="middle">Read · Write · Create · Delete · Get/SetAttributes</text>
              </svg>
              <div class="svg-caption">معمارية خدمة الملفات ذات المكونات الثلاثة وجميع عملياتها (Lec 5 · Slides 15–17)</div>
            </div>
            <div class="note-box">
              <strong>التحكم في الوصول (<span class="en">Access Control</span> — سلايد 18):</strong>
              <ol>
                <li>يجب إرسال <strong>هوية المستخدم (<span class="en">User Identity</span>)</strong> مع الطلبات ليُوثّقها السيرفر أولاً.</li>
                <li>بطريقتين: إما فحص الصلاحية عند تحويل الاسم إلى <code>UFID</code> وتشفير النتيجة في <strong>تخويل (<span class="en">Capability</span>)</strong> يُعاد للعميل للاستخدامات اللاحقة (<code>Capability</code> = لكل مستخدم، قائمة الكائنات المسموحة ونوع الوصول المسموح)، <strong>أو</strong> إرسال هوية المستخدم مع كل طلب وفحص الصلاحية في كل عملية ملف!</li>
              </ol>
            </div>
          `
        }
      ]
    },

    // ==================== LESSON 3-2 (Lecture 5: Slides 19–35) ====================
    {
      id: 'ch3-2',
      title: 'نماذج خدمة الملفات، الكاش وسياسات التحديث، Stateless vs. Stateful، و DFS Replication',
      slides: 'Lecture 5 · Slides 19–35',
      overview: 'مقارنة Upload/Download (Caching) و Remote Access (RPC)، أماكن الكاش الأربعة (Disk vs Main Memory)، سياسات الاتساق والتحديث (Write-through vs Delayed-write / Write-on-close)، واجهة Directory، مقارنة Stateless و Stateful و Orphan Detection، و DFS Replication.',
      sections: [
        {
          title: 'نماذج خدمة الملفات: Upload/Download (Cached) مقابل Remote Access (RPC)',
          tocTitle: 'Upload/Download vs. Remote Access',
          slides: 'Lec 5 · Slides 19–21, 26–27',
          html: `
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>المقارنة</th><th>1. <span class="en">Upload / Download (Cached System)</span></th><th>2. <span class="en">Remote Access (Remote Service / RPC)</span></th></tr></thead>
                <tbody>
                  <tr><td><strong>آلية العمل</strong></td><td>عمليتان فقط (<code>read file / write file</code>): يُنقل <strong>الملف كاملاً</strong> للعميل ← يعمل عليه محلياً ← يُعيده للسيرفر عند الانتهاء (مع الاحتفاظ بنسخة أصلية <span class="en">Master Copy</span> بالسيرفر وكاش محلي).</td><td><strong>الملف يبقى على السيرفر</strong>، ويوفر السيرفر عمليات متعددة (<code>open, close, read/write parts, seek, attributes</code>) عبر <strong><span class="en">RPC</span></strong>.</td></tr>
                  <tr><td><strong>المميزات</strong></td><td><ol class="v-list"><li><span class="v-num">1</span><div>وصول محلي فائق السرعة</div></li><li><span class="v-num">2</span><div>تواصل أقل مع السيرفر</div></li><li><span class="v-num">3</span><div>يقلل حمل السيرفر وترافيك الشبكة</div></li><li><span class="v-num">4</span><div>قابلية توسع أعلى</div></li><li><span class="v-num">5</span><div>عبء شبكي كلي أقل (نقل كتلة كبيرة أفضل من طلبات متفرقة كثيرة)</div></li><li><span class="v-num">6</span><div>واجهة بسيطة.</div></li></ol></td><td>مناسب للأجهزة <strong>بلا قرص صلب (<span class="en">Diskless</span>) وذات الذاكرة الصغيرة</strong>، وممتاز عند وجود <strong>نشاط كتابة كثيف (<span class="en">Frequent Writes</span>)</strong>، كما أن الواجهة بين الأجهزة تطابق تماماً واجهة المستخدم المحلية.</td></tr>
                  <tr><td><strong>العيوب والقيود</strong></td><td><ol class="v-list"><li><span class="v-num">1</span><div>قد لا تكفي مساحة العميل للملف وإهدار الوقت/الـ BW لو احتاج جزءاً صغيراً فقط</div></li><li><span class="v-num">2</span><div><strong>مشكلة اتساق الكاش (<span class="en">Cache-Consistency Problem</span>)</strong> وخصوصاً مع الكتابة المتكررة، واختلاف الواجهة السفلية عن العلوية.</div></li></ol></td><td>كل عملية تمر عبر الشبكة ← ضريبة أعلى في ترافيك الشبكة وحمل السيرفر والأداء.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          title: 'أماكن الكاش الأربعة (Fig. 5-9: Disk vs. Main Memory) وسياسات الاتساق والتحديث',
          tocTitle: 'الكاش وسياسات الاتساق والتحديث',
          slides: 'Lec 5 · Slides 22–25',
          html: `
<p><strong>الأماكن الأربعة لتخزين الملفات أو أجزائها (صورة سلايد 22 — <span class="en">Fig. 5-9</span>):</strong></p><ol class="v-list"><li><span class="v-num">1</span><div>قرص السيرفر (<span class="en">Server's Disk</span>)</div></li><li><span class="v-num">2</span><div>الذاكرة الرئيسية للسيرفر (<span class="en">Server's Main Memory</span>)</div></li><li><span class="v-num">3</span><div>الذاكرة الرئيسية للعميل (<span class="en">Client's Main Memory</span>)</div></li><li><span class="v-num">4</span><div>قرص العميل الاختياري (<span class="en">Client's Disk — optional</span>).</div></li></ol>
            <div class="svg-wrap">
              <svg viewBox="0 0 660 145" width="660">
                <line x1="30" y1="115" x2="630" y2="115" stroke="#38bdf8" stroke-width="2.4"/>
                <text x="580" y="133" fill="#7dd3fc" font-size="10.5" font-weight="700" text-anchor="middle">Network</text>
                <!-- 3: Client Main Memory -->
                <rect x="44" y="34" width="112" height="52" rx="8" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.6"/>
                <text x="100" y="55" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">3. Client RAM</text>
                <text x="100" y="72" fill="#bfdbfe" font-size="9" text-anchor="middle">Fastest, Diskless OK</text>
                <line x1="100" y1="86" x2="100" y2="115" stroke="#60a5fa" stroke-width="1.8"/>
                <!-- 4: Client Disk (optional) -->
                <rect x="184" y="34" width="116" height="52" rx="8" fill="#131b2e" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 3"/>
                <text x="242" y="55" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">4. Client Disk</text>
                <text x="242" y="72" fill="#cbd5e1" font-size="9" text-anchor="middle">(Optional · Reliable)</text>
                <line x1="156" y1="60" x2="184" y2="60" stroke="#94a3b8" stroke-width="1.6"/>
                <!-- 2: Server Main Memory -->
                <rect x="356" y="34" width="116" height="52" rx="8" fill="#3b0764" stroke="#a78bfa" stroke-width="1.6"/>
                <text x="414" y="55" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">2. Server RAM</text>
                <text x="414" y="72" fill="#ddd6fe" font-size="9" text-anchor="middle">Speeds Disk I/O</text>
                <line x1="414" y1="86" x2="414" y2="115" stroke="#a78bfa" stroke-width="1.8"/>
                <!-- 1: Server Disk -->
                <rect x="502" y="34" width="116" height="52" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="1.8"/>
                <text x="560" y="55" fill="#fff" font-size="10.5" font-weight="700" text-anchor="middle">1. Server Disk</text>
                <text x="560" y="72" fill="#a7f3d0" font-size="9" text-anchor="middle">Master Copy</text>
                <line x1="472" y1="60" x2="502" y2="60" stroke="#34d399" stroke-width="1.8"/>
                <text x="170" y="20" fill="#93c5fd" font-size="10.5" font-weight="700" text-anchor="middle">Client Side</text>
                <text x="488" y="20" fill="#6ee7b7" font-size="10.5" font-weight="700" text-anchor="middle">Server Side</text>
              </svg>
              <div class="svg-caption">Fig. 5-9: الأماكن الأربعة لتخزين الملفات أو الكاش (Lec 5 · Slide 22)</div>
            </div>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">Disk</span> مميزات <span class="en">Disk Caches</span> (سلايد 23)</div>
                <div class="prop-card-body">أكثر اعتمادية (<span class="en">More Reliable</span>): البيانات تظل موجودة على القرص أثناء التعافي من الأعطال ولا تحتاج لإعادة جلبها!</div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">RAM</span> مميزات <span class="en">Main-Memory Caches</span> (سلايد 23)</div>
<div class="prop-card-body"><ol class="v-list"><li><span class="v-num">1</span><div>تسمح بمحطات عمل بلا قرص (<span class="en">Diskless</span>)</div></li><li><span class="v-num">2</span><div>وصول أسرع للبيانات</div></li><li><span class="v-num">3</span><div>تسريع أكبر في الذاكرات الكبيرة</div></li><li><span class="v-num">4</span><div>توحيد آلية الكاش بين السيرفر والعميل لأن كاش السيرفر دائماً في الـ Main Memory!</div></li></ol></div>
              </div>
            </div>

            <p style="margin-top:0.75rem;"><strong>منهجا التحقق من الاتساق (<span class="en">Consistency</span> — سلايد 24):</strong></p>
            <ul>
              <li><strong><span class="en">Client-Initiated Approach</span>:</strong> العميل يبدأ فحص الصلاحية (<span class="en">Validity Check</span>) فيتأكد السيرفر هل النسخة المحلية متسقة مع الأصل.</li>
              <li><strong><span class="en">Server-Initiated Approach</span>:</strong> السيرفر يسجل لكل عميل الملفات/الأجزاء المخزنة في كاشه، وعند اكتشاف تعارض محتمل يتفاعل السيرفر تلقائياً.</li>
            </ul>

            <p style="margin-top:0.75rem;"><strong>سياسات تحديث الكاش (<span class="en">Cache Update Policy</span> — سلايد 25):</strong></p>
            <div class="prop-grid">
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">1</span> <span class="en">Write-Through</span></div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>تُكتب البيانات فوراً لقرص السيرفر لحظة وضعها في أي كاش، فيرى أي عميل آخر أحدث نسخة فوراً.</li>
                    <li><strong>الميزة:</strong> موثوق جداً (<span class="en">Reliable</span>).</li>
                    <li><strong>العيب:</strong> أداء ضعيف (<span class="en">Poor Performance</span>).</li>
                  </ul>
                </div>
              </div>
              <div class="prop-card">
                <div class="prop-card-head"><span class="prop-num">2</span> <span class="en">Delayed-Write</span> (له صورتان)</div>
                <div class="prop-card-body">
                  <ul class="b-list">
                    <li>تُكتب التعديلات في الكاش ثم تُرسل للسيرفر لاحقاً (سريعة جداً وبعض التعديلات قد تُستبدل فلا تُكتب أصلاً).</li>
                    <li><strong>العيب:</strong> ضعيفة الاعتمادية (تضيع البيانات لو سقط جهاز العميل).</li>
                    <li><strong><span class="en">Variation 1</span>:</strong> مسح دوري للكاش وتفريغ (<span class="en">Flush</span>) الكتل المعدلة منذ آخر مسح.</li>
                    <li><strong><span class="en">Variation 2 (Write-on-Close)</span>:</strong> إرسال البيانات للسيرفر عند <strong>إغلاق الملف</strong> (الأفضل للملفات المفتوحة لفترات طويلة والمعدلة كثيراً!).</li>
                  </ul>
                </div>
              </div>
            </div>
          `
        },
        {
          title: 'واجهة Directory Server، مقارنة Stateless vs. Stateful File Server، و DFS Replication',
          tocTitle: 'Directory و Stateless/Stateful و Replication',
          slides: 'Lec 5 · Slides 28–34 (+ Notes)',
          html: `
            <p><strong>واجهة خادم الدليل (<span class="en">Directory Server Interface</span> — سلايد 28):</strong></p>
            <ul class="b-list">
              <li><strong>العمليات:</strong> إنشاء وحذف الأدلة، تسمية وإعادة تسمية الملفات، ونقل الملفات بين الأدلة (محلياً أو بعيداً).</li>
              <li><strong>أسلوب التسمية:</strong> إما بجزأين يحدد الثاني النوع (مثل <code>prog.c</code> أو <code>amany.doc</code>)، أو بـ <strong>صفة صريحة (<span class="en">Explicit Attribute</span>)</strong>.</li>
              <li><strong>التنظيم:</strong> يمكن للدليل أن يحتوي أدلة فرعية، وعند عرضه يُظهر الملفات داخله فقط.</li>
            </ul>

            <p style="margin-top:0.75rem;"><strong>المقارنة الكاملة: <span class="en">Stateless</span> vs. <span class="en">Stateful File Server</span> (سلايدات 29–32):</strong></p>
            <div class="tbl-wrap">
              <table class="doc-tbl">
                <thead><tr><th>المعيار</th><th><span class="en">Stateless File Server</span></th><th><span class="en">Stateful File Server</span></th></tr></thead>
                <tbody>
                  <tr><td><strong>حفظ الحالة بين الطلبات</strong></td><td><strong>لا يحتفظ بأي معلومات</strong> عن العميل؛ يمسح جداوله الداخلية فوراً بعد الرد.</td><td><strong>يحتفظ بحالة العميل</strong> في الذاكرة بعد <code>open</code> ويمنحه معرّف اتصال فريد (<span class="en">Connection ID</span>) حتى نهاية الجلسة.</td></tr>
                  <tr><td><strong>شكل الطلب</strong></td><td>كل طلب <strong>مكتفٍ بذاته (<span class="en">Self-contained</span>)</strong>: يحمل اسم الملف الكامل والموضع (<code>Offset</code>)، ولا يحتاج <code>open/close</code>.</td><td>الطلبات اللاحقة تستخدم الـ <code>Connection ID</code> فقط (كما في Unix و Windows).</td></tr>
                  <tr><td><strong>الأداء والميزات</strong></td><td>دعم ضعيف للأقفال والتزامن (<span class="en">Poor support for locking/synchronization</span>).</td><td><strong>أداء أعلى</strong>، وصول أقل للقرص، وقدرة على <strong>القراءة المسبقة (<span class="en">Read-ahead</span>)</strong> للكتل التالية عند الوصول التسلسلي!</td></tr>
                  <tr><td><strong>التعافي من الأعطال (<span class="en">Failure Recovery</span>)</strong></td><td><strong>الفشل والتعافي شبه غير محسوسين</strong>؛ بعد إعادة التشغيل يرد على الطلبات المكتفية بذاتها بلا مشكلة.</td><td>يفقد كل الحالة المتطايرة عند التعطل ← يحتاج <strong>بروتوكول استعادة بالحوار مع العملاء</strong>، ويحتاج <strong><span class="en">Orphan Detection &amp; Elimination</span></strong> (كشف العملاء المنهارين/غير النشطين واسترداد الذاكرة منهم!).</td></tr>
                </tbody>
              </table>
            </div>

            <div class="example-box">
              <strong>التكرار في نظام الملفات الموزع (<span class="en">DFS Replication</span> — سلايد 33–34):</strong> يُنفّذ للملفات المهمة المختارة بوضع كل نسخة على سيرفر مختلف:
              <ul>
<li><strong>المميزات:</strong><ol class="v-list"><li><span class="v-num">1</span><div>تحسين الإتاحة (<span class="en">Availability</span> — نسخ احتياطية)</div></li><li><span class="v-num">2</span><div>تقصير زمن الخدمة (<span class="en">Shorten service time</span>) بتعدد السيرفرات.</div></li></ol></li>
                <li><strong><span class="en">Replication Transparency</span>:</strong> نظام التسمية يربط اسم الملف المكرر بنسخة محددة؛ وجود النسخ مخفي عن الطبقات العليا بينما تُميَّز بأسماء مختلفة في الطبقات السفلى.</li>
                <li><strong>التحديثات (<span class="en">Updates</span>):</strong> بما أن النسخ تمثل نفس الكيان المنطقي، يجب أن ينعكس أي تحديث على نسخة واحدة على <strong>جميع النسخ الأخرى</strong>.</li>
              </ul>
            </div>
          `
        }
      ]
    }
  ]
};
