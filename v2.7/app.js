
let initializeApp,getAuth,signInAnonymously,signInWithCustomToken,getFirestore,doc,setDoc,deleteDoc,addDoc,onSnapshot,collection;

    const I18N = {
      ar: {
        app_name: 'نظام تسليم الشفت',
        app_tagline: 'المنصة الرقمية لتسليم الشفت وإدارة الطوارئ التمريضية',
        cloud_connecting: 'جاري الاتصال...',
        cloud_live: 'متصل بقاعدة Firebase',
        cloud_local: 'وضع محلي متزامن',
        auto_lock_badge: 'قفل تلقائي (3 د)',
        lbl_name: 'اسم الممارس',
        lbl_id: 'الرقم الوظيفي (ID)',
        lbl_role: 'الدور والصلاحية',
        lbl_ward: 'القسم / الجناح',
        role_charge: 'مشرف القسم',
        role_rn: 'ممرض مناوب',
        role_intern: 'طالب امتياز — قراءة فقط',
        btn_bio: 'دخول بالبصمة',
        btn_bio_short: 'بصمة',
        btn_badge_login: 'مسح البطاقة الصحية',
        btn_print_badges: 'مولّد البطاقات الوظيفية للطباعة (3 أدوار)',
        btn_print_badges_short: 'طباعة بطاقات QR',
        badge_modal_title: 'الدخول بالبطاقة الصحية (2FA)',
        badge_step1_desc: 'امسح رمز QR الموجود على البطاقة الوظيفية بالكاميرا أو أدخل الرمز يدوياً لتحديد هويتك وصلاحيتك:',
        btn_scan_badge_cam: 'فتح الكاميرا لمسح البطاقة',
        badge_quick_demo: 'أو اختر بطاقة تجريبية سريعة للعرض:',
        badge_pin_prompt: 'كلمة السر',
        btn_back: 'رجوع',
        btn_confirm_badge_login: 'تأكيد والدخول الآمن',
        print_badges_title: 'مولّد البطاقات الوظيفية للطباعة',
        print_badges_sub: 'اطبع هذه البطاقات الثلاث وامسحها بالكاميرا أثناء العرض المباشر',
        btn_login: 'دخول إلى المنصة',
        btn_unlock: 'فتح القفل',
        btn_cancel: 'إلغاء',
        btn_save_patient: 'حفظ وتوليد رمز QR مشفّر',
        btn_add_patient: 'إضافة مريض جديد',
        btn_demo_patient: 'إضافة حالة تجريبية للعرض فقط',
        btn_start_shift: 'تسجيل بدء الشفت',
        btn_end_shift: 'إنهاء الشفت',
        btn_camera: 'كاميرا',
        btn_print: 'طباعة',
        btn_verify: 'تحقق',
        btn_confirm_sbar: 'تأكيد استلام المريض وتوثيق SBAR',
        btn_save_calc: 'توثيق في سجل التدقيق',
        guide_btn_title: 'شرح استخدام الموقع وأقسامه',
        guide_btn_sub: 'دليل شامل للمشرف والمناوب وطالب الامتياز',
        guide_page_title: 'دليل الاستخدام',
        guide_page_sub: 'شرح متكامل للأقسام، الصلاحيات، وآلية العمل السريري',
        guide_back_login: 'العودة لتسجيل الدخول',
        guide_sec1_title: 'فكرة المنصة والمشكلة التي تحلها',
        guide_sec1_body: 'تستبدل المنصة الرقمية تسليم الشفت الورقي البطيء بنظام رقمي سريع وآمن يعتمد على رموز QR مشفّرة (Token-only) بدون تخزين بيانات شخصية داخل الكود، مع دمج بروتوكول SBAR، إبلاغ كود بلو لحظياً للقسم، حاسبات سريرية دقيقة، وسجل تدقيق كامل.',
        guide_sections_title: 'شرح أقسام التطبيق وطريقة استخدامها',
        g_qr_t: '1. مسح وتوليد QR المشفّر', g_qr_d: 'يحتوي الرمز على معرّف عشوائي (Token) فقط؛ عند تصويره من خارج النظام لا يظهر اسم المريض.',
        g_sbar_t: '2. تسليم الشفت (SBAR)', g_sbar_d: 'بطاقات واضحة للوضع الحالي والخلفية والحساسية والتقييم والتوصيات.',
        g_cb_t: '3. طوارئ كود بلو وإبلاغ القسم', g_cb_d: 'تفعيل بضغطة مطوّلة مع صوت تنبيه ومؤقت حي ومزامنة فورية بين الأجهزة.',
        g_calc_t: '4. الحاسبات الطبية وبنك الدواء', g_calc_d: 'حاسبة الجرعات، معدل المحاليل IV، مقياس الوعي GCS، ومؤشر NEWS2.',
        g_audit_t: '5. سجل التدقيق (Audit Log)', g_audit_d: 'توثيق تلقائي لكل عملية بالوقت واسم الممارس.',
        g_off_t: '6. المزامنة اللحظية', g_off_d: 'تُستخدم Firebase Realtime Database. يتوقف التعديل والحفظ عند انقطاع الاتصال.',
        lock_title: 'تم قفل الجلسة لحماية الخصوصية',
        lock_sub: 'أدخل كلمة السر',
        theme_light: 'فاتح طبي', theme_dark: 'ليلي (الشفت الليلي)', theme_blue: 'أزرق طبي هادئ',
        theme_light_short: 'فاتح', theme_dark_short: 'ليلي', theme_blue_short: 'أزرق',
        nav_home: 'الرئيسية', nav_staff: 'معلومات المناوبين', nav_staff_short: 'المناوبين',
        nav_qr: 'مسح وتوليد QR', nav_calc: 'الحاسبات الطبية', nav_calc_short: 'حاسبة',
        nav_cb: 'كود بلو', nav_audit: 'سجل التدقيق', nav_audit_short: 'السجل', nav_impact: 'الأثر وبنك الدواء',
        shift_elapsed_lbl: 'مدة الشفت الحالي:',
        kpi_patients: 'المرضى', kpi_ready: 'جاهزية SBAR', kpi_critical: 'حالات حرجة',
        patients_title: 'قائمة المرضى', patients_sub: 'تُعرض الأحرف الأولى ورقم السرير فقط',
        empty_patients: 'لا يوجد مرضى مسجلين حالياً',
        empty_patients_sub: 'اضغط على زر «إضافة مريض جديد» لتوليد رمز QR مشفّر وبدء التسليم.',
        filter_all: 'الكل', filter_critical: 'حالة حرجة', filter_isolation: 'عزل', filter_pending: 'بانتظار التسليم',
        modal_add_patient: 'إضافة مريض جديد',
        p_bed: 'رقم السرير *', p_ward: 'الجناح / الغرفة', p_initials: 'الأحرف الأولى *', p_age: 'العمر', p_allergy: 'الحساسية الدوائية',
        staff_title: 'معلومات المناوبين (خاص بمشرف القسم فقط)', staff_sub: 'متابعة الممرضين النشطين وأوقات الشفت والأقسام المخصصة',
        badge_charge_only: 'مشرف القسم فقط',
        th_name: 'الاسم', th_id: 'الرقم الوظيفي', th_role: 'الدور', th_ward: 'القسم', th_start: 'بدء الشفت', th_status: 'الحالة',
        cb_banner_title: 'تنبيه طوارئ كود بلو نشط:', cb_open_screen: 'فتح شاشة الطوارئ',
        cb_sub: 'تنبيه فوري للقسم متزامن لحظياً مع جميع الأجهزة', cb_hold: 'اضغط مطوّلاً للتفعيل (1.5 ثانية)',
        cb_s0: 'تم الإبلاغ', cb_s1: 'في الطريق', cb_s2: 'وصل الفريق', cb_s3: 'تم الإنهاء', cb_end: 'إنهاء البلاغ',
        imp_before: 'التسليم الورقي التقليدي', imp_after: 'التسليم عبر QR المشفّر',
        drug_bank_title: 'بنك المعلومات الدوائية (High-Alert Drugs)'
      },
      en: {
        app_name: 'Shift Handover System',
        app_tagline: 'Digital Nursing Handover & Emergency Alert Platform',
        cloud_connecting: 'Connecting...',
        cloud_live: 'Cloud Live (Firebase)',
        cloud_local: 'Local Sync Mode',
        auto_lock_badge: 'Auto-Lock (3m)',
        lbl_name: 'Nurse Name',
        lbl_id: 'Staff ID',
        lbl_role: 'Role & Access',
        lbl_ward: 'Ward / Unit',
        role_charge: 'Charge Nurse',
        role_rn: 'Registered Nurse (RN)',
        role_intern: 'Intern (Read-Only)',
        btn_bio: 'Biometric Login',
        btn_bio_short: 'Bio',
        btn_badge_login: 'Badge QR Login',
        btn_print_badges: 'Printable Staff ID Badges (3 Roles)',
        btn_print_badges_short: 'Print QR Badges',
        badge_modal_title: 'Hospital ID Badge QR sign-in',
        badge_step1_desc: 'Scan the QR code on your staff badge or enter the token manually to identify your role:',
        btn_scan_badge_cam: 'Open Camera to Scan Badge',
        badge_quick_demo: 'Or select a quick demo badge for presentation:',
        badge_pin_prompt: 'Step 2: Enter password',
        btn_back: 'Back',
        btn_confirm_badge_login: 'Verify & Secure Login',
        print_badges_title: 'Printable Staff ID Badges Generator',
        print_badges_sub: 'Print these 3 badges and scan them live during your presentation',
        btn_login: 'Enter Platform',
        btn_unlock: 'Unlock',
        btn_cancel: 'Cancel',
        btn_save_patient: 'Save & Generate Encrypted QR',
        btn_add_patient: 'Add New Patient',
        btn_demo_patient: 'Add 1 Demo Case (Presentation)',
        btn_start_shift: 'Clock-In Shift',
        btn_end_shift: 'Clock-Out Shift',
        btn_camera: 'Camera',
        btn_print: 'Print',
        btn_verify: 'Verify',
        btn_confirm_sbar: 'Confirm Handover & Log SBAR',
        btn_save_calc: 'Log Result to Audit',
        guide_btn_title: 'How to Use & App Guide',
        guide_btn_sub: 'Full guide for Charge Nurse, RN, and Intern',
        guide_page_title: 'User Guide',
        guide_page_sub: 'Complete overview of modules, RBAC roles, and workflow',
        guide_back_login: 'Back to Login',
        guide_sec1_title: 'Platform Vision & Problem Solved',
        guide_sec1_body: 'Replaces slow paper handovers with encrypted token-only QR scanning, SBAR handover cards, real-time Code Blue ward alerts, clinical calculators, and an immutable Audit Log.',
        guide_sections_title: 'Modules & Usage Guide',
        g_qr_t: '1. Encrypted QR Scanner', g_qr_d: 'Token-only QR codes expose zero patient data if scanned outside the app.',
        g_sbar_t: '2. SBAR Handover', g_sbar_d: 'Structured Situation, Background, Assessment, and Recommendation cards.',
        g_cb_t: '3. Code Blue & Ward Alert', g_cb_d: 'Hold-to-activate (1.5s) with live timer, audio beep, and real-time sync.',
        g_calc_t: '4. Clinical Calculators', g_calc_d: 'Dosage, IV Drip, GCS, and NEWS2 with strict input validation.',
        g_audit_t: '5. Audit Log', g_audit_d: 'Tracks every QR scan, handover, alert, and calculator action.',
        g_off_t: '6. Real-time synchronization', g_off_d: 'Uses Firebase Realtime Database. Editing and saving are paused if the connection is lost.',
        lock_title: 'Session Locked for Privacy',
        lock_sub: 'Enter password',
        theme_light: 'Light Clinical', theme_dark: 'Dark Mode (Night Shift)', theme_blue: 'Soft Medical Blue',
        theme_light_short: 'Light', theme_dark_short: 'Dark', theme_blue_short: 'Blue',
        nav_home: 'Home', nav_staff: 'On-Duty Staff', nav_staff_short: 'Staff',
        nav_qr: 'QR Scanner', nav_calc: 'Calculators', nav_calc_short: 'Calc',
        nav_cb: 'Code Blue', nav_audit: 'Audit Log', nav_audit_short: 'Audit', nav_impact: 'Impact & Drugs',
        shift_elapsed_lbl: 'Active Shift Duration:',
        kpi_patients: 'Patients', kpi_ready: 'SBAR Ready', kpi_critical: 'Critical',
        patients_title: 'Patient List (Anonymized)', patients_sub: 'Bed number & initials only',
        empty_patients: 'No patients registered yet',
        empty_patients_sub: 'Click "Add New Patient" to generate an encrypted QR token and start handover.',
        filter_all: 'All', filter_critical: 'Critical', filter_isolation: 'Isolation', filter_pending: 'Pending',
        modal_add_patient: 'Add New Patient',
        p_bed: 'Bed # *', p_ward: 'Ward / Room', p_initials: 'Initials *', p_age: 'Age', p_allergy: 'Allergies',
        staff_title: 'On-Duty Staff (Charge Nurse Only)', staff_sub: 'Monitor active nurses, shift times, and assigned wards',
        badge_charge_only: 'Charge Nurse Only',
        th_name: 'Name', th_id: 'Staff ID', th_role: 'Role', th_ward: 'Ward', th_start: 'Shift Start', th_status: 'Status',
        cb_banner_title: 'Active Code Blue Alert:', cb_open_screen: 'Open Emergency',
        cb_sub: 'Real-time ward alert synced across devices', cb_hold: 'Hold to Activate (1.5s)',
        cb_s0: 'Reported', cb_s1: 'En Route', cb_s2: 'Arrived', cb_s3: 'Resolved', cb_end: 'Close Alert',
        imp_before: 'Traditional Paper Handover', imp_after: 'Encrypted QR Handover',
        drug_bank_title: 'Clinical Drug Reference (High-Alert)'
      }
    };

    const DRUG_BANK = [];



    const KEYS = { patients: 'phl_patients_v1', staff: 'phl_staff_v1', audit: 'phl_audit_v1', cb: 'phl_cb_v1', lang: 'phl_lang', theme: 'phl_theme' };
    const bc = null;

    let db = null, auth = null, user = null, fbLive = false;
    const appId = typeof __app_id !== 'undefined' ? __app_id : 'pulse-health-life';

    let state = {
      lang: localStorage.getItem(KEYS.lang) || 'ar',
      theme: localStorage.getItem(KEYS.theme) || 'light',
      loggedIn: false,
      profile: { name: '', id: '', role: 'charge_nurse', ward: '' },
      patients: {},
      staff: [],
      audit: [],
      cb: {active:false,step:-1,interventions:[]},
      filter: 'all',
      currentBed: null,
      muted: false
    };

    let lockSec = 180, lockInt = null, shiftActive = false, shiftStart = 0, shiftInt = null;
    let cbTimerInt = null, cbHoldT = null, cbHoldP = null, beepInt = null, html5Qr = null, badgeQrScanner = null, pendingBadge = null, badgePrefilledId = null;

    function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || key; }

    function applyI18n() {
      document.documentElement.lang = state.lang;
      document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.getAttribute('data-i18n');
        if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
      });
      document.getElementById('login-lang-label').textContent = state.lang === 'ar' ? 'English' : 'العربية';
      document.getElementById('header-lang-label').textContent = state.lang === 'ar' ? 'EN' : 'عربي';
      updateRoleUI();
      renderPatients();
      renderStaff();
      renderAudit();
      if(state.loggedIn) renderExtras();
    }

    function playAlertBeep() {
      if (state.muted) return;
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 880;
        gain.gain.value = 0.08;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        setTimeout(() => { osc.stop(); ctx.close(); }, 180);
      } catch (e) {}
    }

    function showToast(msg, type = 'info') {
      const box = document.getElementById('toast-container');
      const cls = type === 'error' ? 'bg-emergency text-white' : type === 'success' ? 'bg-emerald-dark text-white' : 'bg-navy text-white';
      const el = document.createElement('div');
      el.className = `pointer-events-auto px-4 py-3 rounded-2xl shadow-lg text-xs sm:text-sm font-bold ${cls}`;
      el.textContent = uiText(msg);
      box.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }

    function saveLocal() { /* protected data lives only in Firebase, not localStorage */ }
    // Firebase project configuration. Cloud data access remains disabled until
    // server-enforced authentication and role rules are deployed.
    const firebaseConfig = {
      apiKey: "AIzaSyCtvzb_k8rVNyescMGHLRM3O33cGDkxbSQ",
      authDomain: "nabd-shift.firebaseapp.com",
      databaseURL: "https://nabd-shift-default-rtdb.firebaseio.com",
      projectId: "nabd-shift",
      storageBucket: "nabd-shift.firebasestorage.app",
      messagingSenderId: "1060606142994",
      appId: "1:1060606142994:web:eba4d5cad5a6eb5eb746cb"
    };
    async function initFirebase(){await connectCloud()}
    async function pushAudit(action,badge="عملية"){if(frozen)return;await audit(action,badge)}

    function updateRoleUI() {
      const r = state.profile.role;
      const isCharge = r === 'charge_nurse';
      const isIntern = r === 'intern'||!!frozen;
      const badge = document.getElementById('role-badge-header');
      const roleLabels = { charge_nurse: t('role_charge'), rn: t('role_rn'), intern: t('role_intern') };
      badge.textContent = roleLabels[r] || r;
      badge.className='header-role';

      document.getElementById('sidebar-nav-staff').classList.toggle('hidden', !isCharge);
      document.getElementById('mobile-nav-staff').classList.toggle('hidden', !isCharge);
      document.getElementById('mobile-nav-staff').classList.toggle('flex', isCharge);
      document.getElementById('mobile-nav-qr').classList.toggle('hidden', isCharge);

      document.getElementById('btn-add-patient-top').classList.toggle('hidden', isIntern);
      document.getElementById('btn-confirm-sbar').classList.toggle('hidden', isIntern);
      document.getElementById('btn-delete-patient').classList.toggle('hidden', !isCharge);
      document.getElementById('cb-hold-btn').disabled = isIntern;
      document.getElementById('cb-hold-btn').classList.toggle('opacity-50', isIntern);
      document.getElementById('cb-close-box').classList.toggle('hidden', !isCharge);

      ['sbar-s','sbar-b','sbar-a','sbar-r','sbar-hr','sbar-bp','sbar-spo2','sbar-temp','sbar-pain'].forEach(id => {
        const el = document.getElementById(id); if (el) el.disabled = isIntern;
      });
      document.getElementById('sidebar-nurse-name').textContent = state.profile.name;
      document.getElementById('sidebar-nurse-role').textContent = roleLabels[r];
      document.getElementById('sidebar-avatar').textContent = (state.profile.name || 'N').slice(0, 2);
      document.getElementById('sidebar-ward-label').textContent = deptLabel(state.profile.ward);
refresh();
      document.getElementById('audit-scope-label').textContent = isCharge ? ar('سجل القسم الكامل','Full Department Audit Log') : ar('سجل نشاطي','My Activity Audit Log');
    }

    function renderPatients() {
      const box = document.getElementById('patient-list-container');
      const all = Object.values(state.patients);
      document.getElementById('stat-total').textContent = all.length;
      document.getElementById('stat-critical').textContent = all.filter(p => p.critical).length;
      const done = all.filter(p => p.confirmed).length;
      document.getElementById('stat-ready').textContent = all.length ? Math.round((done / all.length) * 100) + '%' : '0%';

      const filtered = all.filter(p => {
        if (state.filter === 'critical') return p.critical;
        if (state.filter === 'isolation') return p.isolation;
        if (state.filter === 'pending') return !p.confirmed;
        return true;
      });

      if (all.length === 0) {
        const canAdd = allowed();
        box.innerHTML = `
          <div class="theme-subtle border-2 border-dashed rounded-3xl p-8 text-center space-y-3">
            <div class="mx-auto w-14 h-14 rounded-2xl bg-slate-200/70 text-slate-500 flex items-center justify-center"><i data-lucide="user-plus" class="w-7 h-7"></i></div>
            <p class="font-extrabold text-base">${t('empty_patients')}</p>
            <p class="text-xs theme-muted max-w-md mx-auto">${t('empty_patients_sub')}</p>
            ${canAdd ? `
              <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
                <button onclick="app.openPatientModal()" class="px-4 py-2.5 rounded-xl bg-emerald hover:bg-emerald-dark text-white text-xs font-extrabold">+ ${t('btn_add_patient')}</button>
              </div>
            ` : ''}
          </div>`;
        lucide.createIcons();
        return;
      }

      box.innerHTML = filtered.map(p => `
        <button onclick="app.openSBAR(this.dataset.bed)" data-bed="${esc(p.bed)}" class="w-full text-start p-4 rounded-2xl theme-subtle border hover:border-emerald flex items-center justify-between gap-3 transition">
          <div>
            <p class="font-extrabold text-sm sm:text-base">${esc(p.bed)} — ${esc(p.initials)} <span class="text-xs font-normal theme-muted">(${esc(deptLabel(p.ward))})</span></p>
            <div class="flex flex-wrap gap-1.5 mt-1.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${p.confirmed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}">${p.confirmed ? ar('تم التسليم','SBAR OK') : ar('بانتظار التسليم','Pending')}</span>
              ${p.allergy && p.allergy !== 'NKA' ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-emergency">${esc(p.allergy==='غير موثّقة'?ar('غير موثّقة','Not recorded'):p.allergy)}</span>` : ''}
              ${p.isolation ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-700">${ar('عزل','Isolation')}</span>` : ''}
              ${p.critical ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emergency text-white">${ar('حرج','Critical')}</span>` : ''}
            </div>
          </div>
          <i data-lucide="chevron-left" class="w-5 h-5 theme-muted"></i>
        </button>`).join('');
      lucide.createIcons();
    }

    function renderQRGrid() {
      const grid = document.getElementById('qr-generator-grid');
      if (!grid) return;
      const arr = Object.values(state.patients);
      if (!arr.length) { grid.innerHTML = `<p class="col-span-full text-center text-xs theme-muted py-6">${t('empty_patients')}</p>`; return; }
      grid.innerHTML = arr.map(p => `
        <div class="theme-subtle border-2 border-dashed rounded-2xl p-4 text-center space-y-2">
          <p class="font-extrabold text-sm">${esc(p.bed)} (${esc(deptLabel(p.ward))})</p>
          <div id="qr-canvas-${esc(p.bed)}" class="mx-auto flex justify-center bg-white p-2 rounded-xl w-fit"></div>
          <p class="text-[11px] font-mono font-bold theme-muted">${p.revoked?uiText('REVOKED'):uiText('ACTIVE')+' • '+esc(p.token)}</p>
          <button onclick="app.openSBAR(this.dataset.bed)" data-bed="${esc(p.bed)}" class="no-print text-[11px] font-bold text-emerald underline">${uiText('Open SBAR')}</button>
        </div>`).join('');
      arr.forEach(p => {
        const el = document.getElementById(`qr-canvas-${esc(p.bed)}`);
        if (!p.revoked && p.token && el && typeof QRCode !== 'undefined') { new QRCode(el, { text: p.token, width: 112, height: 112 }); }
      });
    }

    function renderStaff() {
      const tbody = document.getElementById('staff-table-body');
      if (!tbody) return; if(!state.loggedIn||state.profile.role!=='charge_nurse'){tbody.replaceChildren();return}
      tbody.innerHTML = state.staff.map(s => `
        <tr>
          <td class="p-3 font-bold">${esc(s.name)}</td>
          <td class="p-3 font-mono text-xs">${esc(s.id)}</td>
          <td class="p-3 text-xs">${esc(roleLabel(s.role))}</td>
          <td class="p-3 text-xs">${esc(deptLabel(s.ward))}</td>
          <td class="p-3 text-xs font-mono">${esc(s.startTime)}</td>
          <td class="p-3"><span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">${esc(uiText(s.status))}</span></td>
        </tr>`).join('') || `<tr><td colspan="6" class="p-6 text-center text-xs theme-muted">${uiText('No active staff logged in yet.')}</td></tr>`;
    }

    function renderAudit() {
      const list = document.getElementById('audit-log-list');
      if (!list) return;
      const items = state.profile.role === 'charge_nurse'
        ? state.audit
        : state.audit.filter(a => a.nurseId === state.profile.id);
      list.innerHTML = items.length ? items.map(a => `
        <div class="theme-subtle border rounded-2xl p-3 flex items-start justify-between gap-2">
          <div>
            <p class="text-xs sm:text-sm font-bold">${esc(actionLabel(a.action))}</p>
            <p class="text-[11px] theme-muted">${esc(a.nurse)} · ${esc(a.nurseId)} (${esc(roleLabel(a.role))}) • ${esc(a.ts?dateText(a.ts):a.time)}</p>
          </div>
          <span class="px-2 py-0.5 rounded-full bg-navy/10 text-[10px] font-bold shrink-0">${esc(uiText(a.badge))}</span>
        </div>`).join('') : `<p class="text-center text-xs theme-muted py-6">${uiText('No logs yet.')}</p>`;
    }

    function syncCBUI() {
      const active = !!state.cb.active;
      document.getElementById('global-cb-banner').classList.toggle('hidden', !active);
      document.getElementById('banner-cb-location').textContent = state.cb.location || '';
      document.getElementById('cb-location-display').textContent = state.cb.location || '';
      document.getElementById('cb-timer-card').classList.toggle('emergency-pulse', active);
      document.querySelectorAll('.cb-step-btn').forEach((b, i) => {
        b.className = i <= (state.cb.step ?? -1)
          ? 'cb-step-btn p-2.5 rounded-xl border border-emerald bg-emerald/15 text-emerald-dark text-[11px] font-extrabold'
          : 'cb-step-btn p-2.5 rounded-xl border theme-subtle text-[11px] font-bold';
      });
      document.getElementById('cb-interventions-list').innerHTML = (state.cb.interventions || []).map(x => `<li class="font-semibold">${esc(x)}</li>`).join('') || '<li class="theme-muted">-</li>';

      clearInterval(cbTimerInt); clearInterval(beepInt);
      if (active && state.cb.startedAt) {
        cbTimerInt = setInterval(() => {
          const s = Math.max(0, Math.floor((Date.now() - state.cb.startedAt) / 1000));
          const txt = `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
          document.getElementById('cb-timer').textContent = txt;
          document.getElementById('banner-cb-timer').textContent = txt;
        }, 1000);
        beepInt = setInterval(playAlertBeep, 4000);
      } else {
        document.getElementById('cb-timer').textContent = '00:00';
      }
    }

    function startLockTimer() {
      lastActivity=Date.now();
      clearInterval(lockInt);
      lockSec = 180;
      lockInt = setInterval(() => {
        if (!state.loggedIn) return;
        lockSec--;
        const txt = `${String(Math.floor(lockSec/60)).padStart(2,'0')}:${String(lockSec%60).padStart(2,'0')}`;
        document.getElementById('lock-timer-text').textContent = txt;
if(lockSec<=0)app.lockSessionNow();
      }, 1000);
    }

    // Public API
    window.app = {
      setTheme(theme) {
        state.theme = theme;
        localStorage.setItem(KEYS.theme, theme);
        document.documentElement.setAttribute('data-theme', theme);
        document.getElementById('login-theme-select').value = theme;
        document.getElementById('header-theme-select').value = theme;
      },
      toggleLanguage() {
        state.lang = state.lang === 'ar' ? 'en' : 'ar';
        localStorage.setItem(KEYS.lang, state.lang);
        applyI18n();
      },
      openGuide() { document.getElementById('screen-guide').classList.remove('hidden'); lucide.createIcons(); },
      closeGuide() { document.getElementById('screen-guide').classList.add('hidden'); },
      openBadgeLoginModal() {
        pendingBadge = null; badgePrefilledId = null;

        document.getElementById('badge-token-input').value = '';
        document.getElementById('modal-badge-login').classList.remove('hidden');
        lucide.createIcons();
      },
      closeBadgeLoginModal() {
        if (badgeQrScanner) { try { badgeQrScanner.stop(); } catch (e) {} badgeQrScanner = null; }
        document.getElementById('badge-qr-reader').classList.add('hidden');
        document.getElementById('modal-badge-login').classList.add('hidden');
      },
      startBadgeCameraScanner() {
        const el = document.getElementById('badge-qr-reader');
        el.classList.remove('hidden');
        try {
          badgeQrScanner = new Html5Qrcode('badge-qr-reader');
          badgeQrScanner.start({ facingMode: 'environment' }, { fps: 10, qrbox: 200 }, decoded => {
            badgeQrScanner.stop(); badgeQrScanner = null;
            el.classList.add('hidden');
            document.getElementById('badge-token-input').value = decoded.trim().toUpperCase();
            this.verifyBadgeToken();
          }).catch(() => showToast('Camera unavailable — enter token or pick a demo badge', 'error'));
        } catch (e) { showToast('Camera unavailable', 'error'); }
      },
verifyBadgeToken(){return badgeInput()},
async signIn(e,method){return signedIn(e,method)},
logout(){return leave()},
lockSessionNow(){ $('screen-lock').classList.remove('hidden');if($('dialog').open)$('dialog').close() },
async unlockSession(){if(await verify(current(),$('unlock-pin').value)){ $('screen-lock').classList.add('hidden');lockSec=180 }else fail('كلمة السر غير صحيحة');$('unlock-pin').value=''},
      navigate(v) {
        if (v === 'staff' && state.profile.role !== 'charge_nurse') return showToast('Charge Nurse Only', 'error');
if(v==='calculators'){ $('reason').value='';$('limit').value='';cases();}
        document.querySelectorAll('.view-section').forEach(s => s.classList.add('hidden'));
        document.getElementById(`view-${v}`)?.classList.remove('hidden');
        if (v === 'scanner') renderQRGrid(); if(state.loggedIn)renderExtras();
        lucide.createIcons();
      },
      toggleShiftClock(){return shiftToggle()},
      setPatientFilter(f) {
        state.filter = f;
        document.querySelectorAll('.pfilter-btn').forEach(b => {
          b.className = b.dataset.filter === f ? 'pfilter-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-navy text-white' : 'pfilter-btn px-3 py-1.5 rounded-xl text-xs font-bold theme-subtle border';
        });
        renderPatients();
      },
      openPatientModal() { $('mp-ward').value=state.profile.ward;$('mp-ward').readOnly=true;document.getElementById('modal-patient').classList.remove('hidden'); },
      closePatientModal() { document.getElementById('modal-patient').classList.add('hidden'); },
      async savePatientModal() {
        const bed = document.getElementById('mp-bed').value.trim().toUpperCase();
        const initials = document.getElementById('mp-initials').value.trim();
        if (!bed || !initials) return showToast('Bed & Initials required', 'error');
if(!valid(bed)||state.patients[bed])return fail('رقم السرير غير صالح أو مستخدم');
const token=random();
        const p = {
          bed, initials, token,
          ward: state.profile.ward,
          age: document.getElementById('mp-age').value.trim() || '-',
          allergy: document.getElementById('mp-allergy').value.trim() || 'غير موثّقة',
          critical: document.getElementById('mp-critical').checked,
          isolation: document.getElementById('mp-isolation').checked,
          hr: document.getElementById('mp-hr').value.trim() || '-',
          bp: document.getElementById('mp-bp').value.trim() || '-',
          spo2: document.getElementById('mp-spo2').value.trim() || '-',
          temp: document.getElementById('mp-temp').value.trim() || '-',
          pain: document.getElementById('mp-pain').value.trim() || '-',
          s: document.getElementById('mp-s').value.trim(),
          b: document.getElementById('mp-b').value.trim(),
          a: document.getElementById('mp-a').value.trim(),
          r: document.getElementById('mp-r').value.trim(),
          confirmed: false
        };
        if(!beds[bed])return fail('أضف السرير من خريطة الأسرة أولاً');
        if(!await writeChanges({['patients/'+bed]:{...p,confirmed:false}},'إضافة مريض • '+bed,'QR'))return;
        this.closePatientModal();
        renderPatients(); renderQRGrid();
        showToast(`Saved ${bed} • ${token}`, 'success');
      },
      async addDemoPatient() {
const bed=Object.keys(beds).find(b=>!state.patients[b]),token=random(); if(!bed)return fail('أضف سريراً متاحاً أولاً');
        const p = { bed, ward: 'Ward 4B - 412', initials: 'A. B.', age: '42', allergy: 'Penicillin', critical: false, isolation: true, hr: '84', bp: '130/80', spo2: '97%', temp: '38.1°C', pain: '5/10', s: 'Post-op Day 2 appendectomy.', b: 'HTN, DM Type 2.', a: 'Wound dry, IV 80 mL/hr.', r: 'Monitor vitals q2h.', token, confirmed: false };
        if(!await writeChanges({['patients/'+bed]:{...p,ward:state.profile.ward,demo:true}},'حالة تجريبية • '+bed,'QR'))return;
        renderPatients(); renderQRGrid();
      },
      openSBAR(bed) {
        const p = state.patients[bed]; if (!p) return;
        state.currentBed = bed;
toolsForBed(p);
        document.getElementById('sbar-title').textContent = `SBAR | ${esc(p.bed)} (${esc(p.initials)})`;
        document.getElementById('sbar-meta').textContent = `${esc(deptLabel(p.ward))} • ${ar('الرمز','Token')}: ${p.token}`;
        document.getElementById('sbar-allergy-badge').textContent = p.allergy || 'NKA';
        ['s','b','a','r','hr','bp','spo2','temp','pain'].forEach(k => { document.getElementById(`sbar-${k}`).value = p[k] || ''; });
        this.navigate('sbar');renderHandover();
      },
      async confirmHandover(){return sendHandover()},
      async deleteCurrentPatient(){return discharge()},
      scanManualToken() {
        const tok = document.getElementById('manual-token-input').value.trim().toUpperCase();
const found=Object.values(state.patients).find(p=>!p.revoked&&tok&&p.token===tok);
        if (found) { if(allowed())pushAudit(`QR Scan: ${found.bed}`, 'QR'); this.openSBAR(found.bed); }
        else showToast('Token not found', 'error');
      },
      startCameraScanner() {
        const el = document.getElementById('qr-reader');
        el.classList.remove('hidden');
        try {
          html5Qr = new Html5Qrcode('qr-reader');
          html5Qr.start({ facingMode: 'environment' }, { fps: 10, qrbox: 200 }, decoded => {
            html5Qr.stop(); el.classList.add('hidden');
            document.getElementById('manual-token-input').value = decoded;
            this.scanManualToken();
          }).catch(() => showToast('Camera unavailable — use manual token', 'error'));
        } catch (e) { showToast('Camera unavailable', 'error'); }
      },
      toggleMute() { state.muted = !state.muted; showToast(state.muted ? 'Audio Muted' : 'Audio On', 'info'); },
      startHoldCB(e) {
        if (e) e.preventDefault();
        if (state.profile.role === 'intern' || state.cb.active) return;
        let prog = 0;
        clearInterval(cbHoldP); clearTimeout(cbHoldT);
        cbHoldP = setInterval(() => { prog += 4; document.getElementById('cb-hold-fill').style.width = Math.min(prog, 100) + '%'; }, 60);
        cbHoldT = setTimeout(() => { clearInterval(cbHoldP); this.activateCB(); }, 1500);
      },
      cancelHoldCB() { clearInterval(cbHoldP); clearTimeout(cbHoldT); if (!state.cb.active) document.getElementById('cb-hold-fill').style.width = '0%'; },
      async activateCB(){return alertStart()},
      async updateCBStep(step){return alertStep(step)},
      async logCB(msg){return alertAction(msg)},
      async endCodeBlue(){return alertEnd()},
      switchCalc(tab) {
        ['dosage','iv','scales'].forEach(k => {
          document.getElementById(`calc-${k}`).classList.toggle('hidden', k !== tab);
          document.getElementById(`tab-${k}`).className = k === tab ? 'calc-tab py-3 border-b-2 border-emerald text-emerald' : 'calc-tab py-3 border-b-2 border-transparent theme-muted';
        });
      },
      calcDosage() {
        const w = +document.getElementById('dose-w').value, d = +document.getElementById('dose-d').value, mg = +document.getElementById('dose-mg').value, ml = +document.getElementById('dose-ml').value;
        document.getElementById('dose-res').textContent = (w > 0 && mg > 0 && ml > 0 && d >= 0) ? `${((d * w * 60) / ((mg * 1000) / ml)).toFixed(1)} mL/hr` : '--';
      },
      calcIV() {
        const v = +document.getElementById('iv-v').value, h = +document.getElementById('iv-h').value, f = +document.getElementById('iv-f').value;
        document.getElementById('iv-res').textContent = (v > 0 && h > 0) ? `${(v / h).toFixed(1)} mL/hr | ${Math.round((v * f) / (h * 60))} gtt/min` : '--';
      },
      calcGCS() {
        const s = +document.getElementById('gcs-e').value + +document.getElementById('gcs-v').value + +document.getElementById('gcs-m').value;
        document.getElementById('gcs-res').textContent = `GCS: ${s} / 15`;
      },
      calcNEWS2() {
        const s = +document.getElementById('n2-rr').value + +document.getElementById('n2-spo2').value + +document.getElementById('n2-hr').value;
        document.getElementById('news2-res').textContent = `NEWS2 جزئي: ${s} — للتدريب فقط`;
      },
      async saveAudit(msg, badge) { if(await audit(msg,badge))showToast('تم التوثيق', 'success'); }
    };


