<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#059669" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="زهرة العاصمة 319" />
  <link rel="manifest" href="./manifest.json" />
  <title>إدارة عمارة زهرة العاصمة 319</title>
  <!-- استيراد خط Tajawal العربي الواضح والكبير -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Tajawal', 'sans-serif'],
          },
          colors: {
            primary: {
              50: '#ecfdf5',
              100: '#d1fae5',
              200: '#a7f3d0',
              500: '#10b981',
              600: '#059669',
              700: '#047857',
              800: '#065f46',
            },
            slateDark: '#0f172a'
          }
        }
      }
    }
  </script>
  <style>
    html, body {
      font-family: 'Tajawal', sans-serif;
      font-size: 16px;
      background-color: #f8fafc;
      color: #0f172a;
      -webkit-tap-highlight-color: transparent;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    .modal-backdrop {
      background-color: rgba(15, 23, 42, 0.55);
      backdrop-filter: blur(3px);
    }
  </style>
</head>
<body class="min-h-screen flex flex-col bg-slate-50 text-slate-900 pb-24 md:pb-8">

  <!-- إشعار منبثق (Toast) بديل لـ alert() -->
  <div id="toastContainer" class="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-[92%] max-w-md pointer-events-none"></div>

  <!-- شاشة تشخيص الأخطاء في حال حدوث استثناء غير متوقع -->
  <div id="errorFallbackOverlay" class="hidden fixed inset-0 z-[120] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-white max-w-lg w-full rounded-3xl border border-rose-200 shadow-2xl p-6 space-y-4 text-right">
      <div class="flex items-center gap-3">
        <span class="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center text-2xl">🛠️</span>
        <div>
          <h2 class="text-xl font-extrabold text-slate-900">حدث خطأ غير متوقع أثناء العرض</h2>
          <p class="text-sm text-slate-600">يمكنك إعادة تشغيل التطبيق أو فتح صفحة تسجيل الدخول مباشرة.</p>
        </div>
      </div>
      <pre id="errorDetailsBox" dir="ltr" class="p-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-rose-800 overflow-x-auto max-h-40 text-left whitespace-pre-wrap"></pre>
      <div class="flex flex-wrap gap-2.5 pt-1">
        <button type="button" onclick="recoverOpenLoginDirect()" class="flex-1 py-3 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-base">
          🔑 صفحة تسجيل الدخول
        </button>
        <button type="button" onclick="recoverRestartApp()" class="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base">
          🔄 إعادة تشغيل التطبيق
        </button>
      </div>
    </div>
  </div>

  <!-- الشريط العلوي الثابت -->
  <header class="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
      <!-- شعار واسم العمارة -->
      <div class="flex items-center gap-3">
        <div id="headerBuildingLogo" onclick="if (currentUser && currentUser.role === 'admin') openLogoPickerModal();"
          class="w-11 h-11 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl shadow-sm shrink-0 overflow-hidden transition"
          title="شعار العمارة">
          🏢
        </div>
        <div>
          <h1 id="headerBuildingTitle" class="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">زهرة العاصمة 319</h1>
          <p id="roleSubtitle" class="text-sm font-medium text-primary-700">تسجيل الدخول برقم الشقة</p>
        </div>
      </div>

      <!-- أزرار التحكم السريع والإشعارات -->
      <div class="flex items-center gap-2">
        <!-- زر تثبيت التطبيق PWA -->
        <button id="pwaInstallBtn" onclick="triggerPwaInstall()" class="hidden px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base flex items-center gap-1.5 transition shadow-sm" title="تثبيت التطبيق على جهازك">
          <span>📲</span>
          <span>تثبيت التطبيق</span>
        </button>

        <!-- زر إنشاء قسم/تصنيف جديد للأدمن -->
        <button id="quickAddCatBtn" onclick="openCreateCategoryModal()" class="hidden px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base flex items-center gap-1.5 transition shadow-sm" title="إنشاء قسم جديد">
          <span>➕</span>
          <span class="hidden sm:inline">قسم جديد</span>
        </button>

        <!-- زر الإشعارات -->
        <button onclick="openNotificationsModal()" class="relative p-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition" title="الإشعارات">
          <span class="text-xl leading-none">🔔</span>
          <span id="notifBadge" class="hidden absolute -top-1 -right-1 bg-rose-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">0</span>
        </button>

        <!-- زر الحساب / تسجيل الدخول -->
        <button onclick="openRoleSwitcherModal()" class="px-3.5 py-2.5 rounded-xl bg-primary-50 hover:bg-primary-100 text-primary-800 border border-primary-200 font-bold text-base flex items-center gap-1.5 transition">
          <span>👤</span>
          <span id="currentRoleBtnText" class="hidden sm:inline">تسجيل الدخول</span>
        </button>
      </div>
    </div>

    <!-- شريط التنقل لأجهزة الكمبيوتر والأجهزة اللوحية -->
    <nav id="desktopNav" class="hidden bg-slate-50/80 border-t border-slate-200">
      <div class="max-w-7xl mx-auto px-4 flex items-center gap-2 py-2 overflow-x-auto no-scrollbar" id="desktopNavItems"></div>
    </nav>
  </header>

  <!-- المحتوى الرئيسي للتطبيق -->
  <main id="appMain" class="flex-1 max-w-7xl w-full mx-auto px-4 py-5"></main>

  <!-- شريط التنقل السفلي للموبايل -->
  <nav id="mobileNav" class="hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
    <div class="flex items-center justify-around px-1 py-1.5" id="mobileNavItems"></div>
  </nav>

  <!-- الحاوية العامة للنوافذ المنبثقة (Modals) -->
  <div id="modalRoot" class="hidden fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
    <div id="modalBox" class="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden my-auto"></div>
  </div>

  <script>
    /*************************************************************************
     * 0. إعداد تطبيق الويب التقدمي (PWA) — تسجيل Service Worker وزر التثبيت
     *************************************************************************/
    let deferredPwaPrompt = null;

    function createAppIconDataUrl(size) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const radius = Math.round(size * 0.22);

        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.moveTo(radius, 0);
        ctx.lineTo(size - radius, 0);
        ctx.quadraticCurveTo(size, 0, size, radius);
        ctx.lineTo(size, size - radius);
        ctx.quadraticCurveTo(size, size, size - radius, size);
        ctx.lineTo(radius, size);
        ctx.quadraticCurveTo(0, size, 0, size - radius);
        ctx.lineTo(0, radius);
        ctx.quadraticCurveTo(0, 0, radius, 0);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.round(size * 0.42)}px sans-serif`;
        ctx.fillText('🏢', size / 2, size * 0.42);

        ctx.font = `800 ${Math.round(size * 0.16)}px Tajawal, sans-serif`;
        ctx.fillText('319', size / 2, size * 0.78);
        return canvas.toDataURL('image/png');
      } catch (e) {
        return '';
      }
    }

    function syncInstallBtnVisibility() {
      const installBtn = document.getElementById('pwaInstallBtn');
      if (!installBtn) return;
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
      if (isStandalone) {
        installBtn.classList.add('hidden');
        return;
      }
      if (deferredPwaPrompt) {
        installBtn.classList.remove('hidden');
      }
    }

    function initPwaSupport() {
      const appleIcon = createAppIconDataUrl(180);
      if (appleIcon) {
        const link = document.createElement('link');
        link.rel = 'apple-touch-icon';
        link.href = appleIcon;
        document.head.appendChild(link);
      }

      if ('serviceWorker' in navigator) {
        window.addEventListener('load', async () => {
          try {
            const swUrl = new URL('./sw.js', window.location.href);
            const checkRes = await fetch(swUrl.toString(), { cache: 'no-store' });
            if (!checkRes.ok) {
              // إذا لم يكن sw.js متوفراً بعد على السيرفر، لا نرمي خطأ يوقف واجهة التطبيق
              return;
            }
            const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
            if (reg && reg.update) {
              reg.update().catch(() => {});
            }
          } catch (err) {
            console.warn('Service Worker optional registration skipped:', err);
          }
        });
      }

      window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPwaPrompt = e;
        syncInstallBtnVisibility();
      });

      window.addEventListener('appinstalled', () => {
        deferredPwaPrompt = null;
        const installBtn = document.getElementById('pwaInstallBtn');
        if (installBtn) installBtn.classList.add('hidden');
        showToast('تم تثبيت التطبيق على جهازك بنجاح 📲✅');
      });
    }

    async function triggerPwaInstall() {
      if (!deferredPwaPrompt) {
        showToast('افتح قائمة المتصفح (⋮) واختر "تثبيت التطبيق" أو "الإضافة إلى الشاشة الرئيسية"', 'info');
        return;
      }
      try {
        deferredPwaPrompt.prompt();
        const choice = await deferredPwaPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          deferredPwaPrompt = null;
          const installBtn = document.getElementById('pwaInstallBtn');
          if (installBtn) installBtn.classList.add('hidden');
        }
      } catch (e) {
        showToast('افتح قائمة المتصفح (⋮) واختر "تثبيت التطبيق"', 'info');
      }
    }

    initPwaSupport();

    /*************************************************************************
     * 1. الثوابت وإعدادات المزامنة السحابية والتصنيفات وصلاحيات الأدمن
     *************************************************************************/
    const STORAGE_KEY = 'zahret_alasema_319_state_v1';
    const RESIDENT_APT_STORAGE_KEY = 'zahret_alasema_319_logged_apt';
    const PRIMARY_ADMIN_APT = 4;
    const syncChannel = (typeof BroadcastChannel !== 'undefined')
      ? new BroadcastChannel('zahret_alasema_319_sync')
      : null;

    const DEFAULT_CLOUD_CONFIG = {
      enabled: true,
      provider: 'rest',
      restUrl: 'https://api.jsonbin.io/v3/b/6b0ffd7e75de94618d3d3f55',
      restApiKey: '$2a$10$l/2Waw5wXoeNTVxH1fQ9LOFpT.VQNUfkegoIT0ut5ZIUYjh.MChTq',
      supabaseUrl: '',
      supabaseKey: '',
      supabaseTable: 'building_319_state',
      recordId: 'main_state'
    };

    const DEFAULT_MONTHS_LIST = [
      'ديسمبر 2026',
      'نوفمبر 2026',
      'أكتوبر 2026',
      'يناير 2027',
      'فبراير 2027',
      'مارس 2027'
    ];

    const DEFAULT_MAINTENANCE_CATEGORIES = [
      { id: 'beautification', label: 'تجميل', icon: '✨' },
      { id: 'landscape', label: 'الزرع واللاندسكيب', icon: '🌿' },
      { id: 'elevator', label: 'الأسانسير', icon: '🛗' },
      { id: 'plumbing', label: 'السباكة والمياه', icon: '🚰' },
      { id: 'electricity', label: 'الكهرباء والإنارة', icon: '💡' },
      { id: 'security', label: 'البوابة والأمن', icon: '🛡️' },
      { id: 'cleaning', label: 'النظافة', icon: '🧹' },
      { id: 'intercom', label: 'الإنتركم والكاميرات', icon: '📹' },
      { id: 'garage', label: 'الجراج', icon: '🚗' },
      { id: 'roof', label: 'السطح والعزل', icon: '🏗️' },
      { id: 'other', label: 'أخرى', icon: '🔧' }
    ];

    const DEFAULT_EXPENSE_CATEGORIES = [
      'النظافة والحراسة',
      'صيانة الأسانسير',
      'كهرباء ومياه العمارة',
      'الزرع والـ Landscape',
      'سباكة وكهرباء عامة',
      'مصاريف إدارية وأخرى'
    ];

    function getMonthsList() {
      return (appState && Array.isArray(appState.monthsList) && appState.monthsList.length)
        ? appState.monthsList
        : DEFAULT_MONTHS_LIST;
    }

    function getMaintenanceCategories() {
      return (appState && Array.isArray(appState.maintenanceCategories) && appState.maintenanceCategories.length)
        ? appState.maintenanceCategories
        : DEFAULT_MAINTENANCE_CATEGORIES;
    }

    function getExpenseCategories() {
      return (appState && Array.isArray(appState.expenseCategories) && appState.expenseCategories.length)
        ? appState.expenseCategories
        : DEFAULT_EXPENSE_CATEGORIES;
    }

    function getCustomCategories() {
      return (appState && Array.isArray(appState.customCategories))
        ? appState.customCategories
        : [];
    }

    function getAdminApartmentsList() {
      const list = (appState && Array.isArray(appState.adminApartments))
        ? appState.adminApartments.map(n => parseInt(n, 10)).filter(n => n >= 1 && n <= 24)
        : [];
      if (!list.includes(PRIMARY_ADMIN_APT)) {
        list.unshift(PRIMARY_ADMIN_APT);
      }
      return Array.from(new Set(list));
    }

    function isApartmentAdmin(aptNum) {
      const parsed = parseInt(aptNum, 10);
      if (!parsed || parsed < 1 || parsed > 24) return false;
      if (parsed === PRIMARY_ADMIN_APT) return true;
      return getAdminApartmentsList().includes(parsed);
    }

    function grantAdminToApartment(aptNum) {
      const parsed = parseInt(aptNum, 10);
      if (!parsed || parsed < 1 || parsed > 24) {
        showToast('يرجى إدخال رقم شقة صحيح من 1 إلى 24', 'error');
        return;
      }
      const list = getAdminApartmentsList();
      if (!list.includes(parsed)) {
        list.push(parsed);
      }
      appState.adminApartments = list;
      const apt = appState.apartments.find(a => a.number === parsed);
      addNotification(`تم منح صلاحية الأدمن لشقة ${parsed}${apt ? ` (${apt.ownerName})` : ''}`, 'all');
      saveState();
      renderApp();
      showToast(`تم جعل شقة ${parsed} أدمن بنجاح 🛡️`);
    }

    function revokeAdminFromApartment(aptNum) {
      const parsed = parseInt(aptNum, 10);
      if (!parsed || parsed < 1 || parsed > 24) return;
      if (parsed === PRIMARY_ADMIN_APT) {
        showToast('شقة 4 هي الأدمن الأساسي للتطبيق ولا يمكن إزالة صلاحيتها', 'error');
        return;
      }
      appState.adminApartments = getAdminApartmentsList().filter(n => n !== parsed);
      if (!appState.adminApartments.includes(PRIMARY_ADMIN_APT)) {
        appState.adminApartments.unshift(PRIMARY_ADMIN_APT);
      }
      if (currentUser && currentUser.aptNumber === parsed) {
        currentUser.role = 'resident';
      }
      addNotification(`تمت إزالة صلاحية الأدمن عن شقة ${parsed}`, 'all');
      saveState();
      renderApp();
      showToast(`تمت إزالة صلاحية الأدمن عن شقة ${parsed} بنجاح`, 'info');
    }

    function handleGrantAdminForm(e) {
      e.preventDefault();
      const inputEl = document.getElementById('grantAdminAptInput');
      const num = inputEl ? parseInt(inputEl.value, 10) : NaN;
      grantAdminToApartment(num);
      if (inputEl) inputEl.value = '';
    }

    /*************************************************************************
     * 3. البيانات الحقيقية لـ 24 شقة في عمارة زهرة العاصمة 319
     *************************************************************************/
    const REAL_APARTMENTS_DIRECTORY = [
      { num: 1, name: 'فرج سند', phone: '01097781396', altPhones: ['01097781396', '01014816400'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: 'هاتف إضافي: 01014816400' },
      { num: 2, name: 'أ/ شعبان شحات', phone: '01022706888', altPhones: ['01022706888'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 3, name: 'صبري عوض', phone: '01060915397', altPhones: ['01060915397', '01024050004'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: 'هاتف إضافي: 01024050004' },
      { num: 4, name: 'أ/ سامح عشاوى', phone: '01093111301', altPhones: ['01093111301', '01203402555'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: 'هاتف إضافي: 01203402555' },
      { num: 5, name: 'أ/ عاطف احمد', phone: '01154060883', altPhones: ['01154060883', '01096322350'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: 'هاتف إضافي: 01096322350' },
      { num: 6, name: 'شقة 6', phone: '', altPhones: [], type: 'مالك', residency: 'غير مقيمة', fee: 50, residents: 1, status: 'غير مسدد', notes: '' },
      { num: 7, name: 'شقة 7', phone: '', altPhones: [], type: 'مالك', residency: 'غير مقيمة', fee: 50, residents: 1, status: 'غير مسدد', notes: '' },
      { num: 8, name: 'أ/ حسن أحمد', phone: '01005108616', altPhones: ['01005108616'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 9, name: 'شقة 9', phone: '', altPhones: [], type: 'مالك', residency: 'غير مقيمة', fee: 50, residents: 1, status: 'غير مسدد', notes: '' },
      { num: 10, name: 'ياسر بيومي', phone: '01007434598', altPhones: ['01007434598'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 11, name: 'أ/ هاني عزت', phone: '01009766689', altPhones: ['01009766689'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 12, name: 'أ/ محمد يونس', phone: '01124122825', altPhones: ['01124122825'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 13, name: 'أ/ عماد المنشاوي', phone: '01271137580', altPhones: ['01271137580'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 14, name: 'أ/ احمد سمير', phone: '01000799137', altPhones: ['01000799137'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 15, name: 'أ/ سلمى رشوان', phone: '01144119077', altPhones: ['01144119077'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 16, name: 'أ/ محمد مكاوي', phone: '01066764335', altPhones: ['01066764335'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 17, name: 'أ/ تامر سلامه', phone: '01064866815', altPhones: ['01064866815'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 18, name: 'د/ اسامه ابراهيم', phone: '01008495958', altPhones: ['01008495958'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 19, name: 'شقة 19', phone: '', altPhones: [], type: 'مالك', residency: 'غير مقيمة', fee: 50, residents: 1, status: 'غير مسدد', notes: '' },
      { num: 20, name: 'أ/ احمد مصطفى', phone: '01001414323', altPhones: ['01001414323'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 21, name: 'أ/ احمد امين', phone: '01029074039', altPhones: ['01029074039'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 22, name: 'أ/ احمد حسين', phone: '01097341383', altPhones: ['01097341383'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 23, name: 'أ/ سامح فهمي', phone: '01111865609', altPhones: ['01111865609'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' },
      { num: 24, name: 'أ/ رحاب عبدالهادي', phone: '01060567507', altPhones: ['01060567507'], type: 'مالك', residency: 'مقيمة', fee: 100, residents: 4, status: 'غير مسدد', notes: '' }
    ];

    function normalizeEgyptianPhone(raw) {
      const digits = String(raw || '').replace(/\D/g, '');
      if (digits.length === 10 && digits.startsWith('1')) return '0' + digits;
      return digits;
    }

    function toWhatsAppInternationalPhone(raw) {
      const norm = normalizeEgyptianPhone(raw);
      if (!norm) return '';
      if (norm.startsWith('20') && norm.length === 12) return norm;
      if (norm.startsWith('01') && norm.length === 11) return '2' + norm;
      return norm;
    }

    function openWhatsAppWithMessage(phoneRaw, messageText) {
      const waPhone = toWhatsAppInternationalPhone(phoneRaw);
      const encodedText = encodeURIComponent(messageText || '');
      const waUrl = waPhone
        ? `https://wa.me/${waPhone}?text=${encodedText}`
        : `https://wa.me/?text=${encodedText}`;

      try {
        const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!opened) {
          copyTextToClipboard(messageText, 'تم نسخ الرسالة لفتحها في واتساب 📋');
        } else {
          showToast(waPhone ? 'تم فتح واتساب الساكن بالرسالة جاهزة 💬' : 'تم فتح واتساب لاختيار المستلم أو الجروب 💬');
        }
      } catch (e) {
        copyTextToClipboard(messageText, 'تم نسخ الرسالة لفتحها في واتساب 📋');
      }
    }

    function createInitialData() {
      const apartments = REAL_APARTMENTS_DIRECTORY.map(o => {
        const aptFee = Number(o.fee) || (o.residency === 'غير مقيمة' ? 50 : 100);
        const history = [
          {
            month: 'ديسمبر 2026',
            amount: aptFee,
            status: o.status,
            paidDate: '-',
            method: '-'
          }
        ];
        return {
          number: o.num,
          ownerName: o.name,
          phone: o.phone,
          altPhones: o.altPhones || (o.phone ? [o.phone] : []),
          residencyStatus: o.residency || 'مقيمة',
          customMonthlyFee: aptFee,
          occupancyType: o.type,
          residentsCount: o.residents,
          workplace: o.workplace || '',
          notes: o.notes,
          paymentHistory: history
        };
      });

      return {
        directoryVersion: '2026-12-02-real-live-v2',
        monthsList: [...DEFAULT_MONTHS_LIST],
        maintenanceCategories: DEFAULT_MAINTENANCE_CATEGORIES.map(c => Object.assign({}, c)),
        expenseCategories: [...DEFAULT_EXPENSE_CATEGORIES],
        customCategories: [],
        adminApartments: [PRIMARY_ADMIN_APT],
        financialAdjustments: {
          collectedOffset: 0,
          expensesOffset: 0
        },
        settings: {
          buildingName: 'زهرة العاصمة 319',
          buildingLogo: '🏢',
          monthlyFee: 100,
          residentFee: 100,
          nonResidentFee: 50,
          currentMonth: 'ديسمبر 2026',
          instapayAddress: 'zahret.alasema319@instapay',
          instapayPhone: '01009998319',
          adminPin: '1234',
          cloudSync: Object.assign({}, DEFAULT_CLOUD_CONFIG)
        },
        apartments,
        receipts: [],
        maintenance: [],
        expenses: [],
        announcements: [],
        suggestionsPolls: [],
        notifications: []
      };
    }

    /*************************************************************************
     * 4. إدارة الحالة (State Management) — تبدأ بصفحة تسجيل الدخول أولاً
     *************************************************************************/
    let appState = null;
    let currentUser = {
      role: 'resident',
      aptNumber: null,
      isAuthenticated: false
    };
    let activeTab = 'my_apt';
    let aptSearchQuery = '';
    let aptStatusFilter = 'الكل';
    let aptCurrentPage = 1;
    const APTS_PER_PAGE = 8;
    let isApplyingRemoteSync = false;
    let cloudSyncTimer = null;

    function saveLoggedResidentApt(aptNum) {
      const parsed = parseInt(aptNum, 10);
      if (!parsed || parsed < 1 || parsed > 24) return;
      try {
        localStorage.setItem(RESIDENT_APT_STORAGE_KEY, String(parsed));
      } catch (e) {}
      try {
        sessionStorage.setItem(RESIDENT_APT_STORAGE_KEY, String(parsed));
      } catch (e) {}
    }

    function readLoggedResidentApt() {
      try {
        const fromLocal = parseInt(localStorage.getItem(RESIDENT_APT_STORAGE_KEY), 10);
        if (fromLocal >= 1 && fromLocal <= 24) return fromLocal;
      } catch (e) {}
      try {
        const fromSession = parseInt(sessionStorage.getItem(RESIDENT_APT_STORAGE_KEY), 10);
        if (fromSession >= 1 && fromSession <= 24) return fromSession;
      } catch (e) {}
      return null;
    }

    function clearLoggedResidentApt() {
      try {
        localStorage.removeItem(RESIDENT_APT_STORAGE_KEY);
      } catch (e) {}
      try {
        sessionStorage.removeItem(RESIDENT_APT_STORAGE_KEY);
      } catch (e) {}
    }

    function resolveUserFromApartment(aptNum) {
      const parsed = parseInt(aptNum, 10);
      if (!parsed || parsed < 1 || parsed > 24) {
        return { role: 'resident', aptNumber: null, isAuthenticated: false };
      }
      const hasAdminRole = isApartmentAdmin(parsed);
      return {
        role: hasAdminRole ? 'admin' : 'resident',
        aptNumber: parsed,
        isAuthenticated: true
      };
    }

    function logoutResidentSession() {
      clearLoggedResidentApt();
      currentUser = { role: 'resident', aptNumber: null, isAuthenticated: false };
      activeTab = 'my_apt';
      closeModal();
      renderApp();
      showToast('تم تسجيل الخروج والعودة لصفحة تسجيل الدخول 👋', 'info');
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const defaults = createInitialData();
          parsed.settings = Object.assign({}, defaults.settings, parsed.settings || {});
          if (!parsed.settings.buildingLogo) parsed.settings.buildingLogo = '🏢';
          const savedCloud = (parsed.settings && parsed.settings.cloudSync) || {};
          parsed.settings.cloudSync = Object.assign({}, DEFAULT_CLOUD_CONFIG, savedCloud);
          if (!parsed.settings.cloudSync.restUrl) {
            parsed.settings.cloudSync.enabled = DEFAULT_CLOUD_CONFIG.enabled;
            parsed.settings.cloudSync.restUrl = DEFAULT_CLOUD_CONFIG.restUrl;
            parsed.settings.cloudSync.restApiKey = DEFAULT_CLOUD_CONFIG.restApiKey;
          }
          if (!parsed.settings.adminPin) parsed.settings.adminPin = '1234';
          if (Number(parsed.settings.monthlyFee) === 500) parsed.settings.monthlyFee = 100;
          if (!parsed.settings.residentFee) parsed.settings.residentFee = Number(parsed.settings.monthlyFee) || 100;
          if (!parsed.settings.nonResidentFee) parsed.settings.nonResidentFee = 50;
          if (!Array.isArray(parsed.monthsList) || !parsed.monthsList.length) parsed.monthsList = [...DEFAULT_MONTHS_LIST];
          if (!Array.isArray(parsed.maintenanceCategories) || !parsed.maintenanceCategories.length) parsed.maintenanceCategories = DEFAULT_MAINTENANCE_CATEGORIES.map(c => Object.assign({}, c));
          if (!Array.isArray(parsed.expenseCategories) || !parsed.expenseCategories.length) parsed.expenseCategories = [...DEFAULT_EXPENSE_CATEGORIES];
          if (!Array.isArray(parsed.customCategories)) parsed.customCategories = [];
          if (!Array.isArray(parsed.adminApartments) || !parsed.adminApartments.length) {
            parsed.adminApartments = [PRIMARY_ADMIN_APT];
          } else if (!parsed.adminApartments.includes(PRIMARY_ADMIN_APT)) {
            parsed.adminApartments.unshift(PRIMARY_ADMIN_APT);
          }
          if (!Array.isArray(parsed.suggestionsPolls)) parsed.suggestionsPolls = [];
          if (!parsed.financialAdjustments) parsed.financialAdjustments = { collectedOffset: 0, expensesOffset: 0 };
          if (parsed.directoryVersion !== '2026-12-02-real-live-v2' && Array.isArray(parsed.apartments)) {
            const cleanFresh = createInitialData();
            cleanFresh.settings.cloudSync = parsed.settings.cloudSync;
            cleanFresh.settings.instapayAddress = (parsed.settings && parsed.settings.instapayAddress) || cleanFresh.settings.instapayAddress;
            cleanFresh.settings.adminPin = (parsed.settings && parsed.settings.adminPin) || '1234';
            saveState(cleanFresh, { skipBroadcast: true, skipCloud: false });
            return cleanFresh;
          }
          return parsed;
        }
      } catch (e) {
        console.error('Error loading state:', e);
      }
      const initial = createInitialData();
      saveState(initial, { skipBroadcast: true, skipCloud: false });
      return initial;
    }

    function broadcastStateChange(stateObj) {
      if (isApplyingRemoteSync) return;
      try {
        if (syncChannel) {
          syncChannel.postMessage({
            type: 'STATE_UPDATED',
            timestamp: Date.now(),
            payload: stateObj
          });
        }
      } catch (e) {}
    }

    function scheduleCloudPush(stateObj) {
      if (isApplyingRemoteSync) return;
      const cfg = stateObj && stateObj.settings && stateObj.settings.cloudSync;
      if (!cfg || !cfg.enabled) return;

      clearTimeout(cloudSyncTimer);
      cloudSyncTimer = setTimeout(() => {
        pushStateToCloud(stateObj, false);
      }, 450);
    }

    async function pushStateToCloud(stateObj = appState, notifyUser = false) {
      const cfg = stateObj && stateObj.settings && stateObj.settings.cloudSync;
      if (!cfg || !cfg.enabled) return;

      try {
        if (cfg.provider === 'supabase' && cfg.supabaseUrl && cfg.supabaseKey) {
          const table = (cfg.supabaseTable || 'building_319_state').trim();
          const id = (cfg.recordId || 'main_state').trim();
          const endpoint = `${cfg.supabaseUrl.replace(/\/+$/, '')}/rest/v1/${encodeURIComponent(table)}?id=eq.${encodeURIComponent(id)}`;
          const headers = {
            'apikey': cfg.supabaseKey.trim(),
            'Authorization': `Bearer ${cfg.supabaseKey.trim()}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          };

          let res = await fetch(endpoint, {
            method: 'PATCH',
            headers,
            body: JSON.stringify({ state_json: stateObj, updated_at: new Date().toISOString() })
          });

          if (!res.ok) {
            const insertUrl = `${cfg.supabaseUrl.replace(/\/+$/, '')}/rest/v1/${encodeURIComponent(table)}`;
            res = await fetch(insertUrl, {
              method: 'POST',
              headers: Object.assign({}, headers, { 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
              body: JSON.stringify({ id, state_json: stateObj, updated_at: new Date().toISOString() })
            });
          }

          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          if (notifyUser) showToast('تم رفع البيانات ومزامنتها مع السحابة بنجاح ☁️');
        } else if (cfg.restUrl) {
          const headers = { 'Content-Type': 'application/json' };
          if (cfg.restApiKey && cfg.restApiKey.trim()) {
            const key = cfg.restApiKey.trim();
            headers['X-Master-Key'] = key;
            headers['X-Access-Key'] = key;
          }
          const res = await fetch(cfg.restUrl.trim(), {
            method: 'PUT',
            headers,
            body: JSON.stringify(stateObj)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          if (notifyUser) showToast('تمت مزامنة البيانات مع السحابة بنجاح ☁️');
        }
      } catch (err) {
        console.error('Cloud push failed:', err);
        if (notifyUser) showToast(`تعذرت المزامنة السحابية: ${err.message}`, 'error');
      }
    }

    async function pullStateFromCloud(notifyUser = false) {
      const cfg = appState && appState.settings && appState.settings.cloudSync;
      if (!cfg || !cfg.enabled) return;

      try {
        let remoteState = null;
        if (cfg.provider === 'supabase' && cfg.supabaseUrl && cfg.supabaseKey) {
          const table = (cfg.supabaseTable || 'building_319_state').trim();
          const id = (cfg.recordId || 'main_state').trim();
          const endpoint = `${cfg.supabaseUrl.replace(/\/+$/, '')}/rest/v1/${encodeURIComponent(table)}?id=eq.${encodeURIComponent(id)}&select=state_json`;
          const res = await fetch(endpoint, {
            headers: {
              'apikey': cfg.supabaseKey.trim(),
              'Authorization': `Bearer ${cfg.supabaseKey.trim()}`
            }
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const rows = await res.json();
          if (Array.isArray(rows) && rows[0] && rows[0].state_json) {
            remoteState = rows[0].state_json;
          }
        } else if (cfg.restUrl) {
          const headers = {};
          if (cfg.restApiKey && cfg.restApiKey.trim()) {
            const key = cfg.restApiKey.trim();
            headers['X-Master-Key'] = key;
            headers['X-Access-Key'] = key;
          }
          const res = await fetch(cfg.restUrl.trim(), { headers, cache: 'no-store' });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          remoteState = data && data.record && data.record.apartments ? data.record : data;
        }

        if (remoteState && Array.isArray(remoteState.apartments)) {
          isApplyingRemoteSync = true;
          remoteState.settings = Object.assign({}, remoteState.settings || {}, { cloudSync: cfg });
          if (!Array.isArray(remoteState.adminApartments) || !remoteState.adminApartments.includes(PRIMARY_ADMIN_APT)) {
            remoteState.adminApartments = [PRIMARY_ADMIN_APT, ...(remoteState.adminApartments || [])];
          }
          if (remoteState.directoryVersion !== '2026-12-02-real-live-v2') {
            const cleanFresh = createInitialData();
            cleanFresh.settings.cloudSync = cfg;
            cleanFresh.settings.instapayAddress = (remoteState.settings && remoteState.settings.instapayAddress) || cleanFresh.settings.instapayAddress;
            cleanFresh.settings.adminPin = (remoteState.settings && remoteState.settings.adminPin) || '1234';
            appState = cleanFresh;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
            isApplyingRemoteSync = false;
            renderApp();
            pushStateToCloud(appState, false);
            return;
          }
          appState = remoteState;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
          isApplyingRemoteSync = false;
          if (currentUser && currentUser.isAuthenticated && currentUser.aptNumber) {
            currentUser = resolveUserFromApartment(currentUser.aptNumber);
          }
          renderApp();
          if (notifyUser) showToast('تم تحديث البيانات من السحابة بنجاح ☁️');
        } else if (notifyUser) {
          showToast('تم الاتصال بالسحابة بنجاح (سيتم رفع البيانات عند أول حفظ) ☁️', 'info');
        }
      } catch (err) {
        isApplyingRemoteSync = false;
        console.error('Cloud pull failed:', err);
        if (notifyUser) showToast(`تعذر جلب البيانات من السحابة: ${err.message}`, 'error');
      }
    }

    function saveState(stateObj = appState, options = {}) {
      if (!stateObj) return;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
      } catch (e) {}
      if (!options.skipBroadcast) {
        broadcastStateChange(stateObj);
      }
      if (!options.skipCloud && stateObj.settings && stateObj.settings.cloudSync && stateObj.settings.cloudSync.enabled) {
        scheduleCloudPush(stateObj);
      }
    }

    function resetDemoData() {
      appState = createInitialData();
      saveState(appState);
      clearLoggedResidentApt();
      currentUser = { role: 'resident', aptNumber: null, isAuthenticated: false };
      activeTab = 'my_apt';
      closeModal();
      renderApp();
      showToast('تمت إعادة ضبط البيانات وتعيين شقة 4 كأدمن أساسي ✅', 'success');
    }

    function setupRealtimeSyncListeners() {
      if (syncChannel) {
        syncChannel.onmessage = (event) => {
          const msg = event && event.data;
          if (!msg || msg.type !== 'STATE_UPDATED' || !msg.payload) return;
          isApplyingRemoteSync = true;
          appState = msg.payload;
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
          } catch (e) {}
          isApplyingRemoteSync = false;
          if (currentUser && currentUser.isAuthenticated && currentUser.aptNumber) {
            currentUser = resolveUserFromApartment(currentUser.aptNumber);
          }
          renderApp();
          showToast('تم تحديث البيانات فورياً من تبويب آخر 🔄', 'info');
        };
      }

      window.addEventListener('storage', (event) => {
        if (event.key === RESIDENT_APT_STORAGE_KEY) {
          const savedApt = readLoggedResidentApt();
          if (savedApt) {
            currentUser = resolveUserFromApartment(savedApt);
          } else {
            currentUser = { role: 'resident', aptNumber: null, isAuthenticated: false };
          }
          renderApp();
          return;
        }
        if (event.key !== STORAGE_KEY || !event.newValue) return;
        try {
          const parsed = JSON.parse(event.newValue);
          if (parsed && Array.isArray(parsed.apartments)) {
            isApplyingRemoteSync = true;
            appState = parsed;
            isApplyingRemoteSync = false;
            if (currentUser && currentUser.isAuthenticated && currentUser.aptNumber) {
              currentUser = resolveUserFromApartment(currentUser.aptNumber);
            }
            renderApp();
            showToast('تمت مزامنة البيانات تلقائياً 🔄', 'info');
          }
        } catch (e) {
          isApplyingRemoteSync = false;
        }
      });

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && appState && appState.settings && appState.settings.cloudSync && appState.settings.cloudSync.enabled) {
          pullStateFromCloud(false);
        }
      });
    }

    function showErrorFallback(errMessage) {
      const msgStr = String(errMessage || '');
      // تجاهل أخطاء تحديث Service Worker العابرة حتى لا تزعج المستخدم في بعض المتصفحات
      if (msgStr.toLowerCase().includes('serviceworker')) {
        console.warn('Suppressed transient ServiceWorker notice:', msgStr);
        return;
      }
      const overlay = document.getElementById('errorFallbackOverlay');
      const details = document.getElementById('errorDetailsBox');
      if (details) details.textContent = errMessage || 'خطأ غير محدد';
      if (overlay) overlay.classList.remove('hidden');
    }

    function recoverOpenLoginDirect() {
      const overlay = document.getElementById('errorFallbackOverlay');
      if (overlay) overlay.classList.add('hidden');
      try {
        if (!appState || !Array.isArray(appState.apartments)) {
          appState = createInitialData();
        }
      } catch (e) {
        appState = createInitialData();
      }
      clearLoggedResidentApt();
      currentUser = { role: 'resident', aptNumber: null, isAuthenticated: false };
      activeTab = 'my_apt';
      closeModal();
      renderApp();
      showToast('تم فتح صفحة تسجيل الدخول 🔑');
    }

    function recoverRestartApp() {
      const overlay = document.getElementById('errorFallbackOverlay');
      if (overlay) overlay.classList.add('hidden');
      try {
        appState = loadState();
        const savedApt = readLoggedResidentApt();
        if (savedApt) {
          currentUser = resolveUserFromApartment(savedApt);
          activeTab = currentUser.role === 'admin' ? 'dashboard' : 'my_apt';
        } else {
          currentUser = { role: 'resident', aptNumber: null, isAuthenticated: false };
          activeTab = 'my_apt';
        }
        closeModal();
        renderApp();
        showToast('تمت إعادة تشغيل التطبيق بنجاح 🔄');
      } catch (e) {
        showErrorFallback(e && e.message ? e.message : String(e));
      }
    }

    window.addEventListener('error', (event) => {
      const msg = event && (event.message || (event.error && event.error.message)) || 'خطأ في السكربت';
      showErrorFallback(msg);
    });

    window.addEventListener('unhandledrejection', (event) => {
      const reason = event && event.reason ? (event.reason.message || String(event.reason)) : 'وعد غير معالج';
      showErrorFallback(reason);
    });

    function getPortalUrl() {
      try {
        const proto = window.location && window.location.protocol ? window.location.protocol : '';
        if (proto === 'http:' || proto === 'https:') {
          const url = new URL(window.location.href);
          url.search = '';
          url.hash = '';
          return url.toString();
        }
      } catch (err) {}
      return window.location && window.location.href ? window.location.href.split('#')[0].split('?')[0] : '';
    }

    /*************************************************************************
     * 5. أدوات مساعدة (Toast, Clipboard, Image Compression, Excel Export)
     *************************************************************************/
    function showToast(message, type = 'success') {
      const container = document.getElementById('toastContainer');
      const el = document.createElement('div');
      const colors = type === 'success'
        ? 'bg-emerald-800 text-white border-emerald-600'
        : type === 'error'
        ? 'bg-rose-800 text-white border-rose-600'
        : 'bg-slate-800 text-white border-slate-600';

      el.className = `${colors} border px-4 py-3.5 rounded-2xl shadow-xl font-bold text-base flex items-center justify-between gap-3 transition-all duration-300 pointer-events-auto`;
      el.innerHTML = `<span>${message}</span>`;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-10px)';
        setTimeout(() => el.remove(), 300);
      }, 3200);
    }

    function copyTextToClipboard(text, successMsg = 'تم النسخ إلى الحافظة بنجاح 📋') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(successMsg, 'success');
      } catch (err) {
        showToast('تعذر النسخ التلقائي، يرجى النسخ يدوياً', 'error');
      }
      document.body.removeChild(textarea);
    }

    function compressImageFile(file, callback) {
      if (!file) return callback('');
      const reader = new FileReader();
      reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
          const canvas = document.createElement('canvas');
          const MAX_W = 700;
          let w = img.width;
          let h = img.height;
          if (w > MAX_W) {
            h = Math.round((h * MAX_W) / w);
            w = MAX_W;
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          callback(canvas.toDataURL('image/jpeg', 0.72));
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    function addNotification(text, targetRole = 'all') {
      appState.notifications.unshift({
        id: 'NTF-' + Date.now(),
        text,
        time: 'الآن',
        read: false,
        targetRole
      });
      saveState();
      updateNotifBadge();
    }

    function getStatusBadge(status) {
      if (status === 'مسدد') {
        return `<span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">✅ مسدد</span>`;
      }
      if (status === 'متأخر') {
        return `<span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold bg-rose-100 text-rose-800 border border-rose-200">⚠️ متأخر</span>`;
      }
      return `<span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold bg-amber-100 text-amber-800 border border-amber-200">⏳ غير مسدد</span>`;
    }

    function getAptCurrentMonthRecord(apt) {
      const cm = appState.settings.currentMonth;
      const defaultFee = getAptMonthlyFee(apt);
      let rec = apt.paymentHistory.find(p => p.month === cm);
      if (!rec) {
        rec = {
          month: cm,
          amount: defaultFee,
          status: 'غير مسدد',
          paidDate: '-',
          method: '-'
        };
        apt.paymentHistory.unshift(rec);
      } else if (rec.status !== 'مسدد' && Number(rec.amount) !== defaultFee) {
        rec.amount = defaultFee;
      }
      return rec;
    }

    function getAptResidencyType(apt) {
      if (!apt) return 'مقيمة';
      if (apt.residencyStatus === 'غير مقيمة' || apt.residencyStatus === 'مقيمة') {
        return apt.residencyStatus;
      }
      return String(apt.ownerName || '').includes('غير مسجل') ? 'غير مقيمة' : 'مقيمة';
    }

    function getAptMonthlyFee(apt) {
      if (!apt) return 100;
      if (typeof apt.customMonthlyFee === 'number' && !Number.isNaN(apt.customMonthlyFee) && apt.customMonthlyFee > 0) {
        return apt.customMonthlyFee;
      }
      const resType = getAptResidencyType(apt);
      const residentFee = Number(appState && appState.settings && appState.settings.residentFee) || 100;
      const nonResidentFee = Number(appState && appState.settings && appState.settings.nonResidentFee) || 50;
      return resType === 'غير مقيمة' ? nonResidentFee : residentFee;
    }

    function syncAptFeeAcrossHistory(apt, newFee) {
      const safeFee = Math.max(0, Number(newFee) || 0);
      apt.customMonthlyFee = safeFee;
      if (!Array.isArray(apt.paymentHistory)) apt.paymentHistory = [];
      apt.paymentHistory.forEach(h => {
        if (h.status !== 'مسدد') {
          h.amount = safeFee;
        }
      });
    }

    function calculateFinancialSummary() {
      let collectedCurrentMonth = 0;
      let overdueTotal = 0;
      let paidCount = 0;
      let unpaidCount = 0;

      appState.apartments.forEach(apt => {
        const rec = getAptCurrentMonthRecord(apt);
        if (rec.status === 'مسدد') {
          collectedCurrentMonth += Number(rec.amount || 0);
          paidCount++;
        } else {
          unpaidCount++;
        }
        apt.paymentHistory.forEach(h => {
          if (h.status !== 'مسدد') {
            overdueTotal += Number(h.amount || 0);
          }
        });
      });

      const totalCollectedAll = appState.apartments.reduce((sum, apt) => {
        return sum + apt.paymentHistory
          .filter(h => h.status === 'مسدد')
          .reduce((s, h) => s + Number(h.amount || 0), 0);
      }, 0) + Number((appState.financialAdjustments && appState.financialAdjustments.collectedOffset) || 0);

      const totalExpenses = appState.expenses.reduce((sum, ex) => sum + Number(ex.amount || 0), 0)
        + Number((appState.financialAdjustments && appState.financialAdjustments.expensesOffset) || 0);
      const currentBalance = totalCollectedAll - totalExpenses;

      return {
        collectedCurrentMonth,
        overdueTotal,
        paidCount,
        unpaidCount,
        totalCollectedAll,
        totalExpenses,
        currentBalance
      };
    }

    function openQuickNumbersEditModal() {
      const stats = calculateFinancialSummary();
      const activeMonth = appState.settings.currentMonth;

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">⚡ تعديل سريع للأرقام المالية ومزامنتها</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <form onsubmit="saveQuickNumbersEdit(event)" class="p-5 overflow-y-auto space-y-4">
          <p class="text-sm text-slate-600 bg-emerald-50 border border-emerald-200 p-3 rounded-2xl font-bold text-emerald-950">
            أي رقم تعدّله هنا يتم حساب الرصيد وتحديثه ومزامنته فوراً في الرئيسية، التحصيل، المصاريف، تقرير Excel، والسحابة.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block font-bold text-slate-800 mb-1">إجمالي التحصيل الكلي (ج.م)</label>
              <input type="number" id="quickTotalCollected" min="0" step="any" required value="${stats.totalCollectedAll}"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-lg text-emerald-700" />
            </div>

            <div>
              <label class="block font-bold text-slate-800 mb-1">إجمالي المصاريف (ج.م)</label>
              <input type="number" id="quickTotalExpenses" min="0" step="any" required value="${stats.totalExpenses}"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-lg text-rose-700" />
            </div>

            <div>
              <label class="block font-bold text-slate-800 mb-1">محصّل الشهر الحالي (${activeMonth})</label>
              <input type="number" id="quickCurrentMonthCollected" min="0" step="any" required value="${stats.collectedCurrentMonth}"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-base" />
            </div>

            <div>
              <label class="block font-bold text-slate-800 mb-1">إجمالي المتأخرات المستحقة (ج.م)</label>
              <input type="number" id="quickOverdueTotal" min="0" step="any" required value="${stats.overdueTotal}"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-base text-amber-800" />
            </div>
          </div>

          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
            <div>• الرصيد الحالي بالصندوق سيُحسب تلقائياً كـ: <strong>(إجمالي التحصيل − إجمالي المصاريف)</strong>.</div>
            <div>• عند تغيير <strong>محصّل الشهر الحالي</strong> أو <strong>المتأخرات</strong> يتم ضبط سجلات الشقق تلقائياً لتتطابق مع الرقم الجديد في كل الصفحات.</div>
          </div>

          <div class="flex items-center justify-between gap-2 pt-1">
            <button type="button" onclick="resetFinancialAdjustments()" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm">
              إلغاء الفروق اليدوية
            </button>
            <button type="submit" class="px-6 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-base shadow-sm">
              حفظ ومزامنة الأرقام الآن ☁️
            </button>
          </div>
        </form>
      `, 'max-w-xl');
    }

    function saveQuickNumbersEdit(e) {
      e.preventDefault();
      const desiredCollected = Math.max(0, parseFloat(document.getElementById('quickTotalCollected').value) || 0);
      const desiredExpenses = Math.max(0, parseFloat(document.getElementById('quickTotalExpenses').value) || 0);
      const desiredCurrentMonthCollected = Math.max(0, parseFloat(document.getElementById('quickCurrentMonthCollected').value) || 0);
      const desiredOverdue = Math.max(0, parseFloat(document.getElementById('quickOverdueTotal').value) || 0);

      const baseCollectedFromApts = appState.apartments.reduce((sum, apt) => {
        return sum + apt.paymentHistory
          .filter(h => h.status === 'مسدد')
          .reduce((s, h) => s + Number(h.amount || 0), 0);
      }, 0);

      const baseExpensesFromList = appState.expenses.reduce((sum, ex) => sum + Number(ex.amount || 0), 0);

      appState.financialAdjustments = {
        collectedOffset: desiredCollected - baseCollectedFromApts,
        expensesOffset: desiredExpenses - baseExpensesFromList
      };

      const fee = Number(appState.settings.monthlyFee) || 100;
      const targetPaidCount = Math.min(appState.apartments.length, Math.max(0, Math.round(desiredCurrentMonthCollected / fee)));
      const paidPerApt = targetPaidCount > 0 ? (desiredCurrentMonthCollected / targetPaidCount) : fee;

      appState.apartments.forEach((apt, idx) => {
        const rec = getAptCurrentMonthRecord(apt);
        if (idx < targetPaidCount) {
          rec.status = 'مسدد';
          rec.amount = Number(paidPerApt.toFixed(2));
          if (!rec.paidDate || rec.paidDate === '-') rec.paidDate = new Date().toISOString().split('T')[0];
          if (!rec.method || rec.method === '-') rec.method = 'تسوية سريعة';
        } else {
          rec.status = 'غير مسدد';
          rec.amount = getAptMonthlyFee(apt);
          rec.paidDate = '-';
          rec.method = '-';
        }
      });

      const currentUnpaidEntries = [];
      appState.apartments.forEach(apt => {
        apt.paymentHistory.forEach(h => {
          if (h.status !== 'مسدد') currentUnpaidEntries.push(h);
        });
      });

      if (currentUnpaidEntries.length > 0) {
        if (desiredOverdue === 0) {
          currentUnpaidEntries.forEach(h => {
            h.status = 'مسدد';
            h.paidDate = new Date().toISOString().split('T')[0];
            h.method = 'تسوية سريعة';
          });
        } else {
          const perEntry = Number((desiredOverdue / currentUnpaidEntries.length).toFixed(2));
          currentUnpaidEntries.forEach(h => {
            h.amount = perEntry;
          });
        }
      }

      saveState();
      closeModal();
      renderApp();
      showToast('تم تحديث الأرقام ومزامنتها في كل التطبيق بنجاح ✅');
    }

    function resetFinancialAdjustments() {
      appState.financialAdjustments = { collectedOffset: 0, expensesOffset: 0 };
      saveState();
      closeModal();
      renderApp();
      showToast('تمت إعادة ضبط الفروق المالية اليدوية ✅', 'info');
    }

    /*************************************************************************
     * 6. إدارة النوافذ المنبثقة (Modals)
     *************************************************************************/
    function openModal(htmlContent, maxWidthClass = 'max-w-2xl') {
      const root = document.getElementById('modalRoot');
      const box = document.getElementById('modalBox');
      box.className = `bg-white rounded-3xl shadow-2xl border border-slate-200 w-full ${maxWidthClass} max-h-[90vh] flex flex-col overflow-hidden my-auto`;
      box.innerHTML = htmlContent;
      root.classList.remove('hidden');
    }

    function closeModal() {
      document.getElementById('modalRoot').classList.add('hidden');
      document.getElementById('modalBox').innerHTML = '';
    }

    document.getElementById('modalRoot').addEventListener('click', (e) => {
      if (e.target.id === 'modalRoot') closeModal();
    });

    /*************************************************************************
     * 7. شاشة الحسابات وتسجيل الدخول برقم الشقة (تبدأ كصفحة أولى للسكان)
     *************************************************************************/
    function openRoleSwitcherModal() {
      const portalLink = getPortalUrl();
      const isAuth = Boolean(currentUser && currentUser.isAuthenticated && currentUser.aptNumber);
      const activeAptNum = isAuth ? currentUser.aptNumber : '';
      const activeApt = isAuth ? appState.apartments.find(a => a.number === activeAptNum) : null;
      const isCurrentAdmin = isAuth && currentUser.role === 'admin';
      const adminList = getAdminApartmentsList();

      const shareInviteText = `أهلاً بكم سكان عمارة زهرة العاصمة 319 🏢\nيمكنكم متابعة اشتراكات شقتكم، الدفع عبر InstaPay ورفع الإيصال، وتقديم طلبات الصيانة ومتابعة الإعلانات عبر الرابط التالي:\n${portalLink}\n\nالدخول برقم الشقة (1 إلى 24) وكلمة المرور (أو إنشاء كلمة مرور جديدة في أول دخول).`;

      const html = `
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">👤 الحسابات وتسجيل الدخول — زهرة العاصمة 319</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 hover:bg-slate-300 font-bold text-lg">✕</button>
        </div>
        <div class="p-5 overflow-y-auto space-y-5">
          ${isAuth ? `
            <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h3 class="text-lg font-extrabold text-emerald-950">
                    الحساب الحالي: شقة ${activeAptNum}${activeApt ? ` (${activeApt.ownerName})` : ''}
                  </h3>
                  <p class="text-sm text-emerald-800">
                    ${isCurrentAdmin
                      ? (activeAptNum === PRIMARY_ADMIN_APT ? '🛡️ الأدمن الأساسي للتطبيق (شقة 4) — صلاحيات كاملة.' : `🛡️ يمتلك صلاحية الأدمن حالياً (الأدمن الأساسي: شقة ${PRIMARY_ADMIN_APT}).`)
                      : `🏠 حساب ساكن عادي — الأدمن الأساسي للتطبيق هو شقة ${PRIMARY_ADMIN_APT}.`}
                  </p>
                </div>
                <button type="button" onclick="logoutResidentSession()" class="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs">
                  تسجيل خروج
                </button>
              </div>

              <div class="p-3 rounded-xl bg-white border border-emerald-200/80 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
                <span><strong>الأدمن الأساسي:</strong> شقة 4</span>
                <span><strong>الشقق ذات صلاحية الأدمن:</strong> ${adminList.map(n => `شقة ${n}`).join(' • ')}</span>
              </div>

              ${portalLink ? `
                <div class="flex flex-col sm:flex-row gap-2 pt-1">
                  <button type="button" onclick="copyTextToClipboard(${JSON.stringify(shareInviteText)}, 'تم نسخ رابط ودعوة العمارة 📋')"
                    class="flex-1 py-2.5 px-3 rounded-xl bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold text-sm">
                    📋 نسخ رابط التطبيق
                  </button>
                  <button type="button" onclick="openWhatsAppWithMessage('', ${JSON.stringify(shareInviteText)})"
                    class="flex-1 py-2.5 px-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm">
                    💬 مشاركة على واتساب
                  </button>
                </div>
              ` : ''}
            </div>
          ` : ''}

          <div class="p-4 rounded-2xl border-2 border-primary-600 bg-white space-y-4">
            <div>
              <h3 class="text-lg font-extrabold text-slate-900">🔑 تسجيل الدخول برقم الشقة (1 إلى 24)</h3>
              <p class="text-base text-slate-600 mt-1">
                أدخل رقم شقتك وكلمة المرور للدخول مباشرة إلى حسابك.
              </p>
            </div>

            <div id="residentAuthStatusBanner" class="p-3 rounded-2xl bg-slate-100 border border-slate-200 text-sm font-bold text-slate-700">
              أدخل رقم الشقة (1 إلى 24) للتحقق من حالة كلمة المرور.
            </div>

            <form onsubmit="handleResidentLogin(event)" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-bold text-slate-800 mb-1.5">رقم الشقة (1 إلى 24)</label>
                <input type="number" id="loginAptNum" min="1" max="24" required value="${activeAptNum}" placeholder="أدخل رقم الشقة..."
                  oninput="syncResidentAuthFormState()"
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-600 focus:outline-none text-base font-bold" />
              </div>
              <div>
                <label id="loginAptPassLabel" class="block font-bold text-slate-800 mb-1.5">كلمة المرور (الباسوورد)</label>
                <input type="password" id="loginAptPass" required minlength="4" placeholder="أدخل كلمة المرور..."
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-600 focus:outline-none text-base font-bold" />
              </div>
              <div id="residentConfirmPassWrap" class="hidden sm:col-span-2">
                <label class="block font-bold text-slate-800 mb-1.5">تأكيد كلمة المرور الجديدة (لأول دخول)</label>
                <input type="password" id="loginAptPassConfirm" minlength="4" placeholder="أعد كتابة كلمة المرور..."
                  class="w-full px-4 py-3 rounded-xl border border-primary-300 bg-emerald-50/40 focus:border-primary-600 focus:outline-none text-base font-bold" />
              </div>
              <div class="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-1">
                <button type="button" onclick="openForgotPasswordModal()" class="text-sm font-extrabold text-indigo-700 hover:underline">
                  🔑 نسيت كلمة المرور؟ (إعادة تعيين وتأكيد عبر واتساب)
                </button>
                <button type="submit" id="residentAuthSubmitBtn" class="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base">
                  تسجيل الدخول
                </button>
              </div>
            </form>
          </div>
        </div>
      `;
      openModal(html);
      setTimeout(() => syncResidentAuthFormState(), 0);
    }

    function syncResidentAuthFormState() {
      const numEl = document.getElementById('loginAptNum');
      const bannerEl = document.getElementById('residentAuthStatusBanner');
      const labelEl = document.getElementById('loginAptPassLabel');
      const passEl = document.getElementById('loginAptPass');
      const confirmWrap = document.getElementById('residentConfirmPassWrap');
      const confirmEl = document.getElementById('loginAptPassConfirm');
      const btnEl = document.getElementById('residentAuthSubmitBtn');
      if (!numEl || !bannerEl || !labelEl || !passEl || !confirmWrap || !confirmEl || !btnEl) return;

      const rawVal = String(numEl.value || '').trim();
      if (!rawVal) {
        bannerEl.className = 'p-3 rounded-2xl bg-slate-100 border border-slate-200 text-sm font-bold text-slate-700';
        bannerEl.textContent = 'أدخل رقم الشقة (1 إلى 24) للتحقق من حالة كلمة المرور.';
        confirmWrap.classList.add('hidden');
        confirmEl.required = false;
        btnEl.textContent = 'تسجيل الدخول';
        return;
      }

      const num = parseInt(rawVal, 10);
      const apt = appState && Array.isArray(appState.apartments)
        ? appState.apartments.find(a => a.number === num)
        : null;

      if (!apt) {
        bannerEl.className = 'p-3 rounded-2xl bg-rose-50 border border-rose-200 text-sm font-bold text-rose-800';
        bannerEl.textContent = 'يرجى إدخال رقم شقة صحيح من 1 إلى 24.';
        confirmWrap.classList.add('hidden');
        confirmEl.required = false;
        return;
      }

      const hasPassword = Boolean(apt.password && String(apt.password).trim().length > 0);
      if (!hasPassword) {
        bannerEl.className = 'p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-sm font-bold text-emerald-900';
        bannerEl.textContent = `🆕 أول تسجيل دخول لشقة ${apt.number} (${apt.ownerName}) — يرجى إنشاء كلمة مرور جديدة (4 أحرف/أرقام على الأقل).`;
        labelEl.textContent = 'إنشاء كلمة مرور جديدة';
        passEl.placeholder = 'اكتب كلمة مرور جديدة...';
        confirmWrap.classList.remove('hidden');
        confirmEl.required = true;
        btnEl.textContent = 'إنشاء الباسوورد والدخول';
      } else {
        bannerEl.className = 'p-3 rounded-2xl bg-indigo-50 border border-indigo-200 text-sm font-bold text-indigo-900';
        bannerEl.textContent = `🔐 شقة ${apt.number} (${apt.ownerName}) — أدخل كلمة المرور للدخول.`;
        labelEl.textContent = 'كلمة المرور (الباسوورد)';
        passEl.placeholder = 'أدخل كلمة مرور الشقة...';
        confirmWrap.classList.add('hidden');
        confirmEl.required = false;
        confirmEl.value = '';
        btnEl.textContent = 'تسجيل الدخول';
      }
    }

    function openForgotPasswordModal() {
      const prefillNumEl = document.getElementById('loginAptNum');
      const prefillNum = prefillNumEl && prefillNumEl.value ? parseInt(prefillNumEl.value, 10) : '';

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">🔑 نسيت كلمة المرور — إعادة تعيين وتأكيد واتساب</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 hover:bg-slate-300 font-bold text-lg">✕</button>
        </div>
        <form onsubmit="handleForgotPasswordReset(event)" class="p-5 overflow-y-auto space-y-4">
          <p class="text-sm text-indigo-950 bg-indigo-50 border border-indigo-200 p-3.5 rounded-2xl font-bold">
            أدخل رقم الشقة وأحد أرقام التليفون المسجلة للشقة للتحقق، ثم أدخل كلمة المرور الجديدة ليتم حفظها وإرسال تأكيدها عبر واتساب.
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block font-bold text-slate-800 mb-1">رقم الشقة (1 إلى 24)</label>
              <input type="number" id="forgotAptNum" min="1" max="24" required value="${prefillNum}" placeholder="رقم الشقة..."
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-slate-800 mb-1">رقم التليفون المسجل للشقة</label>
              <input type="tel" id="forgotAptPhone" required placeholder="مثال: 01097781396"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-slate-800 mb-1">كلمة المرور الجديدة</label>
              <input type="password" id="forgotNewPass" required minlength="4" placeholder="4 أحرف/أرقام على الأقل..."
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-slate-800 mb-1">تأكيد كلمة المرور الجديدة</label>
              <input type="password" id="forgotConfirmPass" required minlength="4" placeholder="أعد كتابة كلمة المرور..."
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
          </div>
          <label class="flex items-center gap-2.5 p-3 rounded-xl bg-green-50 border border-green-200 cursor-pointer">
            <input type="checkbox" id="forgotSendWaConfirm" checked class="w-5 h-5 accent-green-600" />
            <span class="font-bold text-green-950 text-sm">💬 إرسال رسالة تأكيد كلمة المرور الجديدة على واتساب بعد الحفظ</span>
          </label>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button type="button" onclick="closeModal(); renderApp();" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm">
              ← رجوع لتسجيل الدخول
            </button>
            <button type="submit" class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base">
              حفظ وتأكيد كلمة المرور ☁️
            </button>
          </div>
        </form>
      `, 'max-w-lg');
    }

    function handleForgotPasswordReset(e) {
      e.preventDefault();
      const num = parseInt(document.getElementById('forgotAptNum').value, 10);
      const inputPhone = normalizeEgyptianPhone(document.getElementById('forgotAptPhone').value);
      const newPass = document.getElementById('forgotNewPass').value.trim();
      const confirmPass = document.getElementById('forgotConfirmPass').value.trim();
      const sendWaConfirm = document.getElementById('forgotSendWaConfirm') && document.getElementById('forgotSendWaConfirm').checked;

      const apt = appState.apartments.find(a => a.number === num);
      if (!apt) {
        showToast('رقم الشقة غير صحيح (اختر من 1 إلى 24)', 'error');
        return;
      }

      const registeredPhones = [apt.phone, ...(apt.altPhones || [])]
        .map(normalizeEgyptianPhone)
        .filter(Boolean);

      if (!registeredPhones.length || !registeredPhones.includes(inputPhone)) {
        showToast('رقم التليفون غير مطابق لأرقام الشقة المسجلة', 'error');
        return;
      }

      if (newPass.length < 4) {
        showToast('يجب أن تتكون كلمة المرور من 4 أحرف أو أرقام على الأقل', 'error');
        return;
      }

      if (newPass !== confirmPass) {
        showToast('كلمة المرور وتأكيد كلمة المرور غير متطابقين', 'error');
        return;
      }

      apt.password = newPass;
      apt.passwordUpdatedAt = new Date().toLocaleString('ar-EG');
      addNotification(`تم إعادة تعيين كلمة المرور لشقة ${apt.number} (${apt.ownerName})`, 'admin');
      saveState();
      showToast(`تم تعيين كلمة المرور الجديدة لشقة ${apt.number} بنجاح ✅`);

      if (sendWaConfirm) {
        const confirmMsg = `تأكيد بيانات الدخول لتطبيق عمارة ${appState.settings.buildingName || 'زهرة العاصمة 319'} 🏢\nالساكن: ${apt.ownerName}\nرقم الشقة: ${apt.number}\nكلمة المرور الجديدة: ${newPass}\nرابط التطبيق: ${getPortalUrl()}`;
        openWhatsAppWithMessage(inputPhone || apt.phone, confirmMsg);
      }

      closeModal();
      renderApp();
      setTimeout(() => {
        const loginNumEl = document.getElementById('loginAptNum');
        if (loginNumEl) {
          loginNumEl.value = num;
          syncResidentAuthFormState();
        }
      }, 30);
    }

    function sendApartmentPasswordViaWhatsApp(aptNum) {
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;
      const passInfo = (apt.password && String(apt.password).trim())
        ? `كلمة المرور الحالية للشقة: ${apt.password}`
        : `لم يتم إنشاء كلمة مرور بعد (يمكنك إنشاء كلمة مرور جديدة عند أول دخول برقم الشقة ${apt.number})`;
      const msg = `تحية طيبة أستاذ/ة ${apt.ownerName} 🏢\nبيانات الدخول لتطبيق عمارة ${appState.settings.buildingName || 'زهرة العاصمة 319'}:\n• رقم الشقة: ${apt.number}\n• ${passInfo}\n• رابط التطبيق: ${getPortalUrl()}`;
      openWhatsAppWithMessage(apt.phone, msg);
    }

    function handleResidentLogin(e) {
      e.preventDefault();
      const num = parseInt(document.getElementById('loginAptNum').value, 10);
      const passInput = document.getElementById('loginAptPass');
      const confirmInput = document.getElementById('loginAptPassConfirm');
      const password = passInput ? passInput.value : '';
      const confirmPassword = confirmInput ? confirmInput.value : '';

      const apt = appState.apartments.find(a => a.number === num);
      if (!apt) {
        showToast('رقم الشقة غير صحيح (اختر من 1 إلى 24)', 'error');
        return;
      }

      if (!password || password.trim().length < 4) {
        showToast('يجب أن تتكون كلمة المرور من 4 أحرف أو أرقام على الأقل', 'error');
        return;
      }

      const hasPassword = Boolean(apt.password && String(apt.password).trim().length > 0);
      if (!hasPassword) {
        if (confirmInput && password !== confirmPassword) {
          showToast('كلمة المرور وتأكيد كلمة المرور غير متطابقين', 'error');
          return;
        }
        apt.password = password.trim();
        apt.passwordUpdatedAt = new Date().toLocaleString('ar-EG');
        addNotification(`تم إنشاء كلمة مرور جديدة لشقة ${apt.number} (${apt.ownerName})`, 'admin');
        saveState();
        showToast(`تم إنشاء كلمة المرور لشقة ${apt.number} بنجاح ✅`);
      } else {
        if (password.trim() !== String(apt.password).trim()) {
          showToast('كلمة المرور غير صحيحة لهذه الشقة', 'error');
          return;
        }
      }

      saveLoggedResidentApt(num);
      currentUser = resolveUserFromApartment(num);
      activeTab = currentUser.role === 'admin' ? 'dashboard' : 'my_apt';
      closeModal();
      renderApp();
      if (currentUser.role === 'admin') {
        showToast(`أهلاً بك يا ${apt.ownerName} (شقة ${num} — أدمن) 🛡️`);
      } else {
        showToast(`أهلاً بك يا ${apt.ownerName} (شقة ${num}) 🏠`);
      }
    }

    function renderResidentLoginPrompt() {
      const logoHtml = renderBuildingLogoContent('w-16 h-16 rounded-2xl bg-primary-100 text-primary-700 text-3xl');
      return `
        <div class="max-w-xl mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div class="text-center space-y-2">
            <div class="mx-auto flex items-center justify-center overflow-hidden ${logoHtml.wrapperClass}">${logoHtml.inner}</div>
            <h2 class="text-2xl font-extrabold text-slate-900">تسجيل الدخول — ${appState.settings.buildingName || 'عمارة زهرة العاصمة 319'}</h2>
            <p class="text-base text-slate-600">أدخل رقم شقتك (1 إلى 24) وكلمة المرور للوصول إلى حسابك.</p>
          </div>

          <div id="residentAuthStatusBanner" class="p-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-sm font-bold text-slate-700">
            أدخل رقم الشقة (1 إلى 24) للتحقق من حالة كلمة المرور.
          </div>

          <form onsubmit="handleResidentLogin(event)" class="space-y-4">
            <div>
              <label class="block font-bold text-slate-800 mb-1.5">رقم الشقة (1 إلى 24)</label>
              <input type="number" id="loginAptNum" min="1" max="24" required placeholder="أدخل رقم شقتك (1 - 24)"
                oninput="syncResidentAuthFormState()"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-600 focus:outline-none text-base font-bold" />
            </div>
            <div>
              <label id="loginAptPassLabel" class="block font-bold text-slate-800 mb-1.5">كلمة المرور (الباسوورد)</label>
              <input type="password" id="loginAptPass" required minlength="4" placeholder="أدخل كلمة المرور..."
                class="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-600 focus:outline-none text-base font-bold" />
            </div>
            <div id="residentConfirmPassWrap" class="hidden">
              <label class="block font-bold text-slate-800 mb-1.5">تأكيد كلمة المرور الجديدة (لأول دخول)</label>
              <input type="password" id="loginAptPassConfirm" minlength="4" placeholder="أعد كتابة كلمة المرور..."
                class="w-full px-4 py-3 rounded-xl border border-primary-300 bg-emerald-50/40 focus:border-primary-600 focus:outline-none text-base font-bold" />
            </div>
            <div class="flex flex-col gap-2 pt-1">
              <button type="submit" id="residentAuthSubmitBtn" class="w-full py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-base">
                تسجيل الدخول
              </button>
              <button type="button" onclick="openForgotPasswordModal()" class="text-sm font-extrabold text-indigo-700 hover:underline text-center pt-1">
                🔑 نسيت كلمة المرور؟ (إعادة تعيين وتأكيد عبر واتساب)
              </button>
            </div>
          </form>
        </div>
      `;
    }

    /*************************************************************************
     * 8. نافذة الإشعارات
     *************************************************************************/
    function updateNotifBadge() {
      if (!currentUser || !currentUser.isAuthenticated) {
        const badge = document.getElementById('notifBadge');
        if (badge) badge.classList.add('hidden');
        return;
      }
      const relevant = appState.notifications.filter(n =>
        currentUser.role === 'admin' ? true : (n.targetRole === 'all' || n.targetRole === `apt_${currentUser.aptNumber}`)
      );
      const unreadCount = relevant.filter(n => !n.read).length;
      const badge = document.getElementById('notifBadge');
      if (!badge) return;
      if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }

    function openNotificationsModal() {
      if (!currentUser || !currentUser.isAuthenticated) {
        renderApp();
        setTimeout(() => syncResidentAuthFormState(), 0);
        showToast('يرجى تسجيل الدخول برقم الشقة أولاً لعرض الإشعارات', 'info');
        return;
      }
      const relevant = appState.notifications.filter(n =>
        currentUser.role === 'admin' ? true : (n.targetRole === 'all' || n.targetRole === `apt_${currentUser.aptNumber}`)
      );
      relevant.forEach(n => n.read = true);
      saveState();
      updateNotifBadge();

      const listHtml = relevant.length === 0
        ? `<p class="text-center text-slate-500 py-8">لا توجد إشعارات حالياً.</p>`
        : relevant.map(n => `
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
              <span class="text-xl mt-0.5">🔔</span>
              <div class="flex-1">
                <p class="font-bold text-slate-900 text-base">${n.text}</p>
                <span class="text-sm text-slate-500">${n.time}</span>
              </div>
            </div>
          `).join('');

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">الإشعارات والتنبيهات</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 hover:bg-slate-300 font-bold text-lg">✕</button>
        </div>
        <div class="p-5 overflow-y-auto space-y-3">
          ${listHtml}
        </div>
      `);
    }

    /*************************************************************************
     * 9. بناء قوائم التنقل وتحديث الواجهة الرئيسية
     *************************************************************************/
    const SUGGESTED_BUILDING_LOGOS = ['🏢', '🏙️', '🏛️', '🏰', '🏡', '🌴', '🌸', '⭐', '🛡️', '💎'];

    function renderBuildingLogoContent(sizeClasses = 'w-11 h-11 rounded-2xl bg-primary-600 text-white text-2xl') {
      const rawLogo = (appState && appState.settings && appState.settings.buildingLogo) ? String(appState.settings.buildingLogo).trim() : '🏢';
      const isImage = rawLogo.startsWith('data:image/') || rawLogo.startsWith('http://') || rawLogo.startsWith('https://');
      if (isImage) {
        return {
          wrapperClass: sizeClasses,
          inner: `<img src="${rawLogo}" alt="شعار العمارة" class="w-full h-full object-cover" onerror="this.style.display='none'; this.parentElement.textContent='🏢';" />`
        };
      }
      return {
        wrapperClass: sizeClasses,
        inner: `<span class="leading-none select-none">${rawLogo || '🏢'}</span>`
      };
    }

    function syncHeaderBuildingLogo() {
      const logoEl = document.getElementById('headerBuildingLogo');
      if (!logoEl) return;
      const isAdminUser = Boolean(currentUser && currentUser.isAuthenticated && currentUser.role === 'admin');
      const baseClass = isAdminUser
        ? 'w-11 h-11 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl shadow-sm shrink-0 overflow-hidden transition cursor-pointer hover:ring-2 hover:ring-primary-400'
        : 'w-11 h-11 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl shadow-sm shrink-0 overflow-hidden transition';
      logoEl.className = baseClass;
      logoEl.title = isAdminUser ? 'اضغط لتغيير شعار (Logo) العمارة' : 'شعار العمارة';
      const rendered = renderBuildingLogoContent('');
      logoEl.innerHTML = rendered.inner;
    }

    function openLogoPickerModal() {
      if (!currentUser || !currentUser.isAuthenticated || currentUser.role !== 'admin') {
        showToast('تغيير شعار العمارة متاح للأدمن فقط', 'error');
        return;
      }
      const currentLogo = appState.settings.buildingLogo || '🏢';
      const isCurrentImage = currentLogo.startsWith('data:image/') || currentLogo.startsWith('http://') || currentLogo.startsWith('https://');
      const preview = renderBuildingLogoContent('w-16 h-16 rounded-2xl bg-primary-600 text-white text-3xl shadow-sm');

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">🖼️ تغيير شعار (Logo) العمارة</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 hover:bg-slate-300 font-bold text-lg">✕</button>
        </div>
        <div class="p-5 overflow-y-auto space-y-5">
          <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4">
            <div id="logoModalPreview" class="flex items-center justify-center overflow-hidden ${preview.wrapperClass}">${preview.inner}</div>
            <div>
              <p class="font-extrabold text-slate-900 text-base">معاينة الشعار الحالي</p>
              <p class="text-xs text-slate-600 mt-0.5">يظهر الشعار في الشريط العلوي وصفحة الدخول لجميع المستخدمين.</p>
            </div>
          </div>

          <div class="space-y-2">
            <label class="block font-bold text-slate-800 text-sm">1. اختر أيقونة جاهزة:</label>
            <div class="flex flex-wrap gap-2">
              ${SUGGESTED_BUILDING_LOGOS.map(ic => `
                <button type="button" onclick="selectPresetBuildingLogo('${ic}')"
                  class="w-11 h-11 rounded-xl border-2 text-2xl flex items-center justify-center transition ${
                    !isCurrentImage && currentLogo === ic ? 'border-primary-600 bg-primary-50' : 'border-slate-200 bg-white hover:bg-slate-100'
                  }">${ic}</button>
              `).join('')}
            </div>
          </div>

          <form onsubmit="saveCustomLogoTextOrUrl(event)" class="space-y-2">
            <label class="block font-bold text-slate-800 text-sm">2. أو اكتب إيموجي / رمز / رابط صورة (URL):</label>
            <div class="flex gap-2">
              <input type="text" id="customLogoInput" value="${!isCurrentImage ? currentLogo : ''}" placeholder="إيموجي أو https://..."
                class="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
              <button type="submit" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shrink-0">
                تطبيق
              </button>
            </div>
          </form>

          <div class="space-y-2">
            <label class="block font-bold text-slate-800 text-sm">3. أو ارفع صورة شعار من جهازك:</label>
            <input type="file" id="logoFileInput" accept="image/*" onchange="handleUploadBuildingLogoFile(event)"
              class="w-full p-2.5 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-sm" />
          </div>

          <div class="flex justify-end pt-1">
            <button type="button" onclick="resetBuildingLogoDefault()" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm">
              استعادة الشعار الافتراضي (🏢)
            </button>
          </div>
        </div>
      `, 'max-w-lg');
    }

    function applyBuildingLogoValue(newLogoVal) {
      const cleanVal = String(newLogoVal || '').trim() || '🏢';
      if (!appState.settings) appState.settings = {};
      appState.settings.buildingLogo = cleanVal;
      saveState();
      syncHeaderBuildingLogo();
      renderApp();
      showToast('تم تحديث شعار (Logo) العمارة ومزامنته بنجاح 🖼️');
    }

    function selectPresetBuildingLogo(icon) {
      applyBuildingLogoValue(icon);
      closeModal();
    }

    function saveCustomLogoTextOrUrl(e) {
      e.preventDefault();
      const inputEl = document.getElementById('customLogoInput');
      if (!inputEl || !inputEl.value.trim()) return;
      applyBuildingLogoValue(inputEl.value.trim());
      closeModal();
    }

    function handleUploadBuildingLogoFile(event) {
      const file = event && event.target && event.target.files ? event.target.files[0] : null;
      if (!file) return;
      compressImageFile(file, (imgData) => {
        if (!imgData) {
          showToast('تعذر قراءة صورة الشعار', 'error');
          return;
        }
        applyBuildingLogoValue(imgData);
        closeModal();
      });
    }

    function resetBuildingLogoDefault() {
      applyBuildingLogoValue('🏢');
      closeModal();
    }

    function renderNavigation() {
      const headerTitle = document.getElementById('headerBuildingTitle');
      if (headerTitle) {
        headerTitle.textContent = appState.settings.buildingName || 'زهرة العاصمة 319';
      }
      syncHeaderBuildingLogo();
      syncInstallBtnVisibility();

      const subtitle = document.getElementById('roleSubtitle');
      const roleBtnText = document.getElementById('currentRoleBtnText');
      const desktopNav = document.getElementById('desktopNav');
      const mobileNav = document.getElementById('mobileNav');
      const quickAddCatBtn = document.getElementById('quickAddCatBtn');

      if (!currentUser || !currentUser.isAuthenticated || !currentUser.aptNumber) {
        if (subtitle) subtitle.textContent = 'تسجيل الدخول برقم الشقة';
        if (roleBtnText) roleBtnText.textContent = 'تسجيل الدخول';
        if (quickAddCatBtn) quickAddCatBtn.classList.add('hidden');
        if (desktopNav) desktopNav.classList.add('hidden');
        if (mobileNav) mobileNav.classList.add('hidden');
        return;
      }

      const activeApt = appState.apartments.find(a => a.number === currentUser.aptNumber);
      const aptLabel = activeApt ? `شقة ${activeApt.number} (${activeApt.ownerName})` : `شقة ${currentUser.aptNumber}`;

      if (currentUser.role === 'admin') {
        if (subtitle) subtitle.textContent = `${aptLabel} — صلاحية الأدمن`;
        if (roleBtnText) roleBtnText.textContent = `شقة ${currentUser.aptNumber} (أدمن)`;
        if (quickAddCatBtn) quickAddCatBtn.classList.remove('hidden');
      } else {
        if (subtitle) subtitle.textContent = `${aptLabel} — حساب ساكن`;
        if (roleBtnText) roleBtnText.textContent = `شقة ${currentUser.aptNumber}`;
        if (quickAddCatBtn) quickAddCatBtn.classList.add('hidden');
      }

      if (desktopNav) desktopNav.classList.remove('hidden');
      if (mobileNav) mobileNav.classList.remove('hidden');

      const customCats = getCustomCategories().filter(c => currentUser.role === 'admin' || c.visibleToResidents !== false);
      const customNavItems = customCats.map(c => ({
        id: `custom_${c.id}`,
        label: c.name,
        icon: c.icon || '📂',
        badge: ''
      }));

      const navItems = currentUser.role === 'admin'
        ? [
            { id: 'dashboard', label: 'الرئيسية', icon: '📊', badge: '' },
            { id: 'apartments', label: 'الشقق', icon: '🏠', badge: '' },
            { id: 'collection', label: 'التحصيل', icon: '💰', badge: getPendingReceiptsCountBadge() },
            ...customNavItems,
            { id: 'maintenance', label: 'الصيانة', icon: '🔧', badge: '' },
            { id: 'expenses', label: 'المصاريف', icon: '🧾', badge: '' },
            { id: 'announcements', label: 'الإعلانات', icon: '📢', badge: '' },
            { id: 'settings', label: 'الإعدادات', icon: '⚙️', badge: '' }
          ]
        : [
            { id: 'my_apt', label: 'شقتي', icon: '🏠', badge: '' },
            { id: 'pay_instapay', label: 'الدفع InstaPay', icon: '💳', badge: '' },
            ...customNavItems,
            { id: 'maintenance', label: 'الصيانة', icon: '🔧', badge: '' },
            { id: 'announcements', label: 'الإعلانات', icon: '📢', badge: '' },
            { id: 'resident_settings', label: 'إعدادات حسابي', icon: '⚙️', badge: '' }
          ];

      const desktopContainer = document.getElementById('desktopNavItems');
      if (desktopContainer) {
        desktopContainer.innerHTML = navItems.map(item => {
          const isActive = activeTab === item.id;
          return `
            <button type="button" onclick="setActiveTab('${item.id}')"
              class="px-4 py-2 rounded-xl font-bold text-base flex items-center gap-2 whitespace-nowrap transition ${
                isActive
                  ? 'bg-primary-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }">
              <span>${item.icon}</span>
              <span>${item.label}</span>
              ${item.badge || ''}
            </button>
          `;
        }).join('');
      }

      const mobileContainer = document.getElementById('mobileNavItems');
      if (mobileContainer) {
        const primaryMobileItems = navItems.slice(0, 4);
        const mobileTabs = [...primaryMobileItems, { id: 'more', label: 'المزيد', icon: '☰', badge: '' }];
        mobileContainer.innerHTML = mobileTabs.map(item => {
          const isActive = item.id !== 'more' && activeTab === item.id;
          const clickAction = item.id === 'more' ? 'openMobileMoreMenu()' : `setActiveTab('${item.id}')`;
          return `
            <button type="button" onclick="${clickAction}"
              class="flex-1 py-2 px-1 rounded-xl flex flex-col items-center justify-center gap-1 font-bold text-xs transition ${
                isActive ? 'text-primary-700 bg-primary-50' : 'text-slate-600 hover:bg-slate-50'
              }">
              <span class="text-xl leading-none">${item.icon}</span>
              <span class="truncate max-w-[70px]">${item.label}</span>
            </button>
          `;
        }).join('');
      }
    }

    function getPendingReceiptsCountBadge() {
      const count = (appState && Array.isArray(appState.receipts))
        ? appState.receipts.filter(r => r.status === 'قيد المراجعة').length
        : 0;
      if (!count) return '';
      return `<span class="px-2 py-0.5 rounded-full text-xs font-extrabold bg-amber-400 text-slate-950">${count}</span>`;
    }

    function setActiveTab(tabId) {
      if (!tabId) return;
      activeTab = tabId;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openMobileMoreMenu() {
      if (!currentUser || !currentUser.isAuthenticated) {
        renderApp();
        setTimeout(() => syncResidentAuthFormState(), 0);
        return;
      }

      const customCats = getCustomCategories().filter(c => currentUser.role === 'admin' || c.visibleToResidents !== false);
      const extraTabs = currentUser.role === 'admin'
        ? [
            { id: 'dashboard', label: 'الرئيسية', icon: '📊' },
            { id: 'apartments', label: 'الشقق', icon: '🏠' },
            { id: 'collection', label: 'التحصيل', icon: '💰' },
            ...customCats.map(c => ({ id: `custom_${c.id}`, label: c.name, icon: c.icon || '📂' })),
            { id: 'maintenance', label: 'الصيانة', icon: '🔧' },
            { id: 'expenses', label: 'المصاريف', icon: '🧾' },
            { id: 'announcements', label: 'الإعلانات', icon: '📢' },
            { id: 'settings', label: 'الإعدادات', icon: '⚙️' }
          ]
        : [
            { id: 'my_apt', label: 'شقتي', icon: '🏠' },
            { id: 'pay_instapay', label: 'الدفع InstaPay', icon: '💳' },
            ...customCats.map(c => ({ id: `custom_${c.id}`, label: c.name, icon: c.icon || '📂' })),
            { id: 'maintenance', label: 'الصيانة', icon: '🔧' },
            { id: 'announcements', label: 'الإعلانات', icon: '📢' },
            { id: 'resident_settings', label: 'إعدادات حسابي', icon: '⚙️' }
          ];

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">☰ جميع أقسام العمارة</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <div class="p-5 overflow-y-auto grid grid-cols-2 gap-3">
          ${extraTabs.map(t => `
            <button type="button" onclick="closeModal(); setActiveTab('${t.id}');"
              class="p-4 rounded-2xl border-2 ${activeTab === t.id ? 'border-primary-600 bg-primary-50 text-primary-900' : 'border-slate-200 bg-white text-slate-800'} flex items-center gap-3 font-extrabold text-base text-right transition">
              <span class="text-2xl">${t.icon}</span>
              <span>${t.label}</span>
            </button>
          `).join('')}
        </div>
      `, 'max-w-md');
    }

    function renderApp() {
      try {
        if (!appState || !Array.isArray(appState.apartments)) {
          appState = loadState();
        }
        renderNavigation();
        updateNotifBadge();

        const mainEl = document.getElementById('appMain');
        if (!mainEl) return;

        if (!currentUser || !currentUser.isAuthenticated || !currentUser.aptNumber) {
          mainEl.innerHTML = renderResidentLoginPrompt();
          setTimeout(() => syncResidentAuthFormState(), 0);
          return;
        }

        if (String(activeTab).startsWith('custom_')) {
          const catId = String(activeTab).replace(/^custom_/, '');
          mainEl.innerHTML = renderCustomCategoryScreen(catId);
          return;
        }

        if (currentUser.role === 'admin') {
          switch (activeTab) {
            case 'apartments':
              mainEl.innerHTML = renderApartmentsScreen();
              break;
            case 'collection':
              mainEl.innerHTML = renderCollectionScreen();
              break;
            case 'maintenance':
              mainEl.innerHTML = renderMaintenanceScreen();
              break;
            case 'expenses':
              mainEl.innerHTML = renderExpensesScreen();
              break;
            case 'announcements':
              mainEl.innerHTML = renderAnnouncementsScreen();
              break;
            case 'settings':
              mainEl.innerHTML = renderSettingsScreen();
              break;
            case 'dashboard':
            default:
              activeTab = 'dashboard';
              mainEl.innerHTML = renderAdminDashboard();
              break;
          }
        } else {
          switch (activeTab) {
            case 'pay_instapay':
              mainEl.innerHTML = renderResidentPayScreen();
              break;
            case 'maintenance':
              mainEl.innerHTML = renderMaintenanceScreen();
              break;
            case 'announcements':
              mainEl.innerHTML = renderAnnouncementsScreen();
              break;
            case 'resident_settings':
              mainEl.innerHTML = renderResidentSettingsScreen();
              break;
            case 'my_apt':
            default:
              activeTab = 'my_apt';
              mainEl.innerHTML = renderResidentHome();
              break;
          }
        }
      } catch (err) {
        console.error('Error rendering app:', err);
        showErrorFallback(err && err.message ? err.message : String(err));
      }
    }

    /*************************************************************************
     * 9.5 شاشة الإعلانات والاقتراحات والتصويت + المشاركة عبر واتساب
     *************************************************************************/
    function renderAnnouncementsScreen() {
      const list = Array.isArray(appState.announcements) ? appState.announcements : [];
      const suggestions = Array.isArray(appState.suggestionsPolls) ? appState.suggestionsPolls : [];
      const portalLink = getPortalUrl();

      return `
        <div class="space-y-6">
          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-2xl font-extrabold text-slate-900">📢 إعلانات واقتراحات العمارة</h2>
              <p class="text-base text-slate-600">القرارات والتنبيهات والاقتراحات المشتركة مع إمكانية إرسالها مباشرة عبر واتساب</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openNewSuggestionModal()" class="px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base shadow-sm">
                💡 إضافة اقتراح / تصويت
              </button>
              ${currentUser.role === 'admin' ? `
                <button onclick="openNewAnnouncementModal()" class="px-5 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-base shadow-sm">
                  + نشر إعلان جديد
                </button>
              ` : ''}
            </div>
          </div>

          <div class="space-y-4">
            <h3 class="text-xl font-extrabold text-slate-900">📌 الإعلانات الرسمية (${list.length})</h3>
            ${list.length === 0
              ? `<div class="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500 text-lg">لا توجد إعلانات منشورة حالياً.</div>`
              : list.map(ann => {
                  const waAnnText = `📢 *إعلان هام — ${appState.settings.buildingName || 'زهرة العاصمة 319'}*\n*${ann.title}* (${ann.tag || 'تنبيه عام'})\n\n${ann.body}\n\n🔗 لمتابعة تفاصيل العمارة:\n${portalLink}`;
                  return `
                    <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
                      <div class="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-primary-50 text-primary-800 border border-primary-200 mb-2">
                            ${ann.tag || 'تنبيه عام'}
                          </span>
                          <h3 class="text-xl font-extrabold text-slate-900">${ann.title}</h3>
                        </div>
                        <div class="flex items-center gap-2 shrink-0 flex-wrap">
                          <span class="text-sm text-slate-500">${ann.date || ''}</span>
                          <button type="button" onclick="openWhatsAppWithMessage('', ${JSON.stringify(waAnnText)})"
                            class="px-3.5 py-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs">
                            💬 إرسال عبر واتساب
                          </button>
                          ${currentUser.role === 'admin' ? `
                            <button onclick="deleteAnnouncement('${ann.id}')" class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200">
                              حذف
                            </button>
                          ` : ''}
                        </div>
                      </div>
                      <p class="text-base text-slate-700 leading-relaxed whitespace-pre-line">${ann.body}</p>
                    </div>
                  `;
                }).join('')
            }
          </div>

          <div class="space-y-4 pt-2">
            <h3 class="text-xl font-extrabold text-slate-900">💡 اقتراحات السكان واستطلاعات الرأي (${suggestions.length})</h3>
            ${suggestions.length === 0
              ? `<div class="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500 text-base">لا توجد اقتراحات حالياً. اضغط على «💡 إضافة اقتراح / تصويت» لمشاركة فكرة مع الجيران.</div>`
              : suggestions.map(sug => {
                  const voters = Array.isArray(sug.voters) ? sug.voters : [];
                  const waSugText = `💡 *اقتراح / تصويت لسكان ${appState.settings.buildingName || 'زهرة العاصمة 319'}*\n*${sug.title}*\n${sug.body}\n\n✅ عدد المؤيدين حتى الآن: ${voters.length} شقة\n🔗 شارك برأيك وتصويتك من هنا:\n${portalLink}`;
                  return `
                    <div class="bg-white p-5 rounded-3xl border border-indigo-200 shadow-sm space-y-3">
                      <div class="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-50 text-indigo-800 border border-indigo-200 mb-2">
                            مقترح من: ${sug.authorLabel || 'إدارة العمارة'}
                          </span>
                          <h4 class="text-lg font-extrabold text-slate-900">${sug.title}</h4>
                        </div>
                        <div class="flex items-center gap-2 flex-wrap">
                          <button type="button" onclick="openWhatsAppWithMessage('', ${JSON.stringify(waSugText)})"
                            class="px-3.5 py-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs">
                            💬 مشاركة على واتساب
                          </button>
                          ${currentUser.role === 'admin' ? `
                            <button onclick="deleteSuggestion('${sug.id}')" class="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200">
                              حذف
                            </button>
                          ` : ''}
                        </div>
                      </div>
                      <p class="text-base text-slate-700 whitespace-pre-line">${sug.body}</p>
                      <div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <span class="text-sm font-bold text-indigo-900">👍 عدد المؤيدين: <strong>${voters.length}</strong> شقة</span>
                        <button type="button" onclick="toggleVoteSuggestion('${sug.id}')"
                          class="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 font-extrabold text-sm">
                          👍 أؤيد هذا الاقتراح
                        </button>
                      </div>
                    </div>
                  `;
                }).join('')
            }
          </div>
        </div>
      `;
    }

    function openNewAnnouncementModal() {
      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">📢 نشر إعلان جديد للسكان</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <form onsubmit="submitNewAnnouncement(event)" class="p-5 space-y-4">
          <div>
            <label class="block font-bold text-slate-800 mb-1">عنوان الإعلان</label>
            <input type="text" id="annTitle" required placeholder="مثلاً: موعد صيانة الأسانسير أو سداد الاشتراك..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
          </div>
          <div>
            <label class="block font-bold text-slate-800 mb-1">تصنيف الإعلان</label>
            <input type="text" id="annTag" value="تنبيه عام"
              class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
          </div>
          <div>
            <label class="block font-bold text-slate-800 mb-1">نص الإعلان</label>
            <textarea id="annBody" rows="4" required placeholder="اكتب تفاصيل الإعلان..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 text-base"></textarea>
          </div>
          <label class="flex items-center gap-2.5 p-3 rounded-xl bg-green-50 border border-green-200 cursor-pointer">
            <input type="checkbox" id="annShareWaNow" class="w-5 h-5 accent-green-600" />
            <span class="font-bold text-green-950 text-sm">💬 فتح واتساب لإرسال الإعلان للجيران فور النشر</span>
          </label>
          <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg">
            نشر ومزامنة الإعلان ☁️
          </button>
        </form>
      `, 'max-w-lg');
    }

    function submitNewAnnouncement(e) {
      e.preventDefault();
      if (!Array.isArray(appState.announcements)) appState.announcements = [];
      const title = document.getElementById('annTitle').value.trim();
      const tag = document.getElementById('annTag').value.trim() || 'تنبيه عام';
      const body = document.getElementById('annBody').value.trim();
      const shareWaNow = document.getElementById('annShareWaNow') && document.getElementById('annShareWaNow').checked;

      appState.announcements.unshift({
        id: 'ANN-' + Date.now(),
        title,
        tag,
        body,
        date: new Date().toISOString().split('T')[0]
      });

      addNotification(`إعلان جديد: ${title}`, 'all');
      saveState();
      closeModal();
      renderApp();
      showToast('تم نشر الإعلان ومزامنته مع السكان ✅');

      if (shareWaNow) {
        const waAnnText = `📢 *إعلان هام — ${appState.settings.buildingName || 'زهرة العاصمة 319'}*\n*${title}* (${tag})\n\n${body}\n\n🔗 لمتابعة تفاصيل العمارة:\n${getPortalUrl()}`;
        openWhatsAppWithMessage('', waAnnText);
      }
    }

    function deleteAnnouncement(annId) {
      appState.announcements = (appState.announcements || []).filter(a => a.id !== annId);
      saveState();
      renderApp();
      showToast('تم حذف الإعلان', 'info');
    }

    function openNewSuggestionModal() {
      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">💡 إضافة اقتراح أو استطلاع رأي</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <form onsubmit="submitNewSuggestion(event)" class="p-5 space-y-4">
          <div>
            <label class="block font-bold text-slate-800 mb-1">عنوان الاقتراح</label>
            <input type="text" id="sugTitle" required placeholder="مثلاً: تركيب كاميرات إضافية أو تجميل المدخل..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
          </div>
          <div>
            <label class="block font-bold text-slate-800 mb-1">تفاصيل الاقتراح</label>
            <textarea id="sugBody" rows="4" required placeholder="اشرح فكرتك أو مقترحك لسكان العمارة..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 text-base"></textarea>
          </div>
          <label class="flex items-center gap-2.5 p-3 rounded-xl bg-green-50 border border-green-200 cursor-pointer">
            <input type="checkbox" id="sugShareWaNow" class="w-5 h-5 accent-green-600" />
            <span class="font-bold text-green-950 text-sm">💬 مشاركة الاقتراح على واتساب فور الإضافة</span>
          </label>
          <button type="submit" class="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-lg">
            نشر الاقتراح ومزامنته ☁️
          </button>
        </form>
      `, 'max-w-lg');
    }

    function submitNewSuggestion(e) {
      e.preventDefault();
      if (!Array.isArray(appState.suggestionsPolls)) appState.suggestionsPolls = [];
      const title = document.getElementById('sugTitle').value.trim();
      const body = document.getElementById('sugBody').value.trim();
      const shareWaNow = document.getElementById('sugShareWaNow') && document.getElementById('sugShareWaNow').checked;

      let authorLabel = `شقة ${PRIMARY_ADMIN_APT} (الأدمن الأساسي)`;
      if (currentUser && currentUser.aptNumber) {
        const apt = appState.apartments.find(a => a.number === currentUser.aptNumber);
        authorLabel = apt ? `شقة ${apt.number} (${apt.ownerName})` : `شقة ${currentUser.aptNumber}`;
      }

      appState.suggestionsPolls.unshift({
        id: 'SUG-' + Date.now(),
        title,
        body,
        authorLabel,
        voters: [],
        date: new Date().toISOString().split('T')[0]
      });

      addNotification(`اقتراح جديد من ${authorLabel}: ${title}`, 'all');
      saveState();
      closeModal();
      renderApp();
      showToast('تم نشر الاقتراح ومزامنته بنجاح ✅');

      if (shareWaNow) {
        const waSugText = `💡 *اقتراح جديد لسكان ${appState.settings.buildingName || 'زهرة العاصمة 319'}*\n*${title}*\n${body}\n\n🔗 للتصويت والمشاركة:\n${getPortalUrl()}`;
        openWhatsAppWithMessage('', waSugText);
      }
    }

    function toggleVoteSuggestion(sugId) {
      const sug = (appState.suggestionsPolls || []).find(s => s.id === sugId);
      if (!sug) return;
      if (!Array.isArray(sug.voters)) sug.voters = [];
      const voterKey = currentUser && currentUser.aptNumber
        ? `apt_${currentUser.aptNumber}`
        : `apt_${PRIMARY_ADMIN_APT}`;

      const idx = sug.voters.indexOf(voterKey);
      if (idx === -1) {
        sug.voters.push(voterKey);
        showToast('تم تسجيل تأييدك للاقتراح 👍');
      } else {
        sug.voters.splice(idx, 1);
        showToast('تم إلغاء التأييد', 'info');
      }
      saveState();
      renderApp();
    }

    function deleteSuggestion(sugId) {
      appState.suggestionsPolls = (appState.suggestionsPolls || []).filter(s => s.id !== sugId);
      saveState();
      renderApp();
      showToast('تم حذف الاقتراح', 'info');
    }

    /*************************************************************************
     * 10. شاشة الرئيسية للأدمن (Admin Dashboard)
     *************************************************************************/
    function renderAdminDashboard() {
      const stats = calculateFinancialSummary();
      const pendingReceipts = appState.receipts.filter(r => r.status === 'قيد المراجعة');
      const openMaintenance = appState.maintenance.filter(m => m.status !== 'تم');
      const adminList = getAdminApartmentsList();

      return `
        <div class="space-y-6">
          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 class="text-2xl font-extrabold text-slate-900">ملخص عمارة زهرة العاصمة 319</h2>
              <p class="text-base text-slate-600 mt-1">الشهر الحالي: <strong class="text-primary-700">${appState.settings.currentMonth}</strong> • الأدمن الأساسي: <strong>شقة 4</strong> (${adminList.length} أدمن) • <span class="text-emerald-700 font-bold">☁️ المزامنة السحابية مفعلة</span></p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openQuickNumbersEditModal()" class="px-4 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-base flex items-center gap-2 shadow-sm transition">
                <span>⚡</span>
                <span>تعديل الأرقام</span>
              </button>
              <button onclick="pullStateFromCloud(true)" class="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base flex items-center gap-2 transition">
                <span>🔄</span>
                <span>تحديث</span>
              </button>
              <button onclick="exportMonthlyExcel()" class="px-5 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-base flex items-center gap-2 shadow-sm transition">
                <span>📥</span>
                <span>تصدير التقرير Excel</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
              <div class="flex items-center justify-between">
                <span class="text-base font-bold text-slate-600">إجمالي التحصيل (الكلي)</span>
                <button type="button" onclick="openQuickNumbersEditModal()" class="px-2.5 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-extrabold">✏️ تعديل</button>
              </div>
              <p class="text-3xl font-extrabold text-emerald-700 mt-3">${stats.totalCollectedAll.toLocaleString()} <span class="text-lg font-bold">ج.م</span></p>
              <p class="text-sm text-slate-500 mt-1">محصّل الشهر الحالي: ${stats.collectedCurrentMonth.toLocaleString()} ج.م</p>
            </div>

            <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
              <div class="flex items-center justify-between">
                <span class="text-base font-bold text-slate-600">إجمالي المصاريف</span>
                <button type="button" onclick="openQuickNumbersEditModal()" class="px-2.5 py-1 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-extrabold">✏️ تعديل</button>
              </div>
              <p class="text-3xl font-extrabold text-rose-700 mt-3">${stats.totalExpenses.toLocaleString()} <span class="text-lg font-bold">ج.م</span></p>
              <p class="text-sm text-slate-500 mt-1">عدد بنود المصروفات: ${appState.expenses.length}</p>
            </div>

            <div class="bg-gradient-to-br from-primary-700 to-primary-800 text-white p-5 rounded-3xl shadow-md">
              <div class="flex items-center justify-between">
                <span class="text-base font-bold text-primary-100">الرصيد الحالي بالصندوق</span>
                <button type="button" onclick="openQuickNumbersEditModal()" class="px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold">✏️ تعديل</button>
              </div>
              <p class="text-3xl font-extrabold mt-3">${stats.currentBalance.toLocaleString()} <span class="text-lg font-bold">ج.م</span></p>
              <p class="text-sm text-primary-100 mt-1">المتأخرات المستحقة: ${stats.overdueTotal.toLocaleString()} ج.م</p>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div onclick="setActiveTab('apartments')" class="cursor-pointer bg-white p-4 rounded-2xl border border-slate-200 hover:border-primary-400 transition">
              <p class="text-sm font-bold text-slate-500">إجمالي الشقق</p>
              <p class="text-2xl font-extrabold text-slate-900 mt-1">24 شقة</p>
            </div>
            <div onclick="filterAptsAndGo('مسدد')" class="cursor-pointer bg-emerald-50 p-4 rounded-2xl border border-emerald-200 hover:border-emerald-400 transition">
              <p class="text-sm font-bold text-emerald-800">شقق مسددة</p>
              <p class="text-2xl font-extrabold text-emerald-700 mt-1">${stats.paidCount} شقة</p>
            </div>
            <div onclick="filterAptsAndGo('غير مسدد')" class="cursor-pointer bg-amber-50 p-4 rounded-2xl border border-amber-200 hover:border-amber-400 transition">
              <p class="text-sm font-bold text-amber-800">غير مسددة / متأخرة</p>
              <p class="text-2xl font-extrabold text-amber-700 mt-1">${stats.unpaidCount} شقة</p>
            </div>
            <div onclick="setActiveTab('collection')" class="cursor-pointer bg-indigo-50 p-4 rounded-2xl border border-indigo-200 hover:border-indigo-400 transition">
              <p class="text-sm font-bold text-indigo-800">إيصالات للمراجعة</p>
              <p class="text-2xl font-extrabold text-indigo-700 mt-1">${pendingReceipts.length} إيصال</p>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="text-lg font-extrabold text-slate-900">📲 إيصالات InstaPay قيد المراجعة</h3>
                <button onclick="setActiveTab('collection')" class="text-primary-700 font-bold text-base hover:underline">عرض الكل</button>
              </div>
              ${pendingReceipts.length === 0
                ? `<p class="text-slate-500 py-4 text-center bg-slate-50 rounded-2xl">لا توجد إيصالات معلقة حالياً.</p>`
                : pendingReceipts.map(r => `
                    <div class="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p class="font-extrabold text-slate-900">شقة ${r.aptNumber} — ${r.ownerName}</p>
                        <p class="text-sm text-slate-700 mt-0.5">المبلغ: <strong>${r.amount} ج.م</strong> • شهر: ${r.month}</p>
                      </div>
                      <button onclick="openReceiptReviewModal('${r.id}')" class="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-base">
                        مراجعة الإيصال
                      </button>
                    </div>
                  `).join('')
              }
            </div>

            <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="text-lg font-extrabold text-slate-900">🔧 طلبات الصيانة الجارية</h3>
                <button onclick="setActiveTab('maintenance')" class="text-primary-700 font-bold text-base hover:underline">عرض الكل</button>
              </div>
              ${openMaintenance.length === 0
                ? `<p class="text-slate-500 py-4 text-center bg-slate-50 rounded-2xl">جميع طلبات الصيانة مكتملة.</p>`
                : openMaintenance.slice(0, 3).map(m => {
                    const mntCats = getMaintenanceCategories();
                    const cat = mntCats.find(c => c.id === m.categoryId) || mntCats[mntCats.length - 1];
                    return `
                      <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                        <div class="flex items-start gap-3">
                          <span class="text-2xl bg-white p-2.5 rounded-xl border border-slate-200">${cat.icon}</span>
                          <div>
                            <p class="font-extrabold text-slate-900">${cat.label} <span class="text-sm font-bold text-primary-700">(شقة ${m.aptNumber})</span></p>
                            <p class="text-sm text-slate-600 mt-0.5 line-clamp-2">${m.description}</p>
                          </div>
                        </div>
                        <span class="px-3 py-1 rounded-full text-sm font-bold bg-blue-100 text-blue-800 shrink-0">${m.status}</span>
                      </div>
                    `;
                  }).join('')
              }
            </div>
          </div>
        </div>
      `;
    }

    function filterAptsAndGo(status) {
      aptStatusFilter = status;
      aptCurrentPage = 1;
      setActiveTab('apartments');
    }

    /*************************************************************************
     * 11. شاشة الشقق (24 شقة + بحث + فلتر + ترقيم صفحات Pagination)
     *************************************************************************/
    function renderApartmentsScreen() {
      const q = aptSearchQuery.trim().toLowerCase();
      const filtered = appState.apartments.filter(apt => {
        const rec = getAptCurrentMonthRecord(apt);
        const matchesQuery = !q ||
          String(apt.number) === q ||
          `شقة ${apt.number}`.includes(q) ||
          apt.ownerName.toLowerCase().includes(q) ||
          apt.phone.includes(q);

        const matchesStatus = aptStatusFilter === 'الكل' || rec.status === aptStatusFilter;
        return matchesQuery && matchesStatus;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / APTS_PER_PAGE));
      if (aptCurrentPage > totalPages) aptCurrentPage = totalPages;
      const startIndex = (aptCurrentPage - 1) * APTS_PER_PAGE;
      const pageItems = filtered.slice(startIndex, startIndex + APTS_PER_PAGE);

      const cardsHtml = pageItems.length === 0
        ? `<div class="col-span-full bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500 text-lg">لا توجد شقق مطابقة لبحثك.</div>`
        : pageItems.map(apt => {
            const rec = getAptCurrentMonthRecord(apt);
            const isAdminApt = isApartmentAdmin(apt.number);
            return `
              <div onclick="openApartmentDetailsModal(${apt.number})"
                class="cursor-pointer bg-white p-5 rounded-3xl border-2 ${isAdminApt ? 'border-primary-300' : 'border-slate-200'} hover:border-primary-500 shadow-sm hover:shadow-md transition flex flex-col justify-between gap-4">
                <div>
                  <div class="flex items-center justify-between gap-2 mb-3 flex-wrap">
                    <div class="flex items-center gap-1.5">
                      <span class="px-3.5 py-1.5 rounded-2xl bg-slate-900 text-white font-extrabold text-lg">
                        شقة ${apt.number}
                      </span>
                      ${isAdminApt ? `<span class="px-2.5 py-1 rounded-xl bg-primary-100 text-primary-800 border border-primary-200 text-xs font-extrabold">🛡️ أدمن</span>` : ''}
                    </div>
                    ${getStatusBadge(rec.status)}
                  </div>
                  <h3 class="text-lg font-extrabold text-slate-900 leading-snug">${apt.ownerName}</h3>
                  <p class="text-base text-slate-600 mt-1 flex items-center gap-2">
                    <span>📱 ${apt.phone || 'غير مسجل'}</span>
                  </p>
                </div>

                <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-slate-600">
                  <span>${apt.occupancyType} • ${apt.residentsCount} أفراد</span>
                  <span class="text-primary-700">التفاصيل ←</span>
                </div>
              </div>
            `;
          }).join('');

      return `
        <div class="space-y-5">
          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 class="text-2xl font-extrabold text-slate-900">شقق العمارة (1 إلى 24)</h2>
                <p class="text-base text-slate-600">اضغط على أي شقة لتعديل بياناتها أو إدارة صلاحية الأدمن أو مراجعة سجل الدفع</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button onclick="openBulkUpdateAptsModal()" class="px-4 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center gap-1.5">
                  <span>⚡</span>
                  <span>تعديل جماعي سريع</span>
                </button>
                <span class="px-4 py-2 rounded-2xl bg-slate-100 font-bold text-slate-700">النتائج: ${filtered.length} شقة</span>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-3">
              <input type="text" value="${aptSearchQuery}" oninput="onAptSearch(this.value)"
                placeholder="ابحث برقم الشقة أو اسم صاحب الشقة أو الهاتف..."
                class="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:border-primary-600 focus:outline-none text-base font-bold" />
              <div class="flex flex-wrap gap-2">
                ${['الكل', 'مسدد', 'غير مسدد', 'متأخر'].map(st => `
                  <button type="button" onclick="onAptStatusFilter('${st}')"
                    class="px-4 py-2.5 rounded-xl font-bold text-sm border transition ${
                      aptStatusFilter === st
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }">${st}</button>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${cardsHtml}
          </div>

          <div class="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
            <button onclick="changeAptPage(${aptCurrentPage - 1})" ${aptCurrentPage <= 1 ? 'disabled' : ''}
              class="px-5 py-2.5 rounded-xl font-bold text-base border border-slate-300 disabled:opacity-40 hover:bg-slate-100">
              → الصفحة السابقة
            </button>
            <span class="font-extrabold text-base text-slate-800">صفحة ${aptCurrentPage} من ${totalPages}</span>
            <button onclick="changeAptPage(${aptCurrentPage + 1})" ${aptCurrentPage >= totalPages ? 'disabled' : ''}
              class="px-5 py-2.5 rounded-xl font-bold text-base border border-slate-300 disabled:opacity-40 hover:bg-slate-100">
              الصفحة التالية ←
            </button>
          </div>
        </div>
      `;
    }

    function onAptSearch(val) {
      aptSearchQuery = val;
      aptCurrentPage = 1;
      document.getElementById('appMain').innerHTML = renderApartmentsScreen();
      const input = document.querySelector('#appMain input[type="text"]');
      if (input) {
        input.focus();
        input.setSelectionRange(val.length, val.length);
      }
    }

    function onAptStatusFilter(st) {
      aptStatusFilter = st;
      aptCurrentPage = 1;
      renderApp();
    }

    function changeAptPage(page) {
      aptCurrentPage = page;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /*************************************************************************
     * 12. ملف الشقة التفصيلي + التعديل + صلاحية الأدمن + سجل الدفع + واتساب
     *************************************************************************/
    function openApartmentDetailsModal(aptNum) {
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;
      const resType = getAptResidencyType(apt);
      const currentFee = getAptMonthlyFee(apt);
      const currentRec = getAptCurrentMonthRecord(apt);
      const allPhones = Array.from(new Set([apt.phone, ...(apt.altPhones || [])].filter(Boolean)));
      const paidMonthsCount = (apt.paymentHistory || []).filter(h => h.status === 'مسدد').length;
      const unpaidMonthsTotal = (apt.paymentHistory || [])
        .filter(h => h.status !== 'مسدد')
        .reduce((sum, h) => sum + (Number(h.amount) || 0), 0);
      const aptReceipts = (appState.receipts || []).filter(r => r.aptNumber === apt.number);
      const aptMaintenance = (appState.maintenance || []).filter(m => m.aptNumber === apt.number);
      const hasCustomPass = Boolean(apt.password && String(apt.password).trim().length > 0);
      const isAdminApt = isApartmentAdmin(apt.number);
      const isPrimaryAdmin = apt.number === PRIMARY_ADMIN_APT;

      const historyRows = apt.paymentHistory.map((h, idx) => `
        <tr class="border-b border-slate-200">
          <td class="py-3 px-3 font-bold">${h.month}</td>
          <td class="py-3 px-3 font-bold">${h.amount} ج.م</td>
          <td class="py-3 px-3">${getStatusBadge(h.status)}</td>
          <td class="py-3 px-3 text-sm text-slate-600">${h.paidDate} (${h.method})</td>
          <td class="py-3 px-3">
            ${h.status !== 'مسدد'
              ? `<button onclick="markAptMonthPaid(${apt.number}, ${idx})" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold">تسجيل سداد</button>`
              : `<button onclick="markAptMonthUnpaid(${apt.number}, ${idx})" class="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm font-bold">تراجع</button>`
            }
          </td>
        </tr>
      `).join('');

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div class="flex items-center gap-3 flex-wrap">
            <span class="px-3.5 py-1.5 rounded-2xl bg-slate-900 text-white font-extrabold text-lg">شقة ${apt.number}</span>
            <h2 class="text-xl font-extrabold text-slate-900">ملف الشقة وكافة معلومات الساكن</h2>
            ${isAdminApt ? `<span class="px-3 py-1 rounded-full text-xs font-extrabold bg-primary-100 text-primary-800 border border-primary-200">${isPrimaryAdmin ? '🛡️ أدمن أساسي' : '🛡️ أدمن'}</span>` : ''}
            ${getStatusBadge(currentRec.status)}
          </div>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 hover:bg-slate-300 font-bold text-lg">✕</button>
        </div>

        <div class="p-5 overflow-y-auto space-y-6">
          <div class="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-base font-extrabold text-indigo-950">🛡️ صلاحية الأدمن لشقة ${apt.number}</h3>
              <p class="text-xs text-indigo-800 mt-0.5">
                ${isPrimaryAdmin
                  ? 'شقة 4 هي الأدمن الأساسي للتطبيق ولا يمكن إزالة صلاحيتها.'
                  : (isAdminApt ? 'هذه الشقة تمتلك صلاحية الأدمن حالياً ويمكن إزالتها في أي وقت.' : 'هذه الشقة حساب ساكن عادي ويمكن جعلها أدمن عند الحاجة.')}
              </p>
            </div>
            <div>
              ${isPrimaryAdmin
                ? `<span class="px-3.5 py-2 rounded-xl bg-primary-700 text-white font-extrabold text-xs">أدمن أساسي ثابت</span>`
                : (isAdminApt
                    ? `<button type="button" onclick="revokeAdminFromApartment(${apt.number}); openApartmentDetailsModal(${apt.number});" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs">✕ إزالة الأدمن</button>`
                    : `<button type="button" onclick="grantAdminToApartment(${apt.number}); openApartmentDetailsModal(${apt.number});" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs">🛡️ جعلها أدمن</button>`
                  )
              }
            </div>
          </div>

          <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-emerald-50/40 border border-slate-200 space-y-4">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h3 class="text-lg font-extrabold text-slate-900">👤 المعلومات الكاملة للساكن والشقة</h3>
              <div class="flex items-center gap-2 flex-wrap">
                <button type="button" onclick="sendApartmentPasswordViaWhatsApp(${apt.number})"
                  class="px-3 py-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-xs">
                  💬 إرسال الباسوورد واتساب
                </button>
                <span class="text-xs font-extrabold px-3 py-1 rounded-full ${hasCustomPass ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                  ${hasCustomPass ? '🔐 تم تعيين باسوورد للساكن' : '⏳ لم يُنشئ الساكن باسوورد بعد'}
                </span>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">اسم الساكن / المالك</span>
                <strong class="text-base font-extrabold text-slate-900">${apt.ownerName || '-'}</strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">أرقام التليفون المسجلة</span>
                <strong class="text-base font-extrabold text-slate-900">${allPhones.length ? allPhones.join(' / ') : 'غير مسجل'}</strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">جهة العمل</span>
                <strong class="text-base font-extrabold text-slate-900">${apt.workplace && apt.workplace.trim() ? apt.workplace : 'غير محدد'}</strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">الصفة وحالة الإقامة</span>
                <strong class="text-base font-extrabold text-slate-900">${apt.occupancyType || 'مالك'} • ${resType}</strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">عدد السكان</span>
                <strong class="text-base font-extrabold text-slate-900">${apt.residentsCount || 1} أفراد</strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">الاشتراك الشهري المخصص</span>
                <strong class="text-base font-extrabold text-primary-700">${currentFee} ج.م / شهر</strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">ملخص السداد والمتأخرات</span>
                <strong class="text-base font-extrabold ${unpaidMonthsTotal > 0 ? 'text-rose-700' : 'text-emerald-700'}">
                  ${paidMonthsCount} شهر مسدد • متبقي ${unpaidMonthsTotal} ج.م
                </strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">كلمة مرور الساكن (الباسوورد)</span>
                <strong class="text-base font-extrabold text-slate-900">${hasCustomPass ? apt.password : 'يتم إنشاؤها في أول دخول'}</strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200">
                <span class="text-slate-500 block">إيصالات مرفوعة / طلبات صيانة</span>
                <strong class="text-base font-extrabold text-slate-900">${aptReceipts.length} إيصال • ${aptMaintenance.length} طلب صيانة</strong>
              </div>
              <div class="p-3 rounded-xl bg-white border border-slate-200 sm:col-span-2 lg:col-span-3">
                <span class="text-slate-500 block">ملاحظات إضافية</span>
                <strong class="text-sm font-bold text-slate-800">${apt.notes && apt.notes.trim() ? apt.notes : 'لا توجد ملاحظات'}</strong>
              </div>
            </div>
          </div>

          <form onsubmit="saveApartmentEdit(event, ${apt.number})" class="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <h3 class="text-lg font-extrabold text-slate-900">📝 تعديل بيانات الشقة والساكن وجهة العمل والباسوورد</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">اسم صاحب الشقة / الساكن</label>
                <input type="text" id="editOwnerName" required value="${apt.ownerName}"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">رقم التليفون</label>
                <input type="tel" id="editOwnerPhone" value="${apt.phone}"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">جهة العمل</label>
                <input type="text" id="editWorkplace" value="${apt.workplace || ''}" placeholder="مثال: شركة، بنك، عمل حر، طبيب..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">كلمة مرور الساكن (اتركها فارغة لإعادة الإنشاء في أول دخول)</label>
                <input type="text" id="editAptPassword" value="${apt.password || ''}" placeholder="مثال: 1234 أو اتركها فارغة"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">حالة الإقامة (مقيمة / غير مقيمة)</label>
                <select id="editResidencyStatus" onchange="onResidencyStatusChange(this.value)"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold">
                  <option value="مقيمة" ${resType === 'مقيمة' ? 'selected' : ''}>مقيمة (افتراضي ${appState.settings.residentFee || 100} ج.م)</option>
                  <option value="غير مقيمة" ${resType === 'غير مقيمة' ? 'selected' : ''}>غير مقيمة (افتراضي ${appState.settings.nonResidentFee || 50} ج.م)</option>
                </select>
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">المبلغ الشهري المخصص للشقة (ج.م)</label>
                <input type="number" id="editAptMonthlyFee" min="0" required value="${currentFee}"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-primary-300 bg-white text-base font-extrabold text-primary-800" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">الصفة (مالك / مستأجر)</label>
                <select id="editOccupancyType" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold">
                  <option value="مالك" ${apt.occupancyType === 'مالك' ? 'selected' : ''}>مالك</option>
                  <option value="مستأجر" ${apt.occupancyType === 'مستأجر' ? 'selected' : ''}>مستأجر</option>
                </select>
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">عدد السكان</label>
                <input type="number" id="editResidentsCount" min="1" max="20" value="${apt.residentsCount}"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-bold" />
              </div>
              <div class="sm:col-span-2">
                <label class="block font-bold text-sm text-slate-700 mb-1">ملاحظات</label>
                <input type="text" id="editNotes" value="${apt.notes || ''}" placeholder="أي ملاحظات إضافية..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base" />
              </div>
            </div>
            <div class="flex justify-end">
              <button type="submit" class="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-base">
                حفظ التعديلات ومزامنتها ☁️
              </button>
            </div>
          </form>

          <div class="space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h3 class="text-lg font-extrabold text-slate-900">📅 سجل الدفع بالشهور</h3>
              <div class="flex flex-wrap gap-2">
                <button onclick="sendReminderWhatsAppForApt(${apt.number})" class="px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm">
                  💬 تذكير واتساب مباشر
                </button>
                <button onclick="copyReminderForApt(${apt.number})" class="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-sm border border-amber-300">
                  📋 نسخ رسالة تذكير
                </button>
              </div>
            </div>
            <div class="overflow-x-auto rounded-2xl border border-slate-200">
              <table class="w-full text-right border-collapse">
                <thead class="bg-slate-100 text-slate-700 text-sm">
                  <tr>
                    <th class="py-3 px-3">الشهر</th>
                    <th class="py-3 px-3">المبلغ</th>
                    <th class="py-3 px-3">الحالة</th>
                    <th class="py-3 px-3">تاريخ وطريقة الدفع</th>
                    <th class="py-3 px-3">إجراء</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 bg-white">
                  ${historyRows}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `, 'max-w-3xl');
    }

    function onResidencyStatusChange(newStatus) {
      const feeInput = document.getElementById('editAptMonthlyFee');
      if (!feeInput) return;
      const residentFee = Number(appState && appState.settings && appState.settings.residentFee) || 100;
      const nonResidentFee = Number(appState && appState.settings && appState.settings.nonResidentFee) || 50;
      feeInput.value = newStatus === 'غير مقيمة' ? nonResidentFee : residentFee;
    }

    function saveApartmentEdit(e, aptNum) {
      e.preventDefault();
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;

      const cleanedPhone = normalizeEgyptianPhone(document.getElementById('editOwnerPhone').value);
      const residencyStatus = document.getElementById('editResidencyStatus').value || 'مقيمة';
      const customFee = parseFloat(document.getElementById('editAptMonthlyFee').value);
      const passField = document.getElementById('editAptPassword');
      const nextPass = passField ? passField.value.trim() : (apt.password || '');
      const workplaceField = document.getElementById('editWorkplace');

      apt.ownerName = document.getElementById('editOwnerName').value.trim();
      apt.phone = cleanedPhone;
      apt.altPhones = cleanedPhone ? Array.from(new Set([cleanedPhone, ...(apt.altPhones || []).slice(1)])) : (apt.altPhones || []);
      apt.workplace = workplaceField ? workplaceField.value.trim() : (apt.workplace || '');
      apt.password = nextPass;
      apt.residencyStatus = residencyStatus;
      apt.occupancyType = document.getElementById('editOccupancyType').value;
      apt.residentsCount = parseInt(document.getElementById('editResidentsCount').value, 10) || 1;
      apt.notes = document.getElementById('editNotes').value.trim();

      const fallbackFee = residencyStatus === 'غير مقيمة'
        ? (Number(appState.settings.nonResidentFee) || 50)
        : (Number(appState.settings.residentFee) || 100);
      syncAptFeeAcrossHistory(apt, Number.isNaN(customFee) ? fallbackFee : customFee);

      saveState();
      renderApp();
      openApartmentDetailsModal(aptNum);
      showToast(`تم حفظ بيانات ومبلغ اشتراك شقة ${aptNum} (${apt.customMonthlyFee} ج.م) ومزامنته سحابياً ✅`);
    }

    function markAptMonthPaid(aptNum, historyIndex) {
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;
      const rec = apt.paymentHistory[historyIndex];
      rec.status = 'مسدد';
      rec.paidDate = new Date().toISOString().split('T')[0];
      rec.method = 'نقدي / يدوي';
      saveState();
      renderApp();
      openApartmentDetailsModal(aptNum);
      showToast(`تم تسجيل سداد شقة ${aptNum} عن شهر ${rec.month}`);
    }

    function markAptMonthUnpaid(aptNum, historyIndex) {
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;
      const rec = apt.paymentHistory[historyIndex];
      rec.status = 'غير مسدد';
      rec.paidDate = '-';
      rec.method = '-';
      saveState();
      renderApp();
      openApartmentDetailsModal(aptNum);
      showToast(`تم تعديل حالة شقة ${aptNum} إلى غير مسدد`, 'info');
    }

    /*************************************************************************
     * 13. شاشة التحصيل ومراجعة إيصالات InstaPay ورسائل التذكير + واتساب
     *************************************************************************/
    function buildReminderMessageForApt(apt) {
      const rec = getAptCurrentMonthRecord(apt);
      return `تحية طيبة أستاذ/ة ${apt.ownerName}،\nنود تذكيركم بلطف بسداد اشتراك اتحاد ملاك عمارة ${appState.settings.buildingName || 'زهرة العاصمة 319'} الخاص بشقة رقم (${apt.number}) عن شهر (${rec.month}) بقيمة (${rec.amount} ج.م).\nيمكنكم التحويل عبر InstaPay على: ${appState.settings.instapayAddress}\nورفع صورة الإيصال على تطبيق العمارة:\n${getPortalUrl()}\nمع خالص الشكر والتقدير — إدارة اتحاد الملاك.`;
    }

    function copyReminderForApt(aptNum) {
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;
      copyTextToClipboard(buildReminderMessageForApt(apt), `تم نسخ رسالة تذكير شقة ${apt.number} بنجاح 📋`);
    }

    function sendReminderWhatsAppForApt(aptNum) {
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;
      openWhatsAppWithMessage(apt.phone, buildReminderMessageForApt(apt));
    }

    function renderCollectionScreen() {
      const stats = calculateFinancialSummary();
      const pendingReceipts = appState.receipts.filter(r => r.status === 'قيد المراجعة');
      const reviewedReceipts = appState.receipts.filter(r => r.status !== 'قيد المراجعة');

      const unpaidApts = appState.apartments.filter(apt => {
        const rec = getAptCurrentMonthRecord(apt);
        return rec.status !== 'مسدد';
      });

      return `
        <div class="space-y-6">
          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 class="text-2xl font-extrabold text-slate-900">التحصيل والاشتراكات — ${appState.settings.currentMonth}</h2>
                <p class="text-base text-slate-600">متابعة السداد، مراجعة إيصالات InstaPay، وإرسال تنبيهات المتأخرات عبر واتساب</p>
              </div>
              <button onclick="exportMonthlyExcel()" class="px-4 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-base flex items-center gap-2">
                <span>📥</span> <span>تصدير التقرير Excel</span>
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                <p class="text-sm font-bold text-emerald-800">محصّل الشهر الحالي</p>
                <p class="text-2xl font-extrabold text-emerald-700 mt-1">${stats.collectedCurrentMonth.toLocaleString()} ج.م</p>
              </div>
              <div class="p-4 rounded-2xl bg-rose-50 border border-rose-200">
                <p class="text-sm font-bold text-rose-800">إجمالي المتأخرات</p>
                <p class="text-2xl font-extrabold text-rose-700 mt-1">${stats.overdueTotal.toLocaleString()} ج.م</p>
              </div>
              <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <p class="text-sm font-bold text-slate-600">الشقق المسددة</p>
                <p class="text-2xl font-extrabold text-slate-900 mt-1">${stats.paidCount} / 24</p>
              </div>
              <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <p class="text-sm font-bold text-amber-800">غير مسددة / متأخرة</p>
                <p class="text-2xl font-extrabold text-amber-700 mt-1">${stats.unpaidCount} شقة</p>
              </div>
            </div>
          </div>

          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-xl font-extrabold text-slate-900">📲 إيصالات InstaPay قيد المراجعة (${pendingReceipts.length})</h3>
            </div>

            ${pendingReceipts.length === 0
              ? `<p class="text-center text-slate-500 py-6 bg-slate-50 rounded-2xl">لا توجد إيصالات بانتظار المراجعة حالياً.</p>`
              : `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  ${pendingReceipts.map(r => `
                    <div class="p-4 rounded-2xl border-2 border-amber-300 bg-amber-50/40 flex flex-col justify-between gap-3">
                      <div class="flex items-start justify-between gap-3">
                        <div>
                          <span class="px-3 py-1 rounded-xl bg-slate-900 text-white font-bold text-sm">شقة ${r.aptNumber}</span>
                          <h4 class="text-lg font-extrabold text-slate-900 mt-2">${r.ownerName}</h4>
                          <p class="text-base text-slate-700">الشهر: <strong>${r.month}</strong> • المبلغ: <strong class="text-emerald-700">${r.amount} ج.م</strong></p>
                          <p class="text-xs text-slate-500 mt-1">تاريخ الرفع: ${r.submittedAt}</p>
                        </div>
                        ${r.image ? `<img src="${r.image}" onclick="openReceiptReviewModal('${r.id}')" class="w-20 h-24 object-cover rounded-xl border border-slate-300 cursor-pointer shadow-sm" title="اضغط للتكبير والمراجعة" />` : ''}
                      </div>
                      <div class="flex items-center gap-2 pt-2 border-t border-amber-200/70">
                        <button onclick="openReceiptReviewModal('${r.id}')" class="flex-1 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-base">
                          معاينة وقبول / رفض
                        </button>
                      </div>
                    </div>
                  `).join('')}
                </div>`
            }
          </div>

          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="text-xl font-extrabold text-slate-900">⚠️ تنبيهات الشقق غير المسددة والمتأخرة (${unpaidApts.length})</h3>
                <p class="text-sm text-slate-600">أرسل تذكير السداد مباشرة على واتساب الساكن أو انسخ نص الرسالة</p>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${unpaidApts.map(apt => {
                const rec = getAptCurrentMonthRecord(apt);
                return `
                  <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="font-extrabold text-slate-900">شقة ${apt.number}</span>
                        ${getStatusBadge(rec.status)}
                      </div>
                      <p class="font-bold text-slate-800 mt-1">${apt.ownerName}</p>
                      <p class="text-sm text-slate-600">المبلغ المستحق: <strong>${rec.amount} ج.م</strong> (${rec.month})</p>
                    </div>
                    <div class="flex flex-wrap gap-2">
                      <button onclick="sendReminderWhatsAppForApt(${apt.number})"
                        class="px-3.5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm flex items-center gap-1.5 shadow-sm transition">
                        <span>💬</span>
                        <span>واتساب</span>
                      </button>
                      <button onclick="copyReminderForApt(${apt.number})"
                        class="px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm flex items-center gap-1.5 shadow-sm transition">
                        <span>📋</span>
                        <span>نسخ</span>
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          ${reviewedReceipts.length > 0 ? `
            <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h3 class="text-lg font-extrabold text-slate-900">سجل مراجعة الإيصالات السابقة</h3>
              <div class="space-y-2">
                ${reviewedReceipts.map(r => `
                  <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span class="font-extrabold">شقة ${r.aptNumber} (${r.ownerName})</span>
                      <span class="text-sm text-slate-600 mr-2">• ${r.month} • ${r.amount} ج.م</span>
                      ${r.rejectReason ? `<p class="text-sm text-rose-700 font-bold mt-1">سبب الرفض: ${r.rejectReason}</p>` : ''}
                    </div>
                    <span class="px-3 py-1 rounded-full text-sm font-bold ${r.status === 'مقبول' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                      ${r.status === 'مقبول' ? '✅ تم التأكيد' : '❌ مرفوض'}
                    </span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function openReceiptReviewModal(receiptId) {
      const r = appState.receipts.find(x => x.id === receiptId);
      if (!r) return;

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">مراجعة إيصال InstaPay — شقة ${r.aptNumber}</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <div class="p-5 overflow-y-auto space-y-4">
          <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 grid grid-cols-2 gap-3 text-base">
            <div><span class="text-slate-500">الساكن:</span> <strong class="block">${r.ownerName}</strong></div>
            <div><span class="text-slate-500">الشهر:</span> <strong class="block">${r.month}</strong></div>
            <div><span class="text-slate-500">المبلغ المدفوع:</span> <strong class="block text-emerald-700 text-lg">${r.amount} ج.م</strong></div>
            <div><span class="text-slate-500">تاريخ الرفع:</span> <strong class="block">${r.submittedAt}</strong></div>
          </div>

          ${r.image
            ? `<div class="rounded-2xl border border-slate-300 overflow-hidden bg-slate-100 flex justify-center">
                <img src="${r.image}" class="max-h-[360px] w-auto object-contain" alt="صورة الإيصال" />
               </div>`
            : `<p class="text-center p-6 bg-slate-100 rounded-2xl text-slate-500">لا توجد صورة مرفقة للإيصال.</p>`
          }

          <div class="space-y-3 pt-2">
            <button onclick="approveReceipt('${r.id}')" class="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg shadow-sm">
              ✅ قبول الإيصال وتأكيد سداد الشقة
            </button>

            <div class="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
              <label class="block text-sm font-bold text-rose-900">في حالة الرفض، اكتب السبب للساكن:</label>
              <div class="flex gap-2">
                <input type="text" id="rejectReasonInput" placeholder="مثلاً: الصورة غير واضحة أو المبلغ ناقص..."
                  class="flex-1 px-3.5 py-2.5 rounded-xl border border-rose-300 bg-white text-base" />
                <button onclick="rejectReceipt('${r.id}')" class="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-base shrink-0">
                  ❌ رفض الإيصال
                </button>
              </div>
            </div>
          </div>
        </div>
      `);
    }

    function approveReceipt(receiptId) {
      const r = appState.receipts.find(x => x.id === receiptId);
      if (!r) return;
      r.status = 'مقبول';

      const apt = appState.apartments.find(a => a.number === r.aptNumber);
      if (apt) {
        let rec = apt.paymentHistory.find(h => h.month === r.month);
        if (!rec) {
          rec = { month: r.month, amount: r.amount, status: 'مسدد', paidDate: '', method: '' };
          apt.paymentHistory.unshift(rec);
        }
        rec.status = 'مسدد';
        rec.amount = r.amount;
        rec.paidDate = new Date().toISOString().split('T')[0];
        rec.method = 'InstaPay';
      }

      addNotification(`تم تأكيد سداد شقة ${r.aptNumber} عن شهر ${r.month} بنجاح ✅`, `apt_${r.aptNumber}`);
      saveState();
      closeModal();
      renderApp();
      showToast(`تم قبول الإيصال وتحديث حالة شقة ${r.aptNumber} إلى "مسدد" ✅`);
    }

    function rejectReceipt(receiptId) {
      const r = appState.receipts.find(x => x.id === receiptId);
      if (!r) return;
      const reason = document.getElementById('rejectReasonInput').value.trim() || 'يرجى مراجعة بيانات التحويل وإعادة رفع الإيصال';
      r.status = 'مرفوض';
      r.rejectReason = reason;

      addNotification(`تم رفض إيصال الدفع لشقة ${r.aptNumber}: ${reason}`, `apt_${r.aptNumber}`);
      saveState();
      closeModal();
      renderApp();
      showToast(`تم رفض الإيصال وإرسال الملاحظة للساكن`, 'error');
    }

    /*************************************************************************
     * 14. شاشات الساكن (شقتي + تعديل البيانات وكلمة المرور + الدفع عبر InstaPay)
     *************************************************************************/
    function renderResidentHome() {
      if (!currentUser.isAuthenticated || !currentUser.aptNumber) return renderResidentLoginPrompt();
      const apt = appState.apartments.find(a => a.number === currentUser.aptNumber);
      if (!apt) return renderResidentLoginPrompt();
      const rec = getAptCurrentMonthRecord(apt);
      const myReceipts = appState.receipts.filter(r => r.aptNumber === apt.number);
      const allPhones = Array.from(new Set([apt.phone, ...(apt.altPhones || [])].filter(Boolean)));

      return `
        <div class="space-y-6">
          <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="px-4 py-1.5 rounded-2xl bg-slate-900 text-white font-extrabold text-lg">شقة رقم ${apt.number}</span>
                  <button onclick="pullStateFromCloud(true)" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm">🔄 تحديث البيانات</button>
                  <button onclick="openResidentProfileEditModal(${apt.number})" class="px-3.5 py-1.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm">✏️ تعديل بياناتي وكلمة المرور</button>
                  <button onclick="sendApartmentPasswordViaWhatsApp(${apt.number})" class="px-3.5 py-1.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-sm">💬 إرسال بياناتي على واتساب</button>
                  <button onclick="logoutResidentSession()" class="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-sm">تسجيل خروج</button>
                </div>
                <h2 class="text-2xl font-extrabold text-slate-900 mt-3">${apt.ownerName}</h2>
                <p class="text-base text-slate-600 mt-1">📱 ${allPhones.length ? allPhones.join(' / ') : 'غير مسجل'} • ${apt.occupancyType} (${apt.residentsCount} أفراد)</p>
                <p class="text-sm text-slate-700 mt-1">💼 جهة العمل: <strong>${apt.workplace && apt.workplace.trim() ? apt.workplace : 'غير محدد'}</strong></p>
              </div>
              <div class="text-left">
                ${getStatusBadge(rec.status)}
                <p class="text-sm text-slate-500 mt-2">اشتراك ${appState.settings.currentMonth}: <strong>${rec.amount} ج.م</strong></p>
              </div>
            </div>

            ${rec.status !== 'مسدد' ? `
              <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                <p class="font-bold text-amber-900">⚠️ اشتراك شهر ${appState.settings.currentMonth} غير مسدد بعد.</p>
                <button onclick="setActiveTab('pay_instapay')" class="px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-base">
                  ادفع الآن عبر InstaPay
                </button>
              </div>
            ` : ''}
          </div>

          ${myReceipts.length > 0 ? `
            <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h3 class="text-lg font-extrabold text-slate-900">📲 إيصالات InstaPay الخاصة بشقتك</h3>
              ${myReceipts.map(r => `
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p class="font-bold text-slate-900">شهر ${r.month} — مبلغ ${r.amount} ج.م</p>
                    <p class="text-sm text-slate-500">تاريخ الرفع: ${r.submittedAt}</p>
                    ${r.rejectReason ? `<p class="text-sm text-rose-700 font-bold mt-1">ملاحظة الإدارة: ${r.rejectReason}</p>` : ''}
                  </div>
                  <span class="px-3.5 py-1.5 rounded-full text-sm font-bold ${
                    r.status === 'قيد المراجعة' ? 'bg-amber-100 text-amber-800' :
                    r.status === 'مقبول' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }">
                    ${r.status}
                  </span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 class="text-lg font-extrabold text-slate-900">📅 سجل اشتراكاتك الشهرية</h3>
            <div class="overflow-x-auto rounded-2xl border border-slate-200">
              <table class="w-full text-right">
                <thead class="bg-slate-100 text-slate-700 text-sm">
                  <tr>
                    <th class="py-3 px-4">الشهر</th>
                    <th class="py-3 px-4">المبلغ</th>
                    <th class="py-3 px-4">الحالة</th>
                    <th class="py-3 px-4">تاريخ الدفع</th>
                    <th class="py-3 px-4">الطريقة</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${apt.paymentHistory.map(h => `
                    <tr>
                      <td class="py-3 px-4 font-bold">${h.month}</td>
                      <td class="py-3 px-4 font-bold">${h.amount} ج.م</td>
                      <td class="py-3 px-4">${getStatusBadge(h.status)}</td>
                      <td class="py-3 px-4 text-slate-600">${h.paidDate}</td>
                      <td class="py-3 px-4 text-slate-600">${h.method}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    function openResidentProfileEditModal(aptNum) {
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">✏️ تعديل بيانات شقة ${apt.number} وكلمة المرور</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 hover:bg-slate-300 font-bold text-lg">✕</button>
        </div>
        <form onsubmit="saveResidentProfileEdit(event, ${apt.number})" class="p-5 overflow-y-auto space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block font-bold text-sm text-slate-700 mb-1">الاسم</label>
              <input type="text" id="resEditName" required value="${apt.ownerName}"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-sm text-slate-700 mb-1">رقم التليفون</label>
              <input type="tel" id="resEditPhone" value="${apt.phone}"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-sm text-slate-700 mb-1">رقم تليفون إضافي (اختياري)</label>
              <input type="tel" id="resEditAltPhone" value="${(apt.altPhones && apt.altPhones[1]) ? apt.altPhones[1] : ''}" placeholder="01xxxxxxxxx"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-sm text-slate-700 mb-1">جهة العمل</label>
              <input type="text" id="resEditWorkplace" value="${apt.workplace || ''}" placeholder="أدخل جهة العمل..."
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-sm text-slate-700 mb-1">الصفة</label>
              <select id="resEditOccupancy" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base">
                <option value="مالك" ${apt.occupancyType === 'مالك' ? 'selected' : ''}>مالك</option>
                <option value="مستأجر" ${apt.occupancyType === 'مستأجر' ? 'selected' : ''}>مستأجر</option>
              </select>
            </div>
            <div>
              <label class="block font-bold text-sm text-slate-700 mb-1">عدد السكان</label>
              <input type="number" id="resEditResidents" min="1" max="20" value="${apt.residentsCount || 1}"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-sm text-slate-700 mb-1">كلمة المرور الحالية (للتحقق)</label>
              <input type="password" id="resCurrentPass" required placeholder="أدخل الباسوورد الحالي..."
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-sm text-slate-700 mb-1">كلمة مرور جديدة (اختياري)</label>
              <input type="password" id="resNewPass" minlength="4" placeholder="اتركها فارغة للإبقاء على الحالية"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div class="sm:col-span-2">
              <label class="block font-bold text-sm text-slate-700 mb-1">ملاحظات شخصية</label>
              <input type="text" id="resEditNotes" value="${apt.notes || ''}" placeholder="أي ملاحظات..."
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base" />
            </div>
          </div>
          <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg">
            حفظ التعديلات ومزامنتها ☁️
          </button>
        </form>
      `, 'max-w-xl');
    }

    function renderResidentSettingsScreen() {
      if (!currentUser.isAuthenticated || !currentUser.aptNumber) return renderResidentLoginPrompt();
      const apt = appState.apartments.find(a => a.number === currentUser.aptNumber);
      if (!apt) return renderResidentLoginPrompt();
      const resType = getAptResidencyType(apt);
      const currentFee = getAptMonthlyFee(apt);

      return `
        <div class="max-w-2xl mx-auto space-y-6">
          <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h2 class="text-2xl font-extrabold text-slate-900">⚙️ إعدادات الحساب والبيانات الشخصية</h2>
              <span class="px-3.5 py-1.5 rounded-2xl bg-slate-900 text-white font-extrabold text-base">شقة ${apt.number}</span>
            </div>
            <p class="text-sm text-slate-600">
              يمكنك هنا تعديل بياناتك الشخصية وكلمة المرور الخاصة بشقتك فقط. (قيمة الاشتراك وحالة السداد تُدار بواسطة إدارة العمارة).
            </p>
          </div>

          <div class="bg-slate-100/80 p-4 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div class="p-3 rounded-xl bg-white border border-slate-200">
              <span class="text-slate-500 block">حالة الإقامة المسجلة</span>
              <strong class="text-base font-extrabold text-slate-900">${resType}</strong>
            </div>
            <div class="p-3 rounded-xl bg-white border border-slate-200">
              <span class="text-slate-500 block">قيمة الاشتراك الشهري</span>
              <strong class="text-base font-extrabold text-primary-700">${currentFee} ج.م / شهر</strong>
            </div>
          </div>

          <form onsubmit="saveResidentProfileEdit(event, ${apt.number})" class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 class="text-lg font-extrabold text-slate-900">👤 تعديل بياناتي الشخصية</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">الاسم الكامل</label>
                <input type="text" id="resEditName" required value="${apt.ownerName}"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">رقم التليفون الأساسي</label>
                <input type="tel" id="resEditPhone" value="${apt.phone || ''}"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">رقم تليفون إضافي (اختياري)</label>
                <input type="tel" id="resEditAltPhone" value="${(apt.altPhones && apt.altPhones[1]) ? apt.altPhones[1] : ''}" placeholder="01xxxxxxxxx"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">جهة العمل</label>
                <input type="text" id="resEditWorkplace" value="${apt.workplace || ''}" placeholder="أدخل جهة العمل..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">الصفة</label>
                <select id="resEditOccupancy" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base">
                  <option value="مالك" ${apt.occupancyType === 'مالك' ? 'selected' : ''}>مالك</option>
                  <option value="مستأجر" ${apt.occupancyType === 'مستأجر' ? 'selected' : ''}>مستأجر</option>
                </select>
              </div>
              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">عدد السكان</label>
                <input type="number" id="resEditResidents" min="1" max="20" value="${apt.residentsCount || 1}"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
              </div>
              <div class="sm:col-span-2">
                <label class="block font-bold text-sm text-slate-700 mb-1">ملاحظات شخصية</label>
                <input type="text" id="resEditNotes" value="${apt.notes || ''}" placeholder="أي ملاحظات..."
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-base" />
              </div>
            </div>

            <div class="pt-4 border-t border-slate-200 space-y-3">
              <h3 class="text-lg font-extrabold text-slate-900">🔐 تأكيد الهوية وتغيير كلمة المرور</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block font-bold text-sm text-slate-700 mb-1">كلمة المرور الحالية (مطلوبة للحفظ)</label>
                  <input type="password" id="resCurrentPass" required placeholder="أدخل كلمة المرور الحالية..."
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
                </div>
                <div>
                  <label class="block font-bold text-sm text-slate-700 mb-1">كلمة مرور جديدة (اختياري)</label>
                  <input type="password" id="resNewPass" minlength="4" placeholder="اتركها فارغة للإبقاء على الحالية"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-base" />
                </div>
              </div>
            </div>

            <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg shadow-sm">
              حفظ بياناتي الشخصية ومزامنتها ☁️
            </button>
          </form>
        </div>
      `;
    }

    function saveResidentProfileEdit(e, aptNum) {
      e.preventDefault();
      const apt = appState.apartments.find(a => a.number === aptNum);
      if (!apt) return;

      const currentPassInput = document.getElementById('resCurrentPass').value.trim();
      if (!apt.password || currentPassInput !== String(apt.password).trim()) {
        showToast('كلمة المرور الحالية غير صحيحة', 'error');
        return;
      }

      const newPassInput = document.getElementById('resNewPass').value.trim();
      if (newPassInput) {
        if (newPassInput.length < 4) {
          showToast('كلمة المرور الجديدة يجب أن تكون 4 أحرف أو أرقام على الأقل', 'error');
          return;
        }
        apt.password = newPassInput;
        apt.passwordUpdatedAt = new Date().toLocaleString('ar-EG');
      }

      const cleanedPhone = normalizeEgyptianPhone(document.getElementById('resEditPhone').value);
      const altPhoneEl = document.getElementById('resEditAltPhone');
      const cleanedAltPhone = altPhoneEl ? normalizeEgyptianPhone(altPhoneEl.value) : '';
      const occEl = document.getElementById('resEditOccupancy');

      apt.ownerName = document.getElementById('resEditName').value.trim();
      apt.phone = cleanedPhone;
      apt.altPhones = Array.from(new Set([cleanedPhone, cleanedAltPhone].filter(Boolean)));
      apt.workplace = document.getElementById('resEditWorkplace').value.trim();
      if (occEl && (occEl.value === 'مالك' || occEl.value === 'مستأجر')) {
        apt.occupancyType = occEl.value;
      }
      apt.residentsCount = parseInt(document.getElementById('resEditResidents').value, 10) || 1;
      apt.notes = document.getElementById('resEditNotes').value.trim();

      saveState();
      closeModal();
      renderApp();
      showToast('تم حفظ بياناتك الشخصية وكلمة المرور ومزامنتها بنجاح ✅');
    }

    function renderResidentPayScreen() {
      if (!currentUser.isAuthenticated || !currentUser.aptNumber) return renderResidentLoginPrompt();
      const apt = appState.apartments.find(a => a.number === currentUser.aptNumber);
      if (!apt) return renderResidentLoginPrompt();
      const months = getMonthsList();
      return `
        <div class="max-w-2xl mx-auto space-y-6">
          <div class="bg-gradient-to-br from-indigo-700 to-primary-700 text-white p-6 rounded-3xl shadow-md space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="text-2xl font-extrabold">الدفع عبر InstaPay</h2>
              <span class="text-3xl">💳</span>
            </div>
            <p class="text-indigo-100 text-base">حوّل قيمة الاشتراك الشهري على عنوان InstaPay الخاص بالعمارة ثم ارفع صورة الإيصال بالأسفل:</p>

            <div class="bg-white/15 backdrop-blur-sm p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 border border-white/25">
              <div>
                <span class="text-xs text-indigo-100 block">عنوان InstaPay العمارة:</span>
                <strong class="text-lg sm:text-xl font-extrabold tracking-wide" dir="ltr">${appState.settings.instapayAddress}</strong>
              </div>
              <button onclick="copyTextToClipboard('${appState.settings.instapayAddress}', 'تم نسخ عنوان InstaPay بنجاح 📋')"
                class="px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-indigo-50 font-extrabold text-base shadow-sm">
                📋 نسخ العنوان
              </button>
            </div>
          </div>

          <form onsubmit="submitInstapayReceipt(event)" class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 class="text-xl font-extrabold text-slate-900">📤 رفع صورة إيصال التحويل</h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-bold text-slate-800 mb-1.5">رقم الشقة</label>
                <input type="text" readonly value="شقة ${apt.number} — ${apt.ownerName}"
                  class="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-slate-700 font-bold text-base" />
              </div>
              <div>
                <label class="block font-bold text-slate-800 mb-1.5">الشهر المطلوب سداده</label>
                <select id="receiptMonth" class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base">
                  ${months.map(m => `<option value="${m}" ${m === appState.settings.currentMonth ? 'selected' : ''}>${m}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block font-bold text-slate-800 mb-1.5">المبلغ المحوّل (ج.م)</label>
                <input type="number" id="receiptAmount" required value="${getAptMonthlyFee(apt)}" min="1"
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-lg" />
              </div>
              <div class="sm:col-span-2">
                <label class="block font-bold text-slate-800 mb-1.5">صورة إيصال الدفع من تطبيق InstaPay</label>
                <input type="file" id="receiptFileInput" accept="image/*" required
                  class="w-full p-3 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-base" />
              </div>
            </div>

            <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg shadow-sm transition">
              إرسال الإيصال للمراجعة والتأكيد
            </button>
          </form>
        </div>
      `;
    }

    function submitInstapayReceipt(e) {
      e.preventDefault();
      const apt = appState.apartments.find(a => a.number === currentUser.aptNumber);
      const monthEl = document.getElementById('receiptMonth');
      const month = (monthEl && monthEl.value) ? monthEl.value : appState.settings.currentMonth;
      const amount = parseFloat(document.getElementById('receiptAmount').value) || getAptMonthlyFee(apt);
      const fileInput = document.getElementById('receiptFileInput');
      const file = fileInput.files[0];

      compressImageFile(file, (imgData) => {
        const newRec = {
          id: 'REC-' + Date.now(),
          aptNumber: apt.number,
          ownerName: apt.ownerName,
          month,
          amount,
          status: 'قيد المراجعة',
          submittedAt: new Date().toLocaleString('ar-EG'),
          rejectReason: '',
          image: imgData
        };
        appState.receipts.unshift(newRec);
        addNotification(`إيصال InstaPay جديد قيد المراجعة من شقة ${apt.number} (${apt.ownerName})`, 'admin');
        saveState();
        setActiveTab('my_apt');
        showToast('تم إرسال الإيصال بنجاح وهو الآن "قيد المراجعة" لدى اتحاد الملاك ✅');
      });
    }

    /*************************************************************************
     * 15. شاشة طلبات الصيانة بالأيقونات
     *************************************************************************/
    function renderMaintenanceScreen() {
      const list = currentUser.role === 'admin'
        ? appState.maintenance
        : currentUser.aptNumber
        ? appState.maintenance.filter(m => m.aptNumber === currentUser.aptNumber || m.aptNumber === 'عام')
        : appState.maintenance;

      return `
        <div class="space-y-6">
          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-2xl font-extrabold text-slate-900">طلبات الصيانة</h2>
              <p class="text-base text-slate-600">اختر تصنيف الصيانة بالأيقونات وتابع حالة التنفيذ</p>
            </div>
            <button onclick="openNewMaintenanceModal()" class="px-5 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-base shadow-sm flex items-center gap-2">
              <span>➕</span>
              <span>طلب صيانة جديد</span>
            </button>
          </div>

          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h3 class="text-lg font-extrabold text-slate-900">اختر تصنيف لإنشاء طلب صيانة سريع:</h3>
              ${currentUser.role === 'admin' ? `
                <button onclick="setActiveTab('settings')" class="text-sm font-bold text-primary-700 hover:underline">⚙️ تعديل أو إضافة تصنيفات الصيانة</button>
              ` : ''}
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              ${getMaintenanceCategories().map(cat => `
                <button onclick="openNewMaintenanceModal('${cat.id}')"
                  class="p-4 rounded-2xl border-2 border-slate-200 hover:border-primary-500 hover:bg-primary-50/60 bg-slate-50 flex flex-col items-center justify-center gap-2 text-center transition">
                  <span class="text-3xl">${cat.icon}</span>
                  <span class="font-extrabold text-base text-slate-800 leading-tight">${cat.label}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="space-y-3">
            <h3 class="text-xl font-extrabold text-slate-900">سجل طلبات الصيانة (${list.length})</h3>
            ${list.length === 0
              ? `<div class="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500">لا توجد طلبات صيانة مسجلة.</div>`
              : list.map(m => {
                  const mntCats = getMaintenanceCategories();
                  const cat = mntCats.find(c => c.id === m.categoryId) || mntCats[mntCats.length - 1];
                  const statusColor = m.status === 'تم'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    : m.status === 'جاري التنفيذ'
                    ? 'bg-blue-100 text-blue-800 border-blue-200'
                    : 'bg-amber-100 text-amber-800 border-amber-200';

                  return `
                    <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div class="flex items-start gap-4">
                        <div class="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-3xl shrink-0">
                          ${cat.icon}
                        </div>
                        <div class="space-y-1">
                          <div class="flex flex-wrap items-center gap-2">
                            <h4 class="text-lg font-extrabold text-slate-900">${cat.label}</h4>
                            <span class="px-3 py-0.5 rounded-xl bg-slate-900 text-white text-sm font-bold">شقة ${m.aptNumber}</span>
                            <span class="px-3 py-0.5 rounded-full text-sm font-bold border ${statusColor}">${m.status}</span>
                          </div>
                          <p class="text-base text-slate-700">${m.description}</p>
                          <div class="flex flex-wrap items-center gap-4 text-sm text-slate-500 pt-1">
                            <span>📅 ${m.createdAt}</span>
                            ${m.cost > 0 ? `<span class="font-bold text-rose-700">💰 التكلفة: ${m.cost} ج.م</span>` : ''}
                          </div>
                          ${m.image ? `<img src="${m.image}" onclick="openImagePreviewModal('${m.image}')" class="mt-2 w-24 h-24 object-cover rounded-xl border border-slate-300 cursor-pointer" />` : ''}
                        </div>
                      </div>

                      ${currentUser.role === 'admin' ? `
                        <div class="flex flex-wrap items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 shrink-0">
                          <button onclick="openEditMaintenanceAdminModal('${m.id}')" class="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base">
                            تحديث الحالة / التكلفة
                          </button>
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')
            }
          </div>
        </div>
      `;
    }

    function openNewMaintenanceModal(selectedCatId = 'beautification') {
      const defaultApt = currentUser.aptNumber || 1;

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">➕ تقديم طلب صيانة جديد</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <form onsubmit="submitNewMaintenance(event)" class="p-5 overflow-y-auto space-y-4">
          <div>
            <label class="block font-bold text-slate-800 mb-2">1. اختر تصنيف الصيانة:</label>
            <input type="hidden" id="mntCatId" value="${selectedCatId}" />
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5" id="mntCatPicker">
              ${getMaintenanceCategories().map(c => `
                <button type="button" onclick="selectMntCategory('${c.id}')" id="catBtn_${c.id}"
                  class="p-3 rounded-2xl border-2 text-right flex items-center gap-2.5 transition ${
                    c.id === selectedCatId ? 'border-primary-600 bg-primary-50 font-extrabold text-primary-900' : 'border-slate-200 bg-white font-bold text-slate-700'
                  }">
                  <span class="text-2xl">${c.icon}</span>
                  <span class="text-sm sm:text-base leading-tight">${c.label}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-800 mb-1">2. رقم الشقة</label>
              <input type="number" id="mntAptNum" min="1" max="24" required value="${defaultApt}" ${currentUser.role === 'resident' && currentUser.aptNumber ? 'readonly' : ''}
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base ${currentUser.role === 'resident' && currentUser.aptNumber ? 'bg-slate-100' : ''}" />
            </div>
            <div>
              <label class="block font-bold text-slate-800 mb-1">صورة للمشكلة (اختياري)</label>
              <input type="file" id="mntImageInput" accept="image/*"
                class="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm" />
            </div>
          </div>

          <div>
            <label class="block font-bold text-slate-800 mb-1">3. وصف المشكلة بالتفصيل</label>
            <textarea id="mntDesc" rows="3" required placeholder="اكتب تفاصيل العطل أو الصيانة المطلوبة..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 text-base"></textarea>
          </div>

          <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg">
            إرسال طلب الصيانة
          </button>
        </form>
      `, 'max-w-2xl');
    }

    function selectMntCategory(catId) {
      const hiddenInput = document.getElementById('mntCatId');
      if (hiddenInput) hiddenInput.value = catId;
      getMaintenanceCategories().forEach(c => {
        const btn = document.getElementById(`catBtn_${c.id}`);
        if (!btn) return;
        btn.className = `p-3 rounded-2xl border-2 text-right flex items-center gap-2.5 transition ${
          c.id === catId ? 'border-primary-600 bg-primary-50 font-extrabold text-primary-900' : 'border-slate-200 bg-white font-bold text-slate-700'
        }`;
      });
    }

    function submitNewMaintenance(e) {
      e.preventDefault();
      const categoryId = document.getElementById('mntCatId').value;
      const aptNumber = parseInt(document.getElementById('mntAptNum').value, 10) || 1;
      const description = document.getElementById('mntDesc').value.trim();
      const file = document.getElementById('mntImageInput').files[0];

      compressImageFile(file, (imgData) => {
        const mntCats = getMaintenanceCategories();
        const cat = mntCats.find(c => c.id === categoryId) || mntCats[0];
        appState.maintenance.unshift({
          id: 'MNT-' + Date.now(),
          aptNumber,
          categoryId,
          description,
          status: 'جديد',
          cost: 0,
          createdAt: new Date().toISOString().split('T')[0],
          image: imgData
        });
        addNotification(`طلب صيانة جديد (${cat.label}) من شقة ${aptNumber}`, 'admin');
        saveState();
        closeModal();
        renderApp();
        showToast('تم تسجيل طلب الصيانة بنجاح ✅');
      });
    }

    function openEditMaintenanceAdminModal(mntId) {
      const m = appState.maintenance.find(x => x.id === mntId);
      if (!m) return;
      const mntCats = getMaintenanceCategories();
      const cat = mntCats.find(c => c.id === m.categoryId) || mntCats[mntCats.length - 1];

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">تحديث طلب صيانة: ${cat.icon} ${cat.label}</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <form onsubmit="saveMaintenanceAdminUpdate(event, '${m.id}')" class="p-5 space-y-4">
          <p class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-base text-slate-700">${m.description}</p>

          <div>
            <label class="block font-bold text-slate-800 mb-1.5">حالة الطلب</label>
            <select id="adminMntStatus" class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base">
              <option value="جديد" ${m.status === 'جديد' ? 'selected' : ''}>جديد</option>
              <option value="جاري التنفيذ" ${m.status === 'جاري التنفيذ' ? 'selected' : ''}>جاري التنفيذ</option>
              <option value="تم" ${m.status === 'تم' ? 'selected' : ''}>تم التنفيذ ✅</option>
            </select>
          </div>

          <div>
            <label class="block font-bold text-slate-800 mb-1.5">تكلفة الصيانة (ج.م) — اتركها 0 إذا لم توجد تكلفة</label>
            <input type="number" id="adminMntCost" min="0" value="${m.cost || 0}"
              class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-lg" />
          </div>

          <label class="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 cursor-pointer">
            <input type="checkbox" id="addCostToExpenses" class="w-5 h-5 accent-primary-600" />
            <span class="font-bold text-emerald-900 text-base">إضافة هذه التكلفة تلقائياً إلى سجل المصاريف</span>
          </label>

          <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg">
            حفظ التحديث
          </button>
        </form>
      `, 'max-w-lg');
    }

    function saveMaintenanceAdminUpdate(e, mntId) {
      e.preventDefault();
      const m = appState.maintenance.find(x => x.id === mntId);
      if (!m) return;

      const newStatus = document.getElementById('adminMntStatus').value;
      const newCost = parseFloat(document.getElementById('adminMntCost').value) || 0;
      const addToExp = document.getElementById('addCostToExpenses').checked;

      m.status = newStatus;
      m.cost = newCost;

      if (addToExp && newCost > 0) {
        const mntCats = getMaintenanceCategories();
        const cat = mntCats.find(c => c.id === m.categoryId) || { label: 'صيانة' };
        appState.expenses.unshift({
          id: 'EXP-' + Date.now(),
          date: new Date().toISOString().split('T')[0],
          category: 'سباكة وكهرباء عامة',
          amount: newCost,
          description: `صيانة (${cat.label}) — شقة ${m.aptNumber}: ${m.description}`,
          image: ''
        });
      }

      saveState();
      closeModal();
      renderApp();
      showToast('تم تحديث حالة وتكلفة طلب الصيانة بنجاح ✅');
    }

    /*************************************************************************
     * 16. شاشة المصاريف والتقرير الشهري وتصدير Excel
     *************************************************************************/
    function renderExpensesScreen() {
      const stats = calculateFinancialSummary();
      const byCategory = {};
      appState.expenses.forEach(ex => {
        byCategory[ex.category] = (byCategory[ex.category] || 0) + Number(ex.amount || 0);
      });

      return `
        <div class="space-y-6">
          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-2xl font-extrabold text-slate-900">المصاريف والتقرير المالي</h2>
              <p class="text-base text-slate-600">إجمالي المصروفات: <strong class="text-rose-700">${stats.totalExpenses.toLocaleString()} ج.م</strong> • الرصيد المتاح: <strong class="text-emerald-700">${stats.currentBalance.toLocaleString()} ج.م</strong></p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="openNewExpenseModal()" class="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base">
                + تسجيل مصروف جديد
              </button>
              <button onclick="exportMonthlyExcel()" class="px-5 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-base">
                📥 تصدير التقرير Excel
              </button>
            </div>
          </div>

          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 class="text-lg font-extrabold text-slate-900">📊 توزيع المصاريف حسب التصنيف</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              ${Object.entries(byCategory).map(([cat, total]) => `
                <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p class="text-sm font-bold text-slate-600">${cat}</p>
                  <p class="text-xl font-extrabold text-slate-900 mt-1">${total.toLocaleString()} ج.م</p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 class="text-lg font-extrabold text-slate-900">🧾 سجل المصروفات (${appState.expenses.length})</h3>
            <div class="overflow-x-auto rounded-2xl border border-slate-200">
              <table class="w-full text-right">
                <thead class="bg-slate-100 text-slate-700 text-sm">
                  <tr>
                    <th class="py-3.5 px-4">التاريخ</th>
                    <th class="py-3.5 px-4">التصنيف</th>
                    <th class="py-3.5 px-4">الوصف</th>
                    <th class="py-3.5 px-4">المبلغ</th>
                    <th class="py-3.5 px-4">الفاتورة</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                  ${appState.expenses.map(ex => `
                    <tr>
                      <td class="py-3.5 px-4 text-slate-600 whitespace-nowrap">${ex.date}</td>
                      <td class="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">${ex.category}</td>
                      <td class="py-3.5 px-4 text-slate-700">${ex.description}</td>
                      <td class="py-3.5 px-4 font-extrabold text-rose-700 whitespace-nowrap">${Number(ex.amount).toLocaleString()} ج.م</td>
                      <td class="py-3.5 px-4">
                        ${ex.image
                          ? `<button onclick="openImagePreviewModal('${ex.image}')" class="px-3 py-1 rounded-xl bg-primary-50 text-primary-700 font-bold text-sm border border-primary-200">عرض الفاتورة</button>`
                          : `<span class="text-slate-400 text-sm">لا توجد</span>`
                        }
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    function openNewExpenseModal() {
      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">🧾 تسجيل مصروف جديد</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <form onsubmit="submitNewExpense(event)" class="p-5 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-800 mb-1">التاريخ</label>
              <input type="date" id="expDate" required value="${new Date().toISOString().split('T')[0]}"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
            <div>
              <label class="block font-bold text-slate-800 mb-1">التصنيف</label>
              <select id="expCat" class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base">
                ${getExpenseCategories().map(c => `<option value="${c}">${c}</option>`).join('')}
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="block font-bold text-slate-800 mb-1">المبلغ (ج.م)</label>
              <input type="number" id="expAmount" required min="1" placeholder="أدخل المبلغ..."
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-lg" />
            </div>
            <div class="sm:col-span-2">
              <label class="block font-bold text-slate-800 mb-1">الوصف / البيان</label>
              <input type="text" id="expDesc" required placeholder="تفاصيل المصروف..."
                class="w-full px-4 py-3 rounded-xl border border-slate-300 text-base" />
            </div>
            <div class="sm:col-span-2">
              <label class="block font-bold text-slate-800 mb-1">صورة الفاتورة (اختياري)</label>
              <input type="file" id="expFile" accept="image/*"
                class="w-full p-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm" />
            </div>
          </div>
          <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg">
            حفظ المصروف
          </button>
        </form>
      `, 'max-w-lg');
    }

    function submitNewExpense(e) {
      e.preventDefault();
      const date = document.getElementById('expDate').value;
      const category = document.getElementById('expCat').value;
      const amount = parseFloat(document.getElementById('expAmount').value) || 0;
      const description = document.getElementById('expDesc').value.trim();
      const file = document.getElementById('expFile').files[0];

      compressImageFile(file, (imgData) => {
        appState.expenses.unshift({
          id: 'EXP-' + Date.now(),
          date,
          category,
          amount,
          description,
          image: imgData
        });
        saveState();
        closeModal();
        renderApp();
        showToast('تم تسجيل المصروف بنجاح ✅');
      });
    }

    function formatExcelCell(val) {
      const str = String(val === undefined || val === null ? '' : val).replace(/\r?\n/g, ' ');
      return `"${str.replace(/"/g, '""')}"`;
    }

    function generateStructuredExcelCsv(stateObj = appState) {
      const buildingName = (stateObj && stateObj.settings && stateObj.settings.buildingName) || 'زهرة العاصمة 319';
      const currentMonth = (stateObj && stateObj.settings && stateObj.settings.currentMonth) || 'ديسمبر 2026';
      const stats = calculateFinancialSummary();
      const rows = [];

      rows.push([`تقرير عمارة ${buildingName}`, `الشهر: ${currentMonth}`, `تاريخ التصدير: ${new Date().toISOString().split('T')[0]}`].map(formatExcelCell).join(','));
      rows.push([]);
      rows.push(['البند المالي', 'القيمة', 'ملاحظات'].map(formatExcelCell).join(','));
      rows.push(['إجمالي التحصيل الكلي', `${stats.totalCollectedAll} ج.م`, `محصّل ${currentMonth}: ${stats.collectedCurrentMonth} ج.م`].map(formatExcelCell).join(','));
      rows.push(['إجمالي المصاريف', `${stats.totalExpenses} ج.م`, `عدد البنود: ${(stateObj.expenses || []).length}`].map(formatExcelCell).join(','));
      rows.push(['الرصيد الحالي بالصندوق', `${stats.currentBalance} ج.م`, `المتأخرات المستحقة: ${stats.overdueTotal} ج.م`].map(formatExcelCell).join(','));
      rows.push(['موقف الشقق هذا الشهر', `${stats.paidCount} مسددة / ${stats.unpaidCount} غير مسددة`, `إجمالي الشقق: ${(stateObj.apartments || []).length}`].map(formatExcelCell).join(','));
      rows.push([]);

      rows.push(['أولاً: كشف الشقق والاشتراكات'].map(formatExcelCell).join(','));
      rows.push([
        'رقم الشقة',
        'الاسم',
        'رقم الهاتف',
        'جهة العمل',
        'حالة الإقامة',
        'الصفة',
        `حالة السداد (${currentMonth})`,
        'المبلغ المخصص (ج.م)',
        'تاريخ الدفع',
        'طريقة الدفع',
        'ملاحظات'
      ].map(formatExcelCell).join(','));

      (stateObj.apartments || []).forEach(apt => {
        const rec = getAptCurrentMonthRecord(apt);
        const resType = getAptResidencyType(apt);
        const fee = getAptMonthlyFee(apt);
        rows.push([
          apt.number,
          apt.ownerName,
          apt.phone,
          apt.workplace || '',
          resType,
          apt.occupancyType,
          rec.status,
          rec.status === 'مسدد' ? rec.amount : fee,
          rec.paidDate,
          rec.method,
          apt.notes || ''
        ].map(formatExcelCell).join(','));
      });

      rows.push([]);

      rows.push(['ثانياً: سجل المصروفات'].map(formatExcelCell).join(','));
      rows.push(['التاريخ', 'التصنيف', 'البيان / الوصف', 'المبلغ (ج.م)'].map(formatExcelCell).join(','));
      (stateObj.expenses || []).forEach(ex => {
        rows.push([
          ex.date,
          ex.category,
          ex.description,
          Number(ex.amount || 0)
        ].map(formatExcelCell).join(','));
      });

      rows.push([]);

      rows.push(['ثالثاً: سجل طلبات الصيانة'].map(formatExcelCell).join(','));
      rows.push(['التاريخ', 'رقم الشقة', 'التصنيف', 'الحالة', 'التكلفة (ج.م)', 'الوصف'].map(formatExcelCell).join(','));
      const mntCats = getMaintenanceCategories();
      (stateObj.maintenance || []).forEach(m => {
        const cat = mntCats.find(c => c.id === m.categoryId) || { label: 'أخرى' };
        rows.push([
          m.createdAt || '',
          m.aptNumber || '',
          cat.label,
          m.status || '',
          Number(m.cost || 0),
          m.description || ''
        ].map(formatExcelCell).join(','));
      });

      const safeBuildingSlug = buildingName.replace(/\s+/g, '_');
      const safeMonthSlug = currentMonth.replace(/\s+/g, '_');
      return {
        filename: `تقرير_${safeBuildingSlug}_${safeMonthSlug}.csv`,
        csvContent: '\uFEFF' + rows.join('\n')
      };
    }

    function exportMonthlyExcel() {
      const { filename, csvContent } = generateStructuredExcelCsv(appState);
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('تم تصدير التقرير المنظم بصيغة Excel بنجاح 📥');
    }

    /*************************************************************************
     * 17.5 الأقسام / التصنيفات المخصصة (Custom Categories مثل الشقق والتحصيل)
     *************************************************************************/
    const SUGGESTED_CAT_ICONS = ['📂', '🏦', '🚗', '🛡️', '🌿', '⚡', '🚰', '🏗️', '📦', '🎉', '📋', '🔑'];

    function openCreateCategoryModal(editCatId = null) {
      const existing = editCatId ? getCustomCategories().find(c => c.id === editCatId) : null;
      const selectedIcon = existing ? existing.icon : '📂';

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">${existing ? '✏️ تعديل القسم' : '➕ إنشاء قسم / تصنيف جديد'}</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <form onsubmit="saveCustomCategory(event, ${existing ? `'${existing.id}'` : 'null'})" class="p-5 space-y-4 overflow-y-auto">
          <div>
            <label class="block font-bold text-slate-800 mb-1.5">اسم القسم (يظهر في القائمة الرئيسية بجانب الشقق والتحصيل)</label>
            <input type="text" id="customCatName" required value="${existing ? existing.name : ''}" placeholder="مثلاً: الجراج والسيارات، صندوق الطوارئ، الأمن والحراسة..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
          </div>

          <div>
            <label class="block font-bold text-slate-800 mb-1.5">اختر أيقونة القسم</label>
            <input type="hidden" id="customCatIcon" value="${selectedIcon}" />
            <div class="flex flex-wrap gap-2">
              ${SUGGESTED_CAT_ICONS.map(ic => `
                <button type="button" onclick="selectCustomCatIcon('${ic}')" id="ccIcon_${ic}"
                  class="w-11 h-11 rounded-xl border-2 text-2xl flex items-center justify-center transition ${
                    ic === selectedIcon ? 'border-primary-600 bg-primary-50' : 'border-slate-200 bg-white'
                  }">
                  ${ic}
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <label class="block font-bold text-slate-800 mb-1.5">وصف مختصر للقسم</label>
            <input type="text" id="customCatDesc" value="${existing ? (existing.description || '') : ''}" placeholder="وصف يوضح الغرض من هذا القسم..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 text-base" />
          </div>

          <label class="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 cursor-pointer">
            <input type="checkbox" id="customCatVisible" ${!existing || existing.visibleToResidents !== false ? 'checked' : ''} class="w-5 h-5 accent-primary-600" />
            <span class="font-bold text-emerald-950 text-base">إظهار هذا القسم للجيران أيضاً (للاطلاع والمتابعة)</span>
          </label>

          <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg">
            ${existing ? 'حفظ تعديلات القسم' : 'إنشاء القسم ومزامنته ☁️'}
          </button>
        </form>
      `, 'max-w-lg');
    }

    function selectCustomCatIcon(icon) {
      document.getElementById('customCatIcon').value = icon;
      SUGGESTED_CAT_ICONS.forEach(ic => {
        const btn = document.getElementById(`ccIcon_${ic}`);
        if (!btn) return;
        btn.className = `w-11 h-11 rounded-xl border-2 text-2xl flex items-center justify-center transition ${
          ic === icon ? 'border-primary-600 bg-primary-50' : 'border-slate-200 bg-white'
        }`;
      });
    }

    function saveCustomCategory(e, editCatId) {
      e.preventDefault();
      const name = document.getElementById('customCatName').value.trim();
      const icon = document.getElementById('customCatIcon').value || '📂';
      const description = document.getElementById('customCatDesc').value.trim();
      const visibleToResidents = document.getElementById('customCatVisible').checked;

      if (!Array.isArray(appState.customCategories)) appState.customCategories = [];

      if (editCatId) {
        const cat = appState.customCategories.find(c => c.id === editCatId);
        if (cat) {
          cat.name = name;
          cat.icon = icon;
          cat.description = description;
          cat.visibleToResidents = visibleToResidents;
        }
        saveState();
        closeModal();
        renderApp();
        showToast('تم تعديل بيانات القسم بنجاح ✅');
      } else {
        const newId = 'cat_' + Date.now();
        appState.customCategories.push({
          id: newId,
          name,
          icon,
          description,
          visibleToResidents,
          items: []
        });
        saveState();
        closeModal();
        setActiveTab(`custom_${newId}`);
        showToast(`تم إنشاء قسم "${name}" وإضافته للقائمة الرئيسية ✅`);
      }
    }

    function deleteCustomCategory(catId) {
      appState.customCategories = getCustomCategories().filter(c => c.id !== catId);
      saveState();
      activeTab = 'dashboard';
      renderApp();
      showToast('تم حذف القسم بنجاح', 'info');
    }

    function renderCustomCategoryScreen(catId) {
      const cat = getCustomCategories().find(c => c.id === catId);
      if (!cat) {
        activeTab = 'dashboard';
        return renderAdminDashboard();
      }
      const items = Array.isArray(cat.items) ? cat.items : [];
      const totalAmount = items.reduce((s, it) => s + (Number(it.amount) || 0), 0);

      return `
        <div class="space-y-6">
          <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-start gap-3.5">
              <span class="w-14 h-14 rounded-2xl bg-primary-50 border border-primary-200 flex items-center justify-center text-3xl shrink-0">${cat.icon || '📂'}</span>
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <h2 class="text-2xl font-extrabold text-slate-900">${cat.name}</h2>
                  <span class="text-xs font-bold px-2.5 py-1 rounded-full ${cat.visibleToResidents !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}">
                    ${cat.visibleToResidents !== false ? '👁️ مرئي للجيران' : '🔒 للأدمن فقط'}
                  </span>
                </div>
                <p class="text-base text-slate-600 mt-1">${cat.description || 'قسم مخصص لإدارة ومتابعة بنود العمارة'}</p>
              </div>
            </div>

            ${currentUser.role === 'admin' ? `
              <div class="flex flex-wrap gap-2">
                <button onclick="openNewCustomItemModal('${cat.id}')" class="px-5 py-3 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-base shadow-sm">
                  + إضافة بند جديد
                </button>
                <button onclick="openCreateCategoryModal('${cat.id}')" class="px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base">
                  ✏️ تعديل القسم
                </button>
                <button onclick="deleteCustomCategory('${cat.id}')" class="px-4 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-base">
                  🗑️ حذف
                </button>
              </div>
            ` : ''}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <p class="text-sm font-bold text-slate-500">عدد البنود المسجلة</p>
              <p class="text-2xl font-extrabold text-slate-900 mt-1">${items.length} بند</p>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200">
              <p class="text-sm font-bold text-slate-500">إجمالي المبالغ في هذا القسم</p>
              <p class="text-2xl font-extrabold text-primary-700 mt-1">${totalAmount.toLocaleString()} ج.م</p>
            </div>
          </div>

          <div class="space-y-3">
            ${items.length === 0
              ? `<div class="bg-white p-8 rounded-3xl border border-slate-200 text-center text-slate-500 text-lg">لا توجد بنود مسجلة في هذا القسم بعد.</div>`
              : items.map((it, idx) => `
                  <div class="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
                    <div class="space-y-1">
                      <div class="flex items-center gap-2 flex-wrap">
                        <h3 class="text-lg font-extrabold text-slate-900">${it.title}</h3>
                        ${it.status ? `<span class="px-3 py-0.5 rounded-full text-sm font-bold bg-emerald-100 text-emerald-800">${it.status}</span>` : ''}
                      </div>
                      ${it.subtitle ? `<p class="text-base text-slate-700">${it.subtitle}</p>` : ''}
                      ${it.notes ? `<p class="text-sm text-slate-500">${it.notes}</p>` : ''}
                      <div class="flex items-center gap-4 text-sm text-slate-500 pt-1">
                        <span>📅 ${it.date || '-'}</span>
                        ${Number(it.amount) > 0 ? `<span class="font-extrabold text-primary-700">💰 ${Number(it.amount).toLocaleString()} ج.م</span>` : ''}
                      </div>
                    </div>
                    ${currentUser.role === 'admin' ? `
                      <button onclick="deleteCustomCategoryItem('${cat.id}', ${idx})" class="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-sm border border-rose-200">
                        حذف البند
                      </button>
                    ` : ''}
                  </div>
                `).join('')
            }
          </div>
        </div>
      `;
    }

    function openNewCustomItemModal(catId) {
      const cat = getCustomCategories().find(c => c.id === catId);
      if (!cat) return;

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">+ إضافة بند في "${cat.name}"</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <form onsubmit="submitNewCustomItem(event, '${cat.id}')" class="p-5 space-y-4">
          <div>
            <label class="block font-bold text-slate-800 mb-1">العنوان / البيان (أو رقم الشقة)</label>
            <input type="text" id="ccItemTitle" required placeholder="مثلاً: شقة 4 — اشتراك الجراج، أو بند صيانة..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-800 mb-1">المبلغ (ج.م) — اختياري</label>
              <input type="number" id="ccItemAmount" min="0" value="0"
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-base" />
            </div>
            <div>
              <label class="block font-bold text-slate-800 mb-1">الحالة</label>
              <input type="text" id="ccItemStatus" value="مفعل" placeholder="مسدد / قيد التنفيذ / مكتمل..."
                class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
            </div>
          </div>
          <div>
            <label class="block font-bold text-slate-800 mb-1">ملاحظات وتفاصيل إضافية</label>
            <input type="text" id="ccItemNotes" placeholder="أي تفاصيل إضافية..."
              class="w-full px-4 py-3 rounded-xl border border-slate-300 text-base" />
          </div>
          <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg">
            حفظ البند ومزامنته ☁️
          </button>
        </form>
      `, 'max-w-lg');
    }

    function submitNewCustomItem(e, catId) {
      e.preventDefault();
      const cat = getCustomCategories().find(c => c.id === catId);
      if (!cat) return;
      if (!Array.isArray(cat.items)) cat.items = [];

      cat.items.unshift({
        id: 'ITEM-' + Date.now(),
        title: document.getElementById('ccItemTitle').value.trim(),
        amount: parseFloat(document.getElementById('ccItemAmount').value) || 0,
        status: document.getElementById('ccItemStatus').value.trim(),
        notes: document.getElementById('ccItemNotes').value.trim(),
        date: new Date().toISOString().split('T')[0]
      });

      saveState();
      closeModal();
      renderApp();
      showToast('تمت إضافة البند ومزامنته بنجاح ✅');
    }

    function deleteCustomCategoryItem(catId, idx) {
      const cat = getCustomCategories().find(c => c.id === catId);
      if (!cat || !Array.isArray(cat.items)) return;
      cat.items.splice(idx, 1);
      saveState();
      renderApp();
      showToast('تم حذف البند', 'info');
    }

    function openBulkUpdateAptsModal() {
      const resFee = Number(appState.settings.residentFee) || 100;
      const nonResFee = Number(appState.settings.nonResidentFee) || 50;

      openModal(`
        <div class="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <h2 class="text-xl font-extrabold text-slate-900">⚡ تعديل جماعي سريع للشقق والاشتراكات</h2>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <div class="p-5 space-y-4">
          <p class="text-base text-slate-600">تطبيق إجراء سريع على جميع الشقق الـ 24 لشهر <strong>${appState.settings.currentMonth}</strong>:</p>
          <div class="grid grid-cols-1 gap-3">
            <button onclick="applyBulkResidencyFees()" class="p-4 rounded-2xl bg-primary-50 hover:bg-primary-100 border border-primary-200 text-right font-extrabold text-primary-950">
              🏠 تطبيق اشتراك الشقق المقيمة (${resFee} ج.م) وغير المقيمة (${nonResFee} ج.م) ومزامنته
            </button>
            <button onclick="applyBulkStatusForUnpaid('متأخر')" class="p-4 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-right font-extrabold text-rose-900">
              ⚠️ تحويل جميع الشقق "غير المسددة" هذا الشهر إلى حالة "متأخر"
            </button>
            <button onclick="applyBulkStatusForUnpaid('غير مسدد')" class="p-4 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-right font-extrabold text-amber-900">
              ⏳ إعادة جميع الشقق "المتأخرة" هذا الشهر إلى حالة "غير مسدد"
            </button>
          </div>
        </div>
      `, 'max-w-lg');
    }

    function applyBulkResidencyFees() {
      const resFee = Number(appState.settings.residentFee) || 100;
      const nonResFee = Number(appState.settings.nonResidentFee) || 50;
      appState.apartments.forEach(apt => {
        const resType = getAptResidencyType(apt);
        const targetFee = resType === 'غير مقيمة' ? nonResFee : resFee;
        syncAptFeeAcrossHistory(apt, targetFee);
      });
      saveState();
      closeModal();
      renderApp();
      showToast(`تم تطبيق ومزامنة اشتراك المقيمة (${resFee} ج.م) وغير المقيمة (${nonResFee} ج.م) على كل التطبيق ✅`);
    }

    function applyBulkStatusForUnpaid(newStatus) {
      appState.apartments.forEach(apt => {
        const rec = getAptCurrentMonthRecord(apt);
        if (rec.status !== 'مسدد') rec.status = newStatus;
      });
      saveState();
      closeModal();
      renderApp();
      showToast(`تم تحديث حالة الشقق غير المسددة إلى "${newStatus}" ✅`);
    }

    /*************************************************************************
     * 18. لوحة التحكم الشاملة والإعدادات (إدارة الأدمن + خصائص العمارة + السحابة)
     *************************************************************************/
    function renderSettingsScreen() {
      const s = appState.settings;
      const cfg = s.cloudSync || DEFAULT_CLOUD_CONFIG;
      const months = getMonthsList();
      const mntCats = getMaintenanceCategories();
      const expCats = getExpenseCategories();
      const customCats = getCustomCategories();
      const adminList = getAdminApartmentsList();

      return `
        <div class="max-w-3xl mx-auto space-y-6">
          <div class="bg-white p-6 rounded-3xl border-2 border-indigo-200 shadow-sm space-y-4">
            <div>
              <h2 class="text-xl font-extrabold text-slate-900">🛡️ إدارة صلاحيات الأدمن (شقة 4 الأدمن الأساسي)</h2>
              <p class="text-sm text-slate-600 mt-1">
                <strong>شقة 4</strong> هي الأدمن الأساسي للتطبيق دائماً. يمكنك جعل أي شقة أخرى أدمن عند الحاجة أو إزالة صلاحية الأدمن عنها.
              </p>
            </div>

            <form onsubmit="handleGrantAdminForm(event)" class="flex flex-col sm:flex-row gap-2.5">
              <input type="number" id="grantAdminAptInput" min="1" max="24" required placeholder="أدخل رقم شقة لمنحها صلاحية الأدمن (1 - 24)..."
                class="flex-1 px-4 py-3 rounded-xl border border-slate-300 font-bold text-base" />
              <button type="submit" class="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base shrink-0">
                + جعل الشقة أدمن
              </button>
            </form>

            <div class="space-y-2.5 pt-2">
              <h3 class="text-sm font-extrabold text-slate-700">قائمة الشقق ذات صلاحية الأدمن حالياً:</h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${adminList.map(num => {
                  const apt = appState.apartments.find(a => a.number === num);
                  const isPrimary = num === PRIMARY_ADMIN_APT;
                  return `
                    <div class="p-3.5 rounded-2xl ${isPrimary ? 'bg-primary-50/70 border border-primary-200' : 'bg-slate-50 border border-slate-200'} flex items-center justify-between gap-2">
                      <div>
                        <p class="font-extrabold text-slate-900">شقة ${num} ${isPrimary ? '<span class="text-xs px-2 py-0.5 rounded-full bg-primary-700 text-white mr-1">أدمن أساسي</span>' : '<span class="text-xs px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 mr-1">أدمن مضاف</span>'}</p>
                        <p class="text-xs text-slate-600 mt-0.5">${apt ? apt.ownerName : ''}</p>
                      </div>
                      ${isPrimary
                        ? `<span class="text-xs font-bold text-primary-800">ثابت</span>`
                        : `<button type="button" onclick="revokeAdminFromApartment(${num})" class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-extrabold text-xs">✕ إزالة الأدمن</button>`
                      }
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-3xl border-2 border-primary-200 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 class="text-xl font-extrabold text-slate-900">📂 الأقسام الرئيسية المخصصة (مثل الشقق والتحصيل)</h2>
                <p class="text-sm text-slate-600">أنشئ أقساماً جديدة تظهر في شريط التنقل العلوي لتنظيم أي ملفات أو اشتراكات إضافية.</p>
              </div>
              <button type="button" onclick="openCreateCategoryModal()" class="px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-sm">
                ➕ إنشاء قسم جديد
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${customCats.length === 0
                ? `<p class="col-span-full text-slate-500 text-sm bg-slate-50 p-4 rounded-2xl text-center">لا توجد أقسام مخصصة بعد. اضغط على "إنشاء قسم جديد".</p>`
                : customCats.map(c => `
                    <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                      <div class="flex items-center gap-2.5">
                        <span class="text-2xl">${c.icon || '📂'}</span>
                        <div>
                          <p class="font-extrabold text-slate-900">${c.name}</p>
                          <p class="text-xs text-slate-500">${(c.items || []).length} بند • ${c.visibleToResidents !== false ? 'مرئي للجيران' : 'للأدمن فقط'}</p>
                        </div>
                      </div>
                      <div class="flex items-center gap-1">
                        <button type="button" onclick="setActiveTab('custom_${c.id}')" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold">فتح</button>
                        <button type="button" onclick="openCreateCategoryModal('${c.id}')" class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-bold">✏️</button>
                        <button type="button" onclick="deleteCustomCategory('${c.id}')" class="px-2.5 py-1.5 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">✕</button>
                      </div>
                    </div>
                  `).join('')
              }
            </div>
          </div>

          <form onsubmit="saveBuildingSettings(event)" class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 class="text-2xl font-extrabold text-slate-900">⚙️ التحكم في خصائص العمارة والتحصيل</h2>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-bold text-slate-800 mb-1.5">اسم العمارة (يظهر في العنوان والتقارير)</label>
                <input type="text" id="setBuildingName" required value="${s.buildingName || 'زهرة العاصمة 319'}"
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-base" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1.5">شعار (Logo) العمارة</label>
                <div class="flex items-center gap-2.5">
                  <div class="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center text-2xl overflow-hidden shrink-0">
                    ${renderBuildingLogoContent('').inner}
                  </div>
                  <button type="button" onclick="openLogoPickerModal()" class="flex-1 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-900 font-extrabold text-sm">
                    🖼️ تغيير شعار العمارة
                  </button>
                </div>
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1.5">اشتراك الشقة المقيمة الافتراضي (ج.م)</label>
                <input type="number" id="setResidentFee" min="0" required value="${s.residentFee || 100}"
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-base text-emerald-700" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1.5">اشتراك الشقة غير المقيمة الافتراضي (ج.م)</label>
                <input type="number" id="setNonResidentFee" min="0" required value="${s.nonResidentFee || 50}"
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 font-extrabold text-base text-amber-700" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1.5">الشهر النشط للتحصيل</label>
                <select id="setCurrentMonth" class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base">
                  ${months.map(m => `<option value="${m}" ${m === s.currentMonth ? 'selected' : ''}>${m}</option>`).join('')}
                </select>
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1.5">عنوان الدفع InstaPay</label>
                <input type="text" id="setInstapay" required value="${s.instapayAddress || ''}" dir="ltr"
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base text-left" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1.5">هاتف InstaPay / الإدارة</label>
                <input type="tel" id="setInstapayPhone" value="${s.instapayPhone || ''}" dir="ltr"
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base text-left" />
              </div>

              <div>
                <label class="block font-bold text-slate-800 mb-1.5">رمز الإدارة الاحتياطي (Admin PIN)</label>
                <input type="text" id="setAdminPin" value="${s.adminPin || '1234'}" dir="ltr"
                  class="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-base text-left" />
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div class="flex items-center justify-between flex-wrap gap-2">
                <h3 class="font-extrabold text-slate-900">☁️ إعدادات المزامنة السحابية</h3>
                <label class="inline-flex items-center gap-2 font-bold text-sm text-emerald-900 cursor-pointer">
                  <input type="checkbox" id="setCloudEnabled" ${cfg.enabled ? 'checked' : ''} class="w-4 h-4 accent-primary-600" />
                  <span>تفعيل المزامنة التلقائية</span>
                </label>
              </div>

              <div>
                <label class="block font-bold text-sm text-slate-700 mb-1">مزود السحابة</label>
                <select id="setCloudProvider" onchange="toggleCloudProviderFields(this.value)"
                  class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-bold text-sm">
                  <option value="rest" ${cfg.provider !== 'supabase' ? 'selected' : ''}>JSONBin / REST API</option>
                  <option value="supabase" ${cfg.provider === 'supabase' ? 'selected' : ''}>Supabase</option>
                </select>
              </div>

              <div id="cloudRestFields" class="${cfg.provider === 'supabase' ? 'hidden' : ''} space-y-3">
                <div>
                  <label class="block font-bold text-sm text-slate-700 mb-1">رابط REST / JSONBin URL</label>
                  <input type="url" id="setRestUrl" value="${cfg.restUrl || ''}" dir="ltr"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-mono text-left" />
                </div>
                <div>
                  <label class="block font-bold text-sm text-slate-700 mb-1">مفتاح API Key</label>
                  <input type="password" id="setRestApiKey" value="${cfg.restApiKey || ''}" dir="ltr"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-mono text-left" />
                </div>
              </div>

              <div id="cloudSupabaseFields" class="${cfg.provider === 'supabase' ? '' : 'hidden'} space-y-3">
                <div>
                  <label class="block font-bold text-sm text-slate-700 mb-1">رابط مشروع Supabase (Project URL)</label>
                  <input type="url" id="setSupabaseUrl" value="${cfg.supabaseUrl || ''}" dir="ltr" placeholder="https://xxxx.supabase.co"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-mono text-left" />
                </div>
                <div>
                  <label class="block font-bold text-sm text-slate-700 mb-1">مفتاح anon public key</label>
                  <input type="password" id="setSupabaseKey" value="${cfg.supabaseKey || ''}" dir="ltr" placeholder="eyJhbGciOi..."
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-mono text-left" />
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block font-bold text-sm text-slate-700 mb-1">اسم الجدول (Table)</label>
                    <input type="text" id="setSupabaseTable" value="${cfg.supabaseTable || 'building_319_state'}" dir="ltr"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-mono text-left" />
                  </div>
                  <div>
                    <label class="block font-bold text-sm text-slate-700 mb-1">معرف السجل (Record ID)</label>
                    <input type="text" id="setCloudRecordId" value="${cfg.recordId || 'main_state'}" dir="ltr"
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-mono text-left" />
                  </div>
                </div>
              </div>

              <div class="flex flex-wrap gap-2 pt-1">
                <button type="button" onclick="pullStateFromCloud(true)" class="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-sm">
                  ⬇️ سحب من السحابة الآن
                </button>
                <button type="button" onclick="pushStateToCloud(appState, true)" class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm">
                  ⬆️ رفع للسحابة الآن
                </button>
              </div>
            </div>

            <button type="submit" class="w-full py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-extrabold text-lg">
              حفظ كافة الإعدادات ومزامنتها ☁️
            </button>
          </form>

          <div class="bg-white p-6 rounded-3xl border-2 border-emerald-200 shadow-sm space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 class="text-xl font-extrabold text-slate-900">📋 تعديل شامل لبيانات وتفاصيل جميع الشقق (1 إلى 24)</h2>
                <p class="text-sm text-slate-600">عدّل أسماء السكان، أرقام الهواتف، جهات العمل، حالة الإقامة، الاشتراكات، وكلمات المرور مباشرة من مكان واحد.</p>
              </div>
              <button type="button" onclick="saveAllApartmentsDirectoryTable()" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-sm">
                💾 حفظ جميع تعديلات الشقق
              </button>
            </div>

            <div class="overflow-x-auto rounded-2xl border border-slate-200 max-h-[520px]">
              <table class="w-full text-right border-collapse text-sm">
                <thead class="bg-slate-100 text-slate-800 sticky top-0 z-10">
                  <tr>
                    <th class="py-3 px-2.5 whitespace-nowrap">شقة</th>
                    <th class="py-3 px-2.5 min-w-[160px]">اسم الساكن / المالك</th>
                    <th class="py-3 px-2.5 min-w-[130px]">الهاتف</th>
                    <th class="py-3 px-2.5 min-w-[140px]">جهة العمل</th>
                    <th class="py-3 px-2.5 min-w-[115px]">الإقامة</th>
                    <th class="py-3 px-2.5 min-w-[95px]">الاشتراك</th>
                    <th class="py-3 px-2.5 min-w-[115px]">الباسوورد</th>
                    <th class="py-3 px-2.5 whitespace-nowrap">تفاصيل</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 bg-white">
                  ${appState.apartments.map(apt => {
                    const resType = getAptResidencyType(apt);
                    const fee = getAptMonthlyFee(apt);
                    return `
                      <tr class="hover:bg-slate-50">
                        <td class="py-2 px-2.5 font-extrabold text-slate-900 whitespace-nowrap">#${apt.number}</td>
                        <td class="py-2 px-2">
                          <input type="text" id="bulkAptName_${apt.number}" value="${apt.ownerName || ''}"
                            class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-bold text-slate-900" />
                        </td>
                        <td class="py-2 px-2">
                          <input type="tel" id="bulkAptPhone_${apt.number}" value="${apt.phone || ''}"
                            class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-bold text-slate-900" />
                        </td>
                        <td class="py-2 px-2">
                          <input type="text" id="bulkAptWork_${apt.number}" value="${apt.workplace || ''}" placeholder="جهة العمل..."
                            class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-slate-800" />
                        </td>
                        <td class="py-2 px-2">
                          <select id="bulkAptRes_${apt.number}" onchange="onBulkTableResidencyChange(${apt.number}, this.value)"
                            class="w-full px-2 py-1.5 rounded-lg border border-slate-300 font-bold text-slate-800">
                            <option value="مقيمة" ${resType === 'مقيمة' ? 'selected' : ''}>مقيمة</option>
                            <option value="غير مقيمة" ${resType === 'غير مقيمة' ? 'selected' : ''}>غير مقيمة</option>
                          </select>
                        </td>
                        <td class="py-2 px-2">
                          <input type="number" id="bulkAptFee_${apt.number}" min="0" value="${fee}"
                            class="w-full px-2 py-1.5 rounded-lg border border-primary-300 font-extrabold text-primary-800" />
                        </td>
                        <td class="py-2 px-2">
                          <input type="text" id="bulkAptPass_${apt.number}" value="${apt.password || ''}" placeholder="فارغ"
                            class="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-slate-800" />
                        </td>
                        <td class="py-2 px-2.5 whitespace-nowrap">
                          <button type="button" onclick="openApartmentDetailsModal(${apt.number})"
                            class="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs">
                            ملف كامل
                          </button>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h2 class="text-xl font-extrabold text-slate-900">🎛️ تخصيص قوائم التطبيق (الصيانة، المصاريف، الشهور)</h2>

            <div class="space-y-2.5">
              <h3 class="font-extrabold text-slate-800">🔧 تصنيفات الصيانة:</h3>
              <div class="flex flex-wrap gap-2">
                ${mntCats.map((c, idx) => `
                  <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 font-bold text-sm">
                    <span>${c.icon} ${c.label}</span>
                    ${mntCats.length > 1 ? `<button type="button" onclick="removeMntCategory(${idx})" class="text-rose-600 hover:text-rose-800 font-extrabold mr-1">✕</button>` : ''}
                  </span>
                `).join('')}
              </div>
              <div class="flex gap-2 pt-1">
                <input type="text" id="newMntCatIcon" value="🛠️" class="w-14 px-2 py-2 rounded-xl border border-slate-300 text-center text-lg" />
                <input type="text" id="newMntCatLabel" placeholder="اسم تصنيف صيانة جديد..." class="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold" />
                <button type="button" onclick="addMntCategory()" class="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-sm shrink-0">+ إضافة</button>
              </div>
            </div>

            <div class="space-y-2.5 pt-4 border-t border-slate-200">
              <h3 class="font-extrabold text-slate-800">🧾 تصنيفات المصاريف:</h3>
              <div class="flex flex-wrap gap-2">
                ${expCats.map((c, idx) => `
                  <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 font-bold text-sm">
                    <span>${c}</span>
                    ${expCats.length > 1 ? `<button type="button" onclick="removeExpenseCategory(${idx})" class="text-rose-600 hover:text-rose-800 font-extrabold mr-1">✕</button>` : ''}
                  </span>
                `).join('')}
              </div>
              <div class="flex gap-2 pt-1">
                <input type="text" id="newExpCatLabel" placeholder="اسم تصنيف مصروف جديد..." class="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold" />
                <button type="button" onclick="addExpenseCategory()" class="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-sm shrink-0">+ إضافة</button>
              </div>
            </div>

            <div class="space-y-2.5 pt-4 border-t border-slate-200">
              <h3 class="font-extrabold text-slate-800">📅 شهور التحصيل المتاحة:</h3>
              <div class="flex flex-wrap gap-2">
                ${months.map((m, idx) => `
                  <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 font-bold text-sm">
                    <span>${m}</span>
                    ${months.length > 1 ? `<button type="button" onclick="removeMonthOption(${idx})" class="text-rose-600 hover:text-rose-800 font-extrabold mr-1">✕</button>` : ''}
                  </span>
                `).join('')}
              </div>
              <div class="flex gap-2 pt-1">
                <input type="text" id="newMonthLabel" placeholder="مثلاً: أبريل 2027" class="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-bold" />
                <button type="button" onclick="addMonthOption()" class="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-sm shrink-0">+ إضافة شهر</button>
              </div>
            </div>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-rose-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 class="text-lg font-extrabold text-rose-800">🔄 استعادة البيانات الأصلية</h3>
              <p class="text-sm text-slate-600">إعادة تعبئة الـ 24 شقة والبيانات الافتراضية مع تثبيت شقة 4 كأدمن أساسي.</p>
            </div>
            <button type="button" onclick="confirmResetModal()" class="px-5 py-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 font-bold text-base">
              إعادة الضبط
            </button>
          </div>
        </div>
      `;
    }

    function addMntCategory() {
      const icon = (document.getElementById('newMntCatIcon').value || '🛠️').trim();
      const label = document.getElementById('newMntCatLabel').value.trim();
      if (!label) return;
      if (!Array.isArray(appState.maintenanceCategories)) appState.maintenanceCategories = [...DEFAULT_MAINTENANCE_CATEGORIES];
      appState.maintenanceCategories.push({ id: 'mnt_' + Date.now(), label, icon });
      saveState();
      renderApp();
      showToast(`تمت إضافة تصنيف صيانة "${label}" ✅`);
    }

    function removeMntCategory(idx) {
      appState.maintenanceCategories.splice(idx, 1);
      saveState();
      renderApp();
      showToast('تم حذف التصنيف', 'info');
    }

    function addExpenseCategory() {
      const label = document.getElementById('newExpCatLabel').value.trim();
      if (!label) return;
      if (!Array.isArray(appState.expenseCategories)) appState.expenseCategories = [...DEFAULT_EXPENSE_CATEGORIES];
      appState.expenseCategories.push(label);
      saveState();
      renderApp();
      showToast(`تمت إضافة تصنيف مصاريف "${label}" ✅`);
    }

    function removeExpenseCategory(idx) {
      appState.expenseCategories.splice(idx, 1);
      saveState();
      renderApp();
      showToast('تم حذف التصنيف', 'info');
    }

    function addMonthOption() {
      const label = document.getElementById('newMonthLabel').value.trim();
      if (!label) return;
      if (!Array.isArray(appState.monthsList)) appState.monthsList = [...DEFAULT_MONTHS_LIST];
      if (!appState.monthsList.includes(label)) {
        appState.monthsList.unshift(label);
      }
      saveState();
      renderApp();
      showToast(`تمت إضافة شهر "${label}" ✅`);
    }

    function removeMonthOption(idx) {
      appState.monthsList.splice(idx, 1);
      saveState();
      renderApp();
      showToast('تم حذف الشهر من القائمة', 'info');
    }

    function toggleCloudProviderFields(provider) {
      const restBox = document.getElementById('cloudRestFields');
      const supaBox = document.getElementById('cloudSupabaseFields');
      if (!restBox || !supaBox) return;
      if (provider === 'supabase') {
        restBox.classList.add('hidden');
        supaBox.classList.remove('hidden');
      } else {
        restBox.classList.remove('hidden');
        supaBox.classList.add('hidden');
      }
    }

    function saveBuildingSettings(e) {
      e.preventDefault();
      appState.settings.buildingName = (document.getElementById('setBuildingName').value || 'زهرة العاصمة 319').trim();
      const residentFee = parseFloat(document.getElementById('setResidentFee').value);
      const nonResidentFee = parseFloat(document.getElementById('setNonResidentFee').value);
      appState.settings.residentFee = Number.isNaN(residentFee) ? 100 : Math.max(0, residentFee);
      appState.settings.nonResidentFee = Number.isNaN(nonResidentFee) ? 50 : Math.max(0, nonResidentFee);
      appState.settings.monthlyFee = appState.settings.residentFee;
      appState.settings.currentMonth = document.getElementById('setCurrentMonth').value;
      appState.settings.instapayAddress = document.getElementById('setInstapay').value.trim();
      const instapayPhoneEl = document.getElementById('setInstapayPhone');
      if (instapayPhoneEl) {
        appState.settings.instapayPhone = instapayPhoneEl.value.trim();
      }
      appState.settings.adminPin = (document.getElementById('setAdminPin').value || '1234').trim();

      appState.apartments.forEach(apt => {
        if (typeof apt.customMonthlyFee !== 'number' || Number.isNaN(apt.customMonthlyFee)) {
          const resType = getAptResidencyType(apt);
          syncAptFeeAcrossHistory(apt, resType === 'غير مقيمة' ? appState.settings.nonResidentFee : appState.settings.residentFee);
        }
      });

      appState.settings.cloudSync = {
        enabled: document.getElementById('setCloudEnabled').checked,
        provider: document.getElementById('setCloudProvider').value,
        restUrl: (document.getElementById('setRestUrl') ? document.getElementById('setRestUrl').value : '').trim(),
        restApiKey: (document.getElementById('setRestApiKey') ? document.getElementById('setRestApiKey').value : '').trim(),
        supabaseUrl: (document.getElementById('setSupabaseUrl') ? document.getElementById('setSupabaseUrl').value : '').trim(),
        supabaseKey: (document.getElementById('setSupabaseKey') ? document.getElementById('setSupabaseKey').value : '').trim(),
        supabaseTable: (document.getElementById('setSupabaseTable') ? document.getElementById('setSupabaseTable').value : 'building_319_state').trim() || 'building_319_state',
        recordId: (document.getElementById('setCloudRecordId') ? document.getElementById('setCloudRecordId').value : 'main_state').trim() || 'main_state'
      };

      saveState();
      renderApp();
      showToast('تم حفظ إعدادات العمارة والمزامنة بنجاح ✅');
      if (appState.settings.cloudSync.enabled) {
        pushStateToCloud(appState, false);
      }
    }

    function onBulkTableResidencyChange(aptNum, resVal) {
      const feeEl = document.getElementById(`bulkAptFee_${aptNum}`);
      if (!feeEl) return;
      const resFee = Number(appState.settings.residentFee) || 100;
      const nonResFee = Number(appState.settings.nonResidentFee) || 50;
      feeEl.value = resVal === 'غير مقيمة' ? nonResFee : resFee;
    }

    function saveAllApartmentsDirectoryTable() {
      appState.apartments.forEach(apt => {
        const nameEl = document.getElementById(`bulkAptName_${apt.number}`);
        const phoneEl = document.getElementById(`bulkAptPhone_${apt.number}`);
        const workEl = document.getElementById(`bulkAptWork_${apt.number}`);
        const resEl = document.getElementById(`bulkAptRes_${apt.number}`);
        const feeEl = document.getElementById(`bulkAptFee_${apt.number}`);
        const passEl = document.getElementById(`bulkAptPass_${apt.number}`);

        if (nameEl && nameEl.value.trim()) {
          apt.ownerName = nameEl.value.trim();
        }
        if (phoneEl) {
          const cleaned = normalizeEgyptianPhone(phoneEl.value);
          apt.phone = cleaned;
          apt.altPhones = cleaned
            ? Array.from(new Set([cleaned, ...(apt.altPhones || []).slice(1)]))
            : (apt.altPhones || []).slice(1);
        }
        if (workEl) {
          apt.workplace = workEl.value.trim();
        }
        if (resEl) {
          apt.residencyStatus = resEl.value === 'غير مقيمة' ? 'غير مقيمة' : 'مقيمة';
        }
        if (feeEl) {
          const parsedFee = parseFloat(feeEl.value);
          if (!Number.isNaN(parsedFee)) {
            syncAptFeeAcrossHistory(apt, parsedFee);
          }
        }
        if (passEl) {
          apt.password = passEl.value.trim();
        }
      });

      saveState();
      renderApp();
      showToast('تم حفظ جميع تعديلات وتفاصيل الشقق الـ 24 ومزامنتها بنجاح ✅');
    }

    function confirmResetModal() {
      openModal(`
        <div class="p-6 text-center space-y-4">
          <div class="text-4xl">⚠️</div>
          <h3 class="text-xl font-extrabold text-slate-900">هل تريد إعادة ضبط التطبيق للوضع الفعلي النظيف؟</h3>
          <p class="text-base text-slate-600">سيتم ضبط الـ 24 شقة والبيانات المالية على الوضع الفعلي مع تثبيت شقة 4 كأدمن أساسي.</p>
          <div class="flex items-center justify-center gap-3 pt-2">
            <button onclick="resetDemoData()" class="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-base">نعم، أعد الضبط</button>
            <button onclick="closeModal()" class="px-6 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-base">إلغاء</button>
          </div>
        </div>
      `, 'max-w-md');
    }

    function openImagePreviewModal(imgSrc) {
      openModal(`
        <div class="p-4 border-b border-slate-200 flex items-center justify-between">
          <h3 class="font-extrabold text-lg">معاينة الصورة المرفقة</h3>
          <button onclick="closeModal()" class="w-10 h-10 rounded-xl bg-slate-200 font-bold">✕</button>
        </div>
        <div class="p-4 bg-slate-100 flex justify-center overflow-auto">
          <img src="${imgSrc}" class="max-h-[75vh] w-auto rounded-xl" />
        </div>
      `);
    }

    function bindInteractiveControls() {
      const roleBtn = document.querySelector('button[onclick="openRoleSwitcherModal()"]');
      if (roleBtn) {
        roleBtn.onclick = (e) => {
          e.preventDefault();
          openRoleSwitcherModal();
        };
      }

      const notifBtn = document.querySelector('button[onclick="openNotificationsModal()"]');
      if (notifBtn) {
        notifBtn.onclick = (e) => {
          e.preventDefault();
          openNotificationsModal();
        };
      }
    }

    window.addEventListener('DOMContentLoaded', () => {
      try {
        setupRealtimeSyncListeners();
        appState = loadState();
        const savedApt = readLoggedResidentApt();
        if (savedApt) {
          currentUser = resolveUserFromApartment(savedApt);
          activeTab = currentUser.role === 'admin' ? 'dashboard' : 'my_apt';
        } else {
          currentUser = { role: 'resident', aptNumber: null, isAuthenticated: false };
          activeTab = 'my_apt';
        }
        bindInteractiveControls();
        renderApp();
        if (appState && appState.settings && appState.settings.cloudSync && appState.settings.cloudSync.enabled && navigator.onLine !== false) {
          pullStateFromCloud(false);
        }
      } catch (err) {
        showErrorFallback(err && err.message ? err.message : String(err));
      }
    });
  </script>
</body>
</html>