const $=id=>document.getElementById(id),val=id=>$(id).value.trim(),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const directory=()=>Object.values(employees),current=()=>me
const valid=x=>/^[A-Z0-9][A-Z0-9_-]{0,31}$/.test(x),fail=m=>showToast(m,'error'),random=()=>crypto.randomUUID().toUpperCase()
const tones={charge_nurse:'#103d60',rn:'#047857',intern:'#7033a0'},role=r=>t('role_'+({charge_nurse:'charge',rn:'rn',intern:'intern'})[r])
let frozen=0,session='',calc='dosage',busy=false
const ar=(a,b)=>state.lang==='ar'?a:b
Object.assign(I18N.ar,{summary:'ملخص الشفت PDF',out:'خروج',nav_staff:'إدارة الموظفين',badge_modal_title:'مسح بطاقة الموظف',badge_step1_desc:'امسح الرمز لتعبئة الرقم الصحي ثم أدخل كلمة السر.',lbl_id:'الرقم الصحي',th_id:'الرقم الصحي',disclaimer:'للتجربة فقط • أدخل الحد المعتمد لنفس الدواء والوحدة. فحص الأسماء نصي ومحدود.'})
Object.assign(I18N.en,{health:'Health ID',secret:'Password',summary:'Shift PDF',out:'Sign out',patient:'Patient',drug:'Drug or fluid',reason:'Clinical override reason',nav_staff:'Staff management',badge_modal_title:'Scan staff card',badge_step1_desc:'Scan to fill your health ID, then enter your password.',th_id:'Health ID',disclaimer:'Demo only • Enter the approved limit for this drug and unit. Limited text matching.'})
const verify=async(e,p)=>{try{await authSdk.reauthenticateWithCredential(auth.currentUser,authSdk.EmailAuthProvider.credential(emailFor(e.id),p));return true}catch{return false}}
const issue=id=>id+':'+random()
const allowed=(admin=false)=>state.loggedIn&&online&&!frozen&&$('screen-lock').classList.contains('hidden')&&me?.enabled===true&&!mustChange&&['rn','charge_nurse'].includes(me.role)&&(!admin||me.role==='charge_nurse')
$('login-id').oninput=()=>{pendingBadge=null;badgePrefilledId=null;$('loginNote').textContent=''}
$('access').onsubmit=async ev=>{ev.preventDefault();if(busy)return;busy=true;try{await cloudLogin()}finally{busy=false}}
function refresh(){
 const setup=false
 $('setup').hidden=!setup;$('scanBadge').hidden=setup
 $('enter').textContent=t('btn_login');$('enter').disabled=!sdkReady
 const intern=state.profile.role==='intern',ro=intern||!!frozen
 $('notice').hidden=!ro;$('notice').textContent=(frozen?ar('عرض اللجنة • لقطة ثابتة','Demo snapshot')+' | ':'')+(intern?role('intern')+' • ':'')+ar('قراءة فقط — لا يمكن التعديل','Read only — editing disabled')
 $('role-badge-header').style.cssText='';updateConnectionHeader()
 document.querySelectorAll('#btn-shift-toggle,#btn-delete-patient,#btn-add-patient-top,#btn-confirm-sbar,#view-calculators button[onclick*="guarded"],#view-codeblue button,#view-codeblue input,#view-codeblue textarea').forEach(el=>el.disabled=ro)
 $('mobile-nav-staff').classList.add('hidden');$('mobile-nav-staff').classList.remove('flex');$('mobile-nav-qr').classList.remove('hidden');$('mobile-nav-qr').parentElement.style.gridTemplateColumns='repeat(5,1fr)'
 document.querySelectorAll('button[onclick*=cards]').forEach(b=>b.disabled=!!frozen);people();if(state.currentBed&&state.patients[state.currentBed])toolsForBed(state.patients[state.currentBed])
 check()
}
function ask(title,content='',done='تأكيد'){
 return new Promise(resolve=>{
 const dialog=$('dialog'),form=$('sheet')
 form.innerHTML='<strong>'+esc(actionLabel(title))+'</strong>'+content+'<small id="err" style="color:#dc2626"></small><button class="act">'+esc(uiText(done))+'</button><button type="button" class="act soft" id="cancel">'+uiText('إلغاء')+'</button>'
 localizeForm(form);
 $('cancel').onclick=()=>dialog.close()
 dialog.onclose=()=>{if(!dialog.open)resolve(null)}
 form.onsubmit=e=>{e.preventDefault();resolve(new FormData(form));dialog.close()}
 dialog.showModal()
 })
}
async function recent27(force=false){
 if(!auth?.currentUser)return false;
 try{const token=await auth.currentUser.getIdTokenResult();if(!force&&Date.now()-Date.parse(token.authTime)<270000)return true}catch{}
 const f=await ask(ar('تأكيد الهوية للعملية الحساسة','Verify identity for sensitive action'),'<label>'+ar('كلمة السر','Password')+'<input type="password" name="pw" required autocomplete="current-password"></label>',ar('تأكيد','Confirm'));
 if(!f)return false;
 const ok=await verify(me,f.get('pw'));$('sheet').replaceChildren();if(!ok)fail(ar('كلمة السر غير صحيحة','Incorrect password'));return ok;
}
async function twice(label,force=false){
 if(!await ask(label,'',ar('تأكيد','Confirm')))return false;
 return recent27(force);
}
const face=e=>e.photo?'<img class="face" alt="'+esc(ar('صورة الموظف','Staff photo'))+'" src="'+esc(e.photo)+'">':'<span class="face avatar-placeholder '+(e.gender==='male'?'male':e.gender==='female'?'female':'neutral')+'" role="img" aria-label="'+esc(ar('صورة رمزية','Default avatar'))+'"><span class="avatar-hair"></span></span>' 
const status=e=>!e.enabled?'DISABLED':e.accountExpiresAt&&e.accountExpiresAt<=Date.now()?'EXPIRED':!e.active?'REVOKED':e.expiresAt&&e.expiresAt<=Date.now()?'EXPIRED':'ACTIVE'
function people(){
 const box=$('people');box.innerHTML=''
 if(!state.loggedIn||state.profile.role!=='charge_nurse')return
 box.innerHTML='<div class="actions"><strong style="flex:1">'+t('nav_staff')+'</strong>'+(frozen?'':'<button class="act" id="addEmp">+ '+ar('إضافة موظف','Add staff')+'</button>')+'<button class="act soft" onclick="app.cards()">'+ar('طباعة الكل','Print all')+'</button></div>'
 if($('addEmp'))$('addEmp').onclick=()=>edit();if(!frozen){const inv=document.createElement('button');inv.className='act soft';inv.textContent=ar('إدارة الدعوات','Manage invitations');inv.onclick=()=>{const old=$('staff-invites');if(old){old.remove();return}const shell=document.createElement('div');shell.id='staff-invites';box.append(shell);loadInvitations(shell)};box.append(inv)}if(!frozen){const scan=document.createElement('button');scan.className='act soft';scan.textContent=ar('مسح / إدخال رمز موظف','Scan / enter employee token');scan.onclick=()=>staffScan();box.append(scan)}
 for(const e of directory().filter(e=>!e.deleted)){
 const row=document.createElement('div');row.className='person'
 row.innerHTML=face(e)+'<div style="flex:1;min-width:135px"><strong>'+esc(e.name)+'</strong> · <bdi>'+esc(e.id)+'</bdi><br>'+esc(deptLabel(e.ward))+' · <b style="color:'+tones[e.role]+'">'+role(e.role)+'</b><br>'+uiText(status(e))+'</div>'
 const more=document.createElement('details');more.className='v27-staff-actions';const summary=document.createElement('summary');summary.textContent='⋮';summary.setAttribute('aria-label',ar('إجراءات الموظف','Staff actions'));const actions=document.createElement('div');more.append(summary,actions);
 function btn(label,fn){const b=document.createElement('button');b.className='act soft';b.textContent=uiText(label);b.onclick=()=>{more.open=false;fn()};actions.append(b)}
 if(!frozen){
 btn(ar('الملف','Profile'),()=>staffDetail(e));btn(ar('تعديل','Edit'),()=>edit(e));if(e.uid!==me.uid&&e.role!=='charge_nurse')btn(e.enabled?'تعطيل الحساب':'تفعيل الحساب',()=>saveEmployee(e,{...e},e.enabled?'تعطيل':'تفعيل'))
 if(!frozen&&e.enabled&&e.active&&(!e.expiresAt||e.expiresAt>Date.now()))btn(ar('إبطال','Revoke'),()=>change(e,'إبطال'))
 btn(ar('تجديد','Renew'),()=>change(e,'تجديد'))
 if(e.id!==state.profile.id&&e.role!=='charge_nurse')btn(ar('حذف','Delete'),()=>change(e,'حذف'))
 }
 if(!frozen&&e.enabled&&e.active&&(!e.expiresAt||e.expiresAt>Date.now()))btn(ar('طباعة','Print'),()=>app.cards(e.id))
 if(actions.childElementCount)row.append(more);box.append(row)
 }
}
async function photo(file){
 const img=await createImageBitmap(file),c=document.createElement('canvas');c.width=c.height=240
 const s=Math.min(img.width,img.height)
 c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,240,240);img.close()
 return c.toDataURL('image/jpeg',.78)
}
async function edit(old){
 if(!allowed(true))return;
 const f=await ask(old?ar('تعديل موظف','Edit employee'):ar('دعوة موظف جديد','Invite new employee'),`
 <label>${ar('الاسم','Name')}<input required name="name" maxlength="60" value="${esc(old?.name)}"></label>
 <label>${ar('الرقم الصحي','Health ID')}<input name="id" required maxlength="32" value="${esc(old?.id)}" ${old?'readonly':''}></label>
 <label>${ar('الجنس للصورة الرمزية','Gender for default avatar')}<select name="gender" required>${genderOptions(old?.gender||'')}</select></label>
 <label>${ar('الدور','Role')}<select name="role">${Object.keys(tones).filter(r=>old?.role==='charge_nurse'?r==='charge_nurse':r!=='charge_nurse').map(r=>'<option value="'+r+'" '+(r===(old?.role||'rn')?'selected':'')+'>'+role(r)+'</option>').join('')}</select></label>
 <label>${ar('نهاية التدريب (إلزامي للامتياز)','Training end date (required for intern)')}<input type="date" name="accountExpires" value="${expiryInput(old?.accountExpiresAt)}"></label>
 ${old?`<label>${ar('انتهاء البطاقة (اختياري)','Card expiry (optional)')}<input type="date" name="expires" value="${expiryInput(old.expiresAt)}"></label><label>${ar('صورة الموظف','Staff photo')}<input name="photo" type="file" accept="image/*"></label><label><input type="checkbox" name="removePhoto">${ar('حذف الصورة واستخدام الصورة الرمزية','Remove photo and use default avatar')}</label>`:''}` ,old?ar('حفظ','Save'):ar('إنشاء دعوة','Create invitation'));
 if(!f)return;
 try{
 const id=String(f.get('id')||'').trim().toUpperCase(),n=String(f.get('name')||'').trim(),r=f.get('role'),gender=f.get('gender'),accountExpiresAt=r==='intern'?endDate(f.get('accountExpires')):0;
 if(!valid(id)||!n||!['male','female'].includes(gender)||r==='intern'&&accountExpiresAt<=Date.now())return fail(ar('تحقق من البيانات وتاريخ نهاية التدريب','Check details and internship end date'));
 if(!old){
  if(!await twice(ar('إصدار دعوة للموظف ','Issue invitation for ')+id)||!allowed(true))return;
  await auth.currentUser.getIdToken(true);
  const v=await fn('createStaffInvitation',{id,name:n,gender,role:r,department,accountExpiresAt});if(v)await presentInvitation(v);
  return;
 }
 const e={...old,name:n,gender,role:r,accountExpiresAt,expiresAt:endDate(f.get('expires'))};
 const file=f.get('photo');if(f.get('removePhoto'))e.photo='';else if(file?.size)e.photo=await photo(file);else e.photo=old.photo||'';
 await commit(old,e,'تعديل');
 }catch{fail(ar('تعذّر حفظ البيانات أو ضغط الصورة','Could not save profile or compress photo'))}
}
async function change(old,action){
 const e={...old,active:action==='تجديد'};if(e.active&&e.expiresAt&&e.expiresAt<=Date.now())return fail('عدّل تاريخ صلاحية البطاقة أولاً')
 if(e.active)e.code=issue(e.id)
 await commit(old,e,action)
}
async function commit(old,e,action,pw){return saveEmployee(old,e,action,pw)}
function toolsForBed(p){
 const el=$('bedTools')
 el.innerHTML='<b class="text-xs">'+uiText(p.revoked?'REVOKED':'ACTIVE')+'</b>'
 if(!allowed(true))return
 for(const renew of p.revoked?[true]:[false,true]){
 const b=document.createElement('button')
 b.className='act soft no-print';b.textContent=renew?ar('تجديد رمز السرير','Renew bed QR'):ar('إبطال رمز السرير','Revoke bed QR')
 b.onclick=async()=>{
 const label=(renew?'تجديد رمز السرير':'إبطال رمز السرير')+' '+p.bed
 if(!await twice(label)||!allowed(true)||state.patients[p.bed]!==p)return
 await auth.currentUser.getIdToken(true);const res=await fn('rotatePatientQR',{bed:p.bed,token:p.token,encounterId:p.encounterId||'',operation:renew?'renew':'revoke'});if(!res?.ok)return;renderQRGrid();if(state.currentBed===p.bed)app.openSBAR(p.bed)
 }
 el.append(b)
 }
}
const paper=$('paper')
async function printNow(guard=()=>true){
 await Promise.all([...paper.querySelectorAll('img')].map(x=>x.decode().catch(()=>{})))
 if(!state.loggedIn||!$('screen-lock').classList.contains('hidden')||!guard()){paper.replaceChildren();return}
 document.body.classList.add('printing');window.print()
}
window.addEventListener('afterprint',()=>{document.body.classList.remove('printing');paper.replaceChildren()})
app.cards=id=>{
 const central=centralRole();
 if(central?(!state.loggedIn||!online||mustChange||!me?.enabled||!$('screen-lock').classList.contains('hidden')):!allowed(true))return;
 const arr=central?[me]:directory().filter(e=>e.enabled&&!e.deleted&&e.active&&(!e.expiresAt||e.expiresAt>Date.now())&&(!e.accountExpiresAt||e.accountExpiresAt>Date.now())&&(!id||id===e.id));
 if(!arr.length)return fail('لا توجد بطاقات فعالة')
 renderStaffBadge(paper,arr,central);printNow()
}
function renderStaffBadge(target,arr,central){
 const cardRoles={hospital_admin:'HOSPITAL ADMIN',charge_nurse:'CHARGE NURSE',rn:'REGISTERED NURSE',intern:'NURSING INTERN',tech_support:'TECHNICAL SUPPORT'};
 const cardTones={hospital_admin:'#9A6A15',charge_nurse:'#17486A',rn:'#087D7B',intern:'#6946A3',tech_support:'#526579'};
 target.innerHTML=arr.map(e=>`<section class="pass badge-v25" style="--tone:${cardTones[e.role]||'#526579'}"><div class="badge-head"><img alt="Qassim University Medical City" src="./medical-city.png"></div><div class="badge-body">${face(e)}<div class="badge-info"><strong class="badge-name" dir="auto">${esc(e.name)}</strong><span class="badge-role">${cardRoles[e.role]||'STAFF'}</span><span class="badge-meta">HEALTH ID <b>${esc(e.id)}</b></span><span class="badge-meta">${esc(central?'ADMINISTRATION':deptLabel(e.ward))}</span></div></div><div class="badge-footer"><div class="matrix"></div><div class="badge-note"><span>SAMPLE</span></div></div></section>`).join('')
 target.querySelectorAll('.matrix').forEach((el,i)=>{
 new QRCode(el,{text:arr[i].id,width:420,height:420,correctLevel:QRCode.CorrectLevel.M})
 const img=document.createElement('img');img.src=el.querySelector('canvas').toDataURL();el.replaceChildren(img)
 })
}
$('summary').onclick=()=>{
 const ps=Object.values(state.patients)
 paper.innerHTML='<h1>'+t('app_name')+' • '+ar('ملخص الشفت','Shift summary')+'</h1>'+esc(state.profile.ward)+' · '+esc(state.profile.name)+' · '+new Date(frozen||Date.now()).toLocaleString()+'<p>'+t('kpi_patients')+' '+ps.length+' | SBAR '+ps.filter(p=>p.confirmed).length+'/'+ps.length+' | '+t('kpi_critical')+' '+ps.filter(p=>p.critical).length+' | '+$('shift-elapsed').textContent+'</p>'+ps.map(p=>`<article><b>${esc(p.bed)} · ${esc(p.initials)} · ${esc(deptLabel(p.ward))} · ${p.confirmed?'✓ SBAR':t('filter_pending')}</b><p>${t('p_allergy')} • ${esc(p.allergy==='غير موثّقة'?ar('غير موثّقة','Not recorded'):p.allergy)}</p>${['s','b','a','r'].map(k=>'<p><b>'+k.toUpperCase()+'</b> — '+esc(p[k]||'–')+'</p>').join('')}</article>`).join('')
 printNow()
}
function cases(){
 const before=$('case').value
 $('case').replaceChildren(new Option(ar('اختر المريض','Select patient'),''))
 Object.values(state.patients).forEach(p=>$('case').add(new Option(p.bed+' • '+p.initials+' • '+(p.allergy==='غير موثّقة'?ar('غير موثّقة','Not recorded'):p.allergy),p.bed)))
 $('case').value=state.currentBed||before;check()
}
$('meds').innerHTML=[...DRUG_BANK.map(d=>d.name),'Penicillin','بنسلين'].map(m=>'<option value="'+esc(m)+'">').join('')
function check(){
 const p=state.patients[val('case')],med=val('med'),limit=Number(val('limit')),dose=calc==='dosage',unit=dose?'mcg/kg/min':'mL/hr'
 $('guard').hidden=calc==='scales'
 $('limitLabel').textContent=ar('الحد الأعلى حسب البروتوكول','Protocol maximum')+' ('+unit+')'
 const value=dose?+val('dose-d'):+val('iv-v')/+val('iv-h'),alerts=[]
 if(p){
 const allergy=(p.allergy||'غير موثّقة').trim()
 const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[^a-zء-ي0-9]/g,'').replace(/penicillin|بنس[يل]+ن|بنسلين|amoxicillin|ampicillin|اموكسيسيلين|امبيسيلين/g,'penicillin')
 if(!/^(NKA|NKDA)$/i.test(allergy)){
 const match=med&&allergy.split(/[,،;/]/).some(s=>norm(s)&&norm(med)&&(norm(med).includes(norm(s))||norm(s).includes(norm(med))))
 alerts.push((match?ar('تطابق محتمل مع الحساسية','Possible allergy match'):ar('راجع الحساسية المسجّلة','Review allergy record'))+' • '+(allergy==='غير موثّقة'?ar('غير موثّقة','Not recorded'):allergy))
 }
 }
 if(!(limit>0))alerts.push(ar('حد البروتوكول غير محدّد','Protocol limit missing'))
 else if(value>limit)alerts.push(ar('تجاوز حد البروتوكول','Above protocol limit')+' • '+value+' > '+limit+' '+unit)
 $('warning').textContent=alerts.join(' | ');$('warning').hidden=$('because').hidden=!alerts.length
 return {p,med,unit,limit,value,alerts}
}
$('view-calculators').addEventListener('input',e=>{
 if(e.target.id==='reason')return
 if(['med','case'].includes(e.target.id))$('limit').value=''
 $('reason').value='';check()
})
const switchTab=app.switchCalc
app.switchCalc=k=>{switchTab(k);calc=k;$('limit').value='';$('reason').value='';check()}
app.guarded=async k=>{
 if(!allowed()||calc!==k)return
 const {p,med,unit,limit,value,alerts}=check(),reason=val('reason'),d=k==='dosage'
 if(!p||!med)return fail(ar('اختر المريض وأدخل الدواء أو المحلول','Select patient and medication or fluid'))
 const inputs=(d?['dose-w','dose-d','dose-mg','dose-ml']:['iv-v','iv-h','iv-f']).map(id=>+val(id))
 if(!inputs.every(x=>x>0&&Number.isFinite(x))||!Number.isFinite(value))return fail('تحقق من القيم')
 d?app.calcDosage():app.calcIV()
 const result=$(d?'dose-res':'iv-res').textContent
 if(result==='—'||/Infinity|NaN|^0\.0 /.test(result))return fail('تحقق من القيم ودقة الناتج')
 if(alerts.length){
 if(!reason){$('reason').focus();return fail('سبب التجاوز السريري إلزامي')}
 if(!await twice(alerts.join(' • ')+' — '+reason,true)||!allowed()||state.patients[p.bed]!==p)return
 }
 if(!await audit([p.bed,med,value+' '+unit,'Max '+(limit||'—'),result,...alerts,alerts.length?'سبب التجاوز السريري • '+reason:''].join(' | '),'Allergy Guard'))return
 $('reason').value='';showToast('تم التوثيق','success')
}
for(const name of ['toggleShiftClock','openPatientModal','savePatientModal','addDemoPatient','confirmHandover','deleteCurrentPatient','startHoldCB','activateCB','updateCBStep','logCB','endCodeBlue','saveAudit']){
 const orig=app[name]
 app[name]=async function(...args){
 const admin=['deleteCurrentPatient','endCodeBlue'].includes(name)
 if(!allowed(admin))return
 if(admin||name==='confirmHandover'){
 const bed=state.currentBed,p=state.patients[bed]
 if(!(admin?await twice(name==='endCodeBlue'?'إغلاق كود بلو':'حذف المريض '+bed):await ask(ar('تأكيد تسليم ','Confirm handover ')+bed,'',ar('تأكيد','Confirm')))||!allowed(admin)||(name!=='endCodeBlue'&&p!==state.patients[bed]))return
 }
 return orig.apply(this,args)
 }
}

// Cloud layer for Nabd Shift. No patient/employee credentials or records persist in browser storage.
const DEPTS={ER:'الطوارئ (ER)',ICU:'العناية المركزة (ICU)'}
let sdkReady=false,online=false,department='',me=null,appSdk,authSdk,dbSdk,secondaryAuth
let employees={},roster={},beds={},handoffs={},shiftRecords={},shiftStatus={},incidents={},listeners=[],unsubConnection
let busyWrite=false,failedLogin=0,loginAfter=0,cbBusy=false
const emailFor=id=>id.toLowerCase()+'@nabd-shift.invalid'
const rows=o=>Object.values(o||{})
const at=p=>dbSdk.ref(db,'departments/'+department+(p?'/'+p:''))
const accountPath=(d,uid)=>dbSdk.ref(db,'departments/'+d+'/employees/'+uid)
const stamp=()=>dbSdk.serverTimestamp()
const dateText=v=>v?new Date(v).toLocaleString('en-GB',{calendar:'gregory',numberingSystem:'latn'}):'—'
const actor=()=>({uid:auth.currentUser.uid,id:me.id,name:me.name,role:me.role})
const escapeObject=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v!==undefined))
function cloudBadge(msg,good=false){
 const e=$('login-cloud-badge');e.textContent=msg;e.style.color=good?'#047857':'#b45309'
}
async function connectCloud(){
 try {
  const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
  ;[appSdk,authSdk,dbSdk]=await Promise.all(['app','auth','database'].map(k=>import(base+k+'.js')))
  const f=appSdk.initializeApp(firebaseConfig)
   // Set only after registering this exact web app and monitoring App Check metrics.
   const appCheckSiteKey='';
   if(appCheckSiteKey){const ac=await import(base+'app-check.js');ac.initializeAppCheck(f,{provider:new ac.ReCaptchaEnterpriseProvider(appCheckSiteKey),isTokenAutoRefreshEnabled:true});}
  auth=authSdk.getAuth(f);await auth.authStateReady()
  db=dbSdk.getDatabase(f)
  const secondary=appSdk.initializeApp(firebaseConfig,'provision')
  secondaryAuth=authSdk.getAuth(secondary);await authSdk.setPersistence(secondaryAuth,authSdk.inMemoryPersistence)
  try{const fs=await import(base+'functions.js');callFn=async(name,data={})=>(await fs.httpsCallable(fs.getFunctions(f),name)(data)).data}catch{}
  sdkReady=true;refresh()
  unsubConnection=dbSdk.onValue(dbSdk.ref(db,'.info/connected'),snap=>{
   online=snap.val()===true
   updateConnectionHeader();
   cloudBadge(online?'Firebase • '+ar('متصل','Connected'):ar('غير متصل بالقاعدة','Database offline'),online)
   if(online&&auth.currentUser&&!state.loggedIn&&!busy&&!restoring&&!inviteMode){restoreLogin()}
   if(state.loggedIn&&!frozen&&!centralRole()){refresh();renderExtras();$('conn-notice').textContent=online?ar('متصل • '+state.profile.ward,'Connected • '+state.profile.ward):ar('الاتصال منقطع — التعديلات متوقفة','Offline — editing paused');$('conn-notice').style.background=online?'#d1fae5':'#fee2e2'}
  })
 }catch(e){console.error(e);sdkReady=false;cloudBadge(ar('تعذّر تهيئة Firebase','Firebase setup failed'));refresh()}
}
function badgeInput(){
 const code=val('badge-token-input').toUpperCase(),parts=code.split(':'),id=parts[0];
 if(!valid(id)||parts.length>2||(parts.length===2&&!/^[A-Z0-9_-]{4,128}$/.test(parts[1])))return fail('رمز البطاقة غير صالح');
 app.closeBadgeLoginModal();pendingBadge=parts.length===2?code:null;badgePrefilledId=id;$('login-id').value=id;
 $('loginNote').textContent=parts.length===2?ar('أدخل كلمة السر للتحقق من البطاقة','Enter password to verify card'):ar('تم تعبئة الرقم الصحي — أدخل كلمة السر','Health ID filled — enter password');
 $('password').focus()
}
async function cloudLogin(){
 if(!sdkReady||!online)return fail('قاعدة البيانات غير متصلة')
 if(Date.now()<loginAfter)return fail('انتظر قليلاً قبل المحاولة التالية')
 const id=val('login-id').toUpperCase(),pw=$('password').value
 if(!valid(id)||!pw)return fail('تحقق من الرقم الصحي وكلمة السر')
 try{
  await authSdk.setPersistence(auth,$('remember').checked?authSdk.browserLocalPersistence:authSdk.browserSessionPersistence);
  const {user:u}=await authSdk.signInWithEmailAndPassword(auth,emailFor(id),pw)
  await finishCloudSignIn(u,id,pendingBadge?'QR + Password':badgePrefilledId===id?'QR autofill + Password':'Password')
 }catch(e){console.warn(e.code||e.message);failedLogin++;if(failedLogin>=5)loginAfter=Date.now()+30000
  if(state.loggedIn){await leave();return}
  await authSdk.signOut(auth).catch(()=>{});me=null;department='';user=null
  $('password').value='';fail(ar('تعذّر الدخول؛ تأكد من بيانات الحساب وربطه بالقسم','Sign-in failed; verify credentials and department assignment'))
 }
}
async function finishCloudSignIn(u,id,method){
  user=u
  const central=await findCentral(u.uid);if(central){if(method==='QR + Password'||central.id!==id)throw new Error('Invalid central account');$('password').value='';pendingBadge=null;badgePrefilledId=null;await signCentral(central,u);return}
  await loadDepartments();
  const results=await Promise.all(Object.keys(DEPTS).map(async d=>({d,p:(await dbSdk.get(accountPath(d,u.uid))).val()})))
  const matches=results.filter(x=>x.p?.enabled===true&&!x.p.deleted&&(!x.p.accountExpiresAt||x.p.accountExpiresAt>Date.now())&&x.p.id===id)
  if(matches.length!==1||!tones[matches[0].p.role])throw new Error('No assigned profile')
  const {d,p}=matches[0]
  if(method==='QR + Password'&&(!p.active||p.code!==pendingBadge||(p.expiresAt&&p.expiresAt<=Date.now()))){
   department=d;me={...p,uid:u.uid};await audit('رفض بطاقة الدخول • رمز أو صلاحية غير صحيحة','أمان').catch(()=>{});throw new Error('Invalid card')
  }
  pendingBadge=null;badgePrefilledId=null;failedLogin=0;loginAfter=0;department=d;me={...p,uid:u.uid};employees={[u.uid]:me}
  $('password').value='';if(await requirePasswordChange())return;await signedIn(me,method);await checkPasswordStatus()
}
function listen(path,fn,critical=true){
 listeners.push(dbSdk.onValue(at(path),snap=>{if(online)lastSynced=Date.now();if(!frozen)fn(snap.val())},e=>{console.error('Read denied',path,e.code);if(critical&&state.loggedIn)leave()}))
}
async function signedIn(e,method){
 state.profile={name:e.name,id:e.id,role:e.role,ward:DEPTS[department]};session=e.revision;state.loggedIn=true
 const mandatory=['patients','beds','roster','handovers','shiftStatus','codeBlue','incidents']
 await Promise.all(mandatory.map(path=>dbSdk.get(at(path))))
 if(e.role==='charge_nurse')await Promise.all(['employees','audits','shifts'].map(path=>dbSdk.get(at(path))))
 else await Promise.all(['audits/'+e.uid,'shifts/'+e.uid].map(path=>dbSdk.get(at(path))))
 listen('employees/'+e.uid,p=>{
  if(!p?.enabled||p.id!==e.id||p.role!==e.role||p.accountExpiresAt&&p.accountExpiresAt<=Date.now()){leave();return}
  me={...p,uid:e.uid};session=p.revision;state.profile.name=p.name;if(e.role!=='charge_nurse')employees={[e.uid]:me};updateRoleUI()
 })
 if(e.role==='charge_nurse')listen('employees',o=>{employees=Object.fromEntries(Object.entries(o||{}).map(([uid,p])=>[uid,{...p,uid}]));people();renderExtras()})
 listen('roster',o=>{roster=o||{};renderStaff();renderExtras()})
 listen('patients',o=>{state.patients=o||{};deriveConfirmations();renderPatients();renderQRGrid();renderExtras()})
 listen('beds',o=>{beds=o||{};renderExtras()})
 listen('handovers',o=>{handoffs=o||{};deriveConfirmations();renderPatients();renderExtras()})
 listen('shiftStatus',o=>{shiftStatus=o||{};syncShift();renderExtras()})
 listen('shifts'+(e.role==='charge_nurse'?'':'/'+e.uid),o=>{shiftRecords=e.role==='charge_nurse'?(o||{}):{[e.uid]:o||{}};renderExtras()})
 listen('audits'+(e.role==='charge_nurse'?'':'/'+e.uid),o=>{let a=e.role==='charge_nurse'?rows(o).flatMap(x=>rows(x)):rows(o);state.audit=a.sort((a,b)=>b.ts-a.ts);renderAudit();renderExtras()})
 listen('codeBlue',o=>{state.cb=o||{active:false,step:-1,interventions:[]};state.cb.interventions=rows(state.cb.interventions);syncCBUI();renderExtras()})
 listen('incidents',o=>{incidents=o||{};renderExtras()})
 $('screen-login').classList.add('hidden');$('app-shell').classList.remove('hidden');$('app-shell').classList.add('flex')
 $('home-welcome').textContent=ar('مرحباً، ','Welcome, ')+e.name
 $('conn-notice').textContent=ar('متصل • ','Connected • ')+DEPTS[department]
 updateRoleUI();startLockTimer();app.navigate('home')
 if(method!=='Session')await audit('Login ('+method+')','أمان').catch(e=>console.error(e))
}
let leaving=false
async function leave(){if(leaving)return;leaving=true;pendingBadge=null;badgePrefilledId=null;state.loggedIn=false;listeners.splice(0).forEach(fn=>fn());clearInterval(lockInt);clearInterval(shiftInt);clearInterval(cbTimerInt);clearInterval(beepInt);await authSdk?.signOut(auth).catch(()=>{});location.reload()}
function auditEntry(action,badge){return {action:String(action).slice(0,1500),badge:String(badge).slice(0,60),nurse:me.name,nurseId:me.id,role:me.role,uid:me.uid,time:new Date().toLocaleTimeString('en-GB'),ts:stamp()}}
async function audit(action,badge){
 if(!me||!online||frozen)return false
 const uid=me.uid,key=dbSdk.push(at('audits/'+uid)).key
 try{await dbSdk.set(at('audits/'+uid+'/'+key),auditEntry(action,badge));return true}catch(e){console.error(e);fail('تعذّر توثيق العملية');return false}
}
async function writeChanges(changes,action,badge='عملية',logExtra={}){
 if(!allowed()||busyWrite){fail('العملية غير متاحة أو جاري الحفظ');return false}
 busyWrite=true
 try{const k=dbSdk.push(at('audits/'+me.uid)).key;await dbSdk.update(at(''),{...changes,['audits/'+me.uid+'/'+k]:{...auditEntry(action,badge),...logExtra}});return true}
 catch(e){console.error(e.code||e.message);fail('لم يتم الحفظ في Firebase — تحقق من الاتصال والصلاحيات');return false}
 finally{busyWrite=false}
}
const publicProfile=e=>({id:e.id,name:e.name,role:e.role,ward:DEPTS[department],enabled:e.enabled===true,uid:e.uid})
async function saveEmployee(old,e,action,pw){
 if(!old||!allowed(true))return;
 if(old.role==='charge_nurse'&&old.uid!==me.uid)return fail(ar('المشرف محمي','Supervisor protected'));
 const operations={'تعديل':'edit','تعطيل':'disable','تفعيل':'enable','إبطال':'revoke','تجديد':'renew','حذف':'delete'},operation=operations[action];
 if(!operation||!await twice(action+' • '+e.name+' • '+e.id)||!allowed(true))return;
 if(employees[old.uid]?.revision!==old.revision)return fail(ar('تغيّرت بيانات الموظف','Profile changed'));
 try{
  await auth.currentUser.getIdToken(true);
  const data={department,uid:old.uid,revision:old.revision||'',operation};
  if(operation==='edit')Object.assign(data,{name:e.name,role:e.role,gender:e.gender,photo:e.photo||'',expiresAt:e.expiresAt||0,accountExpiresAt:e.accountExpiresAt||0});
  const ok=await fn('updateStaffProfile',data);if(ok?.ok)showToast(ar('تم حفظ الموظف','Staff profile saved'),'success');
 }catch{fail(ar('تعذّر حفظ الموظف','Could not save profile'))}
}
function syncShift(){
 const here=shiftStatus[me?.uid],active=!!here?.active
 clearInterval(shiftInt);shiftActive=active;shiftStart=here?.startedAt||0
 const b=$('btn-shift-toggle');b.textContent=t(active?'btn_end_shift':'btn_start_shift')
 b.disabled=!allowed()
 const tick=()=>{const d=active?Math.max(0,Math.floor((Date.now()-shiftStart)/1000)):0;$('shift-elapsed').textContent=[Math.floor(d/3600),Math.floor(d/60)%60,d%60].map(x=>String(x).padStart(2,'0')).join(':')}
 tick();if(active)shiftInt=setInterval(tick,1000)
 state.staff=rows(roster).filter(x=>x.enabled&&shiftStatus[x.uid]?.active).map(x=>({...x,startTime:dateText(shiftStatus[x.uid].startedAt),status:'Active'}));renderStaff()
}
async function shiftToggle(){
 if(!allowed())return
 const cur=shiftStatus[me.uid]
 if(cur?.active){
  const record=shiftRecords[me.uid]?.[cur.shiftId];if(!record)return fail('جاري تحميل المناوبة')
  await writeChanges({['shiftStatus/'+me.uid]:{...cur,active:false,endedAt:stamp()},['shifts/'+me.uid+'/'+cur.shiftId]:{...record,endedAt:stamp()}},'إنهاء المناوبة','مناوبة')
 }else{
  const id=dbSdk.push(at('shifts/'+me.uid)).key
  await writeChanges({['shiftStatus/'+me.uid]:{active:true,shiftId:id,startedAt:stamp()},['shifts/'+me.uid+'/'+id]:{id,uid:me.uid,healthId:me.id,name:me.name,startedAt:stamp()}},'بدء المناوبة','مناوبة')
 }
}
function latest(p){return rows(handoffs[p?.token]).sort((a,b)=>b.startedAt-a.startedAt)[0]}
function deriveConfirmations(){for(const p of rows(state.patients)){const h=latest(p);p.confirmed=h?.status==='complete';}}
const fields=['s','b','a','r','hr','bp','spo2','temp','pain']
let draftToken=''
const handoffPanel=$('handover-info')
function renderHandover(){
 const p=state.patients[state.currentBed];if(!p){handoffPanel.replaceChildren();return}
 const h=latest(p),assigned=roster[p.assignedUid]
 const same=draftToken===p.token
 const old=same?{receiver:$('receiver')?.value,med:$('handover-meds')?.value,task:$('handover-tasks')?.value,due:$('handover-due')?.value,deadline:$('handover-deadline')?.value}:{}
 draftToken=p.token
 const choices=rows(roster).filter(x=>x.enabled&&x.role!=='intern'&&x.uid!==me?.uid)
 const editable=allowed()&&(!h||h.status==='complete')&&!p.revoked
 handoffPanel.innerHTML='<div class="theme-card border rounded-2xl p-3 text-sm" style="color:var(--text-main);background:var(--bg-card)"><b>'+ar("تسليم الشفت الثنائي","Two-way handover")+'</b><p>'+ar("المسؤول عن السرير: ","Assigned nurse: ")+''+esc(assigned?.name||ar('لم يحدد','Not assigned'))+'</p>'+(h?'<p>'+esc(uiText(h.status==='complete'?'تم التسليم والاستلام':h.deadlineAt&&h.deadlineAt<Date.now()?'تسليم متأخر':'بانتظار تأكيد المستلم'))+' • '+esc(h.sender.name)+' ← '+esc(h.receiver.name)+'</p><p>'+ar("وقت الإرسال: ","Sent at: ")+''+esc(dateText(h.startedAt))+ar(" • الاستلام: "," • Received at: ")+esc(dateText(h.acceptedAt))+'</p><p>'+ar("الأدوية: ","Medications: ")+''+esc(h.medications||'—')+'</p><p>'+ar("المهام: ","Tasks: ")+''+esc(h.tasks||'—')+'</p><p>'+ar("موعد المتابعة: ","Follow-up: ")+''+esc(dateText(h.dueAt))+'</p>':'')+
 (editable?'<label>'+ar("الممرض المستلم","Receiving nurse")+'<select class="theme-input w-full border rounded p-2" id="receiver"><option value="">'+ar("اختر المستلم","Select receiver")+'</option>'+choices.map(x=>'<option value="'+esc(x.uid)+'">'+esc(x.name)+' • '+esc(x.id)+'</option>').join('')+'</select></label><label>'+ar("الأدوية والمتابعة","Medication and follow-up")+'<textarea maxlength="1000" id="handover-meds" class="theme-input w-full border rounded p-2"></textarea></label><label>'+ar("المهام المعلقة","Pending tasks")+'<textarea maxlength="1000" id="handover-tasks" class="theme-input w-full border rounded p-2"></textarea></label><label>'+ar("موعد التسليم المتوقع *","Handover deadline *")+'<input type="datetime-local" id="handover-deadline" class="theme-input w-full border rounded p-2"></label><label>'+ar("موعد المهمة (إن وجدت)","Task due (if applicable)")+'<input type="datetime-local" id="handover-due" class="theme-input w-full border rounded p-2"></label>':'')+
 (h?.status==='complete'&&h.tasks&&!h.taskDone&&h.receiver.uid===me?.uid&&allowed()?'<button id="task-done" class="act soft">'+ar("إتمام المهام المعلقة","Complete pending tasks")+'</button>':'')+(h?.status==='pending'&&h.receiver.uid===me?.uid&&allowed()?'<button id="receive" class="act">'+ar("تأكيد استلام الشفت","Accept handover")+'</button>':'')+'</div>'
 if(editable){for(const [key,id] of Object.entries({receiver:'receiver',med:'handover-meds',task:'handover-tasks',due:'handover-due',deadline:'handover-deadline'}))if(old[key]!=null)$(id).value=old[key]}
 if($('receive'))$('receive').onclick=()=>receiveHandover(p,h);if($('task-done'))$('task-done').onclick=async()=>{if(!await ask(ar('إتمام المهام ','Complete tasks ')+p.bed,'',ar('تأكيد','Confirm')))return;await writeChanges({['handovers/'+p.token+'/'+h.hid]:{...h,taskDone:true,taskDoneAt:stamp()}},'إتمام المهام • '+p.bed,'تسليم')}
 $('btn-confirm-sbar').disabled=!editable;$('btn-confirm-sbar').textContent=ar('إرسال التسليم للمستلم','Send to receiver')
 for(const k of fields)$('sbar-'+k).disabled=!editable
}
async function sendHandover(){
 if(!allowed())return
 const p=state.patients[state.currentBed],h=latest(p),recipient=roster[$('receiver')?.value]
 if(!p||p.revoked||h?.status==='pending'||!recipient?.enabled||recipient.uid===me.uid||recipient.role==='intern')return fail('اختر مستلماً صالحاً')
 const next={...p};delete next.confirmed;for(const k of fields)next[k]=val('sbar-'+k).slice(0,4000)
 const hid=dbSdk.push(at('handovers/'+p.token)).key,due=$('handover-due').value
 const record={hid,bed:p.bed,token:p.token,sender:actor(),receiver:{uid:recipient.uid,id:recipient.id,name:recipient.name},startedAt:stamp(),status:'pending',medications:val('handover-meds'),tasks:val('handover-tasks'),dueAt:due?new Date(due).getTime():0,deadlineAt:$('handover-deadline').value?new Date($('handover-deadline').value).getTime():0,sbar:Object.fromEntries(fields.map(k=>[k,next[k]]))}
 if(await writeChanges({['patients/'+p.bed]:next,['handovers/'+p.token+'/'+hid]:record},'إرسال تسليم '+p.bed+' إلى '+recipient.id,'تسليم')){await clearDraft(p);showToast('تم الإرسال بانتظار المستلم','success');app.navigate('home')}
}
async function receiveHandover(p,h){
 if(!allowed()||h.receiver.uid!==me.uid||h.status!=='pending'||!await ask(ar('استلام السرير ','Accept bed ')+p.bed,'',ar('تأكيد','Confirm')))return
 if(await writeChanges({['handovers/'+p.token+'/'+h.hid]:{...h,status:'complete',acceptedAt:stamp()}},'استلام الشفت • '+p.bed,'تسليم'))app.navigate('home')
}
async function discharge(){const p=state.patients[state.currentBed];if(!p||!allowed(true))return;if(await writeChanges({['patients/'+p.bed]:null},'إخلاء السرير '+p.bed,'مرضى'))app.navigate('home')}
function panel(id,title,content){$(id).innerHTML='<div class="theme-card border rounded-3xl p-4 space-y-3"><h3 class="font-extrabold">'+uiText(title)+'</h3>'+content+'</div>'}
const action=(label,id)=>'<button class="act soft" id="'+id+'">'+esc(uiText(label))+'</button>'
function renderExtras(){
 if(!state.loggedIn||!me||centralRole())return
 const ps=rows(state.patients),pending=ps.filter(p=>latest(p)?.status!=='complete'),actual=Object.keys(beds).length,active=rows(roster).filter(r=>r.enabled&&shiftStatus[r.uid]?.active),admin=me.role==='charge_nurse'
 state.staff=active.map(r=>({...r,startTime:dateText(shiftStatus[r.uid].startedAt),status:'Active'}));renderStaff()
 if(admin)panel('dash',ar('ملخص القسم','Department overview')+' — '+esc(deptLabel(DEPTS[department])),'<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">'+[['المناوبون',active.length],['الإشغال',actual?Math.round(ps.length/actual*100)+'%':'—'],['بانتظار التسليم',pending.length],['حرجة',ps.filter(p=>p.critical).length]].map(([k,v])=>'<div class="theme-subtle border rounded-xl p-3"><p class="text-xs">'+uiText(k)+'</p><b class="text-xl">'+v+'</b></div>').join('')+'</div><p class="text-xs theme-muted">'+ps.filter(p=>!p.assignedUid).length+' '+ar('مريض دون توزيع','unassigned patients')+' • '+pending.filter(p=>latest(p)?.deadlineAt&&latest(p).deadlineAt<Date.now()).length+' '+ar('تسليم متأخر','overdue handovers')+'</p>')
 else $('dash').replaceChildren()
 panel('bed-map','خريطة الأسرة', '<div class="flex gap-2 flex-wrap">'+(allowed(true)?action('إضافة سرير','add-bed')+action(ar('تخصيص عدد الأسرة','Configure bed count'),'capacity-bed'):'')+'</div><div id="bed-cells" class="grid grid-cols-2 sm:grid-cols-3 gap-2"></div>'+(!actual?'<p class="text-sm theme-muted"> '+ar('لم تُضف أسرة للقسم بعد.','No beds have been added.')+'</p>':''))
 if($('capacity-bed'))$('capacity-bed').onclick=()=>app.configureBeds();
 if($('add-bed'))$('add-bed').onclick=async()=>{
  const f=await ask('إضافة سرير','<label>رقم السرير<input required name="bed" maxlength="24"></label>','إضافة');if(!f)return
  const b=f.get('bed').trim().toUpperCase();if(!valid(b)||beds[b])return fail('رقم السرير غير صالح أو موجود')
  await writeChanges({['beds/'+b]:{bed:b}},'إضافة سرير '+b,'أسرة')
 }
 for(const b of Object.keys(beds).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))){
  const p=state.patients[b],h=latest(p),status=!p?'متاح':p.critical?'حرج':p.isolation?'عزل':h?.status!=='complete'?'بانتظار التسليم':'مستقر'
  const color={'متاح':'#64748b','حرج':'#dc2626','عزل':'#7e22ce','بانتظار التسليم':'#b45309','مستقر':'#047857'}[status]
  const box=document.createElement('div');box.className='theme-subtle border rounded-xl p-3';box.style.borderTop='3px solid '+color
  const open=document.createElement('button');open.className='w-full text-start';open.innerHTML='<b>'+ar('سرير','Bed')+' '+esc(b)+'</b><p style="color:'+color+'">'+uiText(status)+'</p>'+(p?'<small>'+esc(p.initials)+' • '+esc(roster[p.assignedUid]?.name||ar('غير موزّع','Unassigned'))+'</small>':'')
  open.onclick=()=>{if(p)app.openSBAR(b);else if(allowed()){$('mp-bed').value=b;$('mp-ward').value=state.profile.ward;app.openPatientModal()}}
  box.append(open)
  if(p&&allowed(true)){const bt=document.createElement('button');bt.className='act soft mt-2';bt.textContent=ar('توزيع','Assign');bt.onclick=()=>assignBed(p);box.append(bt)}
  $('bed-cells').append(box)
 }
 const alerts=collectNabdAlerts();renderAlertPanel(alerts);
 if(admin)renderReports();else $('reports').replaceChildren()
 if(!$('view-sbar').classList.contains('hidden'))renderHandover()
 renderIncidents();extrasV2(alerts.map(a=>a.text));updateHomeSearch();maybeNotify(alerts)
}
async function assignBed(p){
 const options=rows(roster).filter(e=>e.enabled&&e.role==='rn').map(e=>'<option value="'+esc(e.uid)+'" '+(e.uid===p.assignedUid?'selected':'')+'>'+esc(e.name)+'</option>').join('')
 const f=await ask('توزيع سرير '+p.bed,'<label>الممرض<select name="uid" class="theme-input"><option value="">بدون توزيع</option>'+options+'</select></label>','حفظ');if(!f||!allowed(true))return
 if(!await twice('تغيير توزيع السرير '+p.bed))return
 const uid=f.get('uid');if(uid&&!(roster[uid]?.enabled&&roster[uid]?.role==='rn'))return fail('الموظف غير متاح')
 await writeChanges({['patients/'+p.bed+'/assignedUid']:uid||null},'توزيع سرير '+p.bed+' • '+(roster[uid]?.id||'بدون توزيع'),'أسرة')
}
let selectedStaffUid=null;
function staffDetail(e){
 selectedStaffUid=e.uid;
 const ss=rows(shiftRecords[e.uid]).sort((a,b)=>b.startedAt-a.startedAt)
 const total=ss.filter(x=>x.endedAt).reduce((n,x)=>n+Math.max(0,x.endedAt-x.startedAt),0)/36e5
 panel('employee-detail','ملف الموظف',face(e)+'<p><b>'+esc(e.name)+'</b> • '+esc(e.id)+'</p><p>'+esc(role(e.role))+' • '+esc(deptLabel(DEPTS[department]))+'</p><p>'+ar("البطاقة: ","Card: ")+''+esc(uiText(e.active&&(!e.expiresAt||e.expiresAt>Date.now())?'ACTIVE':'REVOKED / EXPIRED'))+' • '+esc(dateText(e.expiresAt))+'</p><p>'+ar("المناوبة: ","Shift: ")+''+(shiftStatus[e.uid]?.active?ar('نشطة','Active'):ar('غير نشطة','Inactive'))+ar(" | ساعات المناوبات المكتملة: "," | Completed shift hours: ")+total.toFixed(1)+'</p>'+ss.slice(0,30).map(x=>'<p class="text-sm">'+esc(dateText(x.startedAt))+' — '+esc(dateText(x.endedAt))+'</p>').join(''))
}
function renderReports(){
 const r=$('reports'),before=r.querySelector('#report-period')?.value||'day'
 panel('reports','تقارير القسم','<select id="report-period" class="theme-input border rounded p-2"><option value="day">'+ar("آخر 24 ساعة","Last 24 hours")+'</option><option value="week">'+ar("آخر 7 أيام","Last 7 days")+'</option><option value="month">'+ar("آخر 30 يوماً","Last 30 days")+'</option></select><div id="report-body"></div>'+action('طباعة التقرير / PDF','report-print'))
 $('report-period').value=before
 const update=()=>{
 const days={day:1,week:7,month:30}[$('report-period').value],cut=Date.now()-days*864e5
 const ss=rows(shiftRecords).flatMap(x=>rows(x)).filter(x=>x.endedAt>=cut)
 const hh=rows(handoffs).flatMap(x=>rows(x)).filter(h=>h.startedAt>=cut)
 const iii=rows(incidents).filter(i=>i.startedAt>=cut)
 $('report-body').innerHTML='<p>'+ar("مناوبات مكتملة: ","Completed shifts: ")+''+ss.length+ar(" • مجموع الساعات: "," • Total hours: ")+(ss.reduce((n,x)=>n+Math.max(0,x.endedAt-x.startedAt),0)/36e5).toFixed(1)+'</p><p>'+ar("التسليم: ","Handover: ")+''+hh.filter(x=>x.status==='complete').length+ar(" من "," of ")+hh.length+'</p><p>'+ar("بلاغات كود بلو المكتملة: ","Completed Code Blue reports: ")+''+iii.length+'</p><p>'+ar("العمليات الموثقة: ","Recorded actions: ")+''+state.audit.filter(a=>a.ts>=cut).length+'</p>'
 }
 $('report-period').onchange=update;update()
 $('report-print').onclick=()=>{paper.innerHTML='<h1>'+ar("تقرير ","Report: ")+''+esc(deptLabel(DEPTS[department]))+'</h1><p>'+esc(dateText(Date.now()))+' • '+esc($('report-period').selectedOptions[0].textContent)+'</p>'+$('report-body').innerHTML;printNow()}
}
async function staffScan(){
 if(!allowed(true))return
 const f=await ask(ar('مسح بطاقة موظف','Scan staff card'),'<div id="staff-reader" class="hidden rounded-xl"></div><div class="scan-options"><select id="staff-camera-select" class="theme-input" hidden></select><button type="button" class="act soft" id="staff-camera">'+ar('فتح الكاميرا','Open camera')+'</button><label class="act soft scan-file-label">'+ar('قراءة صورة QR','Read QR image')+'<input id="staff-scan-file" type="file" accept="image/*"></label><small id="staff-scan-status" role="status"></small></div><label>'+ar('رمز البطاقة أو الرقم الصحي','Card token or health ID')+'<input name="token" id="staff-token" autocomplete="off" required></label>',ar('عرض الملف','View profile'))
 await stopScan('staff');if(!f)return
 const code=String(f.get('token')).trim().toUpperCase(),e=directory().find(x=>!x.deleted&&x.enabled&&x.active&&(!x.accountExpiresAt||x.accountExpiresAt>Date.now())&&(!x.expiresAt||x.expiresAt>Date.now())&&(x.code===code||x.id===code))
 if(!e)return fail('بطاقة غير صالحة أو خارج القسم');staffDetail(e)
}
let lastCode=''
async function alertStart(){
 if(!allowed()||state.cb.active||cbBusy)return
 const loc=val('cb-location-input').trim();if(!loc)return fail(ar('حدد موقع البلاغ أو السرير أولاً','Enter the incident location or bed first'))
 const id=random(),evt=random()
 const record={id,active:true,startedAt:stamp(),location:loc,step:0,rev:(state.cb.rev||0)+1,reportedBy:actor(),events:{[evt]:{...actor(),at:stamp(),message:'تم الإبلاغ',step:0}},interventions:['تم الإبلاغ • '+me.name]}
 cbBusy=true;try{if(await writeChanges({codeBlue:record},'Code Blue • '+loc,'طوارئ'))playAlertBeep()}finally{cbBusy=false}
}
async function alertStep(step){
 if(!allowed()||!state.cb.active||!Number.isInteger(step)||step<state.cb.step||step>2)return fail('إنهاء البلاغ من زر المشرف')
 const c=state.cb,evt=random(),msg=['تم الإبلاغ','في الطريق','وصل الفريق'][step]
 const next={...c,rev:c.rev+1,step,events:{...c.events,[evt]:{...actor(),at:stamp(),step,message:msg}},interventions:[...(c.interventions||[]),msg+' • '+me.name]}
 if(step===2&&!c.arrivedAt)next.arrivedAt=stamp()
 await writeChanges({codeBlue:next},msg+' • '+c.location,'طوارئ')
}
async function alertAction(msg){
 if(!allowed()||!state.cb.active)return fail('لا يوجد بلاغ نشط')
 const c=state.cb,evt=random(),m=String(msg).slice(0,120)
 await writeChanges({codeBlue:{...c,rev:c.rev+1,events:{...c.events,[evt]:{...actor(),at:stamp(),message:m,step:c.step}},interventions:[...(c.interventions||[]),m+' • '+me.name]}},m+' • '+c.location,'طوارئ')
}
async function alertEnd(){
 if(!allowed(true)||!state.cb.active)return
 const c=state.cb,r=val('cb-end-reason');if(!r)return fail('سبب الإنهاء إلزامي')
 const evt=random(),record={...c,active:false,rev:c.rev+1,step:3,closedAt:stamp(),closedBy:actor(),reason:r,events:{...c.events,[evt]:{...actor(),at:stamp(),message:'انتهاء • '+r,step:3}},interventions:[...(c.interventions||[]),'تم الإنهاء • '+me.name]}
 await writeChanges({codeBlue:record,['incidents/'+c.id]:record},'إنهاء بلاغ • '+c.location+' • '+r,'طوارئ')
}
function renderIncidents(){
 if(typeof cbState27==='function')cbState27();
 const el=$('incident-history');if(!el)return
 const c=state.cb
 $('codeblue-disclaimer').textContent=ar('أداة مساندة للتنسيق والتوثيق — استخدم قناة الطوارئ الرسمية في الحالات الحقيقية.','Coordination and documentation aid — use official emergency channels for real events.')
 if(c.active&&lastCode!==c.id){lastCode=c.id;playAlertBeep()}
 el.replaceChildren()
 for(const i of rows(incidents).sort((a,b)=>b.startedAt-a.startedAt).slice(0,20)){
  const b=document.createElement('button');b.className='act soft w-full text-start';b.textContent=i.location+' • '+dateText(i.startedAt)
  b.onclick=()=>{paper.innerHTML='<h1>'+ar("تقرير كود بلو تجريبي","Simulated Code Blue report")+'</h1><p>'+esc(deptLabel(DEPTS[department]))+' • '+esc(i.location)+'</p><p>'+ar("البلاغ ","Alert: ")+''+esc(dateText(i.startedAt))+ar(" | الوصول "," | Arrival: ")+esc(dateText(i.arrivedAt))+ar(" | الإنهاء "," | Closed: ")+esc(dateText(i.closedAt))+'</p><p>'+ar("سبب الإنهاء: ","Closure reason: ")+''+esc(i.reason)+'</p>'+rows(i.events).sort((a,b)=>a.at-b.at).map(e=>'<p>'+esc(dateText(e.at))+' • '+esc(e.name)+' ('+esc(roleLabel(e.role))+') • '+esc(e.message)+'</p>').join('');printNow()};el.append(b)
 }
}

// V2: account navigation, private-device session, secured drafts and administrative functions.
let callFn=null,restoring=false,mustChange=false,activeView='home',draftTimer=null,installPrompt=null,lastSynced=0,sessionReady=false;
const centralRole=()=>['hospital_admin','tech_support'].includes(me?.role);
const extra={forgot:['نسيت كلمة السر؟','Forgot password?'],remember:['تذكّر دخولي على جهاز شخصي','Remember me on a private device'],remember_hint:['الأجهزة المشتركة: اترك الخيار مغلقاً. يبقى القفل التلقائي مفعّلاً.','Shared devices: leave this off. Auto-lock remains enabled.'],beds:['الأسرة','Beds'],open_beds:['عرض الأسرة والمرضى','View beds and patients'],search_bed:['ابحث برقم السرير أو الأحرف الأولى','Search bed or patient initials'],account:['حسابي الصحي','My account'],central:['لوحة الإدارة','Administration'],support:['الدعم الفني','Technical support'],lock_now:['قفل الشاشة','Lock screen'],install:['تثبيت التطبيق','Install app'],change_password:['تغيير كلمة السر','Change password'],allergy_guard:['حارس الحساسية','Allergy Guard'],sfda:['مرجع الدواء الرسمي — الهيئة العامة للغذاء والدواء (SFDA)','Official Saudi drug reference — SFDA'],calc_dose:['جرعة بالوزن','Weight-based dose'],calc_iv:['السوائل','IV fluids'],calc_unit:['تحويل وحدات','Unit conversion'],conversion:['تحويل كتلة الدواء (ليس وصفة)','Drug mass conversion (not a prescription)'],calc_formula:['معدل الضخ = الجرعة × الوزن × 60 ÷ التركيز (ميكروغرام/مل).','Infusion rate = dose × weight × 60 ÷ concentration (mcg/mL).'],iv_formula:['مل/ساعة = الحجم ÷ الساعات. قطرات/دقيقة = المعدل × عامل التقطير ÷ 60.','mL/hr = volume ÷ hours. Drops/min = rate × drop factor ÷ 60.'],g_calc_t:['٤. الحاسبات الطبية ومرجع الدواء','4. Calculators and drug reference'],g_calc_d:['حاسبة الضخ والتقطير وتحويل الوحدات؛ راجع نشرة SFDA والبروتوكول المعتمد.','Infusion, drip rate and unit conversion; check the SFDA leaflet and approved protocol.'],disclaimer:['حساب رياضي فقط. راجع نشرة الدواء في SFDA وبروتوكول المنشأة المعتمد. فحص الحساسية بالاسم محدود ولا يغني عن التحقق الصيدلي.','Arithmetic only. Check the SFDA leaflet and approved local protocol. Name-based screening is limited; verify with pharmacy.'],patients_title:['قائمة المرضى','Patient list']};
for(const [id,a,b] of [['dose-w','الوزن (kg)','Weight (kg)'],['dose-d','الجرعة (mcg/kg/min)','Dose (mcg/kg/min)'],['dose-mg','كمية الدواء (mg)','Drug (mg)'],['dose-ml','الحجم (mL)','Volume (mL)'],['iv-v','الحجم (mL)','Volume (mL)'],['iv-h','الزمن (ساعة)','Hours'],['iv-f','عامل التقطير','Drop factor']]){const key='label_'+id;extra[key]=[a,b];const el=$(id).parentElement.querySelector('label');if(el)el.dataset.i18n=key;}
for(const [k,[a,b]] of Object.entries(extra)){I18N.ar[k]=a;I18N.en[k]=b}
function safePref(k,v){try{if(v!==undefined)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{return null}}
$('remember').checked=safePref('nabd.private')==='yes';
$('remember').onchange=()=>safePref('nabd.private',$('remember').checked?'yes':'no');
if($('remember').checked)$('login-id').value=safePref('nabd.healthid')||'';
const baseNavigate=app.navigate.bind(app);
app.navigate=function(v){
 if(centralRole()&&!['central','profile','card','settings'].includes(v))return;
 if(v==='central'&&!centralRole())return;
 if(v==='transfers'&&(!state.loggedIn||me?.role!=='charge_nurse'))return;
 if(activeView==='scanner'&&v!=='scanner')stopScan('bed');
 activeView=v;
 baseNavigate(v);
 const target=v==='sbar'?'beds':v;
 document.querySelectorAll('[data-nav]').forEach(b=>{b.classList.toggle('selected',b.dataset.nav===target);if(b.dataset.nav===target)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 if(v==='profile')profileUI();
 if(v==='central')loadCentral();
 if(v==='notifications')loadTransfers();
 if(v==='transfers')loadTransfers(true);
 if(v==='beds')applyBedSearch();
 if(v==='home')updateHomeSearch();
 if(v==='sbar')translateGenerated();
 window.scrollTo(0,0);
};
function profileUI(){
 if(!me)return;
 const label=centralRole()?(me.role==='hospital_admin'?ar('إدارة المستشفى','Hospital administration'):ar('الدعم الفني','Technical support')):role(me.role);
 $('account-name').textContent=me.name.split(' ')[0]||me.id;
 $('profile-info').textContent=me.name+' • '+me.id+' • '+label+(department?' • '+deptLabel(state.profile.ward):'');
 $('profile-transfers').hidden=me.role!=='charge_nurse';$('notification-setting').hidden=centralRole();refreshDeviceNoticeLabel();
 $('profile-central').hidden=!centralRole();$('profile-staff').hidden=true;$('menu-staff').hidden=me.role!=='charge_nurse';$('profile-audit').hidden=centralRole();$('summary').hidden=centralRole();
 $('role-badge-header').textContent=label;updateConnectionHeader();
}
function rememberIdentity(){
 if($('remember').checked)safePref('nabd.healthid',me.id);else {try{localStorage.removeItem('nabd.healthid')}catch{}}
}
const lockOriginal=app.lockSessionNow.bind(app),unlockOriginal=app.unlockSession.bind(app);
app.lockSessionNow=()=>{if(!state.loggedIn)return;lockOriginal();document.body.classList.add('locked');$('app-shell').inert=true;clearTimeout(draftTimer);};
app.unlockSession=async()=>{await unlockOriginal();if($('screen-lock').classList.contains('hidden')){document.body.classList.remove('locked');$('app-shell').inert=false;touchActivity();if(centralRole()&&activeView==='central')loadCentral();}};
let lastActivity=Date.now();
function touchActivity(){if(state.loggedIn&&$('screen-lock').classList.contains('hidden')){lastActivity=Date.now();lockSec=180}}
document.addEventListener('pointerdown',touchActivity,{passive:true});document.addEventListener('keydown',touchActivity,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state.loggedIn&&Date.now()-lastActivity>=180000)app.lockSessionNow()});
setInterval(()=>{if(state.loggedIn&&Date.now()-lastActivity>=180000&&!document.body.classList.contains('locked'))app.lockSessionNow()},1000);
const rootGet=async path=>{try{return (await dbSdk.get(dbSdk.ref(db,path))).val()}catch{return null}};
async function findCentral(uid){const p=await rootGet('centralRoles/'+uid);return p?.enabled===true&&['hospital_admin','tech_support'].includes(p.role)?{...p,uid}:null}
async function loadDepartments(){const d=await rootGet('departmentDirectory');for(const [k,v] of Object.entries(d||{})){if(v.enabled&&valid(k))DEPTS[k]=v.name;else if(v.enabled===false)delete DEPTS[k]}}
async function restoreLogin(){
 if(restoring||!auth.currentUser||state.loggedIn)return;restoring=true;
 try{
  const u=auth.currentUser;user=u;const c=await findCentral(u.uid);
  if(c){await signCentral(c,u,true);app.lockSessionNow();return}
  await loadDepartments();const matches=(await Promise.all(Object.keys(DEPTS).map(async d=>({d,p:(await dbSdk.get(accountPath(d,u.uid))).val()})))).filter(x=>x.p?.enabled===true&&(!x.p.accountExpiresAt||x.p.accountExpiresAt>Date.now())&&tones[x.p.role]&&emailFor(x.p.id)===u.email);
  if(matches.length!==1)throw new Error('No profile');
  const {d,p}=matches[0];department=d;me={...p,uid:u.uid};employees={[u.uid]:me};if(await requirePasswordChange())return;
  document.body.classList.add('locked');$('app-shell').inert=true;
  await signedIn(me,'Session');app.lockSessionNow();await checkPasswordStatus();
 }catch(e){console.warn('Session restore',e.code||e.message);await authSdk.signOut(auth).catch(()=>{});document.body.classList.remove('locked');$('app-shell').inert=false;state.loggedIn=false;me=null;$('screen-login').classList.remove('hidden');$('app-shell').classList.add('hidden')}
 finally{restoring=false}
}
async function requirePasswordChange(){
 const status=await rootGet('accountStatus/'+me.uid);if(status?.mustChange!==true)return false;mustChange=true;await app.changePassword(true);if(mustChange)await authSdk.signOut(auth).catch(()=>{});mustChange=false;me=null;department='';return true;
}
async function signCentral(c,u,restored=false){
 me=c;user=u;department='';if(await requirePasswordChange())return;state.profile={name:c.name,id:c.id,role:c.role,ward:''};state.loggedIn=true;document.body.classList.add('central-session');$('screen-login').classList.add('hidden');$('app-shell').classList.remove('hidden');$('app-shell').classList.add('flex');profileUI();$('conn-notice').textContent=ar('متصل • لوحة الإدارة','Connected • Administration');rememberIdentity();startLockTimer();touchActivity();
 if(restored){app.lockSessionNow();activeView='central';baseNavigate('central')}else app.navigate('central');
 try{listeners.push(dbSdk.onValue(dbSdk.ref(db,'centralRoles/'+u.uid),snap=>{const p=snap.val();if(!p?.enabled||p.role!==c.role||p.id!==c.id)leave()},()=>leave()))}catch{}
 await checkPasswordStatus();
}
const oldRefresh=updateRoleUI;
updateRoleUI=function(){if(centralRole()){profileUI();return}oldRefresh();profileUI();if(state.loggedIn){rememberIdentity();if(!sessionReady){sessionReady=true;touchActivity()}}};
const originalApply=applyI18n;applyI18n=function(){
 if(centralRole()){document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='ar'?'rtl':'ltr';document.querySelectorAll('[data-i18n]').forEach(el=>{if(I18N[state.lang][el.dataset.i18n])el.textContent=t(el.dataset.i18n)});$('header-lang-label').textContent=ar('EN','عربي');profileUI();if(activeView==='central')loadCentral()}else originalApply();
 applyStaticUI();applyV22Translations();
 if(state.loggedIn&&me&&!centralRole()){
  $('home-welcome').textContent=ar('مرحباً، ','Welcome, ')+me.name;
  const selected=$('case').value;renderQRGrid();cases();if([...$('case').options].some(e=>e.value===selected))$('case').value=selected;check();syncShift();
  if(state.currentBed&&state.patients[state.currentBed]){$('sbar-meta').textContent=deptLabel(state.patients[state.currentBed].ward)+' • '+ar('الرمز','Token')+': '+(state.patients[state.currentBed].token||uiText('REVOKED'));toolsForBed(state.patients[state.currentBed]);}
  if(activeView==='transfers')loadTransfers(true);
  if(activeView==='notifications')loadTransfers();
  if(activeView==='staff'&&selectedStaffUid&&employees[selectedStaffUid]&&$('employee-detail').textContent.trim())staffDetail(employees[selectedStaffUid]);
 }
};
const labels={'خريطة الأسرة':'Bed map','إضافة سرير':'Add bed','لم تُضف أسرة للقسم بعد.':'No beds have been added.','متاح':'Available','حرج':'Critical','عزل':'Isolation','بانتظار التسليم':'Pending handover','مستقر':'Stable','توزيع':'Assign','غير موزّع':'Unassigned','الإشعارات':'Notifications','لا توجد إشعارات حالياً.':'No notifications.','المناوبون':'On duty','الإشغال':'Occupancy','حرجة':'Critical','تسليم الشفت الثنائي':'Two-way handover','المسؤول عن السرير:':'Assigned nurse:','لم يحدد':'Not assigned','تم التسليم والاستلام':'Handover accepted','تسليم متأخر':'Overdue handover','بانتظار تأكيد المستلم':'Awaiting receiver','الممرض المستلم':'Receiving nurse','اختر المستلم':'Select receiver','الأدوية والمتابعة':'Medication and follow-up','المهام المعلقة':'Pending tasks','موعد التسليم المتوقع *':'Handover deadline *','موعد المهمة (إن وجدت)':'Task due (if applicable)','إتمام المهام المعلقة':'Complete pending tasks','تأكيد استلام الشفت':'Accept handover','إرسال التسليم للمستلم':'Send to receiver','تجديد رمز السرير':'Renew bed QR','إبطال رمز السرير':'Revoke bed QR','تقارير البلاغات السابقة':'Previous incidents','أداة مساندة للتنسيق والتوثيق — استخدم قناة الطوارئ الرسمية في الحالات الحقيقية.':'Coordination and documentation aid — use official emergency channels for real events.','Weight (kg)':'الوزن (kg)','Dose (mcg/kg/min)':'الجرعة (mcg/kg/min)','Drug (mg)':'كمية الدواء (mg)','Volume (mL)':'الحجم (mL)','Hours':'الزمن (ساعة)','Drop Factor':'عامل التقطير','Full Department Audit Log':'سجل القسم الكامل','My Activity Audit Log':'سجل نشاطي','SBAR OK':'تم التسليم','Pending':'قيد الانتظار','Isolation':'عزل','Critical':'حرج','Active':'نشط'};
 const UI_PHRASES=Object.assign({},labels,{"إنشاء حساب مشرف القسم الأول": "Create the first department supervisor account", "اسم المشرف": "Supervisor name", "القسم": "Department", "الوصول الحصري لصفحة معلومات المناوبين": "Exclusive access to staff information", "إضافة وتعديل وحذف المرضى وتوليد QR": "Add, edit and delete patients and generate QR codes", "إدارة حالة كود بلو وإنهائها رسمياً": "Manage and formally close Code Blue incidents", "عرض كامل سجل التدقيق للقسم وطباعته": "View and print the full department audit log", "مسح QR وإضافة/تحديث SBAR والعلامات الحيوية": "Scan QR and add or update SBAR and vital signs", "تسجيل بدء وإنهاء الشفت الخاص به": "Record the start and end of your shift", "تفعيل كود بلو (ضغطة مطوّلة 1.5 ثانية)": "Activate Code Blue (hold for 1.5 seconds)", "استخدام الحاسبات وعرض سجل عملياته فقط": "Use calculators and view your own activity log", "وضع قراءة فقط لحماية بيانات المرضى": "Read-only mode to protect patient records", "قراءة بطاقات SBAR دون إمكانية التعديل": "View SBAR cards without editing", "استخدام الحاسبات الطبية للتدريب والتعلّم": "Use clinical calculators for learning", "تصفح بنك المعلومات الدوائية": "Browse drug reference information", "خروج": "Sign out", "S - Situation / الوضع الحالي": "S - Situation", "B - Background / الخلفية الطبية": "B - Background", "A - Assessment / التقييم والعلامات الحيوية": "A - Assessment and vital signs", "R - Recommendation / التوصيات": "R - Recommendation", "تقارير البلاغات السابقة": "Previous incidents", "س. ف.": "A. B.", "مثال: بنسلين أو NKA": "e.g. penicillin or NKA", "سبب الإنهاء...": "Reason for closing…", "حسابي": "My account", "إضافة": "Add", "حفظ": "Save", "تأكيد": "Confirm", "إلغاء": "Cancel", "متابعة": "Continue", "إغلاق": "Close", "الاسم": "Name", "الرقم الصحي": "Health ID", "الدور": "Role", "كلمة السر": "Password", "كلمة السر • إعادة التعيين من إدارة الموظفين": "Password • Reset from staff management", "انتهاء البطاقة (اختياري)": "Card expiration (optional)", "صورة الموظف": "Employee photo", "رقم السرير": "Bed number", "الممرض": "Nurse", "بدون توزيع": "Unassigned", "مسح بطاقة موظف": "Scan staff card", "فتح الكاميرا": "Open camera", "رمز البطاقة": "Card token", "عرض الملف": "View profile", "إضافة موظف": "Add employee", "تعديل موظف": "Edit employee", "مسح / إدخال رمز موظف": "Scan / enter employee token", "تعطيل الحساب": "Disable account", "تفعيل الحساب": "Enable account", "ملف الموظف": "Employee profile", "تقارير القسم": "Department reports", "آخر 24 ساعة": "Last 24 hours", "آخر 7 أيام": "Last 7 days", "آخر 30 يوماً": "Last 30 days", "طباعة التقرير / PDF": "Print report / PDF", "نشطة": "Active", "غير نشطة": "Inactive", "منتهية": "Expired", "قرب الانتهاء": "Expiring soon", "تسليم معلق": "Pending handover", "مهمة متأخرة": "Overdue task", "متابعة مهمة": "Task follow-up", "مرضى": "Patients", "تسليم": "Handover", "أسرة": "Beds", "عملية": "Action", "أمان": "Security", "موظفون": "Staff", "حسابات": "Accounts", "حاسبة": "Calculator", "طوارئ": "Emergency", "تقرير": "Report", "تفعيل": "Enable", "تعطيل": "Disable", "تعديل": "Edit", "حذف": "Delete", "تجديد": "Renew", "إبطال": "Revoke", "تم التوثيق": "Recorded", "تحقق من القيم": "Check the values", "تحقق من القيم ودقة الناتج": "Check the values and result precision", "سبب التجاوز السريري إلزامي": "A clinical override reason is required", "كلمة السر غير صحيحة": "Incorrect password", "تحقق من البيانات وتفرّد الرقم الصحي": "Check the details and ensure the health ID is unique", "تعذّر حفظ البيانات أو ضغط الصورة": "Could not save details or compress the photo", "عدّل تاريخ صلاحية البطاقة أولاً": "Update the card expiration date first", "لا توجد بطاقات فعالة": "No active cards", "أضف السرير من خريطة الأسرة أولاً": "Add the bed from the bed map first", "أضف سريراً متاحاً أولاً": "Add an available bed first", "رمز البطاقة غير صالح": "Invalid card token", "قاعدة البيانات غير متصلة": "Database is offline", "انتظر قليلاً قبل المحاولة التالية": "Please wait before retrying", "تحقق من الرقم الصحي وكلمة السر": "Check your health ID and password", "تعذّر توثيق العملية": "Could not record the action", "العملية غير متاحة أو جاري الحفظ": "Action unavailable or save in progress", "لم يتم الحفظ في Firebase — تحقق من الاتصال والصلاحيات": "Not saved in Firebase — check connectivity and permissions", "المشرف الأساسي محمي": "The primary supervisor is protected", "إنشاء المشرفين الأساسيين من Firebase فقط": "Primary supervisors must be created in Firebase", "تغيّرت بيانات الموظف": "Employee details have changed", "تحقق من الرقم وكلمة السر": "Check the health ID and password", "حساب غير مرتبط؛ راجع Authentication": "Unlinked account; check Authentication", "تم حفظ الموظف": "Employee saved", "الرقم الصحي موجود مسبقاً في Firebase": "Health ID already exists in Firebase", "تعذّر إنشاء الحساب": "Account creation failed", "جاري تحميل المناوبة": "Loading shift", "اختر مستلماً صالحاً": "Select a valid receiver", "تم الإرسال بانتظار المستلم": "Sent; awaiting receiver", "رقم السرير غير صالح أو موجود": "Bed number is invalid or already exists", "الموظف غير متاح": "Employee unavailable", "بطاقة غير صالحة أو خارج القسم": "Invalid card or outside department", "الكاميرا غير متاحة": "Camera unavailable", "إنهاء البلاغ من زر المشرف": "Use the supervisor button to close the incident", "لا يوجد بلاغ نشط": "No active incident", "سبب الإنهاء إلزامي": "Closure reason is required", "Account": "الحساب", "Notifications": "الإشعارات", "Guide": "دليل الاستخدام", "Theme": "المظهر", "Language": "اللغة", "Logout": "خروج", "Delete": "حذف", "REVOKED": "مُبطل", "ACTIVE": "فعال", "EXPIRED": "منتهي الصلاحية", "DISABLED": "معطل", "REVOKED / EXPIRED": "مُبطل / منتهي", "Open SBAR": "فتح SBAR", "No active staff logged in yet.": "لا يوجد مناوبون نشطون حالياً.", "No logs yet.": "لا توجد سجلات بعد.", "Token not found": "لم يتم العثور على الرمز", "Camera unavailable — use manual token": "الكاميرا غير متاحة — أدخل الرمز يدوياً", "Camera unavailable": "الكاميرا غير متاحة", "Audio Muted": "الصوت مكتوم", "Audio On": "الصوت مفعل", "charge_nurse": "مشرف القسم", "rn": "ممرض مناوب", "intern": "طالب امتياز", "Token-Only Architecture": "بنية قائمة على الرموز فقط", "HR": "HR", "BP": "BP", "SpO2": "SpO2", "Temp": "Temperature", "Pain": "Pain", "غير موثّقة": "Not recorded"});
 Object.assign(UI_PHRASES,{
 'تم حفظ المسودة في حسابك':'Draft saved to your account','تعذر حفظ المسودة — تحقق من الاتصال':'Draft not saved — check connection','جاري حفظ المسودة…':'Saving draft…','تم استعادة المسودة':'Your draft was restored','أدخل كلمة السر للتحقق من البطاقة':'Enter password to verify card','إغلاق كود بلو':'Close Code Blue','بدء المناوبة':'Start shift','إنهاء المناوبة':'End shift','الموظفون':'Employees','مناوبة':'Shift','رفض بطاقة الدخول • رمز أو صلاحية غير صحيحة':'Card login rejected • invalid token or expiration','Code Blue':'كود بلو','open':'مفتوح','closed':'مغلق','pending':'معلق','accepted':'مقبول','login':'الدخول','device':'الجهاز أو المتصفح','sync':'المزامنة','other':'أخرى'
 });
 const UI_AR={},UI_EN={};
 for(const [a,b] of Object.entries(UI_PHRASES)){
   if(/[؀-ۿ]/.test(a)){UI_AR[a]=a;UI_EN[a]=b;UI_AR[b]=a;UI_EN[b]=b}
   else{UI_AR[a]=b;UI_EN[a]=a;UI_AR[b]=b;UI_EN[b]=a}
 }
 function uiText(value){const x=String(value??'');return (state.lang==='ar'?UI_AR:UI_EN)[x]??x}
 function deptLabel(v){const x=String(v??'');if(['ER','الطوارئ','الطوارئ (ER)','Emergency','Emergency (ER)'].includes(x))return ar('الطوارئ','Emergency (ER)');if(['ICU','العناية المركزة','العناية المركزة (ICU)','Intensive Care','Intensive Care (ICU)'].includes(x))return ar('العناية المركزة','Intensive Care (ICU)');return x}
 function roleLabel(v){return tones[v]?role(v):uiText(v)}
 function translateGenerated(){applyStaticUI()}
 function applyStaticUI(){
   document.querySelectorAll('[data-ui]').forEach(e=>e.textContent=uiText(e.dataset.ui));
   for(const [k,attr] of [['placeholder','placeholder'],['title','title'],['aria','aria-label']]){
     document.querySelectorAll('[data-ui-'+k+']').forEach(e=>e.setAttribute(attr,uiText(e.getAttribute('data-ui-'+k))));
   }
   updateConnectionHeader();
   const c=$('login-cloud-badge');if(c&&sdkReady)cloudBadge(online?'Firebase • '+ar('متصل','Connected'):ar('غير متصل بالقاعدة','Database offline'),online);
   for(const id of ['draft-status','loginNote'])if($(id))$(id).textContent=uiText($(id).textContent);
 }
 function updateConnectionHeader(){const e=$('header-offline');if(!e)return;e.hidden=online||!state.loggedIn;e.textContent=ar('غير متصل — الحفظ متوقف','Offline — saving paused')}
 function localizeForm(form){
   for(const e of form.querySelectorAll('label,button,option[value=""]'))for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim()){
     const x=n.textContent.trim();n.textContent=n.textContent.replace(x,x.startsWith('كلمة سر المنفّذ · ')?ar('كلمة سر المنفّذ · ','Your password · ')+x.slice('كلمة سر المنفّذ · '.length):uiText(x));
   }
 }
 const ACTION_PREFIXES={
   'حذف المريض ':'Delete patient ','تأكيد تسليم ':'Confirm handover ','استلام السرير ':'Accept bed ','إضافة مريض • ':'Add patient • ','حالة تجريبية • ':'Demo case • ','إنهاء بلاغ • ':'Close incident • ','تعديل • ':'Edit • ','إضافة • ':'Add • ','تفعيل • ':'Enable • ','تعطيل • ':'Disable • ','إبطال • ':'Revoke • ','تجديد • ':'Renew • ','حذف • ':'Delete • ','تأكيد نهائي • ':'Final confirmation • ','توزيع سرير ':'Assign bed ','تغيير توزيع السرير ':'Change bed assignment ','إضافة سرير ':'Add bed ','إتمام المهام ':'Complete tasks ','إخلاء السرير ':'Discharge bed ','تجديد رمز السرير ':'Renew bed QR ','إبطال رمز السرير ':'Revoke bed QR ','إرسال تسليم ':'Send handover ','استلام الشفت • ':'Accept handover • ','تعديل موظف ':'Edit employee ','إضافة موظف ':'Add employee ','حذف موظف ':'Delete employee ','تجديد بطاقة ':'Renew card ','إبطال بطاقة ':'Revoke card ','إعادة كلمة السر للموظف ':'Reset staff password '
 };
 function actionLabel(v){const x=String(v??'');const y=uiText(x);if(y!==x)return y;for(const [a,b] of Object.entries(ACTION_PREFIXES)){const from=state.lang==='en'?a:b,to=state.lang==='en'?b:a;if(x.startsWith(from))return to+x.slice(from.length)}return x}
function applyBedSearch(){
 const q=$('bed-search').value.trim().toLowerCase();
 $('bed-cells')?.querySelectorAll(':scope > div').forEach(e=>e.hidden=!!q&&!e.textContent.toLowerCase().includes(q));
 $('patient-list-container').querySelectorAll(':scope > *').forEach(e=>e.hidden=!!q&&!e.textContent.toLowerCase().includes(q));
}
$('bed-search').addEventListener('input',applyBedSearch);
function extrasV2(alerts){
 const cnt=$('bell-count');cnt.textContent=String(alerts.length);cnt.hidden=!alerts.length;
 if(!lastSynced&&online)lastSynced=Date.now();
 const connection=$('conn-notice');connection.textContent=online?ar('متصل • آخر مزامنة: ','Connected • Last sync: ')+new Date(lastSynced).toLocaleTimeString(state.lang==='ar'?'ar-SA':'en-GB',{hour:'2-digit',minute:'2-digit'}):ar('غير متصل — الحفظ متوقف','Offline — saving paused');
 const tasks=rows(state.patients).filter(p=>{const h=latest(p);return h?.tasks&&!h.taskDone&&(me.role==='charge_nurse'||h.receiver?.uid===me.uid)});
 $('today-tasks').replaceChildren();
 const box=document.createElement('div');box.className='theme-card border rounded-2xl p-4 space-y-2';box.innerHTML='<h3 class="font-extrabold">'+ar('مهام الشفت','Shift tasks')+'</h3>';
 if(!tasks.length){const p=document.createElement('p');p.className='theme-muted text-sm';p.textContent=ar('لا توجد مهام معلقة','No pending tasks');box.append(p)}
 for(const p of tasks){const h=latest(p),b=document.createElement('button');b.className='act soft w-full text-start';b.textContent=p.bed+' • '+h.tasks+(h.dueAt?' • '+dateText(h.dueAt):'');b.onclick=()=>app.openSBAR(p.bed);box.append(b)}
 $('today-tasks').append(box);applyBedSearch();applyStaticUI();profileUI();
}
const origRenderPatients=renderPatients;renderPatients=function(){origRenderPatients();applyBedSearch()};
function positive(ids){return ids.map(id=>$(id).value.trim()).every(v=>v!==''&&Number.isFinite(Number(v))&&Number(v)>0)}
function displayNum(n){return Number(n.toPrecision(6)).toString()}
app.guardedCurrent=()=>app.guarded(calc);
app.calcDosage=()=>{const a=['dose-w','dose-d','dose-mg','dose-ml'];const [w,d,mg,ml]=a.map(id=>+$(id).value);const n=d*w*60*ml/(mg*1000);$('dose-res').textContent=positive(a)&&Number.isFinite(n)&&n>0?displayNum(n)+' mL/hr':'—'};
app.calcIV=()=>{const a=['iv-v','iv-h','iv-f'];const [v,h,f]=a.map(id=>+$(id).value);const n=v/h,g=n*f/60;$('iv-res').textContent=positive(a)&&Number.isFinite(n)&&Number.isFinite(g)?displayNum(n)+' mL/hr | '+Math.round(g)+' gtt/min':'—'};
app.convertUnits=()=>{const v=Number($('unit-value').value),factor={g:1000,mg:1,mcg:0.001}[$('unit-from').value],mg=v*factor;$('unit-result').textContent=$('unit-value').value!==''&&Number.isFinite(mg)&&mg>=0?displayNum(mg/1000)+' g | '+displayNum(mg)+' mg | '+displayNum(mg*1000)+' mcg':'—'};
const v2Switch=app.switchCalc;app.switchCalc=k=>{v2Switch(k);translateGenerated()};
const draftIds=[...fields.map(k=>'sbar-'+k),'receiver','handover-meds','handover-tasks','handover-due','handover-deadline'];
const draftPath=p=>'drafts/'+me.uid+'/'+p.bed;
async function saveDraft(p,values){
 if(!allowed()||!p||state.patients[p.bed]?.token!==p.token)return;
 try{await dbSdk.set(at(draftPath(p)),{token:p.token,updatedAt:stamp(),values});if(state.currentBed===p.bed)$('draft-status').textContent=ar('تم حفظ المسودة في حسابك','Draft saved to your account')}
 catch(e){if(state.currentBed===p.bed)$('draft-status').textContent=ar('تعذر حفظ المسودة — تحقق من الاتصال','Draft not saved — check connection')}
}
$('view-sbar').addEventListener('input',e=>{
 if(!draftIds.includes(e.target.id)||!allowed()||$('btn-confirm-sbar').disabled)return;
 const p=state.patients[state.currentBed];if(!p)return;clearTimeout(draftTimer);
 const values=Object.fromEntries(draftIds.filter(id=>$(id)).map(id=>[id,$(id).value.slice(0,4000)]));
 $('draft-status').textContent=ar('جاري حفظ المسودة…','Saving draft…');
 draftTimer=setTimeout(()=>saveDraft(p,values),450);
});
const v2Open=app.openSBAR.bind(app);app.openSBAR=async bed=>{draftToken='';v2Open(bed);const p=state.patients[bed];if(!p)return;
 $('draft-status').textContent='';if(allowed())try{const d=(await dbSdk.get(at(draftPath(p)))).val();if(state.currentBed===bed&&p.token===d?.token&&!$('btn-confirm-sbar').disabled){for(const id of draftIds){if($(id)&&typeof d.values?.[id]==='string')$(id).value=d.values[id]}$('draft-status').textContent=ar('استُعيدت مسودتك','Your draft was restored')}}catch{}
 addTransferButton(p)
};
async function clearDraft(p){clearTimeout(draftTimer);try{await dbSdk.set(at(draftPath(p)),null)}catch{}}
async function fn(name,data={}){if(['resetStaffPassword','resetTicketPassword','recoverStaffPassword'].includes(name)){fail(ar('الاستعادة الخاصة تحتاج ربطاً موثقاً','Private recovery requires verified integration'));return null}if(name==='createDepartment'){if(!await recent27())return null;await auth.currentUser.getIdToken(true);}if(['requestTransfer','acceptTransfer'].includes(name))await auth.currentUser.getIdToken(true);if(!callFn){fail(ar('تحتاج هذه الوظيفة نشر خدمات Firebase أولاً','Firebase Functions must be deployed first'));return null}try{return await callFn(name,data)}catch(e){console.warn(name,e.code);fail(ar('تعذرت العملية — تحقق من الصلاحية والاتصال','Operation failed — check access and connection'));return null}}
async function checkPasswordStatus(){
 const p=await rootGet('accountStatus/'+me.uid);mustChange=p?.mustChange===true;
 if(mustChange){app.lockSessionNow();$('screen-lock').classList.add('hidden');document.body.classList.remove('locked');$('app-shell').inert=false;app.navigate('profile');await app.changePassword(true);if(mustChange)await leave()}
}
app.changePassword=async(force=false)=>{
 const f=await ask(ar('تغيير كلمة السر','Change password'),'<label>'+ar('كلمة السر الحالية','Current password')+'<input type="password" name="old" required autocomplete="current-password"></label><label>'+ar('كلمة السر الجديدة (12 حرفاً على الأقل)','New password (at least 12 characters)')+'<input type="password" name="next" minlength="12" required autocomplete="new-password"></label>',ar('حفظ','Save'));if(!f)return;
 const old=f.get('old'),next=f.get('next');$('sheet').replaceChildren();if(next.length<12||old===next||!await verify(me,old))return fail(ar('تحقق من كلمة السر','Check password'));
 try{if(force||mustChange){await auth.currentUser.getIdToken(true);const x=await fn('changeTemporaryPassword',{password:next});if(!x)return;mustChange=false}else await authSdk.updatePassword(auth.currentUser,next);showToast(ar('تم تغيير كلمة السر. سجل الدخول مجدداً.','Password changed. Sign in again.'),'success');await leave()}catch{fail(ar('تعذر تغيير كلمة السر','Password change failed'))}
};
app.resetStaff=()=>app.loginHelp();
app.loginHelp=()=>ask(ar('نسيت كلمة السر؟','Forgot password?'),'<p>'+ar('تواصل مع الدعم الفني الرسمي للتحقق من هويتك واستعادة الحساب بطريقة خاصة. لا تشارك كلمة سرك. الاستعادة الذاتية عبر رابط خاص غير مفعّلة حتى يتم ربط وسيلة تواصل موثّقة.','Contact authorized technical support for private identity verification and account recovery. Never share your password. Private self-service recovery is unavailable until a verified contact method is connected.')+'</p>',ar('حسناً','OK'));
app.supportRequest=async()=>{
 const f=await ask(ar('طلب الدعم الفني','Support request'),'<label>'+ar('نوع المشكلة','Issue type')+'<select name="kind"><option value="login">'+ar('الدخول','Login')+'</option><option value="device">'+ar('الجهاز أو المتصفح','Device/browser')+'</option><option value="sync">'+ar('المزامنة','Sync')+'</option><option value="other">'+ar('أخرى','Other')+'</option></select></label><p>'+ar('يرسل رقمك الصحي والقسم فقط؛ لا تُرسل بيانات المرضى.','Only your health ID and department are sent; no patient data.')+'</p>',ar('إرسال','Send'));if(!f)return;const x=await fn('requestSupport',{kind:f.get('kind')});if(x)showToast(ar('تم إرسال الطلب','Request submitted')+' • '+x.id,'success')
};
function cardButton(container,label,fnc){const b=document.createElement('button');b.className='act soft w-full';b.textContent=uiText(label);b.onclick=fnc;container.append(b);return b}
async function loadCentral(){
 const target=$('central-panel');target.innerHTML='<div class="theme-primary-bg rounded-3xl p-5"><h2 class="text-xl font-extrabold">'+ar(me.role==='hospital_admin'?'إدارة المستشفى':'الدعم الفني',me.role==='hospital_admin'?'Hospital administration':'Technical support')+'</h2></div>';
 const loading=document.createElement('div');loading.className='theme-card border rounded-2xl p-4 mt-3';loading.textContent=ar('جاري تحميل البيانات…','Loading…');target.append(loading);
 cardButton(target,ar('طباعة بطاقتي','Print my card'),()=>app.cards());
 const x=await fn('centralOverview');if(activeView!=='central'||!centralRole())return;loading.remove();
 if(!x){target.append(document.createTextNode(ar('الخدمة غير مفعّلة بعد.','Service not enabled yet.')));return}
 if(me.role==='hospital_admin'){
 const dashboard=document.createElement('div');target.append(dashboard);O24.mountDashboard(dashboard);const readiness=document.createElement('div');target.append(readiness);O24.mountReadiness(readiness);
 const grid=document.createElement('div');grid.className='central-grid mt-3';
 for(const d of x.departments||[]){const c=document.createElement('div');c.className='central-card';c.innerHTML='<h3 class="font-extrabold">'+esc(deptLabel(d.name))+'</h3><p>'+ar('الأسرة','Beds')+' • '+d.beds+'</p><p>'+ar('الإشغال','Occupied')+' • '+d.occupied+'</p><p>'+ar('الموظفون','Staff')+' • '+d.staff+'</p><p>'+ar('المشرفون','Supervisors')+' • '+esc(d.supervisors.join('، ')||'—')+'</p>';grid.append(c)}target.append(grid);
 const act=document.createElement('div');act.className='central-card grid gap-2 mt-3';target.append(act);
 cardButton(act,ar('إضافة قسم','Add department'),async()=>{const f=await ask(ar('إضافة قسم','Add department'),'<label>'+ar('رمز القسم (مثال: MED)','Department code (e.g. MED)')+'<input required name="id" maxlength="32"></label><label>'+ar('اسم القسم','Department name')+'<input required name="name" maxlength="60"></label>',ar('إضافة','Add'));if(f&&await fn('createDepartment',{department:String(f.get('id')).toUpperCase(),name:f.get('name')}))loadCentral()});
 cardButton(act,ar('دعوة مشرف أو دعم فني','Invite supervisor or support agent'),async()=>{
 const f=await ask(ar('دعوة حساب','Invite account'),'<label>'+ar('الاسم','Name')+'<input name="name" required maxlength="60"></label><label>'+ar('الرقم الصحي','Health ID')+'<input name="id" required maxlength="32"></label><label>'+ar('الجنس للصورة الرمزية','Gender for avatar')+'<select name="gender" required>'+genderOptions()+'</select></label><label>'+ar('الدور','Role')+'<select name="role"><option value="charge_nurse">'+ar('مشرف القسم','Charge nurse')+'</option><option value="tech_support">'+ar('الدعم الفني','Technical support')+'</option></select></label><label>'+ar('القسم (للمشرف)','Department (supervisor)')+'<select name="department">'+(x.departments||[]).map(d=>'<option value="'+esc(d.id)+'">'+esc(deptLabel(d.name))+'</option>').join('')+'</select></label>',ar('إنشاء دعوة','Create invitation'));
 if(!f)return;
 const data=Object.fromEntries(f);data.id=data.id.trim().toUpperCase();data.accountExpiresAt=0;if(!valid(data.id)||!data.name.trim()||!data.gender)return;
 if(!await twice(ar('إصدار دعوة للحساب ','Issue invitation for ')+data.id))return;await auth.currentUser.getIdToken(true);
 const y=await fn('createStaffInvitation',data);if(y){await presentInvitation(y);loadCentral()}
 });
 cardButton(act,ar('إدارة الدعوات','Manage invitations'),()=>{const old=$('central-invites');if(old){old.remove();return}const host=document.createElement('div');host.id='central-invites';target.append(host);loadInvitations(host)});
 }
 const recovery=document.createElement('div');recovery.className='central-card mt-3';target.append(recovery);cardButton(recovery,ar('إرشادات استعادة الحساب','Account recovery guidance'),()=>app.loginHelp());
 const tickets=document.createElement('div');tickets.className='central-card mt-3 space-y-2';tickets.innerHTML='<h3>'+ar('طلبات الدعم الفني','Support tickets')+'</h3>';target.append(tickets);
 for(const ticket of x.tickets||[]){const row=document.createElement('div');row.className='theme-subtle border rounded-xl p-3';row.textContent=ticket.id+' • '+uiText(ticket.kind)+' • '+ticket.healthId+' • '+deptLabel(ticket.department)+' • '+uiText(ticket.status);
 if(ticket.status==='open'&&ticket.kind==='login')cardButton(row,ar('إرشادات الاستعادة','Recovery guidance'),()=>app.loginHelp());
 if(ticket.status==='open')cardButton(row,ar('تم الحل','Resolve'),async()=>{if(await fn('resolveSupport',{id:ticket.id}))loadCentral()});tickets.append(row)}
 if(!(x.tickets||[]).length)tickets.append(document.createTextNode(ar('لا توجد طلبات','No tickets')));
}
function addTransferButton(p){if(allowed(true)&&callFn&&!$('transfer-btn')){const b=document.createElement('button');b.id='transfer-btn';b.className='act soft';b.textContent=ar('طلب نقل المريض','Request transfer');b.onclick=()=>requestTransfer(p);$('bedTools').append(b)}}
const origBedTools=toolsForBed;toolsForBed=function(p){origBedTools(p);addTransferButton(p)};
async function requestTransfer(p){
 await loadDepartments();const f=await ask(ar('طلب نقل المريض','Transfer request'),'<label>'+ar('القسم المستلم','Receiving department')+'<select name="to">'+Object.entries(DEPTS).filter(([d])=>d!==department).map(([d,n])=>'<option value="'+esc(d)+'">'+esc(deptLabel(n))+'</option>').join('')+'</select></label>',ar('إرسال الطلب','Request'));if(f&&await twice(ar('نقل المريض من السرير ','Transfer patient from bed ')+p.bed)){const x=await fn('requestTransfer',{department,bed:p.bed,token:p.token,to:f.get('to')});if(x)showToast(ar('أُرسل طلب النقل','Transfer requested'),'success')}
}
async function loadTransfers(history=false){
 const el=$(history?'transfer-history':'transfer-list');el.replaceChildren();
 if(!state.loggedIn||me?.role!=='charge_nurse'||centralRole())return;
 const heading=history?ar('سجل انتقالات المرضى','Patient transfer history'):ar('طلبات نقل المرضى','Transfer requests');
 const c=document.createElement('div');c.className='theme-card border rounded-2xl p-4 space-y-3';c.innerHTML='<h3 class="font-extrabold">'+heading+'</h3>';el.append(c);
 if(!online||!callFn){c.append(document.createTextNode(ar('الخدمة غير متاحة حالياً','Service unavailable')));return}
 const requestedDept=department,x=await fn('listTransfers',{department});if(!x||department!==requestedDept||!state.loggedIn||me?.role!=='charge_nurse'||!c.isConnected)return;
 const items=(x.items||[]).filter(t=>t.from===department||t.to===department).filter(t=>history||t.status==='pending');
 for(const tr of items){
  const row=document.createElement('div');row.className='theme-subtle border rounded-xl p-3 space-y-2';
  const label={pending:ar('معلق','Pending'),accepted:ar('تم النقل','Transferred'),cancelled:ar('ملغى','Cancelled')}[tr.status]||uiText(tr.status);
  const txt=document.createElement('p');txt.className='font-bold';txt.textContent=deptLabel(tr.from)+' → '+deptLabel(tr.to)+' • '+label;row.append(txt);
  const detail=document.createElement('p');detail.className='text-sm theme-muted';detail.textContent=ar('السرير','Bed')+' '+tr.bed+(tr.destinationBed?' → '+tr.destinationBed:'')+(tr.createdAt?' • '+dateText(tr.createdAt):'')+(tr.closedAt?' • '+ar('إغلاق','Closed')+': '+dateText(tr.closedAt):'');row.append(detail);
  if(tr.to===department&&tr.status==='pending'&&allowed(true))cardButton(row,ar('قبول النقل','Accept transfer'),async()=>{const f=await ask(ar('اختر السرير المتاح','Select available bed'),'<select name="bed">'+Object.keys(beds).filter(b=>!state.patients[b]).map(b=>'<option>'+esc(b)+'</option>').join('')+'</select>',ar('قبول','Accept'));if(f&&await twice(ar('قبول نقل المريض','Accept patient transfer'))&&await fn('acceptTransfer',{id:tr.id,department,bed:f.get('bed')}))loadTransfers(history)});
  if(tr.from===department&&tr.status==='pending'&&allowed(true))cardButton(row,ar('إلغاء الطلب','Cancel request'),async()=>{if(await twice(ar('إلغاء طلب النقل','Cancel transfer request'))&&await fn('cancelTransfer',{id:tr.id,department}))loadTransfers(history)});
  c.append(row)
 }
 if(!items.length)c.append(document.createTextNode(ar('لا توجد انتقالات','No transfers')));
 cardButton(c,ar('تحديث','Refresh'),()=>loadTransfers(history));
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});
app.installApp=async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null}else await ask(ar('تثبيت التطبيق','Install app'),'<p>'+ar('في الآيفون: افتح الموقع في Safari، اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية. في أندرويد أو الكمبيوتر: افتح قائمة المتصفح واختر تثبيت التطبيق.','On iPhone, open in Safari → Share → Add to Home Screen. On Android or desktop, use the browser install option.')+'</p>',ar('تم','Done'))};
if('serviceWorker' in navigator&&location.protocol.startsWith('https'))navigator.serviceWorker.register('./sw.js').catch(()=>{});

// V2.2: approved usability additions; no clinical records or passwords stored locally.
const V22='2.7.0';
const v22Texts={
 nafath_login:['الدخول عبر نفاذ','Sign in with Nafath'],nafath_pending:['بانتظار الربط الرسمي — غير مفعّل حالياً','Awaiting official integration — currently unavailable'],badge_use:['استخدام الرقم','Use ID'],
 scan_image:['قراءة صورة QR','Read QR image'],search_all:['البحث عن مريض أو سرير','Search patients or beds'],
 search_hint:['رقم السرير أو الأحرف الأولى للمريض','Bed number or patient initials'],search_none:['لا توجد نتائج مطابقة','No matching results'],
 history_title:['سجل انتقالات المرضى','Patient transfer history'],font_size:['حجم الخط','Text size'],font_normal:['عادي','Normal'],font_large:['كبير','Large'],font_larger:['أكبر','Extra large'],
 notice_enable:['تنبيهات الجهاز','Device notifications'],about_title:['عن التطبيق','About the app']
};
for(const [k,[a,b]] of Object.entries(v22Texts)){I18N.ar[k]=a;I18N.en[k]=b}
function applyV22Translations(){document.querySelectorAll('.scan-options select').forEach(e=>e.setAttribute('aria-label',ar('الكاميرا','Camera')));document.querySelectorAll('[data-i18n-placeholder]').forEach(e=>e.placeholder=t(e.dataset.i18nPlaceholder));refreshDeviceNoticeLabel();if(state.loggedIn&&!centralRole())updateHomeSearch()}
function applyFont(){const value=['100','112','125'].includes(safePref('nabd.font'))?safePref('nabd.font'):'100';document.documentElement.style.fontSize=value+'%';$('font-size-pref').value=value}
$('font-size-pref').onchange=e=>{safePref('nabd.font',e.target.value);applyFont()};applyFont();
const scanDefs={badge:{reader:'badge-qr-reader',select:'badge-camera-select',file:'badge-scan-file',status:'badge-scan-status',input:'badge-token-input'},bed:{reader:'qr-reader',select:'bed-camera-select',file:'bed-scan-file',status:'bed-scan-status',input:'manual-token-input'},staff:{reader:'staff-reader',select:'staff-camera-select',file:'staff-scan-file',status:'staff-scan-status',input:'staff-token'}};
const scanJobs={},scanStops={};
function scanStatus(k,msg){const e=$(scanDefs[k].status);if(e)e.textContent=msg}
async function stopScan(k){
 const old=scanJobs[k];if(!old)return scanStops[k];
 delete scanJobs[k];old.cancelled=true;
 const el=$(scanDefs[k].reader),tracks=[...(el?.querySelector('video')?.srcObject?.getTracks?.()||[])];
 const stopping=(async()=>{try{if(old.scanner.isScanning)await old.scanner.stop()}catch{}
  finally{for(const track of tracks)try{track.stop()}catch{}}
  try{old.scanner.clear()}catch{}
  if(el&&!scanJobs[k])el.classList.add('hidden');
 })();
 scanStops[k]=stopping;
 try{await stopping}finally{if(scanStops[k]===stopping)delete scanStops[k]}
}
function scanFinish(k,decoded){
 const el=$(scanDefs[k].input);if(!el)return;el.value=String(decoded).trim();
 stopScan(k);scanStatus(k,'');
 if(k==='badge')badgeInput();else if(k==='bed')app.scanManualToken();else el.focus();
}
function cameraError(k,error){
 console.warn('QR camera unavailable',error?.name||String(error).slice(0,100));
 scanStatus(k,ar('تعذّر فتح الكاميرا. اسمح باستخدامها، جرّب كاميرا أخرى، أو اختر صورة QR / أدخل الرمز.','Camera unavailable. Allow camera access, try another camera, or use a QR image / enter the code.'));
}
async function startScan(k,chosen){
 const d=scanDefs[k],el=$(d.reader);if(!el)return;
 if(typeof Html5Qrcode==='undefined'){scanStatus(k,ar('ماسح QR غير متاح. أدخل الرمز يدوياً.','QR scanner unavailable. Enter the code manually.'));return}
 if(!window.isSecureContext||!navigator.mediaDevices){scanStatus(k,ar('الكاميرا تحتاج اتصال HTTPS ومتصفحاً داعماً؛ يمكنك قراءة صورة QR.','Camera requires a supported browser and HTTPS; you can read a QR image instead.'));return}
 await stopScan(k);const job={scanner:new Html5Qrcode(d.reader),cancelled:false};scanJobs[k]=job;el.classList.remove('hidden');
 scanStatus(k,ar('جاري فتح الكاميرا…','Opening camera…'));
 try{
  const cameras=await Html5Qrcode.getCameras();if(job.cancelled||scanJobs[k]!==job)return;
  if(!cameras.length)throw Error('No camera');
  const select=$(d.select);if(select){select.replaceChildren(...cameras.map((c,i)=>new Option(c.label||ar('كاميرا ','Camera ')+(i+1),c.id)));select.hidden=cameras.length<2;select.onchange=()=>startScan(k,select.value)}
  const rear=cameras.find(c=>/back|rear|environment|خلف/i.test(c.label||'')),target=chosen&&cameras.some(c=>c.id===chosen)?chosen:rear?.id||cameras[0].id;
  if(select)select.value=target;
  await job.scanner.start(target,{fps:10,qrbox:(w,h)=>{const size=Math.max(90,Math.floor(Math.min(w,h)*.72));return {width:size,height:size}}},decoded=>{if(scanJobs[k]===job&&!job.cancelled)scanFinish(k,decoded)});
  if(job.cancelled||scanJobs[k]!==job){try{await job.scanner.stop();job.scanner.clear()}catch{}return}
  scanStatus(k,ar('وجّه رمز QR داخل الإطار.','Position the QR code inside the frame.'));
 }catch(e){if(scanJobs[k]===job){await stopScan(k);cameraError(k,e)}}
}
async function scanImage(k,file){
 if(!file)return;const d=scanDefs[k],el=$(d.reader);if(!el||typeof Html5Qrcode==='undefined')return;
 if(file.size>15*1024*1024){scanStatus(k,ar('اختر صورة أصغر من 15 ميغابايت.','Choose an image smaller than 15 MB.'));return}
 await stopScan(k);const job={scanner:new Html5Qrcode(d.reader),cancelled:false};scanJobs[k]=job;el.classList.remove('hidden');scanStatus(k,ar('جاري قراءة الصورة…','Reading image…'));
 try{const decoded=await job.scanner.scanFile(file,true);if(scanJobs[k]===job&&!job.cancelled)scanFinish(k,decoded)}
 catch{if(scanJobs[k]===job){await stopScan(k);scanStatus(k,ar('لم يتم العثور على QR واضح. جرّب صورة أخرى أو أدخل الرمز.','No readable QR found. Try another image or enter the code.'))}}
}
const closeBadgeV21=app.closeBadgeLoginModal.bind(app);
app.closeBadgeLoginModal=()=>{stopScan('badge');closeBadgeV21();scanStatus('badge','')};
app.startBadgeCameraScanner=()=>startScan('badge');app.startCameraScanner=()=>startScan('bed');
document.addEventListener('click',e=>{if(e.target.closest('#staff-camera'))startScan('staff')});
document.addEventListener('change',e=>{const k=Object.keys(scanDefs).find(k=>scanDefs[k].file===e.target.id);if(k){const file=e.target.files?.[0];e.target.value='';scanImage(k,file)}});
for(const k of ['badge','bed'])$(scanDefs[k].input).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();k==='badge'?badgeInput():app.scanManualToken()}});
const lockV21=app.lockSessionNow;app.lockSessionNow=()=>{stopScan('bed');stopScan('staff');lockV21()};
window.addEventListener('pagehide',()=>{for(const k of Object.keys(scanDefs))stopScan(k)});
// Department-local patient and bed search.
function matchesBed(b,q){const p=state.patients[b];return !q||[b,p?.initials||''].some(x=>String(x).toLowerCase().includes(q))}
function updateHomeSearch(){
 const input=$('home-search'),el=$('home-search-results');if(!input||!el)return;el.replaceChildren();
 const q=input.value.trim().toLowerCase();el.hidden=!q||!state.loggedIn||centralRole();if(el.hidden)return;
 const keys=[...new Set([...Object.keys(beds),...Object.keys(state.patients)])].filter(b=>matchesBed(b,q)).slice(0,30);
 for(const b of keys){const p=state.patients[b],btn=document.createElement('button');btn.className='act soft w-full text-start';btn.textContent=ar('سرير','Bed')+' '+b+(p?' • '+p.initials:' • '+ar('متاح','Available'));btn.onclick=()=>{if(p)app.openSBAR(b);else{$('bed-search').value=b;app.navigate('beds')}};el.append(btn)}
 if(!keys.length){const n=document.createElement('p');n.className='theme-muted text-sm';n.textContent=t('search_none');el.append(n)}
}
$('home-search').addEventListener('input',updateHomeSearch);
const searchV21=applyBedSearch;applyBedSearch=function(){searchV21();const q=$('bed-search').value.trim().toLowerCase();const n=$('bed-no-match');if(n)n.hidden=!q||[...new Set([...Object.keys(beds),...Object.keys(state.patients)])].some(b=>matchesBed(b,q))};
app.configureBeds=async()=>{
 if(!allowed(true))return;const expected=Object.keys(beds).length;
 const f=await ask(ar('تخصيص عدد الأسرة','Configure bed count'),'<p>'+ar('العدد الحالي: ','Current count: ')+expected+'</p><label>'+ar('العدد المطلوب (0–500)','Desired count (0–500)')+'<input type="number" name="count" min="0" max="500" step="1" required value="'+expected+'"></label>',ar('متابعة','Continue'));
 if(!f)return;const desired=Number(f.get('count'));if(!Number.isInteger(desired)||desired<0||desired>500||desired===expected)return;
 let add=[],remove=[];
 if(desired>expected){
  const used=new Set([...Object.keys(beds),...Object.keys(state.patients)]);let i=1;
  while(add.length<desired-expected){const b=department+'-'+String(i++).padStart(2,'0');if(b.length>24)return fail(ar('رمز القسم طويل جداً لتوليد الأسرة','Department code is too long to generate beds'));if(!used.has(b)){used.add(b);add.push(b)}}
  if(!await ask(ar('الأسرة الجديدة','New beds'),'<p class="text-sm" dir="ltr">'+esc(add.join(', '))+'</p>',ar('متابعة','Continue')))return;
 }else{
  const available=Object.keys(beds).filter(b=>!state.patients[b]),count=expected-desired;if(count>available.length)return fail(ar('لا يمكن تقليل العدد: بعض الأسرة مشغولة','Cannot reduce capacity: beds are occupied'));
  const selection=await ask(ar('اختر الأسرة الفارغة المراد إزالتها','Select empty beds to remove'),'<p>'+ar('العدد المطلوب إزالته: ','Select exactly: ')+count+'</p>'+available.map(b=>'<label class="remember-line"><input type="checkbox" name="bed" value="'+esc(b)+'"> '+esc(b)+'</label>').join(''),ar('متابعة','Continue'));
  if(!selection)return;remove=selection.getAll('bed');if(remove.length!==count)return fail(ar('اختر العدد المطلوب بالضبط','Select the exact number'));
 }
 if(!await twice(ar('تغيير عدد الأسرة: ','Change bed count: ')+expected+' → '+desired)||!allowed(true))return;
 await auth.currentUser.getIdToken(true);const result=await fn('configureBeds',{department,expected,desired,add,remove});
 if(result?.ok)showToast(ar('تم تحديث عدد الأسرة','Bed count updated'),'success');
};
// Reminders while the authenticated app is running. System notifications contain no clinical data.
function collectNabdAlerts(){
 if(!me||centralRole())return [];
 const out=[],admin=me.role==='charge_nurse';
 if(state.cb.active)out.push({key:'cb:'+state.cb.id,text:ar('⚠ كود بلو نشط • ','⚠ Active Code Blue • ')+state.cb.location,device:false});
 for(const p of rows(state.patients)){
  const h=latest(p);if(!h)continue;
  if(h.status==='pending'&&(admin||h.receiver?.uid===me.uid||h.sender?.uid===me.uid)){
   const over=h.deadlineAt&&h.deadlineAt<Date.now();
   out.push({key:'handover:'+p.token+':'+h.hid+':'+(over?'overdue':'pending'),text:(over?ar('تسليم متأخر','Overdue handover'):ar('تسليم معلق','Pending handover'))+' • '+ar('سرير','Bed')+' '+p.bed+' • '+(h.receiver?.name||''),device:true})
  }
  if(h.tasks&&!h.taskDone&&(admin||h.receiver?.uid===me.uid)){
   const over=h.dueAt&&h.dueAt<Date.now();
   out.push({key:'task:'+p.token+':'+h.hid+':'+(over?'overdue':'pending'),text:(over?ar('مهمة متأخرة','Overdue task'):ar('متابعة مهمة','Task follow-up'))+' • '+ar('سرير','Bed')+' '+p.bed+' • '+h.tasks,device:true})
  }
 }
 for(const e of admin?directory():[me])if(e.enabled&&e.expiresAt&&e.expiresAt<=Date.now()+7*864e5)out.push({key:'card:'+e.uid+':'+e.expiresAt,text:ar('بطاقة','Card')+' '+e.name+' • '+(e.expiresAt<Date.now()?ar('منتهية','Expired'):ar('قرب الانتهاء','Expiring soon')),device:false});
 return out;
}
function renderAlertPanel(alerts){
 panel('notifications',ar('الإشعارات','Notifications'),alerts.length?alerts.map(a=>'<p class="theme-subtle border rounded-xl p-2 text-sm">'+esc(a.text)+'</p>').join(''):'<p class="theme-muted text-sm">'+ar('لا توجد إشعارات حالياً.','No notifications.')+'</p>');
 const cnt=$('bell-count');cnt.textContent=String(alerts.length);cnt.hidden=!alerts.length;
}
let noticedKeys=new Set(),noticeBaseline=false;
function deviceNoticesEnabled(){return safePref('nabd.deviceNotices')==='yes'&&typeof Notification!=='undefined'&&Notification.permission==='granted'}
function refreshDeviceNoticeLabel(){const e=$('notification-setting');if(e)e.textContent=deviceNoticesEnabled()?ar('إيقاف تنبيهات الجهاز','Turn off device notifications'):ar('تفعيل تنبيهات الجهاز','Enable device notifications')}
app.toggleDeviceNotifications=async()=>{
 if(!state.loggedIn||centralRole())return;
 if(deviceNoticesEnabled()){safePref('nabd.deviceNotices','no');refreshDeviceNoticeLabel();return}
 if(typeof Notification==='undefined')return fail(ar('هذا المتصفح لا يدعم تنبيهات الجهاز. تبقى تنبيهات التطبيق متاحة.','Device notifications are not supported here. In-app reminders remain available.'));
 if(!await ask(ar('تنبيهات الجهاز','Device notifications'),'<p>'+ar('تنبيهات عامة للمهام والتسليم عند تشغيل التطبيق فقط. لا تعرض أسماء أو بيانات مرضى. فعّلها على جهاز شخصي.','Generic task and handover reminders while the app is running only. No patient data is displayed. Enable on a personal device.')+'</p>',ar('متابعة','Continue')))return;
 let permission;try{permission=await Notification.requestPermission()}catch{return fail(ar('تعذر طلب إذن التنبيهات','Could not request notification permission'))}if(permission!=='granted')return fail(ar('لم يتم السماح بالتنبيهات','Notification permission not granted'));
 safePref('nabd.deviceNotices','yes');noticeBaseline=false;maybeNotify(collectNabdAlerts());refreshDeviceNoticeLabel();
};
async function sendGenericNotice(){
 const title=ar('نظام تسليم الشفت','Shift Handover'),body=ar('لديك تحديث في مهام أو تسليم الشفت. افتح التطبيق.','A shift task or handover has been updated. Open the app.');
 try{const reg=await navigator.serviceWorker?.getRegistration();if(reg?.showNotification)await reg.showNotification(title,{body,tag:'nabd-reminder',icon:'./icon-192.png'});else new Notification(title,{body,tag:'nabd-reminder',icon:'./icon-192.png'})}catch{}
}
function maybeNotify(alerts){
 if(!state.loggedIn||centralRole()||!online||document.body.classList.contains('locked'))return;
 const keys=new Set(alerts.filter(a=>a.device).map(a=>a.key));const fresh=[...keys].some(k=>!noticedKeys.has(k));
 if(noticeBaseline&&fresh&&deviceNoticesEnabled())sendGenericNotice();noticedKeys=keys;noticeBaseline=true;
}
setInterval(()=>{if(state.loggedIn&&!centralRole()&&online&&!document.body.classList.contains('locked')){const a=collectNabdAlerts();renderAlertPanel(a);maybeNotify(a)}},30000);

app.about=()=>ask(ar('عن التطبيق','About the app'),'<div class="text-center space-y-2"><h3 class="font-extrabold">'+t('app_name')+'</h3><p>'+ar('الإصدار','Version')+' '+V22+'</p><p>'+ar('منصة رقمية لتسليم الشفت وإدارة مهام التمريض.','Digital nursing handover and shift task platform.')+'</p><p class="theme-muted text-sm">'+ar('نسخة تجريبية. لا تُستخدم بديلاً عن قنوات الطوارئ المعتمدة أو القرار السريري.','Pilot version. Not a substitute for official emergency channels or clinical judgment.')+'</p></div>',ar('إغلاق','Close'));

// Arithmetic and assessment support. NOT a dosing recommendation. Demo until pharmacy/clinical review.
const clinicalEngine = (() => {
 const number=(x,min=0,max=Infinity,integer=false)=>{if(x===null||x===undefined||String(x).trim()==='')throw Error('Missing value');const n=Number(x);if(!Number.isFinite(n)||n<min||n>max||(integer&&!Number.isInteger(n)))throw Error('Invalid value');return n};
 const pos=x=>number(x,Number.MIN_VALUE);
 const n=(x,min,max)=>number(x,min,max);
 const calc=(key,v)=>{
   let r;
   switch(key){
   case 'meddose': r=pos(v.order)*pos(v.stockVolume)/pos(v.stockMass);break;
   case 'weightdose': r=pos(v.order)*pos(v.weight);break;
   case 'infusion': r=pos(v.dose)*pos(v.weight)*60*pos(v.volume)/(pos(v.mass)*1000);break;
   case 'ivrate': r=pos(v.volume)/pos(v.hours);break;
   case 'drip': r=pos(v.volume)*pos(v.factor)/(pos(v.hours)*60);break;
   case 'duration': r=pos(v.volume)/pos(v.rate);break;
   case 'dilution': r=pos(v.mass)/pos(v.volume);break;
   case 'units': {let f={g:1000,mg:1,mcg:.001};if(!f[v.from]||!f[v.to])throw Error('Invalid unit');r=number(v.value)*f[v.from]/f[v.to];break;}
   case 'map': {const s=pos(v.sbp),d=pos(v.dbp);if(s<d)throw Error('SBP must be at least DBP');r=(s+2*d)/3;break;}
   case 'bmi': r=pos(v.weight)/(pos(v.height)/100)**2;break;
   case 'bsa': r=Math.sqrt(pos(v.height)*pos(v.weight)/3600);break;
   case 'crcl': {const age=number(v.age,18,120),w=pos(v.weight),scr=pos(v.scr);if(!['male','female'].includes(v.sex))throw Error('Select sex coefficient');r=(140-age)*w/(72*scr)*(v.sex==='female'?.85:1);break;}
   case 'balance': r=number(v.intake)-number(v.output);break;
   case 'urine': r=number(v.volume)/pos(v.weight)/pos(v.hours);break;
   case 'gcs': {let parts={E:v.eye,V:v.verbal,M:v.motor};for(let [k,x] of Object.entries(parts))if(x!=='NT')number(x,1,{E:4,V:5,M:6}[k],true);return {value:Object.values(parts).includes('NT')?null:+v.eye + +v.verbal + +v.motor,parts};}
   case 'news2': return news2(v);
   default:throw Error('Unknown calculator')
   }
   if(!Number.isFinite(r)||Math.abs(r)>1e12)throw Error('Value outside supported numeric range');return {value:r}
 };
 // RCP NEWS2 Chart 1 (2017), scoring thresholds; no automated treatment instruction.
 function news2(v){
  const rr=number(v.rr,0,100,true),sat=number(v.spo2,0,100,true),sbp=number(v.sbp,0,350,true),hr=number(v.hr,0,350,true),temp=n(v.temp,20,50);
  if(Math.abs(temp*10-Math.round(temp*10))>1e-8)throw Error('Temperature to one decimal place');
  if(!['1','2'].includes(v.scale)||!['air','oxygen'].includes(v.oxygen)||!['alert','cvpu'].includes(v.conscious)||v.population!=='eligible')throw Error('Complete NEWS2 eligibility and all observations');
  if(v.scale==='2'&&v.scale2confirmed!=='yes')throw Error('Scale 2 requires clinician authorization');
  const p={RR:rr<=8?3:rr<=11?1:rr<=20?0:rr<=24?2:3,
   SpO2:v.scale==='1'?(sat<=91?3:sat<=93?2:sat<=95?1:0):(sat<=83?3:sat<=85?2:sat<=87?1:sat<=92?0:v.oxygen==='air'?0:sat<=94?1:sat<=96?2:3),
   Oxygen:v.oxygen==='oxygen'?2:0,SBP:sbp<=90?3:sbp<=100?2:sbp<=110?1:sbp<=219?0:3,
   HR:hr<=40?3:hr<=50?1:hr<=90?0:hr<=110?1:hr<=130?2:3,
   Consciousness:v.conscious==='alert'?0:3,Temp:temp<=35?3:temp<=36?1:temp<=38?0:temp<=39?1:2};
  const value=Object.values(p).reduce((a,b)=>a+b,0),single3=Object.values(p).includes(3);return {value,parts:p,single3,band:value>=7?'high':value>=5?'medium':single3?'single3':value===0?'zero':'low'};
 }
 const normalize=s=>String(s??'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 // Only a small illustrative alias group, not a clinical cross-reactivity database.
 const demoAliases=['penicillin','penicillin g','penicillin v','benzylpenicillin','phenoxymethylpenicillin','amoxicillin','ampicillin','amoxicillin clavulanate'];
 const alias=s=>demoAliases.some(x=>(' '+normalize(s)+' ').includes(' '+x+' '))?'penicillin-family':normalize(s);
 function screen(allergy,med){
   const a=normalize(allergy),m=normalize(med);
   if(!m)return ['Drug identity missing'];
   if(!a||/^unknown\b|^not recorded\b|^not documented\b/.test(a))return ['Allergy history unknown or incomplete'];
   if(/^(nkda|nka|no known drug allergies|no known allergies)$/.test(a))return [];
   const found=String(allergy).split(/[,;\/]/).some(x=>alias(x)===alias(m)||normalize(x)&&(' '+m+' ').includes(' '+normalize(x)+' '));
   return [found?'Possible allergy match — STOP and verify with pharmacy':'Allergy history present — interaction not verified; check active ingredient and class'];
 }
 return {calc,news2,screen,number};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=clinicalEngine;

// English clinical entry policies: Latin/ASCII syntax (not automatic translation).
function transDigits(s){return String(s??'').replace(/[\u0660-\u0669\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)%16)).replace(/\u066b/g,'.')}
function english(s){s=String(s??'').trim();return s.length>0&&s.length<=4000&&/^[\x09\x0a\x0d\x20-\x7e]+$/.test(s)&&/[A-Za-z0-9]/.test(s)}
function clinicalText(s){return english(s)&&!/^(?:N\/?A|unknown|none|-+|not recorded|not measured)$/i.test(s.trim())}
function vital(k,v){
 if(/^Not measured:\s*[A-Za-z0-9].+$/i.test(v)||/^Unable to assess:\s*[A-Za-z0-9].+$/i.test(v))return english(v);
 const n=Number(v.replace(/[%C]/gi,'').trim());if(k==='bp'){const m=/^(\d{1,3})\/(\d{1,3})$/.exec(v);return !!m&&+m[1]>0&&+m[1]<=350&&+m[2]>=0&&+m[2]<=250&&+m[1]>=+m[2];}
 if(k==='pain'){const m=/^(\d{1,2})(?:\/10)?$/.exec(v);return !!m&&+m[1]>=0&&+m[1]<=10}
 if(!/^\d+(?:\.\d+)?(?:%| ?C)?$/.test(v)||!Number.isFinite(n))return false;
 return k==='hr'?n>=0&&n<=350:k==='spo2'?n>=0&&n<=100:k==='temp'?n>=20&&n<=50:false;
}
function ageOK(v){return /^\d+(\.\d{1,4})?$/.test(v)&&Number(v)>=0&&Number(v)<=130}
function weightOK(v){return /^\d+(\.\d+)?$/.test(v)&&Number(v)>0&&Number(v)<=500}
function allergyOK(v){return english(v)&&/[A-Za-z]/.test(v)&&(/^(NKDA|NKA|No known drug allergies)$/i.test(v)||/^Unknown:\s*[A-Za-z0-9].+$/i.test(v)||clinicalText(v));}
function isoOK(v){return ['yes','no'].includes(v)}
function conditionOK(v){return ['critical','noncritical'].includes(v)}
const enEntryFields=['mp-bed','mp-initials','mp-age','mp-weight','mp-weight-reason','mp-allergy','mp-s','mp-b','mp-a','mp-r','mp-hr','mp-bp','mp-spo2','mp-temp','mp-pain','sbar-s','sbar-b','sbar-a','sbar-r','sbar-hr','sbar-bp','sbar-spo2','sbar-temp','sbar-pain','clinical-initials','clinical-age','clinical-weight','clinical-weight-reason','clinical-allergy','handover-meds','handover-tasks','cb-location-input','cb-end-reason','c23-med','c23-drug-reg','c23-protocol','c23-limit','c23-reason','login-id','badge-token-input','manual-token-input'];
function normalizeForm(el){
 if(!el||!['INPUT','TEXTAREA'].includes(el.tagName)||!enEntryFields.includes(el.id))return;
 el.lang='en';el.dir='ltr';el.autocapitalize='off';el.spellcheck=false;
 const v=transDigits(el.value);if(v!==el.value)el.value=v;
}
document.addEventListener('input',e=>{normalizeForm(e.target);if(e.target?.id&&enEntryFields.includes(e.target.id))e.target.setCustomValidity('')},true);
function requiredValue(id,check=english,allowReason=false){
 const el=$(id);if(!el)return false;normalizeForm(el);
 const v=el.value.trim(),ok=check(v);
 if(!ok){el.setAttribute('aria-invalid','true');el.setCustomValidity(ar('حقل إلزامي؛ أدخل قيمة صحيحة باللغة الإنجليزية','Required: enter a valid English value'));el.reportValidity?.();el.scrollIntoView({block:'center',behavior:'smooth'});el.focus();fail(ar('أكمل الحقل المحدد بالإنجليزي أو وثّق سبب عدم القياس','Complete the highlighted field in English, or document why measurement is unavailable'));return false}
 el.removeAttribute('aria-invalid');el.setCustomValidity('');return true;
}
function verifyClinical(prefix,includeProfile=true){
 const ids=includeProfile?[[prefix+'initials',v=>english(v)&&/^[A-Za-z][A-Za-z. -]{0,39}$/.test(v)], [prefix+'age',ageOK],[prefix+'allergy',allergyOK],[prefix+'condition',conditionOK],[prefix+'isolation-state',isoOK],[prefix+'weight-state',v=>['measured','unknown'].includes(v)]]:[];
 for(const [id,fn] of ids)if(!requiredValue(id,fn))return false;
 if(includeProfile){if($(prefix+'weight-state').value==='measured'){if(!requiredValue(prefix+'weight',weightOK))return false}else if(!requiredValue(prefix+'weight-reason',v=>english(v)&&/[A-Za-z]/.test(v)))return false}
 return true;
}
function verifySBAR(prefix){
 for(const k of ['s','b','a','r'])if(!requiredValue(prefix+k,v=>clinicalText(v)&&/[A-Za-z]/.test(v)))return false;
 for(const k of ['hr','bp','spo2','temp','pain'])if(!requiredValue(prefix+k,v=>vital(k,v)))return false;
 return true;
}
function patientProfile(prefix){
 const measured=$(prefix+'weight-state').value==='measured';
 return {initials:val(prefix+'initials').toUpperCase(),age:String(Number(val(prefix+'age'))),allergy:val(prefix+'allergy'),critical:val(prefix+'condition')==='critical',isolation:val(prefix+'isolation-state')==='yes',weightKg:measured?Number(val(prefix+'weight')):0,weightReason:measured?'Measured':val(prefix+'weight-reason'),weightRecordedAt:measured?stamp():0,clinicalVersion:23};
}
function weightFields(prefix){
 return '<label class="c23-field"><span>'+ar('حالة الوزن *','Weight status *')+'</span><select id="'+prefix+'weight-state" required><option value="">'+ar('اختر','Select')+'</option><option value="measured">Measured</option><option value="unknown">Not available (reason required)</option></select></label><label class="c23-field"><span>'+ar('الوزن الحالي (kg)','Current weight (kg)')+'</span><input id="'+prefix+'weight" dir="ltr" inputmode="decimal" placeholder="kg"></label><label class="c23-field"><span>'+ar('سبب عدم توفر الوزن','Reason weight is unavailable')+'</span><input id="'+prefix+'weight-reason" dir="ltr" placeholder="English only"></label>';
}
function profileFields(prefix){
 return '<label class="c23-field"><span>'+ar('الحالة *','Condition *')+'</span><select id="'+prefix+'condition" required><option value="">'+ar('اختر','Select')+'</option><option value="noncritical">Non-critical</option><option value="critical">Critical</option></select></label><label class="c23-field"><span>'+ar('العزل *','Isolation *')+'</span><select id="'+prefix+'isolation-state" required><option value="">'+ar('اختر','Select')+'</option><option value="no">No</option><option value="yes">Yes</option></select></label>'+weightFields(prefix)
}
function toggleWeight(prefix){
 const stateEl=$(prefix+'weight-state');if(!stateEl)return;
 for(const suffix of ['weight','weight-reason']){const el=$(prefix+suffix);if(!el)return;el.closest('label').hidden=stateEl.value!==(suffix==='weight'?'measured':'unknown');el.required=!el.closest('label').hidden;}
}
function addClinicalProfile(p){
 const target=$('clinical-patient-profile');if(!p||!target)return;
 target.innerHTML='<div class="theme-card border rounded-2xl p-4 space-y-3"><h3 class="font-extrabold">'+ar('مراجعة بيانات المريض قبل التسليم','Verify patient information before handover')+'</h3><p class="text-xs theme-muted">'+ar('املأ جميع الحقول بالإنجليزي. لا تخمّن قياساً غير موجود.','Complete all fields in English. Do not invent missing observations.')+'</p><div class="c23-fields"><label class="c23-field"><span>'+ar('الأحرف الأولى *','Initials *')+'</span><input id="clinical-initials" maxlength="40" dir="ltr"></label><label class="c23-field"><span>'+ar('العمر بالسنوات *','Age in years *')+'</span><input id="clinical-age" dir="ltr" inputmode="decimal"></label><label class="c23-field"><span>'+ar('الحساسية *','Allergy history *')+'</span><input id="clinical-allergy" dir="ltr" placeholder="NKDA / drug name / Unknown: reason"></label>'+profileFields('clinical-')+'</div></div>';
 for(const [id,value] of Object.entries({'clinical-initials':p.initials,'clinical-age':p.age,'clinical-allergy':p.allergy,'clinical-condition':typeof p.critical==='boolean'?(p.critical?'critical':'noncritical'):'','clinical-isolation-state':typeof p.isolation==='boolean'?(p.isolation?'yes':'no'):'','clinical-weight-state':p.weightKg>0?'measured':p.weightReason?'unknown':'','clinical-weight':p.weightKg>0?p.weightKg:'','clinical-weight-reason':p.weightKg>0?'':p.weightReason||''}))$(id).value=value??'';
 $('clinical-weight-state').onchange=()=>toggleWeight('clinical-');toggleWeight('clinical-');
 const edit=allowed()&&latest(p)?.status!=='pending'&&!p.revoked;target.querySelectorAll('input,select').forEach(el=>el.disabled=!edit);
}
function setClinicalLabels(){
 for(const id of enEntryFields){const el=$(id);if(el)normalizeForm(el)}
 $('mp-initials').placeholder='A. B.';$('mp-allergy').placeholder='NKDA / drug name / Unknown: reason';$('mp-age').placeholder='Years';
 for(const pre of ['mp-','sbar-'])for(const key of ['hr','bp','spo2','temp','pain']){const el=$(pre+key);if(el){el.title='Numeric value or Not measured: reason / Unable to assess: reason';el.dir='ltr';el.lang='en';}}
}
const profileSlot=$('mp-profile-required');
profileSlot.innerHTML=profileFields('mp-');$('mp-weight-state').onchange=()=>toggleWeight('mp-');toggleWeight('mp-');
const originalOpenPatient=app.openPatientModal.bind(app);
app.openPatientModal=()=>{originalOpenPatient();$('mp-ward').value=department;setClinicalLabels();};
const originalClosePatient=app.closePatientModal.bind(app);
app.closePatientModal=()=>{originalClosePatient();document.querySelectorAll('#modal-patient input:not([readonly]),#modal-patient textarea,#modal-patient select').forEach(el=>{if(el.type==='checkbox')el.checked=false;else el.value='';el.setCustomValidity?.('')});toggleWeight('mp-')};
app.savePatientModal=async()=>{
 if(!allowed()||!requiredValue('mp-bed',v=>valid(v.toUpperCase()))||!verifyClinical('mp-')||!verifySBAR('mp-'))return;
 const bed=val('mp-bed').toUpperCase();if(!beds[bed]||state.patients[bed])return fail('Bed is not available');
 const p={bed,...patientProfile('mp-')};delete p.weightRecordedAt;delete p.clinicalVersion;for(const k of fields)p[k]=val('mp-'+k);
 if((await fn('createClinicalPatient',p))?.ok){app.closePatientModal();renderPatients();renderQRGrid();showToast('Saved '+bed,'success')}
};
const openSBAR23=app.openSBAR.bind(app);
app.openSBAR=async bed=>{await openSBAR23(bed);const p=state.patients[bed];if(p&&state.currentBed===bed){addClinicalProfile(p);setClinicalLabels();}}
app.confirmHandover=async()=>{
 if(!allowed())return;const p=state.patients[state.currentBed],h=latest(p),receiver=$('receiver');
 if(!p||p.revoked||h?.status==='pending'||!receiver||!requiredValue('receiver',v=>!!roster[v]?.enabled&&v!==me.uid&&roster[v]?.role!=='intern')||!verifyClinical('clinical-')||!verifySBAR('sbar-')||!requiredValue('handover-meds',v=>english(v)&&/[A-Za-z]/.test(v))||!requiredValue('handover-tasks',v=>english(v)&&/[A-Za-z]/.test(v)))return;
 // Explicit None/N/A with reason for non-applicable fields; never make up a measurement.
 const task=val('handover-tasks');const taskNone=/^(none|no pending tasks|not applicable:\s*.+)$/i.test(task);
 if(!requiredValue('handover-deadline',v=>!!v&&Number.isFinite(new Date(v).getTime())))return;
 if(!taskNone&&!requiredValue('handover-due',v=>!!v&&Number.isFinite(new Date(v).getTime())))return;
 const recipient=roster[receiver.value],profile=patientProfile('clinical-');
 // Preserve original weight time if unchanged; new measurement is explicitly entered/reviewed.
 if(profile.weightKg===Number(p.weightKg)&&p.weightRecordedAt)profile.weightRecordedAt=p.weightRecordedAt;
 const next={...p,...profile,ward:department};delete next.confirmed;
 for(const k of fields)next[k]=val('sbar-'+k).slice(0,4000);
 const hid=dbSdk.push(at('handovers/'+p.token)).key;
 const record={hid,bed:p.bed,token:p.token,sender:actor(),receiver:{uid:recipient.uid,id:recipient.id,name:recipient.name},startedAt:stamp(),status:'pending',medications:val('handover-meds'),tasks:taskNone?(/^not applicable:/i.test(task)?'Not applicable: '+task.split(':').slice(1).join(':').trim():'No pending tasks'):task,dueAt:!taskNone&&$('handover-due').value?new Date($('handover-due').value).getTime():0,deadlineAt:new Date($('handover-deadline').value).getTime(),sbar:Object.fromEntries(fields.map(k=>[k,next[k]]))};
 if(!await ask(ar('تأكيد التسليم ','Confirm handover ')+p.bed,'',ar('تأكيد','Confirm'))||!allowed()||state.patients[p.bed]?.token!==p.token||latest(p)?.status==='pending')return;
 if(await writeChanges({['patients/'+p.bed]:next,['handovers/'+p.token+'/'+hid]:record},'Send handover '+p.bed+' to '+recipient.id,'Handover')){await clearDraft(p);showToast('Handover sent','success');app.navigate('home')}
};
const saveDraft23=saveDraft;
saveDraft=async(p,values)=>{if(Object.entries(values).some(([k,v])=>k!=='receiver'&&v.trim()&&!/^[\x09\x0a\x0d\x20-\x7e]*$/.test(v))){$('draft-status').textContent=ar('المسودة لم تحفظ: استخدم الإنجليزية في البيانات السريرية','Draft not saved: clinical data must be in English');return}return saveDraft23(p,values)};
const sendCode23=app.activateCB;
app.activateCB=function(...a){if(!requiredValue('cb-location-input',english))return;return sendCode23.apply(this,a)};
const endCode23=app.endCodeBlue;
app.endCodeBlue=function(...a){if(!requiredValue('cb-end-reason',english))return;return endCode23.apply(this,a)};
// Validate text values in management modal too; name is explicitly exempt for staff.
$('sheet').addEventListener('submit',e=>{
 for(const el of e.target.querySelectorAll('input,textarea')){
  if(['password','file','checkbox','radio','hidden','datetime-local'].includes(el.type)||['employeeName','pw','old','next'].includes(el.name)||(el.name==='name'&&!e.target.querySelector('input[name=id][maxlength="32"]')?.closest('label')?.textContent.includes('Department code')&&!e.target.querySelector('input[name=id][maxlength="32"]')?.closest('label')?.textContent.includes('رمز القسم')))continue;
  el.value=transDigits(el.value);
  if((el.required||el.value.trim())&&!english(el.value)){e.stopImmediatePropagation();e.preventDefault();el.focus();fail(ar('أدخل بيانات الحقل بالإنجليزي','Enter field data in English'));return}
 }
},true);
// Automatic shift: start only on a fresh verified login, not on remembered-session restore or unlock.
// Source of truth is Firebase server timestamp; atomic status + history update uses existing rules.
let shiftStarting=false;
async function startAutomaticShift(e,method){
 if(method==='Session'||!allowed()||shiftStarting||!e?.uid)return;
 shiftStarting=true;
 try{
  const cur=(await dbSdk.get(at('shiftStatus/'+e.uid))).val();if(cur?.active||!allowed())return;
  const id=dbSdk.push(at('shifts/'+e.uid)).key;
  await writeChanges({['shiftStatus/'+e.uid]:{active:true,shiftId:id,startedAt:stamp()},['shifts/'+e.uid+'/'+id]:{id,uid:e.uid,healthId:e.id,name:e.name,startedAt:stamp()}},'Shift timer started automatically at sign-in','Shift');
 }catch(e){fail(ar('لم يبدأ المؤقت؛ تحقق من الاتصال','Timer did not start; check connection'))}
 finally{shiftStarting=false}
}
const signedIn23=signedIn;
signedIn=async(e,method)=>{await signedIn23(e,method);await startAutomaticShift(e,method);};
const syncShift23=syncShift;
syncShift=function(){syncShift23();const b=$('btn-shift-toggle');const active=!!shiftStatus[me?.uid]?.active;
 b.hidden=!allowed()||!active;b.textContent=ar('إنهاء الشفت','End shift');
 $('shift-auto-note').textContent=active?ar('بدأ المؤقت تلقائياً عند تسجيل الدخول • ليس إثبات حضور رسمي','Started automatically at sign-in • not official attendance'):ar('يبدأ تلقائياً عند دخول جديد موثق','Starts automatically on a fresh verified sign-in');
};
const oldToggleShift=app.toggleShiftClock.bind(app);app.toggleShiftClock=async()=>{if(!shiftStatus[me?.uid]?.active)return;if(await ask(ar('إنهاء مؤقت الشفت؟','End shift timer?'),'<p>'+ar('لن يبدأ مجدداً إلا بعد تسجيل دخول جديد.','It will restart only after a fresh sign-in.')+'</p>',ar('إنهاء','End')))await oldToggleShift()};
const logout23=app.logout.bind(app);
app.logout=async()=>{if(allowed()&&shiftStatus[me?.uid]?.active){const f=await ask(ar('تسجيل الخروج','Sign out'),'<p>'+ar('إنهاء مؤقت الشفت قبل تسجيل الخروج؟','End your shift timer before signing out?')+'</p><label><select name="choice" required><option value="end">'+ar('إنهاء المؤقت والخروج','End timer and sign out')+'</option><option value="keep">'+ar('استمرار المؤقت والخروج','Keep timer running and sign out')+'</option></select></label>',ar('خروج','Sign out'));if(!f)return;if(f.get('choice')==='end'){await shiftToggle();const current=(await dbSdk.get(at('shiftStatus/'+me.uid))).val();if(current?.active)return fail('Shift timer could not be ended');}}return logout23()};

// V2.3 calculator library and clinical validation. UI bilingual; new clinical values English/ASCII.
const C23=(()=>{
 const tr=(a,b)=>ar(a,b);
 const sfda='https://sdi.sfda.gov.sa/', sfdaApi='https://www.sfda.gov.sa/en/node/296', rcp='https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/', gcs='https://www.glasgowcomascale.org/what-is-gcs/', cdc='https://www.cdc.gov/bmi/about/', sps='https://sps.nhs.uk/articles/calculating-kidney-function/', medref='https://openstax.org/books/clinical-nursing-skills/pages/13-3-intravenous-infusion';
 const F=(id,en,ar,unit,options)=>({id,en,ar,unit,options});
 const W=F('weight','Weight','الوزن','kg'), H=F('height','Height','الطول','cm'), V=F('volume','Volume','الحجم','mL'), Hours=F('hours','Duration','المدة','h'), SBP=F('sbp','Systolic BP','الضغط الانقباضي','mmHg'), HR=F('hr','Pulse','النبض','bpm');
 const opts=(items)=>items.map(([v,en,ar])=>({v,en,ar}));
 const O=(id,en,ar,items)=>F(id,en,ar,'',opts(items));
 const d=(id,cat,en,ar,desc,descAr,unit,formula,fields,source,med=false)=>({id,cat,en,ar,desc,descAr,unit,formula,fields,source,med});
 const tools=[
 d('meddose','med','Medication dosage','كمية الدواء','Ordered dose and available concentration','الجرعة الموصوفة والتركيز المتاح','mL','Ordered mg × stock mL ÷ stock mg',[F('order','Prescribed amount','الكمية الموصوفة','mg'),F('stockMass','Available amount','الكمية المتاحة','mg'),F('stockVolume','Available volume','الحجم المتاح','mL')],sfda,true),
 d('weightdose','med','Weight-based dose','الجرعة حسب الوزن','Calculate prescribed mg/kg','حساب الجرعة الموصوفة بالوزن','mg','Prescribed mg/kg × kg',[F('order','Prescribed dose','الجرعة الموصوفة','mg/kg'),W],sfda,true),
 d('infusion','med','Weight-based infusion','ضخ دوائي حسب الوزن','Calculate pump rate from prescription','حساب معدل المضخة من الوصفة','mL/hr','mcg/kg/min × kg × 60 × mL ÷ (mg × 1000)',[F('dose','Prescribed rate','المعدل الموصوف','mcg/kg/min'),W,F('mass','Total drug amount','كمية الدواء الكلية','mg'),V],sfda,true),
 d('dilution','med','Drug concentration','تركيز الدواء بعد التخفيف','Calculate final concentration only','حساب التركيز النهائي فقط','mg/mL','Mass (mg) ÷ final volume (mL)',[F('mass','Drug amount','كمية الدواء','mg'),F('volume','Final total volume','الحجم النهائي الكلي','mL')],sfda,true),
 d('ivrate','fluid','IV infusion rate','معدل المحاليل الوريدية','Volume over time','الحجم خلال مدة محددة','mL/hr','mL ÷ hours',[V,Hours],medref,true),
 d('drip','fluid','Drip rate','معدل التقطير','Use the tubing drop factor','عامل التقطير حسب طقم المحلول','gtt/min','mL × gtt/mL ÷ (hours × 60)',[V,Hours,F('factor','Tubing drop factor','عامل طقم التقطير','gtt/mL')],medref,true),
 d('duration','fluid','Infusion time','مدة انتهاء المحلول','Remaining volume at ordered rate','الحجم المتبقي حسب المعدل الموصوف','h','mL ÷ mL/hr',[V,F('rate','Prescribed infusion rate','معدل الضخ الموصوف','mL/hr')],medref),
 d('balance','fluid','Fluid balance','توازن السوائل','Intake minus output for same interval','الداخل ناقص الخارج لنفس الفترة','mL','Intake − output',[F('intake','Total intake','إجمالي السوائل الداخلة','mL'),F('output','Total output','إجمالي السوائل الخارجة','mL'),Hours],'https://openstax.org/books/clinical-nursing-skills/pages/19-2-nursing-assessment-for-fluid-and-electrolytes'),
 d('urine','fluid','Urine output','معدل إخراج البول','Urine volume per kg per hour','كمية البول لكل كجم في الساعة','mL/kg/hr','mL ÷ (kg × hours)',[V,W,Hours],medref),
 d('gcs','acute','Glasgow Coma Scale','مقياس الوعي GCS','Eye, verbal and motor responses','استجابة العين والكلام والحركة','/15','E + V + M (only when all testable)',[
 O('eye','Eye response','استجابة العين',[['4','4 — Spontaneous','4 — تلقائية'],['3','3 — To sound','3 — للصوت'],['2','2 — To pressure','2 — للضغط'],['1','1 — None','1 — لا استجابة'],['NT','NT — Not testable','NT — لا يمكن الاختبار']]),
 O('verbal','Verbal response','الاستجابة اللفظية',[['5','5 — Orientated','5 — واعٍ بالزمان والمكان'],['4','4 — Confused','4 — مشوش'],['3','3 — Words','3 — كلمات'],['2','2 — Sounds','2 — أصوات'],['1','1 — None','1 — لا استجابة'],['NT','NT — Not testable','NT — لا يمكن الاختبار']]),
 O('motor','Motor response','الاستجابة الحركية',[['6','6 — Obeys commands','6 — ينفذ الأوامر'],['5','5 — Localises','5 — يحدد موضع المنبه'],['4','4 — Normal flexion','4 — ثني طبيعي'],['3','3 — Abnormal flexion','3 — ثني غير طبيعي'],['2','2 — Extension','2 — بسط'],['1','1 — None','1 — لا استجابة'],['NT','NT — Not testable','NT — لا يمكن الاختبار']])],gcs),
 d('news2','acute','NEWS2','مؤشر NEWS2','Adult physiological observations','مراقبة المؤشرات الحيوية للبالغين','points','RCP 2017 — NEWS2 scoring, all six observations + supplemental O₂',[
 O('population','Eligibility','ملاءمة المقياس',[['eligible','Age ≥16; not pregnant; applicable clinically','العمر ≥16؛ غير حامل؛ المقياس ملائم سريرياً'],['excluded','Not eligible / unsure','غير ملائم / غير متأكد']]),
 F('rr','Respiratory rate','معدل التنفس','breaths/min'),F('spo2','Oxygen saturation','تشبع الأكسجين','%'),
 O('scale','SpO₂ scale','مقياس تشبع الأكسجين',[['1','Scale 1','المقياس 1'],['2','Scale 2 (authorized only)','المقياس 2 (بتوجيه سريري فقط)']]),
 O('scale2confirmed','Scale 2 clinician authorization','تأكيد اعتماد المقياس 2',[['yes','Yes — documented clinical direction','نعم — توجيه سريري موثق']]),
 O('oxygen','Supplemental oxygen','الأكسجين الإضافي',[['air','Room air','هواء الغرفة'],['oxygen','Supplemental oxygen','أكسجين إضافي']]),SBP,HR,
 O('conscious','Consciousness','الوعي',[['alert','Alert','يقظ'],['cvpu','New confusion / responds to voice or pain / unresponsive','تشوش جديد / يستجيب للصوت أو الألم / لا يستجيب']]),F('temp','Temperature','الحرارة','°C')],rcp),
 d('map','acute','Mean arterial pressure','متوسط الضغط الشرياني MAP','Estimated MAP from measured BP','تقدير المتوسط من الضغط المقاس','mmHg','(SBP + 2 × DBP) ÷ 3',[SBP,F('dbp','Diastolic BP','الضغط الانبساطي','mmHg')],'https://www.ncbi.nlm.nih.gov/books/NBK482189/'),
 d('braden','nurse','Braden score record','توثيق مقياس Braden','Record a score assessed using a licensed form','توثيق نتيجة مقياس معتمد ومرخّص','points','Manual assessed score — no scale reproduced',[F('score','Clinician-assessed score','الدرجة المحسوبة بالمقياس المعتمد','points')],'https://www.bradenscale.com/'),
 d('morse','nurse','Morse score record','توثيق مقياس Morse','Record a score assessed using approved form','توثيق نتيجة المقياس المعتمد بالمنشأة','points','Manual assessed score — no scale reproduced',[F('score','Clinician-assessed score','الدرجة المحسوبة بالمقياس المعتمد','points')],null),
 d('units','general','Unit conversion','تحويل الوحدات','Convert mass with explicit units','تحويل الكتلة بوحدات واضحة','', '1 g = 1000 mg = 1000000 mcg',[F('value','Value','القيمة',''),O('from','From','من',[['g','g','g'],['mg','mg','mg'],['mcg','mcg','mcg']]),O('to','To','إلى',[['g','g','g'],['mg','mg','mg'],['mcg','mcg','mcg']])],'https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing'),
 d('bmi','general','Body mass index','مؤشر كتلة الجسم BMI','Arithmetic BMI; no automatic diagnosis','حساب رياضي دون تشخيص','kg/m²','kg ÷ (m × m)',[W,H],cdc),
 d('bsa','general','Body surface area','مساحة سطح الجسم BSA','Mosteller formula','معادلة Mosteller','m²','√(height cm × weight kg ÷ 3600)',[W,H],'https://pubmed.ncbi.nlm.nih.gov/3657876/'),
 d('crcl','general','Creatinine clearance','تصفية الكرياتينين','Cockcroft–Gault estimate, adults only','تقدير للبالغين فقط؛ Cockcroft–Gault','mL/min','(140 − age) × clinician-selected kg ÷ (72 × SCr mg/dL) × sex coefficient',[F('age','Age','العمر','years'),F('weight','Clinician-selected dosing weight','الوزن المحدد سريرياً','kg'),F('scr','Stable serum creatinine','كرياتينين المصل المستقر','mg/dL'),O('sex','Formula sex coefficient','معامل الجنس في المعادلة',[['male','Male coefficient (1)','معامل الذكر (1)'],['female','Female coefficient (0.85)','معامل الأنثى (0.85)']])],sps)
 ];
 const cats=[['med','Medication & dosage','الأدوية والجرعات','pill','#0d9488'],['fluid','Fluids & infusion','المحاليل والسوائل','droplets','#2563eb'],['acute','Emergency & ICU','الطوارئ والعناية المركزة','heart-pulse','#dc2626'],['nurse','Nursing assessment','التقييم التمريضي','clipboard-list','#9333ea'],['general','General calculations','الحسابات العامة','calculator','#64748b']];
 const fmt=x=>Number(x.toPrecision(6)).toString();
 const prefs=k=>{try{const x=JSON.parse(safePref(k)||'[]');return Array.isArray(x)?x.filter(i=>tools.some(t=>t.id===i)):[]}catch{return []}};
 let favorites=prefs('nabd.calc.favorites'),recent=prefs('nabd.calc.recent'),active=null,category='overview',query='',selectedPatient='',selectedToken='',result=null,saving=false,catalog=[],catalogLoaded=false,catalogTimer=null,catalogSeq=0;
 const host=$('clinical-library');
 const local=(key)=>tr(key.ar,key.en);
 const labelPair=(a,b)=>esc(tr(a,b));
 const title=it=>esc(local(it));
 const button=(txt,id,cls='c23-btn')=>'<button type="button" class="'+cls+'" id="'+id+'">'+txt+'</button>';
 const link=(url,txt)=>'<a class="c23-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(txt)+' ↗</a>';
 const icon=name=>'<i data-lucide="'+name+'" aria-hidden="true"></i>';
 const ensure=()=>{try{lucide.createIcons()}catch{}};
 function setPrefs(k,v){safePref(k,JSON.stringify(v))}
 const aliases={meddose:'drug dose dosage جرعة علاج دواء mg ml',weightdose:'mg/kg جرعة الوزن أطفال جرعات',infusion:'pump infusion مضخة ضخ drip mcg kg min',ivrate:'iv fluid rate محلول سوائل محلول وريدي',drip:'drops gtt تقطير قطرات',duration:'time finish remaining وقت انتهاء',dilution:'concentration dilution تخفيف تركيز',gcs:'glasgow coma gcs مستوى الوعي غلاسكو جلاسكو',news2:'news early warning deterioration تنبيه تدهور علامات حيوية نيوز',map:'mean arterial pressure ضغط شرياني',crcl:'kidney creatinine renal كلى تصفية',braden:'pressure ulcer skin قرح ضغط',morse:'fall risk سقوط',urine:'urine output بول اخراج البول',balance:'I O intake output مدخلات مخرجات توازن',bmi:'body mass index كتلة الجسم',bsa:'body surface area مساحة الجسم',units:'conversion mcg mg g وحدات تحويل'};
 const normQuery=x=>String(x||'').toLowerCase().trim().replace(/[أإآ]/g,'ا').replace(/[ى]/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ');
 const matches=(x,q)=>normQuery(q).split(' ').filter(Boolean).every(word=>normQuery([x.en,x.ar,x.desc,x.descAr,x.id,aliases[x.id]].join(' ')).includes(word));

 function renderList(){
  active=null;result=null;selectedPatient='';selectedToken='';
  const found=tools.filter(x=>(!category||category==='overview'||category===x.cat)&&(!query||matches(x,query)));
  const card=(x,short=false)=>'<div class="c23-item"><button type="button" class="c23-open" data-calc="'+x.id+'"><span class="c23-name">'+title(x)+'</span>'+(short?'':'<span class="c23-desc">'+esc(tr(x.descAr,x.desc))+'</span>')+'</button><button type="button" class="c23-star '+(favorites.includes(x.id)?'chosen':'')+'" data-fav="'+x.id+'" aria-label="'+labelPair('المفضلة','Favorite')+'" aria-pressed="'+favorites.includes(x.id)+'">'+(favorites.includes(x.id)?'★':'☆')+'</button></div>';
  host.innerHTML='<div class="c23-hero"><div>'+icon('calculator')+'<h2>'+labelPair('الحاسبات السريرية','Clinical calculators')+'</h2><p>'+labelPair('حسابات منظمة • أدوات مساندة للممارس','Organized calculators • clinical support')+'</p></div><span class="c23-total">'+tools.length+'</span></div><div class="c23-search">'+icon('search')+'<input id="c23-search" type="search" autocomplete="off" placeholder="'+labelPair('ابحث باسم الحاسبة...','Search calculators...')+'" value="'+esc(query)+'"></div><div id="c23-list-body"></div><div class="c23-ref-card"><b>'+labelPair('المراجع الطبية','Medical references')+'</b><p>'+labelPair('راجع نشرة الدواء والبروتوكول المعتمد قبل اتخاذ قرار سريري.','Check the product leaflet and approved local protocol before decisions.')+'</p>'+link(sfda,'SFDA • Saudi Drug Information')+' '+link(rcp,'RCP • NEWS2')+' '+link(gcs,'GCS')+'</div>';
  const body=$('c23-list-body');
  const content=()=>{
    const f=tools.filter(x=>(!category||category==='overview'||category===x.cat)&&(!query||matches(x,query)));
    body.innerHTML=(category==='overview'&&!query?'<div class="c23-short"><h3>'+labelPair('المفضلة','Favorites')+'</h3><div class="c23-grid">'+(favorites.length?favorites.map(id=>card(tools.find(x=>x.id===id),true)).join(''):'<p class="c23-muted">'+labelPair('اضغط النجمة بجانب أي حاسبة لحفظها.','Star a calculator to save it here.')+'</p>')+'</div>'+(recent.length?'<h3>'+labelPair('استخدمت مؤخراً','Recent')+'</h3><div class="c23-grid">'+recent.map(id=>card(tools.find(x=>x.id===id),true)).join('')+'</div>':'')+'</div>':'')+
     (category==='overview'&&!query?'<div class="c23-short"><h3>'+labelPair('وصول سريع','Quick access')+'</h3><div class="c23-grid">'+['meddose','ivrate','gcs','news2'].map(id=>card(tools.find(x=>x.id===id),true)).join('')+'</div></div><div class="c23-category"><div class="c23-cat-title"><h3>'+labelPair('التصنيفات','Categories')+'</h3></div>'+cats.map(c=>'<button class="c23-cat-row" type="button" data-cat="'+c[0]+'"><span style="color:'+c[4]+'">'+icon(c[3])+'</span><span>'+esc(tr(c[2],c[1]))+'</span><small>'+tools.filter(t=>t.cat===c[0]).length+'</small>'+icon('chevron-right')+'</button>').join('')+'<button class="c23-btn outline" type="button" data-cat="">'+labelPair('عرض جميع الحاسبات','View all calculators')+'</button></div>':
     '<div class="c23-tabs"><button type="button" data-cat="overview">'+labelPair('التصنيفات','Categories')+'</button><button type="button" data-cat="" class="'+(!category?'selected':'')+'">'+labelPair('الكل','All')+'</button>'+cats.map(c=>'<button type="button" data-cat="'+c[0]+'" class="'+(category===c[0]?'selected':'')+'">'+esc(tr(c[2],c[1]))+'</button>').join('')+'</div>'+
     cats.filter(c=>f.some(x=>x.cat===c[0])).map(c=>'<div class="c23-category"><div class="c23-cat-title"><span style="color:'+c[4]+'">'+icon(c[3])+'</span><h3>'+esc(tr(c[2],c[1]))+'</h3><span class="c23-count">'+f.filter(t=>t.cat===c[0]).length+'</span></div><div class="c23-grid">'+f.filter(x=>x.cat===c[0]).map(x=>card(x)).join('')+'</div></div>').join(''))+
     (!f.length?'<p class="c23-muted">'+labelPair('لا توجد نتائج','No matches')+'</p>':'');
    ensure();
  };
  content();$('c23-search').oninput=e=>{query=e.target.value;if(query)category='';else category='overview';content()};
  body.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-cat')){category=b.dataset.cat;content()}if(b.dataset.calc)open(b.dataset.calc);if(b.dataset.fav){const id=b.dataset.fav;favorites=favorites.includes(id)?favorites.filter(i=>i!==id):[...favorites,id];setPrefs('nabd.calc.favorites',favorites);content()}};
  ensure();
 }
 function patientOptions(){
  if(!active)return;
  const p=$('c23-patient');if(!p)return;
  p.replaceChildren(new Option(tr('تدريب بدون مريض','Practice without patient'),''));for(const x of Object.values(state.patients||{}))if(!x.revoked)p.add(new Option(x.bed+' • '+x.initials,x.bed));p.value=selectedPatient;
  if(selectedPatient&&(!p.value||state.patients[selectedPatient]?.token!==selectedToken)){selectedPatient='';selectedToken='';p.value='';resetInputs();syncPatient();$('c23-status').textContent=tr('تغير المريض؛ مسحت المدخلات وأعد الاختيار.','Patient changed; inputs cleared. Select again.');}
 }
 function loadCatalog(){
  clearTimeout(catalogTimer);const seq=++catalogSeq;catalog=[];catalogLoaded=false;catalogView();
  const q=$('c23-med')?.value.trim();if(!q||q.length<2||!state.loggedIn||!online||centralRole()||!callFn)return;
  catalogTimer=setTimeout(async()=>{try{const x=await callFn('searchClinicalCatalog',{query:q});if(seq!==catalogSeq||!active?.med||$('c23-med')?.value.trim()!==q)return;catalogLoaded=x?.configured===true;catalog=(x?.items||[]).filter(y=>y?.source==='SFDA');catalogView()}catch{if(seq===catalogSeq){catalogLoaded=false;catalog=[];catalogView()}}},300);
 }
 function catalogView(){
  const list=$('c23-products'),note=$('c23-catalog-status');if(!list||!note)return;
  const q=($('c23-med')?.value||'').toLowerCase().trim();
  const found=q.length>=2?catalog.filter(x=>[x.ingredient,x.tradeName,x.registrationNumber].join(' ').toLowerCase().includes(q)).slice(0,8):[];
  list.replaceChildren();for(const x of found){const b=document.createElement('button');b.type='button';b.className='c23-product';b.textContent=x.tradeName+' • '+x.ingredient+' • '+x.registrationNumber;b.onclick=()=>{$('c23-med').value=x.ingredient;$('c23-drug-reg').value=x.registrationNumber;$('c23-product-date').textContent=new Date(x.updatedAt).toLocaleDateString('en-GB');invalidate();catalogView()};list.append(b)}
  note.textContent=catalogLoaded?tr('كتالوج محلي مستورد من SFDA — تحقق من النشرة؛ لا يتضمن قواعد الجرعات.','Imported SFDA catalog — check leaflet; not a dosing database.'):tr('كتالوج SFDA الداخلي غير مفعّل. استخدم رابط النشرة الرسمي.','SFDA catalog not configured. Use the official leaflet link.');
 }
 function open(id,keep=null){
  active=tools.find(t=>t.id===id);if(!active)return;result=null;recent=[id,...recent.filter(x=>x!==id)].slice(0,5);setPrefs('nabd.calc.recent',recent);
  if(!keep){selectedPatient='';selectedToken='';}
  const fields=active.fields.map(f=>'<label class="c23-field" data-fid="'+f.id+'"><span>'+title(f)+(f.unit?' <small dir="ltr">('+esc(f.unit)+')</small>':'')+' *</span>'+(f.options?'<select id="c23-'+f.id+'" required><option value="">'+labelPair('اختر','Select')+'</option>'+f.options.map(o=>'<option value="'+esc(o.v)+'">'+title(o)+'</option>').join('')+'</select>':'<input id="c23-'+f.id+'" dir="ltr" lang="en" inputmode="decimal" type="text" autocomplete="off" placeholder="—" required>')+'</label>').join('');
  const special=active.id==='news2'?'<p class="c23-note">'+labelPair('للبالغين من 16 سنة فأكثر، وليس للحامل؛ المقياس 2 بتوجيه موثق، ولا يعني الناتج قراراً علاجياً.','For eligible patients aged 16+; not for pregnancy. Scale 2 requires documented guidance. No automated treatment decision.')+'</p>':active.id==='crcl'?'<p class="c23-note">'+labelPair('تقدير للبالغين عند استقرار الكرياتينين. يجب اختيار وزن المعادلة ومراجعة الصيدلي؛ لا يحدد جرعة دواء.','Adults with stable creatinine only. Clinician must choose weight; pharmacy review required. Not a drug dosing recommendation.')+'</p>':active.id==='braden'||active.id==='morse'?'<p class="c23-note">'+labelPair('إدخال الدرجة من نموذج المنشأة المعتمد فقط. الحساب التفصيلي غير مفعّل إلى حين الترخيص والمراجعة.','Enter the score from the approved institutional form only. Full scoring requires permission and review.')+'</p>':'';
  host.innerHTML='<div class="c23-detail-head">'+button(icon('arrow-left')+' '+labelPair('كل الحاسبات','All calculators'),'c23-back','c23-btn outline')+'<h2>'+title(active)+'</h2><p>'+esc(tr(active.descAr,active.desc))+'</p><div class="o24-review-status" id="c23-review-status" role="status">'+labelPair('بانتظار المراجعة السريرية','Clinical review required')+'</div></div><div class="c23-form"><label class="c23-field"><span>'+labelPair('المريض (اختياري للتدريب، إلزامي للتوثيق)','Patient (optional for practice, required to document)')+'</span><select id="c23-patient"></select></label><div id="c23-patient-data" class="c23-note" hidden></div><div id="c23-fill-actions"></div>'+special+'<div class="c23-fields">'+fields+'</div>'+(active.id==='gcs'?'<label class="c23-field" id="c23-nt-box" hidden><span>'+labelPair('سبب تعذر اختبار أحد المكونات (إلزامي للتوثيق)','Reason a component is not testable (required to document)')+'</span><textarea id="c23-nt-reason" dir="ltr" lang="en" placeholder="English only" maxlength="500" rows="2"></textarea></label>':'')+'<div class="o24-calc-actions">'+button(labelPair('احسب','Calculate'),'c23-run')+button(labelPair('مسح','Reset'),'c23-reset','c23-btn outline')+'</div><div id="c23-output" class="c23-output"><small>'+labelPair('النتيجة','Result')+'</small><strong dir="ltr">—</strong></div><div class="c23-source"><b>'+labelPair('المعادلة والمرجع','Formula and source')+'</b><p dir="ltr">'+esc(active.formula)+'</p>'+(active.source?link(active.source,active.id==='news2'?'Royal College of Physicians • NEWS2':active.id==='gcs'?'Glasgow Coma Scale':active.source===sfda?'SFDA • SDI':'Reference'):'<p>'+labelPair('بروتوكول المنشأة المعتمد','Approved local protocol')+'</p>')+(active.med?link('https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing','Nursing mathematics • Dosing'):'')+(active.id==='news2'?'<a class="c23-link" target="_blank" rel="noopener noreferrer" href="https://rcp.ac.uk/media/alxev00t/news2-chart-1_the-news-scoring-system_0_0.pdf">RCP NEWS2 chart</a><small>Reproduced from: Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. Updated report of a working party. London: RCP, 2017.</small>':'')+'</div></div>'+
   (active.med?'<div class="c23-guard"><h3>'+icon('shield-alert')+' '+labelPair('حارس الحساسية وسلامة الدواء','Allergy Guard & medication safety')+'</h3><p class="c23-muted">'+labelPair('مطابقة استرشادية محدودة؛ لا تعني سلامة الدواء. تحقق من المادة الفعالة والفئة والتركيز.','Limited screening, not clearance. Verify ingredient, class and concentration.')+'</p><label class="c23-field"><span>'+labelPair('المادة الفعالة أو المحلول','Active ingredient or fluid')+' *</span><input id="c23-med" dir="ltr" lang="en" maxlength="80" autocomplete="off" placeholder="Generic name"></label><div id="c23-products"></div><p id="c23-catalog-status" class="c23-muted"></p><div class="c23-source">'+link(sfda,'SFDA • Drug leaflet')+' '+link(sfdaApi,'Registered products / API')+'</div><label class="c23-field"><span>'+labelPair('رقم تسجيل المنتج أو المرجع المحلي','Product registration / local reference')+' *</span><input id="c23-drug-reg" dir="ltr" maxlength="80" placeholder="Registration or local protocol ID"></label><small id="c23-product-date"></small><label class="c23-field"><span>'+labelPair('الحد الأعلى من بروتوكول المنشأة لنفس الناتج','Approved maximum for the same result')+' ('+esc(active.unit)+')</span><input id="c23-limit" inputmode="decimal" dir="ltr" placeholder="Enter approved maximum"></label><label class="c23-field"><span>'+labelPair('معرّف / إصدار البروتوكول','Protocol ID / version')+' *</span><input id="c23-protocol" dir="ltr" maxlength="120" placeholder="Protocol / version"></label><div id="c23-risk" role="alert" class="c23-warning" hidden></div><label class="c23-field" id="c23-reason-box" hidden><span>'+labelPair('سبب التجاوز السريري / التوثيق','Clinical override / documentation reason')+' *</span><textarea id="c23-reason" dir="ltr" maxlength="500" rows="3" placeholder="English only"></textarea></label><label class="c23-check"><input id="c23-verified" type="checkbox"> '+labelPair('راجعت الوصفة والهوية والمادة الفعالة والحساسية والمصدر المعتمد.','I verified order, identity, active ingredient, allergy and approved source.')+'</label></div>':'')+
   '<div class="c23-note">'+labelPair('نسخة تجريبية للمراجعة — لا تستخدم الناتج كقرار علاجي أو تصريح بإعطاء الدواء.','Pilot for review — result is not a clinical decision or authorization to administer medication.')+'</div>'+button(labelPair('توثيق النتيجة في سجل التدقيق','Document result in audit log'),'c23-save')+'<p class="c23-muted" id="c23-status" role="status"></p>';
  patientOptions();syncPatient();
  $('c23-back').onclick=()=>{category='overview';query='';renderList()};
  $('c23-patient').onchange=()=>{selectedPatient=$('c23-patient').value;selectedToken=state.patients[selectedPatient]?.token||'';resetInputs();syncPatient()};
  $('c23-reset').onclick=()=>{resetInputs();syncPatient()};
  $('c23-run').onclick=calculate;
  $('c23-save').onclick=save;
  host.oninput=e=>{if(!active)return;if(e.target.id==='c23-med'){if($('c23-drug-reg'))$('c23-drug-reg').value='';loadCatalog()}e.target.removeAttribute('aria-invalid');if(e.target.id==='c23-reason'||e.target.id==='c23-verified'||e.target.id==='c23-nt-reason')return;if(['c23-med','c23-limit','c23-drug-reg','c23-protocol'].includes(e.target.id)){if($('c23-reason'))$('c23-reason').value='';if($('c23-verified'))$('c23-verified').checked=false;risk();return}invalidate();scaleVisibility();risk()};
  if(active.med){catalogView();loadCatalog()}
  if(keep){for(const [k,v] of Object.entries(keep))if($(k))$(k).value=v;scaleVisibility();}
  scaleVisibility();permissions();ensure();refreshReview(active.id);
 }
 async function refreshReview(id){
  const note=$('c23-review-status');if(!note)return;
  note.textContent=O24.reviewText(id,O24.getReadiness());await O24.loadReadiness();
  if(active?.id===id&&note.isConnected&&state.loggedIn)note.textContent=O24.reviewText(id,O24.getReadiness());
 }
 function resetInputs(){
  if(!active)return;for(const f of active.fields){const el=$('c23-'+f.id);if(el){el.value='';el.removeAttribute('aria-invalid')}}
  for(const id of ['c23-med','c23-drug-reg','c23-limit','c23-protocol','c23-reason','c23-nt-reason']){const el=$(id);if(el)el.value=''}
  if($('c23-product-date'))$('c23-product-date').textContent='';
  clearTimeout(catalogTimer);catalogSeq++;catalog=[];catalogLoaded=false;catalogView();scaleVisibility();invalidate();
 }
 function syncPatient(){
  if(!active)return;const p=state.patients[selectedPatient],info=$('c23-patient-data');if(!info)return;info.hidden=!p;
  info.textContent=p?'Bed: '+p.bed+' | Age: '+(p.age||'Not recorded')+' | Weight: '+(p.weightKg??'Not recorded')+' kg | Allergy: '+(p.allergy||'Not recorded'):'';
  const target=$('c23-fill-actions');target.replaceChildren();
  if(p&&state.patients[selectedPatient]?.token===selectedToken&&($('c23-age')||$('c23-weight'))){const b=document.createElement('button');b.type='button';b.className='c23-btn outline';b.textContent=tr('جلب العمر والوزن المسجلين بعد المراجعة','Use recorded age / weight after review');b.onclick=async()=>{const token=p.token;const f=await ask(tr('أكد أن القياسات حديثة وصالحة للحساب','Confirm recorded values are current and suitable'),'<p dir="ltr">'+esc('Age '+(p.age||'Unknown')+' • Weight '+(p.weightKg??'Unknown')+' kg • Recorded '+(p.weightRecordedAt?new Date(p.weightRecordedAt).toLocaleString('en-GB'):'Unknown'))+'</p>',tr('تأكيد','Confirm'));if(!f||state.patients[selectedPatient]?.token!==token)return;if($('c23-age')&&/^\d+(\.\d+)?$/.test(p.age))$('c23-age').value=p.age;if($('c23-weight')&&Number(p.weightKg)>0&&p.weightRecordedAt)$('c23-weight').value=p.weightKg;invalidate()};target.append(b)}
  if(p&&state.patients[selectedPatient]?.token===selectedToken){const b=document.createElement('button');b.type='button';b.className='c23-btn outline';b.textContent=tr('العودة إلى صفحة المريض','Return to patient');b.onclick=()=>{if(state.patients[selectedPatient]?.token===selectedToken)app.openSBAR(p.bed)};target.append(b)}
  risk();permissions()
 }
 function scaleVisibility(){if(active?.id==='gcs'){const nt=active.fields.some(f=>$('c23-'+f.id)?.value==='NT');const row=$('c23-nt-box');if(row){row.hidden=!nt;if(!nt)$('c23-nt-reason').value=''}return}if(active?.id!=='news2')return;const f=host.querySelector('[data-fid="scale2confirmed"]');if(f){f.hidden=$('c23-scale').value!=='2';$('c23-scale2confirmed').required=!f.hidden;}}
 function invalidate(){result=null;const output=$('c23-output');if(output){output.classList.remove('c23-danger');output.innerHTML='<small>'+labelPair('النتيجة','Result')+'</small><strong>—</strong>';}if($('c23-reason'))$('c23-reason').value='';if($('c23-verified'))$('c23-verified').checked=false;$('c23-status').textContent='';risk();permissions()}
 const values=()=>Object.fromEntries(active.fields.map(f=>[f.id,transDigits($('c23-'+f.id).value.trim())]));
 function calculate(){
  if(!active)return;try{
   const v=values();
   const missing=active.fields.find(f=>(f.id!=='scale2confirmed'||v.scale==='2')&&(!v[f.id]||(!f.options&&!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(v[f.id]))));
   if(missing){const el=$('c23-'+missing.id);el.setAttribute('aria-invalid','true');el.focus();el.scrollIntoView({block:'center',behavior:'smooth'});throw Error(missing.en)}

   if(active.id==='news2'&&selectedPatient&&(!Number.isFinite(Number(state.patients[selectedPatient]?.age))||Number(state.patients[selectedPatient]?.age)<16))throw Error('NEWS2 not applicable for this age');
   if(active.id==='balance')clinicalEngine.number(v.hours,Number.MIN_VALUE);
   if(active.id==='crcl'&&selectedPatient&&(!Number.isFinite(Number(state.patients[selectedPatient]?.age))||Number(state.patients[selectedPatient]?.age)<18))throw Error('Adult estimate only');
   if(active.id==='braden'||active.id==='morse')result={value:clinicalEngine.number(v.score,active.id==='braden'?6:0,active.id==='braden'?23:125,true),manual:true};
   else result=clinicalEngine.calc(active.id,v);
   const u=active.id==='units'?v.to:active.unit;
   const value=result.value===null?'NT — total not calculated':fmt(result.value)+' '+u;
   const part=result.parts?'<div class="o24-component-grid" dir="ltr">'+Object.entries(result.parts).map(([k,n])=>'<div class="o24-component'+(active.id==='news2'&&n===3?' red':'')+'"><span>'+esc(k)+'</span><b>'+esc(String(n))+'</b></div>').join('')+'</div>':'';
   const news=result.band?'<p class="c23-band">'+esc(tr({high:'مجموع مرتفع',medium:'مجموع متوسط',single3:'درجة 3 في عنصر واحد',low:'مجموع منخفض',zero:'المجموع صفر'}[result.band],{high:'High aggregate score',medium:'Medium aggregate score',single3:'Single parameter score of 3',low:'Low aggregate score',zero:'Aggregate score 0'}[result.band]))+' — '+labelPair('راجع بروتوكول التصعيد المحلي','Follow local escalation protocol')+'</p>':'';
   $('c23-output').classList.toggle('c23-danger',!!result.band&&['high','medium','single3'].includes(result.band));
   $('c23-output').innerHTML='<small>'+labelPair('النتيجة','Result')+'</small><strong dir="ltr">'+esc(value)+'</strong>'+part+news;
   $('c23-status').textContent='';risk();permissions();return result
  }catch(e){invalidate();$('c23-status').textContent=tr('أكمل جميع المدخلات بقيم صحيحة؛ '+e.message,'Complete all applicable inputs: '+e.message);permissions();return null}
 }
 function risks(){
  if(!active?.med)return [];
  const p=state.patients[selectedPatient],med=$('c23-med').value.trim(),list=clinicalEngine.screen(p?.allergy,med),lim=$('c23-limit').value.trim();
  if(!lim||!Number.isFinite(Number(lim))||Number(lim)<=0)list.push('Approved maximum missing or invalid');
  else if(result?.value!=null&&result.value>Number(lim))list.push('Above entered protocol maximum');
  return list;
 }
 function risk(){if(!active?.med||!$('c23-risk'))return;const list=risks();$('c23-risk').hidden=!list.length;$('c23-risk').textContent=list.join(' • ');$('c23-reason-box').hidden=!list.length;}
 function permissions(){if(!active||!$('c23-save'))return;$('c23-save').disabled=!allowed()||!result||!selectedPatient||saving;}
 async function save(){
  if(!allowed()||saving||!active||!result||!selectedPatient)return;
  const t=active,p=state.patients[selectedPatient],token=selectedToken;if(!p||p.revoked||p.token!==token)return fail(tr('تغير المريض؛ أعد تحديده','Patient changed; select again'));
  const snapshot=JSON.stringify(values()),r=result,med=t.med?$('c23-med').value.trim():'',reg=t.med?$('c23-drug-reg').value.trim():'',protocol=t.med?$('c23-protocol').value.trim():'',limit=t.med?$('c23-limit').value.trim():'',alerts=risks(),reason=t.med?$('c23-reason').value.trim():'';
  if(t.med&&(!english(med)||!/[A-Za-z]/.test(med)||!english(reg)||!english(protocol)||!$('c23-verified').checked))return fail(tr('أكمل بيانات الدواء والمرجع والتأكيد بالإنجليزي','Complete medication, reference and verification in English'));
  if(alerts.length&&!english(reason))return fail(tr('سبب التجاوز بالإنجليزي إلزامي','Clinical reason in English is required'));
  const reviewNote=t.id==='gcs'&&r.value===null?$('c23-nt-reason').value.trim():'';
  if(t.id==='gcs'&&r.value===null&&(!english(reviewNote)||!/[A-Za-z]/.test(reviewNote)))return fail(tr('سبب تعذر الاختبار بالإنجليزي إلزامي للتوثيق','Document the not-testable reason in English'));
  saving=true;permissions();try{
   if(t.med&&!await twice((alerts.length?'Allergy Guard alert: '+alerts.join(' • ')+' • Reason: '+reason:'Confirm documented calculation')+' — '+p.bed,alerts.length>0))return;
   if(!allowed()||active!==t||result!==r||JSON.stringify(values())!==snapshot||state.patients[p.bed]?.token!==token||state.patients[p.bed]?.allergy!==p.allergy||state.patients[p.bed]?.revoked)return;
   if(t.med&&[med,reg,protocol,limit,reason].some((v,i)=>v!==[$('c23-med').value.trim(),$('c23-drug-reg').value.trim(),$('c23-protocol').value.trim(),$('c23-limit').value.trim(),$('c23-reason').value.trim()][i]))return fail('Calculation changed; review again');
   const log={version:'2.4.0',calculator:t.id,patientToken:token,bed:p.bed,inputs:JSON.parse(snapshot),value:r.value==null?'NT':fmt(r.value),unit:t.id==='units'?values().to:t.unit,reference:t.source||'Local institutional assessment',reviewNote,manual:!!r.manual,alerts,med,reg,protocol,limit,reason,parts:r.parts||{},purpose:'Pilot documentation only'};
   const message='Calculation '+t.en+' | Bed '+p.bed+' | '+log.value+' '+log.unit+' | '+(alerts.length?'Alerts: '+alerts.join('; ')+' | Reason: '+reason:'Reviewed')+' | Inputs '+snapshot;
   // Current audit collection is append-only to clients; save structured result with actor/ server timestamp.
   if(t.med)await auth.currentUser.getIdToken(true); const response=await fn('recordClinicalCalculation',{...log,verified:!t.med||$('c23-verified').checked}); if(response?.ok){$('c23-status').textContent=tr('تم توثيق النتيجة على الخادم','Result documented on server');}
  }finally{saving=false;permissions()}
 }
 function update(){if(!active)return;const keep=Object.fromEntries(Array.from(host.querySelectorAll('input,select,textarea')).filter(x=>x.id).map(x=>[x.id,x.value]));if(state.lang!==lastLang){lastLang=state.lang;open(active.id,keep)}else{patientOptions();permissions()}}
 let lastLang=state.lang;
 function refresh(){if(active){update()}else{lastLang=state.lang;renderList()}}
 function fromPatient(id,bed,token){const p=state.patients[bed];if(!p||p.token!==token||p.revoked)return;selectedPatient=bed;selectedToken=token;open(id,{});syncPatient()}
 function clear(){clearTimeout(catalogTimer);catalogSeq++;active=null;result=null;selectedPatient='';selectedToken='';catalog=[];host.replaceChildren()}
 return {renderList,refresh,update,permissions,fromPatient,clear};
})();


I18N.ar.clinical_entry_hint='المدخلات السريرية بالإنجليزية. اكتب سبب عدم القياس بالإنجليزية بدلاً من التخمين.';
I18N.en.clinical_entry_hint='Clinical entries in English. Document why an observation is unavailable instead of guessing.';
I18N.ar.g_calc_d='مكتبة الحاسبات السريرية؛ راجع نشرة SFDA وبروتوكول المنشأة ومراجع المقاييس.';
I18N.en.g_calc_d='Clinical calculator library; check SFDA leaflets, institutional protocols and assessment references.';
const navigate23=app.navigate.bind(app);
app.navigate=function(v){navigate23(v);if(v==='calculators')C23.renderList();if(v==='home'&&me&&!centralRole())syncShift();};
const translate23=applyI18n;
applyI18n=function(){translate23();setClinicalLabels();if(activeView==='calculators')C23.refresh();};
const oldRefresh23=refresh;
refresh=function(){oldRefresh23();C23.permissions();};
const oldExtras23=renderExtras;
renderExtras=function(){oldExtras23();if(activeView==='calculators')C23.update();};
setClinicalLabels();
app.addDemoPatient=()=>fail(ar('البيانات التجريبية في بيئة الاختبار فقط','Demo data only in test environment'));

I18N.ar.ops_title='إحصائيات القسم';I18N.en.ops_title='Department analytics';
// V2.4 — operations dashboard, patient timeline, and usability helpers.
const O24=(()=>{
 const ar24=(a,b)=>ar(a,b),e=esc;
 const current=()=>state.loggedIn&&me&&$('screen-lock').classList.contains('hidden')&&!mustChange;
 const pct=(x,y)=>y>0?Math.round(x/y*100)+'%':'—';
 const count=(x)=>Number.isFinite(x)?String(x):'—';
 const mins=(m,n)=>n>0?(m/n/60000).toFixed(1)+' min':'—';
 const button=(label,cl='c23-btn outline')=>{const b=document.createElement('button');b.type='button';b.className=cl;b.textContent=label;return b};
 let dashboardDays=7;
 const metric=(label,val,detail='',danger=false)=>'<div class="o24-metric'+(danger?' o24-warn':'')+'"><span>'+e(label)+'</span><strong dir="ltr">'+e(val)+'</strong>'+(detail?'<small>'+e(detail)+'</small>':'')+'</div>';
 function mountDashboard(host){
  if(!host||!current()||!['hospital_admin','charge_nurse'].includes(me.role))return;
  const uid=me.uid,dept=department,role=me.role;let seq=0;
  host.innerHTML='<div class="o24-card"><div class="o24-head"><div><h2>'+ar24('مؤشرات التشغيل','Operations analytics')+'</h2><p class="theme-muted">'+ar24('إحصائيات مجمعة دون تفاصيل المرضى','Aggregated metrics without patient details')+'</p></div><button type="button" class="c23-btn outline o24-refresh" aria-label="'+ar24('تحديث','Refresh')+'">'+ar24('تحديث','Refresh')+'</button></div><div class="o24-period"><button type="button" data-days="7">7 '+ar24('أيام','days')+'</button><button type="button" data-days="30">30 '+ar24('يوم','days')+'</button></div><div class="o24-metrics" role="status"></div><div class="o24-depts"></div><p class="o24-asof theme-muted"></p><details class="o24-def"><summary>'+ar24('كيف نحسب المؤشرات؟','How are metrics calculated?')+'</summary><p>'+ar24('الوقت هو متوسط المدة بين إرسال التسليم وتأكيد المستلم، وليس وقت عمل الممرض. نسبة الاكتمال من التسليمات المرسلة خلال الفترة؛ التوثيق يعني تعبئة حقول SBAR والمؤشرات الحيوية، لا اعتمادها سريريًا. الإشغال والمناوبون والمهام المعلقة لحظة التحديث.','Duration is sent-to-accepted time, not staff workload minutes. Acceptance and documentation use handovers sent within the selected period. Documentation counts populated fields, not clinical quality. Occupancy, active timers and pending tasks are current snapshots.')+'</p></details></div>';
  const area=host.querySelector('.o24-metrics'),details=host.querySelector('.o24-depts'),asof=host.querySelector('.o24-asof');
  async function refresh(n){
   dashboardDays=n;const run=++seq;host.querySelectorAll('[data-days]').forEach(b=>{b.classList.toggle('chosen',+b.dataset.days===n);b.setAttribute('aria-pressed',+b.dataset.days===n)});
   area.textContent=ar24('جاري تحميل المؤشرات…','Loading metrics…');details.replaceChildren();asof.textContent='';
   if(!online||!callFn){area.textContent=ar24('المؤشرات غير متاحة؛ تحقق من الاتصال وتفعيل الخادم.','Metrics unavailable; check connection and server deployment.');return}
   let x;try{x=await callFn('getOperationsDashboard',{days:n,...(role==='charge_nurse'?{department:dept}:{})})}catch{}
   if(run!==seq||!host.isConnected||!current()||me.uid!==uid||department!==dept||me.role!==role)return;
   if(!x||!x.totals||!Array.isArray(x.departments)){area.textContent=ar24('تعذر تحميل البيانات. حاول التحديث.','Unable to load metrics. Refresh to retry.');return}
   const m=x.totals;
   area.innerHTML=metric(ar24('إشغال الأسرة','Bed occupancy'),pct(m.occupied,m.beds),count(m.occupied)+' / '+count(m.beds))+
    metric(ar24('المناوبون الآن','Active shift timers'),count(m.activeStaff),ar24('ليس إثبات حضور رسمي','Not official attendance'))+
    metric(ar24('تسليمات أُرسلت','Handovers sent'),count(m.sent))+
    metric(ar24('تسليمات مؤكدة','Accepted handovers'),pct(m.completed,m.sent),count(m.completed)+' / '+count(m.sent))+
    metric(ar24('متوسط زمن الاستلام','Mean acceptance time'),mins(m.durationMs,m.durationCount),ar24('عينة: ','Sample: ')+count(m.durationCount))+
    metric(ar24('اكتمال حقول التسليم','Documented fields'),pct(m.documented,m.sent),count(m.documented)+' / '+count(m.sent))+
    metric(ar24('تسليمات معلقة','Pending handovers'),count(m.pendingNow),ar24('متأخرة: ','Overdue: ')+count(m.overdueHandover),m.overdueHandover>0)+
    metric(ar24('مهام معلقة','Pending tasks'),count(m.pendingTasks),ar24('متأخرة: ','Overdue: ')+count(m.overdueTasks),m.overdueTasks>0);
   for(const item of x.departments){const a=item.metrics,div=document.createElement('details');div.className='o24-dept';div.innerHTML='<summary><b>'+e(deptLabel(item.name))+'</b><span dir="ltr">'+e(count(a.occupied)+' / '+count(a.beds))+'</span></summary><div class="o24-dept-body"><div class="o24-bar" role="img" aria-label="'+e(ar24('نسبة إشغال الأسرة','Occupancy')+' '+pct(a.occupied,a.beds))+'"><div style="width:'+Math.max(0,Math.min(100,a.beds>0?a.occupied/a.beds*100:0))+'%"></div></div><div class="o24-subgrid">'+metric(ar24('المناوبون','Active timers'),count(a.activeStaff))+metric(ar24('الاستلام','Accepted'),pct(a.completed,a.sent),count(a.completed)+' / '+count(a.sent))+metric(ar24('متوسط الزمن','Mean time'),mins(a.durationMs,a.durationCount))+metric(ar24('المهام المتأخرة','Overdue tasks'),count(a.overdueTasks),'',a.overdueTasks>0)+'</div></div>';details.append(div)}
   asof.textContent=ar24('آخر تحديث من الخادم: ','Last server update: ')+dateText(x.end);
  }
  host.querySelector('.o24-refresh').onclick=()=>refresh(dashboardDays);host.querySelectorAll('[data-days]').forEach(b=>b.onclick=()=>refresh(+b.dataset.days));refresh(dashboardDays);
 }
 let readiness=null,readinessUid='',readinessNonce=0;
 async function loadReadiness(){
  if(!current()||!online||!callFn||!['hospital_admin','charge_nurse','rn','intern'].includes(me.role))return null;
  const uid=me.uid,nonce=++readinessNonce;let x;try{x=await callFn('getClinicalReadiness')}catch{}
  if(!current()||me.uid!==uid||nonce!==readinessNonce)return null;
  readinessUid=uid;readiness=x?.engineVersion==='2.4.0'?x:null;return readiness;
 }
 function reviewText(id,x=readiness){
  const rec=x?.tools?.[id];if(rec?.status==='facility_review_recorded')return ar24('مراجعة منشأة موثقة • ليست اعتمادًا من SFDA','Facility review recorded • not SFDA authorization');
  return ar24('بانتظار المراجعة السريرية للمنشأة','Facility clinical review required');
 }
 function mountReadiness(host){
  if(!host||!current()||me.role!=='hospital_admin')return;
  host.className='o24-card';host.innerHTML='<div class="o24-head"><h2>'+ar24('الربط الرسمي والمراجعة الطبية','Official integrations & clinical review')+'</h2><button type="button" class="c23-btn outline">'+ar24('تحديث','Refresh')+'</button></div><div class="o24-readiness" role="status"></div>';
  const target=host.querySelector('.o24-readiness'),uid=me.uid;
  async function load(){
   target.textContent=ar24('جاري التحقق من حالة الخادم…','Checking server status…');
   const x=await loadReadiness();if(!host.isConnected||!current()||me.uid!==uid)return;
   const row=(title,description,status,link='')=>'<div class="o24-statusrow"><div><b>'+e(title)+'</b><p>'+e(description)+'</p>'+link+'</div><span class="o24-pill">'+e(status)+'</span></div>';
   const a=(url,label)=>'<a class="c23-link" target="_blank" rel="noopener noreferrer" href="'+url+'">'+e(label)+'</a>';
   const reviewed=x?Object.values(x.tools||{}).filter(y=>y.status==='facility_review_recorded').length:0,toolCount=x?Object.keys(x.tools||{}).length:18;
   target.innerHTML=row('Nafath',ar24('يتطلب اعتماد مقدم الخدمة والربط الرسمي.','Requires authorized service-provider integration.'),ar24('غير مرتبط','Not connected'),a('https://www.iam.gov.sa/ar/contact.html',ar24('الدعم الرسمي','Official contact')))+
    row('SFDA',x?.catalog?.configured?ar24('آخر استيراد موثق: ','Imported catalog: ')+dateText(x.catalog.updatedAt)+(x.catalog.count!==null?' • '+x.catalog.count+' products':''):ar24('لم نتأكد من وجود كتالوج مستورد؛ لا يوجد اتصال مباشر مؤكد.','No verified imported catalog; no confirmed live API connection.'),x?.catalog?.configured?ar24('كتالوج مستورد','Catalog imported'):ar24('بانتظار التفعيل','Awaiting setup'),a('https://www.sfda.gov.sa/en/node/296','SFDA registered products API'))+
    row('HIS / EHR',ar24('يحتاج موافقة تقنية المعلومات وربطًا آمنًا مع النظام الطبي.','Requires hospital IT approval and a secure EHR interface.'),ar24('غير مرتبط','Not connected'))+
    row(ar24('مراجعة الحاسبات','Calculator review'),ar24('مراجعة حسابية وسريرية مستقلة موثقة لكل أداة؛ لا تساوي اعتمادًا تنظيميًا.','Independent, documented numerical and clinical review per tool; not regulatory approval.'),x?reviewed+' / '+toolCount:ar24('غير متحقق','Not verified'))+
    row(ar24('التصنيف التنظيمي','Regulatory status'),ar24('يتحدد حسب الغرض الطبي المقصود؛ يُستكمل مع الجهة المختصة.','Depends on intended medical purpose; assess with the competent authority.'),ar24('غير متحقق','Not verified'),a('https://sfda.gov.sa/en/guide/guidance-software-medical-device',ar24('إرشاد SFDA','SFDA guidance')));
  }
  host.querySelector('button').onclick=load;load();
 }
 let tlSeq=0;
 function clearTimeline(){tlSeq++;const s=$('patient-timeline');if(s)s.replaceChildren()}
 function mountTimeline(p){
  const host=$('patient-timeline');if(!host)return;clearTimeline();if(!p||!current()||centralRole())return;
  const uid=me.uid,bed=p.bed,tok=p.token,eid=p.encounterId||'';
  host.innerHTML='<div class="o24-card"><div class="o24-head"><h2>'+ar24('السجل الزمني للمريض','Patient timeline')+'</h2><button type="button" class="c23-btn outline" id="o24-timeline-open">'+ar24('عرض السجل','View timeline')+'</button></div><div class="o24-quick"><button type="button" data-tool="gcs">GCS</button><button type="button" data-tool="news2">NEWS2</button><button type="button" data-tool="meddose">'+ar24('الجرعة','Dose')+'</button></div><div id="o24-timeline-content" hidden></div></div>';
  function same(){const nowP=state.patients[bed];return current()&&me.uid===uid&&activeView==='sbar'&&state.currentBed===bed&&nowP?.token===tok&&String(nowP.encounterId||'')===eid}
  host.querySelectorAll('[data-tool]').forEach(b=>{b.disabled=!!p.revoked;b.onclick=()=>{if(!same()||state.patients[bed]?.revoked)return;app.navigate('calculators');C23.fromPatient(b.dataset.tool,bed,tok)}});
  const panel=$('o24-timeline-content'),open=$('o24-timeline-open');let data=[],mode='all',loaded=false,total=0,limited=false;
  const kinds={admitted:ar24('تسجيل المريض','Patient admitted'),transfer_received:ar24('استلام نقل','Transfer received'),handover_sent:ar24('إرسال تسليم SBAR','SBAR handover sent'),handover_received:ar24('تأكيد الاستلام','Handover accepted'),tasks_completed:ar24('إكمال المهام','Tasks completed'),calculation:ar24('حساب طبي موثق','Documented calculation'),qr_renewed:ar24('تجديد رمز QR','QR renewed'),qr_revoked:ar24('إبطال رمز QR','QR revoked')};
  const clinicalLabels={s:'Situation',b:'Background',a:'Assessment',r:'Recommendation',hr:'Heart rate',bp:'Blood pressure',spo2:'SpO₂',temp:'Temperature',pain:'Pain',age:'Age',allergy:'Allergy',weightKg:'Weight (kg)',weightReason:'Weight status',critical:'Critical',isolation:'Isolation'};
  function render(){
   if(!same())return;
   panel.replaceChildren();
   const controls=document.createElement('div');controls.className='o24-filter';
   for(const [key,label] of [['all',ar24('الكل','All')],['handover',ar24('التسليمات','Handovers')],['calculation',ar24('الحاسبات','Calculations')],['other',ar24('الأحداث','Other events')]]){const b=button(label,'o24-tab'+(mode===key?' chosen':''));b.setAttribute('aria-pressed',mode===key);b.onclick=()=>{mode=key;render()};controls.append(b)}panel.append(controls);
   const items=data.filter(x=>mode==='all'||mode==='handover'&&['handover_sent','handover_received','tasks_completed'].includes(x.kind)||mode==='calculation'&&x.kind==='calculation'||mode==='other'&&!['handover_sent','handover_received','tasks_completed','calculation'].includes(x.kind));
   const list=document.createElement('div');list.className='o24-timeline';
   for(const x of items){
    const card=document.createElement('article');card.className='o24-event';const header=document.createElement('div');header.className='o24-event-title';header.innerHTML='<b>'+e(kinds[x.kind]||x.kind)+'</b><small dir="ltr">'+e(dateText(x.at))+'</small>';card.append(header);
    if(x.actor||x.receiver){const line=document.createElement('p');line.className='theme-muted';line.textContent=[x.actor,x.receiver?ar24('المستلم: ','Receiver: ')+x.receiver:''].filter(Boolean).join(' • ');card.append(line)}
    if(x.kind==='calculation'){const strong=document.createElement('p');strong.className='o24-result';strong.dir='ltr';strong.textContent=[x.calculator?.toUpperCase(),x.value,x.unit].filter(v=>v!==undefined).join(' ');card.append(strong)}
    const details=Object.entries(x.details||{}).map(([k,v])=>[clinicalLabels[k]||k,v]);
    if(x.medications)details.push(['Medication',x.medications]);if(x.tasks)details.push(['Tasks',x.tasks]);if(x.dueAt)details.push(['Due',dateText(x.dueAt)]);if(x.deadlineAt)details.push(['Handover deadline',dateText(x.deadlineAt)]);
    if(x.parts)for(const [k,v] of Object.entries(x.parts))details.push([k,v]);if(x.protocol)details.push(['Protocol',x.protocol]);if(x.alerts?.length)details.push(['Alerts',x.alerts.join(' • ')]);if(x.reason)details.push(['Override reason',x.reason]);if(x.reviewNote)details.push(['Assessment note',x.reviewNote]);
    if(details.length){const d=document.createElement('details');d.innerHTML='<summary>'+ar24('عرض التفاصيل','View details')+'</summary>';const dl=document.createElement('dl');dl.dir='ltr';for(const [k,v] of details){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=String(v??'—');dl.append(dt,dd)}d.append(dl);card.append(d)}list.append(card)
   }
   panel.append(list);
   if(!items.length){const empty=document.createElement('p');empty.className='theme-muted';empty.textContent=ar24('لا توجد أحداث موثقة لهذا التصنيف.','No documented events in this category.');panel.append(empty)}
   const note=document.createElement('small');note.className='theme-muted';note.textContent=ar24('السجل داخل القسم الحالي فقط. لا ننسب السجلات القديمة للمريض اعتمادًا على رقم السرير.','Current department only. Historical records are not attributed by bed number alone.')+(limited?' • '+ar24('آخر الأحداث فقط: ','Latest events only: ')+data.length+' / '+total:'');panel.append(note)
  }
  async function load(){
   if(!same())return;const seq=++tlSeq;panel.hidden=false;open.textContent=ar24('تحديث السجل','Refresh timeline');panel.textContent=ar24('جاري تحميل السجل…','Loading timeline…');
   let x;try{if(online&&callFn)x=await callFn('getPatientTimeline',{bed,token:tok,encounterId:eid})}catch{}
   if(!same()||seq!==tlSeq||!panel.isConnected)return;
   if(!x||!Array.isArray(x.events)){panel.textContent=ar24('تعذر تحميل السجل؛ تحقق من الاتصال أو أعد اختيار المريض.','Timeline unavailable; check connection or reselect patient.');return}
   loaded=true;data=x.events;total=x.total||data.length;limited=x.limited===true;render();
  }
  open.onclick=load;
 }
 function progress(){
  if(activeView!=='sbar')return;const box=$('o24-handover-progress');if(!box)return;
  const patient=state.patients[state.currentBed],currentH=latest(patient);if(!patient||patient.revoked||currentH?.status==='pending'||!allowed()) {box.hidden=true;return}
  const get=k=>($(k)?.value||'').trim();
  const a=[/^[A-Za-z][A-Za-z. -]{0,39}$/.test(get('clinical-initials')),ageOK(get('clinical-age')),allergyOK(get('clinical-allergy')),conditionOK(get('clinical-condition')),isoOK(get('clinical-isolation-state')),get('clinical-weight-state')==='measured'?weightOK(get('clinical-weight')):get('clinical-weight-state')==='unknown'&&english(get('clinical-weight-reason'))&&/[A-Za-z]/.test(get('clinical-weight-reason'))];
  const b=['s','b','a','r'].map(k=>clinicalText(get('sbar-'+k))&&/[A-Za-z]/.test(get('sbar-'+k))).concat(['hr','bp','spo2','temp','pain'].map(k=>vital(k,get('sbar-'+k))));
  const tasks=get('handover-tasks'),none=/^(none|no pending tasks|not applicable:\s*.+)$/i.test(tasks);
  const c=[!!roster[get('receiver')]?.enabled&&get('receiver')!==me.uid,english(get('handover-meds'))&&/[A-Za-z]/.test(get('handover-meds')),english(tasks)&&/[A-Za-z]/.test(tasks),!!get('handover-deadline'),none||!!get('handover-due')];
  const groups=[[ar24('بيانات المريض','Patient details'),a,'clinical-patient-profile'],['SBAR',b,'sbar-s'],[ar24('التسليم','Handover'),c,'handover-info']];
  const ok=[...a,...b,...c].filter(Boolean).length,n=a.length+b.length+c.length;box.hidden=false;
  // Only completion of fields, never medical validation/approval.
  box.innerHTML='<div class="o24-head"><b>'+ar24('اكتمال الحقول المطلوبة','Required fields completed')+'</b><strong dir="ltr">'+ok+' / '+n+'</strong></div><div class="o24-bar"><div style="width:'+ok/n*100+'%"></div></div><div class="o24-progress-links"></div>';
  for(const [label,items,id] of groups){const btn=button(label+' • '+items.filter(Boolean).length+'/'+items.length,'o24-tab');btn.onclick=()=>$(id)?.scrollIntoView({block:'start',behavior:'smooth'});box.querySelector('.o24-progress-links').append(btn)}
 }
 function reset(){readiness=null;readinessUid='';readinessNonce++;clearTimeline();const x=$('profile-ops-panel');if(x){x.replaceChildren();x.hidden=true}}
 return {mountDashboard,mountReadiness,mountTimeline,clearTimeline,progress,loadReadiness,reviewText,reset,getReadiness:()=>readinessUid===me?.uid?readiness:null};
})();
const o24Profile=profileUI;
profileUI=function(){o24Profile();const p=$('profile-ops');if(p){p.hidden=me?.role!=='charge_nurse';if(p.hidden){$('profile-ops-panel').hidden=true;$('profile-ops-panel').replaceChildren()}}};
$('profile-ops').onclick=()=>{if(me?.role!=='charge_nurse'||!state.loggedIn)return;const p=$('profile-ops-panel');p.hidden=!p.hidden;if(!p.hidden)O24.mountDashboard(p);else p.replaceChildren()};
const o24Open=app.openSBAR.bind(app);
app.openSBAR=async bed=>{O24.clearTimeline();await o24Open(bed);const p=state.patients[bed];if(p&&state.currentBed===bed){O24.mountTimeline(p);O24.progress()}};
let o24ProgressTimer;
$('view-sbar').addEventListener('input',()=>{clearTimeout(o24ProgressTimer);o24ProgressTimer=setTimeout(()=>O24.progress(),60)});
$('view-sbar').addEventListener('change',()=>O24.progress());
const o24Navigate=app.navigate.bind(app);
app.navigate=function(v){if(v!=='sbar')O24.clearTimeline();o24Navigate(v);if(v==='sbar')O24.progress()};
const o24Refresh=refresh;
refresh=function(){o24Refresh();if(activeView==='sbar')O24.progress()};
const o24Lock=app.lockSessionNow.bind(app);
app.lockSessionNow=()=>{O24.reset();C23.clear();o24Lock()};
const o24Unlock=app.unlockSession.bind(app);
app.unlockSession=async()=>{await o24Unlock();if(state.loggedIn&&$('screen-lock').classList.contains('hidden')){if(activeView==='calculators')C23.renderList();if(activeView==='sbar'&&state.patients[state.currentBed])O24.mountTimeline(state.patients[state.currentBed]);}};
const o24Leave=leave;
leave=async(...args)=>{O24.reset();C23.clear();return o24Leave(...args)};
const o24Lang=applyI18n;
applyI18n=function(){o24Lang();if(state.loggedIn&&activeView==='sbar'&&state.patients[state.currentBed]){O24.mountTimeline(state.patients[state.currentBed]);O24.progress()}};


// V2.5: one-time invitation activation and delivery. All permissions are assigned by the server.
let inviteSecret='',inviteMode=false;
try{
 const m=/^#activate=([A-Za-z0-9_-]{43})$/.exec(location.hash);
 if(m){inviteSecret=m[1];inviteMode=true;history.replaceState(null,'',location.pathname+location.search)}
}catch{}
let invitationBusy=false;
const a25=(arText,enText)=>ar(arText,enText);
const genderOptions=(value='')=>'<option value="" disabled '+(!value?'selected':'')+'>'+a25('اختر','Select')+'</option><option value="male" '+(value==='male'?'selected':'')+'>'+a25('ذكر','Male')+'</option><option value="female" '+(value==='female'?'selected':'')+'>'+a25('أنثى','Female')+'</option>';
const expiryInput=value=>value?new Date(value).toISOString().slice(0,10):'';
const endDate=value=>value?Date.parse(value+'T23:59:59+03:00'):0;
function showInviteActivation(){
 if(state.loggedIn)return fail(a25('سجل الخروج أولاً لتفعيل حساب آخر','Sign out before activating another account'));
 inviteMode=true;
 const dialog=$('invite-dialog'),form=$('invite-form'),tokenBox=$('invite-token');
 tokenBox.value=inviteSecret;tokenBox.readOnly=!!inviteSecret;$('invite-secret-label').hidden=!!inviteSecret;
 $('invite-heading').textContent=a25('تفعيل حساب جديد','Activate account');
 $('invite-info').textContent=a25('أدخل الرقم الصحي ورمز التحقق الذي استلمته بشكل منفصل، ثم اختر كلمة سرك. التفعيل يسجل خروج أي جلسة محفوظة على هذا الجهاز.','Enter your health ID and separately delivered verification code, then choose your password. Activation signs out any remembered session on this device.');
 $('invite-token-label').textContent=a25('رابط الدعوة أو رمزها','Invitation link or token');
 $('invite-id-label').textContent=a25('الرقم الصحي','Health ID');
 $('invite-pin-label').textContent=a25('رمز التحقق (8 أرقام)','Verification code (8 digits)');
 $('invite-pw-label').textContent=a25('كلمة السر الجديدة (12 حرفًا على الأقل)','New password (at least 12 characters)');
 $('invite-confirm-label').textContent=a25('أعد كتابة كلمة السر','Confirm password');
 $('invite-submit').textContent=a25('تفعيل الحساب','Activate account');$('invite-cancel').textContent=a25('إلغاء','Cancel');$('invite-msg').textContent='';
 if(!dialog.open)dialog.showModal();
 function clear(){inviteSecret='';inviteMode=false;form.reset();tokenBox.readOnly=false;$('invite-msg').textContent='';if(!state.loggedIn&&auth?.currentUser&&online)restoreLogin()}
 dialog.oncancel=e=>{if(invitationBusy)e.preventDefault()};
 dialog.onclose=clear;
 $('invite-cancel').onclick=()=>{if(!invitationBusy)dialog.close()};
 form.onsubmit=async e=>{
  e.preventDefault();if(invitationBusy)return;
  const f=new FormData(form),raw=String(f.get('token')||'').trim(),m=/#activate=([A-Za-z0-9_-]{43})$/.exec(raw),secret=m?.[1]||raw,id=String(f.get('id')||'').trim().toUpperCase(),pin=String(f.get('pin')||'').trim(),pw=f.get('pw');
  if(!/^[A-Za-z0-9_-]{43}$/.test(secret)||!valid(id)||!/^\d{8}$/.test(pin)||pw.length<12||pw!==f.get('confirm')){$('invite-msg').textContent=a25('تحقق من الرمز والرقم الصحي وتطابق كلمة السر','Check invitation, health ID and password confirmation');return}
  if(!callFn||!sdkReady){$('invite-msg').textContent=a25('خدمة التفعيل غير مهيأة أو غير متصلة','Activation service unavailable');return}
  invitationBusy=true;$('invite-submit').disabled=true;$('invite-cancel').disabled=true;
  try{
   if(auth.currentUser)await authSdk.signOut(auth);
   const x=await callFn('redeemStaffInvitation',{token:secret,pin,id,password:pw});
   if(!x?.ok)throw Error('Activation unavailable');
   // No retained invitation credentials; do not auto-sign-in. The old URL is already cleared.
   form.reset();inviteSecret='';dialog.close();$('login-id').value=id;
   showToast(a25('تم التفعيل وأُغلق الرابط نهائيًا. سجل الدخول الآن.','Activated. This invitation is closed permanently. Sign in now.'),'success');
  }catch{$('invite-msg').textContent=a25('تعذّر التفعيل. قد تكون الدعوة غير صحيحة أو منتهية أو مستخدمة. تواصل مع مُصدر الدعوة.','Activation unavailable. The invitation may be invalid, expired or used. Contact the issuer.');$('invite-pw').value='';$('invite-confirm').value=''}
  finally{invitationBusy=false;$('invite-submit').disabled=false;$('invite-cancel').disabled=false}
 };
}
async function presentInvitation(v){
 if(!v?.token||!v?.pin)return;
 const url=new URL(location.pathname,location.origin);url.hash='activate='+v.token;
 const dialog=$('invite-delivery'),link=$('invite-share-link'),pin=$('invite-share-pin');
 $('invite-delivery-title').textContent=a25('دعوة موظف جديدة','New staff invitation');
 $('invite-delivery-note').textContent=a25('أرسل الرابط بالواتساب أو الرسائل. تحقّق من هوية الموظف وسلّمه رمز التحقق منفصلًا، حضورياً أو عبر جهة اتصال مؤكدة. لا ترسل الرمز مع الرابط. الصلاحية 24 ساعة. لا يظهر السر مرة أخرى بعد إغلاق النافذة.','Share the link. Verify the recipient separately and deliver the verification code in person or via an independently verified contact. Never send it together with the link. Expires in 24 hours; secrets are not shown again after closing.');
 link.value=url.href;pin.textContent=v.pin;
 $('invite-copy').textContent=a25('نسخ الرابط','Copy link');$('invite-delivery-close').textContent=a25('إغلاق وحذف العرض','Close and clear');
 $('invite-copy').onclick=async()=>{try{await navigator.clipboard.writeText(link.value);showToast(a25('تم نسخ الرابط','Link copied'),'success')}catch{link.select();showToast(a25('حدد الرابط وانسخه يدوياً','Select and copy manually'),'info')}};
 return new Promise(resolve=>{
  const clear=()=>{link.value='';pin.textContent='';v.token='';v.pin='';resolve()};
  dialog.onclose=clear;$('invite-delivery-close').onclick=()=>dialog.close();dialog.showModal();
 });
}
async function loadInvitations(host){
 if(!state.loggedIn||!['hospital_admin','charge_nurse'].includes(me?.role))return;
 const element=document.createElement('div');element.className='theme-card border rounded-2xl p-3 space-y-2';host.append(element);
 const h=document.createElement('strong');h.textContent=a25('الدعوات وحالة التفعيل','Invitations and activation status');element.append(h);
 const result=await fn('listStaffInvitations');if(!element.isConnected||!state.loggedIn||!result)return;
 for(const p of result.items||[]){
  const row=document.createElement('div');row.className='person';const b=document.createElement('div');b.style.flex='1';
  const labels={pending:a25('بانتظار التفعيل','Pending'),used:a25('مفعلة — مغلقة','Activated — closed'),claimed:a25('قيد التنفيذ / مراجعة','Processing / review'),revoked:a25('مبطلة','Revoked'),expired:a25('منتهية','Expired'),failed:a25('تعذر التفعيل','Failed')};
  b.textContent=p.name+' • '+p.id+' • '+(labels[p.status]||p.status);row.append(b);
  if(p.status==='pending')cardButton(row,a25('إبطال الدعوة','Revoke invitation'),async()=>{if(await twice(a25('إبطال دعوة '+p.id,'Revoke invitation '+p.id))){await auth.currentUser.getIdToken(true);const r=await fn('revokeStaffInvitation',{key:p.key});if(r?.ok){element.remove();loadInvitations(host)}}});element.append(row);
 }
 if(!(result.items||[]).length)element.append(document.createTextNode(a25('لا توجد دعوات','No invitations')));
}
$('activate-account').onclick=showInviteActivation;
const lang25=applyI18n;applyI18n=function(){lang25();$('activate-account').textContent=a25('تفعيل حساب جديد','Activate a new account')};
const lock25=app.lockSessionNow.bind(app);
app.lockSessionNow=()=>{if($('invite-delivery').open)$('invite-delivery').close();paper.replaceChildren();lock25()};
const leave25=leave;
leave=async(...args)=>{if($('invite-delivery').open)$('invite-delivery').close();paper.replaceChildren();return leave25(...args)};
if(inviteMode)window.addEventListener('DOMContentLoaded',showInviteActivation,{once:true});

// V2.5.1 — compact account menu and settings. No changes to backend access rules.
const settings251Strings={
 m251_account:['الحساب الشخصي','Personal account'],m251_card:['البطاقة الصحية','Health ID card'],m251_shift:['معلومات الشفت','Shift information'],m251_settings:['الإعدادات','Settings'],
 m251_language:['اللغة','Language'],m251_appearance:['المظهر واللغة','Appearance and language'],m251_theme:['المظهر','Appearance'],m251_system:['حسب الجهاز','Follow device'],
 m251_alerts:['التنبيهات والأصوات','Notifications and sounds'],m251_sound:['صوت تنبيه كود بلو','Code Blue alert sound'],m251_sound_hint:['إيقاف الصوت للجلسة الحالية فقط؛ يبقى التنبيه المرئي ويُعاد تفعيل الصوت عند دخول جديد.','Muting applies to this session only. Visual alerts remain and sound resets on the next sign-in.'],
 m251_privacy:['الأمان والخصوصية','Security and privacy'],m251_privacy_hint:['لا تستخدم تذكّر الدخول على الأجهزة المشتركة. يظل القفل التلقائي مفعلاً.','Do not remember sign-in on shared devices. Automatic locking remains enabled.'],
 m251_app:['التطبيق','Application'],m251_guide:['دليل الاستخدام','User guide'],m251_print:['طباعة / حفظ PDF','Print / Save PDF'],m251_print_hint:['اختر حفظ PDF من نافذة الطباعة لتنزيل نسخة من بطاقتك.','Choose Save as PDF in the print dialog to download your card.'],
 m251_shift_status:['حالة الشفت','Shift status'],m251_shift_started:['وقت بدء الشفت','Shift start'],m251_shift_elapsed:['المدة المنقضية','Elapsed time']
};
for(const [k,[a,b]] of Object.entries(settings251Strings)){I18N.ar[k]=a;I18N.en[k]=b}
const accountMenu=$('account-menu'),accountToggle=$('account-menu-toggle'),deviceTheme=matchMedia('(prefers-color-scheme: dark)');
function closeAccountMenu(focus=false){const was=!accountMenu.hidden;accountMenu.hidden=true;accountToggle.setAttribute('aria-expanded','false');if(focus&&was)accountToggle.focus()}
accountToggle.onclick=()=>{if(!state.loggedIn||!$('screen-lock').classList.contains('hidden'))return;if(!accountMenu.hidden){closeAccountMenu();return}accountMenu.hidden=false;accountToggle.setAttribute('aria-expanded','true');};
document.addEventListener('pointerdown',e=>{if(!accountMenu.hidden&&!accountMenu.contains(e.target)&&!accountToggle.contains(e.target))closeAccountMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!accountMenu.hidden){e.preventDefault();closeAccountMenu(true)}});
accountMenu.addEventListener('click',e=>{const b=e.target.closest('[data-account-action]');if(!b||b.hidden||!state.loggedIn||!$('screen-lock').classList.contains('hidden'))return;closeAccountMenu();const target=b.dataset.accountAction;if(target==='logout')app.logout();else if(target==='support')app.supportRequest();else app.navigate(target)});
function displayTheme251(){const actual=state.theme==='system'?(deviceTheme.matches?'dark':'light'):state.theme;document.documentElement.setAttribute('data-theme',actual);$('login-theme-select').value=state.theme;$('header-theme-select').value=state.theme}
app.setTheme=theme=>{state.theme=['system','light','dark','blue'].includes(theme)?theme:'light';safePref(KEYS.theme,state.theme);displayTheme251()};
deviceTheme.addEventListener?.('change',()=>{if(state.theme==='system')displayTheme251()});
$('settings-lang').onchange=e=>{if(e.target.value!==state.lang)app.toggleLanguage()};
function syncSettingsMenu(){accountToggle.setAttribute('aria-label',ar('القائمة الشخصية','Account menu'));$('settings-lang').value=state.lang;$('settings-sound').checked=!state.muted;displayTheme251()}
const mute251=app.toggleMute.bind(app);
app.toggleMute=()=>{mute251();$('settings-sound').checked=!state.muted};
$('settings-sound').onchange=e=>{state.muted=!e.target.checked;showToast(state.muted?ar('تم كتم الصوت لهذه الجلسة','Audio muted for this session'):ar('تم تفعيل الصوت','Audio enabled'),'info')};
const language251=applyI18n;
applyI18n=function(){language251();syncSettingsMenu();if(activeView==='shift')renderMenuShift();if(activeView==='card')renderOwnBadge(true)};
let badgeFingerprint='',menuShiftTimer=null;
function selfBadgeValid(){return !!(state.loggedIn&&online&&me?.enabled&&!mustChange&&$('screen-lock').classList.contains('hidden')&&!me.deleted&&(!me.accountExpiresAt||me.accountExpiresAt>Date.now())&&(centralRole()||(me.active===true&&(!me.expiresAt||me.expiresAt>Date.now()))))}
function clearOwnBadge(){badgeFingerprint='';$('my-badge-preview').replaceChildren();$('my-badge-status').textContent='';$('my-badge-print').disabled=true}
function renderOwnBadge(force=false){
 const valid=selfBadgeValid(),status=$('my-badge-status'),button=$('my-badge-print');
 button.disabled=!valid;
 if(!valid){clearOwnBadge();status.textContent=ar('البطاقة غير متاحة أو صلاحيتها منتهية. تواصل مع المشرف.','Card unavailable or expired. Contact your supervisor.');return}
 const key=[me.uid,me.revision,me.name,me.id,me.role,me.gender,me.expiresAt,me.photo||''].join('|');
 if(force||badgeFingerprint!==key){renderStaffBadge($('my-badge-preview'),[{...me,ward:department?DEPTS[department]:me.ward}],centralRole());badgeFingerprint=key}
 status.textContent=ar('بطاقتك الشخصية الفعالة','Your active personal card');
}
$('my-badge-print').onclick=()=>{if(!selfBadgeValid())return renderOwnBadge(true);const uid=me.uid,revision=me.revision;renderStaffBadge(paper,[{...me,ward:department?DEPTS[department]:me.ward}],centralRole());printNow(()=>selfBadgeValid()&&me.uid===uid&&me.revision===revision)};
function stopMenuShift(){clearInterval(menuShiftTimer);menuShiftTimer=null}
function renderMenuShift(){const sh=shiftStatus[me?.uid],active=!!sh?.active,ts=active?Number(sh.startedAt):0;
 $('menu-shift-status').textContent=active?ar('شفت نشط','Active shift'):ar('لا يوجد شفت نشط','No active shift');
 $('menu-shift-started').textContent=ts?dateText(ts):'—';
 const n=ts?Math.max(0,Math.floor((Date.now()-ts)/1000)):0;$('menu-shift-elapsed').textContent=[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':')};
const profile251=profileUI;
profileUI=function(){profile251();if(!me)return;const labels={charge_nurse:ar('مشرف القسم','Charge nurse'),rn:ar('مناوب','Registered nurse'),intern:ar('طالب امتياز','Nursing intern'),hospital_admin:ar('إدارة المستشفى','Hospital administration'),tech_support:ar('الدعم الفني','Technical support')};$('account-name').textContent=me.name||me.id;$('role-badge-header').textContent=labels[me.role]||me.role;$('menu-shift').hidden=centralRole();$('menu-audit').hidden=centralRole();$('settings-alerts').hidden=centralRole();if(activeView==='card')renderOwnBadge();};
const nav251=app.navigate.bind(app);
app.navigate=v=>{closeAccountMenu();if(!state.loggedIn)return;if(v==='shift'&&centralRole())return;stopMenuShift();if(v!=='card')clearOwnBadge();nav251(v);if(activeView==='card')renderOwnBadge(true);if(activeView==='settings')syncSettingsMenu();if(activeView==='shift'){renderMenuShift();menuShiftTimer=setInterval(renderMenuShift,1000)}};
const lock251=app.lockSessionNow.bind(app),unlock251=app.unlockSession.bind(app);
app.lockSessionNow=()=>{closeAccountMenu();clearOwnBadge();stopMenuShift();lock251()};
app.unlockSession=async()=>{await unlock251();if(state.loggedIn&&$('screen-lock').classList.contains('hidden')){if(activeView==='card')renderOwnBadge(true);if(activeView==='shift'){stopMenuShift();renderMenuShift();menuShiftTimer=setInterval(renderMenuShift,1000)}}};
const leave251=leave;leave=async(...args)=>{closeAccountMenu();clearOwnBadge();stopMenuShift();return leave251(...args)};
syncSettingsMenu();

for(const [k,a,b] of [['wb_title','سوار المريض','Patient wristband'],['wb_hint','الرمز لا يمنح صلاحية دخول. استخدم كاميرا مباشرة أو الرقم اليدوي؛ يتحقق الخادم من تصريحك.','The code is not a credential. Use the live camera or manual number; the server verifies your access.'],['wb_scan','مسح السوار بالكاميرا','Scan wristband with camera'],['wb_manual','رقم السوار اليدوي','Manual wristband number'],['wb_emergency','وصول طارئ موثق','Documented emergency access'],['wb_manage','إدارة سوار المريض','Manage patient wristband']]){I18N.ar[k]=a;I18N.en[k]=b}
// V2.6: dedicated wristband reader. No camera-image upload or browser-side lookup.
const wbPanel=$('wristband-panel'),wbManage=$('wristband-manage'),wbResult=$('wristband-result');
scanDefs.wrist={reader:'wristband-reader',select:'wristband-camera-select',status:'wristband-status',input:'wristband-code'};
let wbEpoch=0,wbClearTimer;
function wbLive(){return state.loggedIn&&online&&!frozen&&!mustChange&&me?.enabled===true&&!me.deleted&&(!me.accountExpiresAt||me.accountExpiresAt>Date.now())&&['charge_nurse','rn','intern'].includes(me.role)&&$('screen-lock').classList.contains('hidden')}
function wbCapture(){const uid=me?.uid,dept=department,epoch=wbEpoch;return ()=>wbLive()&&me.uid===uid&&department===dept&&epoch===wbEpoch}
function wbClear(){wbEpoch++;clearTimeout(wbClearTimer);wbResult.replaceChildren();$('wristband-code').value='';$('wristband-status').textContent='';stopScan('wrist');if($('wristband-preview').open)$('wristband-preview').close();$('wristband-preview-body').replaceChildren()}
function wbSync(){wbPanel.hidden=!wbLive();wbManage.hidden=!(wbLive()&&me.role==='charge_nurse'&&state.patients[state.currentBed]);$('wristband-emergency').hidden=me?.role==='intern';}
function wbText(a,b){return ar(a,b)}
function wbBtn(container,label,handler){const b=document.createElement('button');b.type='button';b.className='act soft';b.textContent=label;b.addEventListener('click',handler);container.append(b);return b}
function wbLine(container,text){const p=document.createElement('p');p.textContent=text;container.append(p)}
async function wbResolve(code,emergency=false,reason=''){
 if(!wbLive()||!code)return;const valid=wbCapture();wbResult.replaceChildren();$('wristband-code').value='';$('wristband-status').textContent=ar('جارٍ التحقق من الصلاحية…','Checking permission…');
 const r=await fn('wristbandResolve',{code,emergency,reason});if(!valid())return;
 if(!r?.bed){$('wristband-status').textContent=ar('السوار غير متاح أو لا تملك تصريحاً.','Wristband unavailable or access denied.');return}
 $('wristband-status').textContent=ar('تحقق من المعرفين مع المريض وفق سياسة المنشأة.','Verify both identifiers with the patient according to facility policy.');
 wbLine(wbResult,r.identifier1);wbLine(wbResult,r.identifier2);wbLine(wbResult,ar('السرير: ','Bed: ')+r.bed);
 wbBtn(wbResult,ar('فتح ملف الزيارة','Open visit'),async()=>{
  const check=await fn('wristbandResolve',{code,emergency,reason});if(!valid()||!check?.bed||check.encounterId!==r.encounterId)return;
  const p=state.patients[check.bed];if(!p||p.encounterId!==check.encounterId){wbResult.replaceChildren();return fail(ar('تغيرت الزيارة. أعد المسح.','Visit changed. Scan again.'))}
  wbClear();app.openSBAR(check.bed)
 });
 clearTimeout(wbClearTimer);wbClearTimer=setTimeout(()=>{wbResult.replaceChildren();$('wristband-status').textContent=''},20000)
}
const scanFinish26=scanFinish;
scanFinish=function(k,decoded){if(k==='wrist'){stopScan(k);wbResolve(String(decoded).trim());return}scanFinish26(k,decoded)};
$('wristband-scan').onclick=()=>{if(wbLive())startScan('wrist')};
$('wristband-check').onclick=()=>wbResolve($('wristband-code').value.trim());
$('wristband-code').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('wristband-check').click()}});
$('wristband-emergency').onclick=async()=>{
 if(!wbLive()||me.role==='intern')return;
 const f=await ask(ar('وصول طارئ موثق','Documented emergency access'),'<label>'+ar('رمز السوار','Wristband code')+'<input name="code" autocomplete="off" required value="'+esc($('wristband-code').value)+'"></label><label>'+ar('سبب الوصول الطارئ','Emergency reason')+'<textarea name="reason" minlength="8" maxlength="240" required></textarea></label>',ar('متابعة','Continue'));
 $('sheet').replaceChildren();if(!f||!await twice(ar('تأكيد الوصول الطارئ','Confirm emergency access'),true)||!wbLive())return;
 await auth.currentUser.getIdToken(true);await wbResolve(String(f.get('code')).trim(),true,String(f.get('reason')).trim())
};
function wbVisit(p){return {bed:p.bed,patientToken:p.token,encounterId:p.encounterId||''}}
function wbPreview(r,guard){
 const dialog=$('wristband-preview'),body=$('wristband-preview-body');body.replaceChildren();
 const card=document.createElement('div');card.className='wb-print';card.dir='ltr';
 const ids=document.createElement('div');wbLine(ids,ar('سوار المريض','Patient wristband'));wbLine(ids,r.identifier1);wbLine(ids,r.identifier2);wbLine(ids,r.code);
 const qr=document.createElement('div');qr.className='wb-qr';new QRCode(qr,{text:r.code,width:88,height:88,correctLevel:QRCode.CorrectLevel.H});card.append(ids,qr);body.append(card);
 const note=document.createElement('p');note.className='theme-muted text-sm';note.textContent=ar('راجع المعرفين، واختبر قراءة QR والرقم بعد الطباعة. استخدم سواراً معتمداً مقاوماً للماء والتلف؛ لا تعتمد على السوار وحده للتحقق من الهوية.','Verify both identifiers and test QR/manual readability after printing. Use approved water- and wear-resistant wristband stock; never rely on the wristband alone for identification.');body.append(note);
 wbBtn(body,ar('طباعة / حفظ PDF','Print / save PDF'),async()=>{
  if(!guard())return;const visit=state.patients[state.currentBed];if(!visit)return;
  const log=await fn('wristbandManage',{...wbVisit(visit),operation:'print'});if(!guard()||!log?.code||log.code!==r.code)return;
  paper.replaceChildren(card.cloneNode(true)); // Canvas is not cloned; generate a fresh QR for print.
  const printed=paper.querySelector('.wb-qr');printed.replaceChildren();new QRCode(printed,{text:log.code,width:88,height:88,correctLevel:QRCode.CorrectLevel.H});
  await printNow(guard);dialog.close()
 });dialog.showModal()
}
$('wristband-preview').addEventListener('close',()=>$('wristband-preview-body').replaceChildren());
$('wristband-preview-close').onclick=()=>$('wristband-preview').close();
wbManage.onclick=async()=>{
 if(!wbLive()||me.role!=='charge_nurse')return;const p=state.patients[state.currentBed];if(!p)return;
 const captured=wbCapture(),same=()=>captured()&&activeView==='sbar'&&state.patients[state.currentBed]?.token===p.token;
 if(!await twice(ar('إدارة سوار المريض','Manage patient wristband'))||!same())return;
 await auth.currentUser.getIdToken(true);
 const v=wbVisit(p),status=await fn('wristbandManage',{...v,operation:'status'});if(!same()||!status)return;
 const active=status.status==='active',opts=active?[
 ['print',ar('معاينة وطباعة السوار','Preview and print')],['reissue',ar('إعادة الإصدار وإلغاء الرمز السابق','Reissue and invalidate old code')],['grant',ar('منح تصريح مؤقت','Grant temporary access')],['withdraw',ar('سحب تصريح فوراً','Withdraw access now')],['revoke',ar('إلغاء السوار','Revoke wristband')],['history',ar('سجل العمليات','Activity history')]
 ]:[['issue',ar('إصدار سوار الزيارة','Issue visit wristband')],['history',ar('سجل العمليات','Activity history')]];
 const f=await ask(ar('سوار المريض','Patient wristband'),'<label>'+ar('الإجراء','Action')+'<select name="op">'+opts.map(([k,s])=>'<option value="'+k+'">'+esc(s)+'</option>').join('')+'</select></label>',ar('متابعة','Continue'));
 if(!f||!same())return;const op=f.get('op');let args={...v,operation:op};
 if(op==='issue'||op==='reissue'){
  const ids=await ask(ar('تحقق من معرفين مستقلين للزيارة','Verify two independent visit identifiers'),'<label>'+ar('رقم الملف أو معرف المريض المعتمد','Medical record number or approved patient identifier')+'<input name="id1" required minlength="2" maxlength="64" autocomplete="off"></label><label>'+ar('معرف زيارة أو معرف ثانٍ معتمد (ليس السرير)','Visit number or second approved identifier (not bed)')+'<input name="id2" required minlength="2" maxlength="64" autocomplete="off"></label>',ar('إصدار','Issue'));
  $('sheet').replaceChildren();if(!ids||!same())return;args={...args,identifier1:ids.get('id1'),identifier2:ids.get('id2')}
 }else if(op==='grant'||op==='withdraw'){
  const people=Object.values(roster).filter(e=>e.enabled&&!e.deleted&&['rn','intern'].includes(e.role));
  const sel=await ask(ar('حدد الموظف','Select employee'),'<select name="uid" required>'+people.map(e=>'<option value="'+esc(e.uid)+'">'+esc(e.name)+' • '+esc(e.id)+'</option>').join('')+'</select>'+(op==='grant'?'<label>'+ar('مدة التصريح بالدقائق، حتى 720','Access duration in minutes, up to 720')+'<input type="number" name="minutes" min="1" max="720" value="60" required></label>':''),ar('تأكيد','Confirm'));
  if(!sel||!same())return;args={...args,uid:sel.get('uid'),...(op==='grant'?{minutes:Number(sel.get('minutes'))}:{})}
 }else if(op==='revoke'&&!await ask(ar('إلغاء السوار؟','Revoke wristband?'),'','تأكيد'))return;
 if(!same())return;
 // Preview only; printing is a separate authenticated call recorded server-side.
 if(op==='print')args.operation='preview';
 const r=await fn('wristbandManage',args);if(!same()||!r)return;
 if(r.code)wbPreview(r,same);
 else if(op==='history'){await ask(ar('سجل السوار','Wristband history'),'<div class="space-y-2">'+(r.events||[]).map(e=>'<p>'+esc(e.kind)+' • '+esc(dateText(e.at))+' • '+esc(e.uid)+'</p>').join('')+'</div>',ar('إغلاق','Close'))}
 else showToast(ar('تم تحديث السوار','Wristband updated'),'success')
};
const wbNav=app.navigate.bind(app);app.navigate=v=>{wbClear();wbNav(v);wbSync()};
const wbOpen=app.openSBAR.bind(app);app.openSBAR=async bed=>{wbClear();await wbOpen(bed);wbSync()};
const wbLock=app.lockSessionNow.bind(app);app.lockSessionNow=()=>{wbClear();if($('dialog').open)$('dialog').close();$('sheet').replaceChildren();wbLock()};
const wbLeave=leave;leave=async(...a)=>{wbClear();return wbLeave(...a)};
const wbUnlock=app.unlockSession.bind(app);app.unlockSession=async()=>{await wbUnlock();wbSync()};
const wbLang=applyI18n;applyI18n=function(){wbLang();wbSync();$('wristband-emergency').hidden=me?.role==='intern'};
app.deleteCurrentPatient=async()=>{const p=state.patients[state.currentBed];if(!p||!allowed(true)||!await twice(ar('إخلاء السرير وإلغاء السوار','Discharge and invalidate wristband')))return;if(!allowed(true)||state.patients[state.currentBed]?.token!==p.token)return;const r=await fn('dischargeWithWristband',wbVisit(p));if(r?.ok)app.navigate('home')};

    ['click','touchstart','keydown'].forEach(e => document.addEventListener(e, () => { if (state.loggedIn) lockSec = 180; }, { passive: true }));

    window.addEventListener('DOMContentLoaded', () => {
      document.getElementById('drug-bank-list').innerHTML = DRUG_BANK.map(d => `<div class="theme-subtle border rounded-2xl p-3"><p class="font-extrabold">${d.name}</p><p class="theme-muted">Dilution: ${d.dilution}</p><p class="text-emerald font-bold">Reversal: ${d.reversal}</p></div>`).join('');
      app.setTheme(state.theme);
      applyI18n();
      syncCBUI();
      initFirebase();
      lucide.createIcons();
    });
  
// V2.7 — presentation and workflow improvements, retaining Firebase controls.
const v27Texts={v27_brand:['نبض الصحة للحياة','Nabd • Health for Life'],v27_staff:['إدارة الموظفين','Staff management'],v27_reports:['تقارير البلاغات السابقة','Previous incident reports'],v27_cb_sub:['التنسيق والتوثيق لحالات الطوارئ','Emergency coordination and documentation'],v27_hold_time:['مدة الضغط للتفعيل','Activation hold'],v27_team:['فريق الاستجابة','Response team'],v27_unconfirmed:['غير مؤكد','Not confirmed'],v27_location:['الموقع','Location'],v27_location_input:['موقع البلاغ / رقم السرير','Incident location / bed'],v27_activate:['تفعيل كود بلو','Activate Code Blue'],v27_duration:['مدة الحدث','Event duration'],v27_document:['التوثيق','Documentation'],v27_tasks:['توزيع المهام','Task assignment'],v27_medications:['قائمة الأدوية','Medication record'],v27_protocol:['خطة العمل (ACLS)','ACLS protocol'],v27_update:['تحديث الحالة','Update status'],v27_notes:['ملاحظات الحدث','Event notes'],v27_history:['سجل الحدث','Event log'],v27_skip:['تخطي','Skip']};
for(const [k,[a,b]] of Object.entries(v27Texts)){I18N.ar[k]=a;I18N.en[k]=b}
function cbState27(){
 const c=state.cb||{},active=!!c.active,can=allowed();
 $('v27-team-state').textContent=active&&c.step>=2?ar('وصل الفريق','Team arrived'):active&&c.step===1?ar('في الطريق','En route'):ar('غير مؤكد','Not confirmed');
 $('v27-location').textContent=(active?c.location:$('cb-location-input').value.trim())||'—';
 $('cb-hold-btn').disabled=!can||active||cbBusy;
 $('cb-hold-label').textContent=active?ar('بلاغ نشط','Active incident'):t('v27_activate');
 $('cb-location-input').disabled=!can||active;
 $('v27-end').disabled=!allowed(true)||!active;
 document.querySelectorAll('.v27-intervention').forEach(x=>x.disabled=!can||!active);
 if(active)hideWelcome27();
}
const cbSync27=syncCBUI;syncCBUI=function(){cbSync27();cbState27()};
const refresh27=refresh;refresh=function(){refresh27();cbState27()};
$('cb-location-input').addEventListener('input',cbState27);
app.cb27=async kind=>{
 if(!allowed()||!state.cb.active||busyWrite||$('dialog').open)return;
 const incident=state.cb.id,requiresDetails=kind!=='CPR', labels={'CPR':'CPR','Epinephrine':'Epinephrine','Shock':'Shock','Documentation':ar('التوثيق','Documentation'),'Task assignment':ar('توزيع المهام','Task assignment'),'Medication record':ar('توثيق دواء','Medication record'),'Event note':ar('ملاحظات الحدث','Event note')};
 const f=await ask(labels[kind]||kind,'<p>'+ar('وثّق ما تم فعلياً فقط. هذه ليست تعليمات علاجية.','Record what actually occurred. This is not treatment guidance.')+'</p><label>'+ar('التفاصيل بالإنجليزية','Details in English')+'<input name="details" dir="ltr" maxlength="85" '+(requiresDetails?'required':'')+'></label>',ar('توثيق','Record'));
 if(!f||!allowed()||!state.cb.active||state.cb.id!==incident)return;
 const detail=String(f.get('details')||'').trim();
 if(requiresDetails&&!detail)return;
 if(/[\u0600-\u06FF]/.test(detail))return fail(ar('اكتب التفاصيل بالإنجليزية','Enter details in English'));
 await app.logCB(kind+(detail?' • '+detail:''));
};
app.cbStatus27=async()=>{
 if(!allowed()||!state.cb.active||$('dialog').open)return;
 const id=state.cb.id,step=state.cb.step||0;
 if(step>=2)return app.cb27('Event note');
 const f=await ask(ar('تحديث حالة الاستجابة','Update response status'),'<label>'+ar('الحالة المؤكدة','Confirmed status')+'<select name="step" required><option value="">'+ar('اختر الحالة','Select status')+'</option>'+(step<1?'<option value="1">'+ar('في الطريق','En route')+'</option>':'')+'<option value="2">'+ar('وصل الفريق','Team arrived')+'</option></select></label>',ar('تأكيد','Confirm'));
 if(f&&allowed()&&state.cb.active&&state.cb.id===id)await app.updateCBStep(Number(f.get('step')));
};
app.cbEnd27=async()=>{
 if(!allowed(true)||!state.cb.active||$('dialog').open)return;
 const id=state.cb.id;const f=await ask(ar('إنهاء البلاغ','End incident'),'<label>'+ar('سبب الإنهاء بالإنجليزية','Closure reason in English')+'<input name="reason" required dir="ltr" maxlength="120"></label>',ar('متابعة','Continue'));
 if(!f||!allowed(true)||!state.cb.active||state.cb.id!==id)return;
 const reason=String(f.get('reason')||'').trim();if(!reason||/[\u0600-\u06FF]/.test(reason))return fail(ar('اكتب سبب الإنهاء بالإنجليزية','Enter the closure reason in English'));
 $('cb-end-reason').value=reason;try{await app.endCodeBlue()}finally{$('cb-end-reason').value=''}
};
app.cbProtocol27=()=>ask(ar('خطة العمل (ACLS)','ACLS protocol'),'<p>'+ar('استخدم بروتوكول الإنعاش المعتمد في منشأتك وقناة الطوارئ الرسمية. هذه الشاشة للتنسيق والتوثيق وليست بديلاً عن القرار السريري.','Follow the resuscitation protocol approved by your facility and official emergency channels. This screen is for coordination and documentation, not clinical decisions.')+'</p>',ar('إغلاق','Close'));
let welcomeTimer27;
function hideWelcome27(){clearTimeout(welcomeTimer27);$('v27-welcome').hidden=true}
function showWelcome27(){
 if(!state.loggedIn||mustChange||state.cb.active||!$('screen-lock').classList.contains('hidden'))return;
 const first=safePref('nabd.welcome.v27')!=='seen';safePref('nabd.welcome.v27','seen');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 $('v27-welcome').hidden=false;clearTimeout(welcomeTimer27);welcomeTimer27=setTimeout(hideWelcome27,reduced?500:first?5000:1000);
}
$('v27-skip').onclick=hideWelcome27;
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideWelcome27()});
const login27=cloudLogin;cloudLogin=async function(){await login27();if(state.loggedIn)showWelcome27()};
const lock27=app.lockSessionNow;app.lockSessionNow=function(){hideWelcome27();return lock27.call(this)};
const logout27=app.logout;app.logout=function(...a){hideWelcome27();return logout27.apply(this,a)};
const language27=applyI18n;applyI18n=function(){language27();cbState27()};
applyI18n();
