import { Exercise } from '../types/workout';

export const CURATED_EXERCISES: Exercise[] = [
  // Chest
  {
    id: 'db-bench-press',
    name: 'پرس سینه با دمبل',
    bodyPart: 'chest',
    equipment: 'dumbbell',
    target: 'pectorals',
    secondaryMuscles: ['anterior deltoids', 'triceps brachii'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'روی یک نیمکت محکم دراز بکشید و دو دمبل را با دستگیرهٔ رو به پایین، هم‌سطح سینه نگه دارید.',
      'پاها را محکم روی زمین بگذارید، کتف‌ها را جمع کنید و عضلات شکم را سفت کنید.',
      'دمبل‌ها را در یک قوس کنترل‌شده، درست بالای میانهٔ سینه فشار بدید تا دست‌ها کامل باز بشن.',
      'یک لحظه در نقطهٔ اوج انقباض سینه مکث کنید، بدون اینکه دمبل‌ها به هم بخورن.',
      'دمبل‌ها را در ۲ تا ۳ ثانیه پایین بیارید تا کشش مطلوبی در عضلات سینه حس کنید.',
      'با تنفس منظم، به تعداد تکرار برنامه ادامه بدید.'
    ],
    tips: [
      'آرنج‌ها را زاویهٔ ۹۰ درجه از بدن باز نکنید؛ حدود ۴۵ تا ۶۰ درجه نگهشان دارید تا مفصل شانه سالم بمونه.',
      'قوس طبیعی بالای کمر را حفظ کنید و باسن و بالای پشت را چسبیده به نیمکت نگه دارید.'
    ]
  },
  {
    id: 'db-incline-bench-press',
    name: 'پرس بالاسینه با دمبل',
    bodyPart: 'chest',
    equipment: 'dumbbell',
    target: 'upper chest',
    secondaryMuscles: ['clavicular pectoralis', 'anterior deltoids', 'triceps'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'نیمکت قابل‌تنظیم را روی شیب حدود ۳۰ تا ۴۵ درجه بگذارید.',
      'بنشینید و دمبل‌ها را روی ران‌ها بگذارید؛ هنگام خوابیدن، آن‌ها را تا ارتفاع شانه بالا بیارید.',
      'هر دو دمبل را عمودی بالای قسمت بالای سینه فشار بدید، تا جایی که آرنج‌ها نرم قفل بشن.',
      'هنگام پایین آوردن دم بگیرید و دمبل‌ها را آروم پایین بیارید تا هم‌سطح بالای سینه بشن.',
      'با فشار کف دست‌ها، دمبل‌ها را دوباره تا نقطهٔ شروع بالا ببرید.'
    ],
    tips: [
      'شیب نیمکت بیشتر از ۴۵ درجه فشار را از بالای سینه به سرشانهٔ جلویی منتقل می‌کنه.',
      'در تمام مسیر، مچ‌ها را صاف و درست روی ساعد نگه دارید.'
    ]
  },
  {
    id: 'db-chest-fly',
    name: 'فلای سینه با دمبل روی نیمکت صاف',
    bodyPart: 'chest',
    equipment: 'dumbbell',
    target: 'pectorals',
    secondaryMuscles: ['anterior deltoids', 'biceps short head'],
    difficulty: 'beginner',
    gifUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'روی نیمکت صاف دراز بکشید و دمبل‌ها را بالای سینه نگه دارید، به‌طوری که کف دست‌ها رو به هم باشن.',
      'در تمام حرکت، آرنج‌ها را کمی خم و ثابت نگه دارید.',
      'دمبل‌ها را در یک قوس باز به طرفین پایین بیارید تا کشش عمیق و راحتی در سینه حس کنید.',
      'با فشردن سینه، دمبل‌ها را در همان قوس به بالای سینه برگردونید.'
    ],
    tips: [
      'وزنهٔ سبک انتخاب کنید و روی کشش کنترل‌شده تمرکز کنید.',
      'آرنج‌ها را بیش از حد پایین نبرید تا به شانه فشار نیاد.'
    ]
  },
  {
    id: 'db-pushup-to-row',
    name: 'شنا با پارویی دمبل (رنگید)',
    bodyPart: 'chest',
    equipment: 'dumbbell',
    target: 'chest & core',
    secondaryMuscles: ['lats', 'obliques', 'triceps'],
    difficulty: 'advanced',
    gifUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'در وضعیت پلانک شنا قرار بگیرید و دستگیرهٔ دو دمبل شش‌ضلعی را روی زمین بگیرید.',
      'یک شنای عمیق و سفت انجام بدید تا سینه به زمین نزدیک بشه.',
      'بالا بیایید و در نقطهٔ بالا، یک دمبل را تا کنار لگن بکشید و با عضلات میان‌تنه بدن را ثابت نگه دارید.',
      'دمبل را کنترل‌شده پایین بیارید و همین کار را با دست مقابل تکرار کنید.'
    ],
    tips: [
      'پاها را کمی بازتر بگذارید تا چرخش لگن هنگام پارو کمتر بشه.',
      'لگن را هم‌سطح نگه دارید و اجازه ندید کمر شل بشه.'
    ]
  },

  // Back
  {
    id: 'db-single-arm-row',
    name: 'پارو تک‌دست با دمبل',
    bodyPart: 'back',
    equipment: 'dumbbell',
    target: 'latissimus dorsi',
    secondaryMuscles: ['rhomboids', 'biceps', 'posterior deltoids'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'یک زانو و یک دست را روی نیمکت صاف بگذارید و ستون فقرات را خنثی و موازی زمین نگه دارید.',
      'در دست مقابل یک دمبل بگیرید و دست را کامل رها کنید.',
      'آرنج را به‌سمت لگن عقب بکشید و دمبل را نزدیک بدن نگه دارید.',
      'در اوج حرکت مکث کنید و عضلات لت و میانهٔ پشت را محکم منقبض کنید.',
      'دمبل را آروم پایین بیارید تا کشش کامل لت را حس کنید.'
    ],
    tips: [
      'به‌جای دست، با آرنج بکشید تا فشار روی پشت باشه نه جلو بازو.',
      'تنه را ثابت نگه دارید و برای بالا بردن وزنه شانه را تکان ندید.'
    ]
  },
  {
    id: 'db-bent-over-row',
    name: 'پارو خم با دمبل',
    bodyPart: 'back',
    equipment: 'dumbbell',
    target: 'upper back',
    secondaryMuscles: ['lats', 'rear delts', 'core'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'پاها را به اندازهٔ عرض شانه باز کنید و از لگن خم بشید تا تنه حدود ۴۵ درجه بشه.',
      'دمبل‌ها را با دستگیرهٔ رو به پایین یا خنثی آزاد آویزان کنید و ستون فقرات را صاف نگه دارید.',
      'دمبل‌ها را به‌سمت پایین قفسهٔ سینه بکشید و آرنج‌ها را عقب ببرید.',
      'در بالا یک ثانیه کتف‌ها را محکم به هم نزدیک کنید.',
      'کنترل‌شده تا کشیدگی کامل پایین بیارید.'
    ],
    tips: [
      'میان‌تنه را سفت کنید و زانوها را کمی خم نگه دارید تا از کمر محافظت بشه.',
      'گردن را خنثی نگه دارید و به نقطه‌ای حدود یک متر جلوی پا نگاه کنید.'
    ]
  },
  {
    id: 'db-romanian-deadlift',
    name: 'ددلیفت رومانیایی با دمبل',
    bodyPart: 'back',
    equipment: 'dumbbell',
    target: 'lower back & hamstrings',
    secondaryMuscles: ['glutes', 'erector spinae', 'trapezius'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'صاف بایستید و دمبل‌ها را با دستگیرهٔ رو به پایین جلوی ران‌ها نگه دارید.',
      'زانوها را کمی خم نگه دارید، کتف‌ها را عقب بکشید و میان‌تنه را سفت کنید.',
      'از لگن خم بشید و لگن را مستقیم به عقب هل بدید؛ دمبل‌ها روی ساق‌ها سر می‌خورن.',
      'تا جایی پایین برید که کشش عمیقی در همسترینگ حس کنید (معمولاً حدود وسط ساق).',
      'با فشار پاشنه‌ها و جلو دادن باسن، به حالت ایستاده برگردید.'
    ],
    tips: [
      'این حرکت لولای لگنیه، نه اسکوات. هنگام پایین رفتن زانوها را زیاد خم نکنید.',
      'وزنه‌ها را نزدیک بدن نگه دارید تا فشار روی ستون فقرات کمری کم بشه.'
    ]
  },
  {
    id: 'db-pullover',
    name: 'پولاور با دمبل',
    bodyPart: 'back',
    equipment: 'dumbbell',
    target: 'lats & serratus',
    secondaryMuscles: ['chest', 'triceps long head', 'core'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'عمود بر نیمکت صاف دراز بکشید، طوری که بالای پشت روی نیمکت باشه و لگن کمی پایین‌تر.',
      'یک دمبل را با هر دو دست از زیر صفحهٔ بالایی بگیرید و بالای سینه نگه دارید.',
      'دمبل را در یک قوس به پشت سر ببرید و کشش عمیق لت و قفسهٔ سینه را حس کنید.',
      'با عضلات لت، دمبل را از همان قوس به بالای سینه برگردونید.'
    ],
    tips: [
      'آرنج‌ها را کمی خم و در همان زاویه ثابت نگه دارید.',
      'وقتی وزنه به پشت سر می‌ره دم عمیق بگیرید تا قفسهٔ سینه باز بشه.'
    ]
  },

  // Shoulders
  {
    id: 'db-overhead-press',
    name: 'پرس سرشانه نشسته با دمبل',
    bodyPart: 'shoulders',
    equipment: 'dumbbell',
    target: 'anterior deltoid',
    secondaryMuscles: ['triceps', 'upper pectorals', 'trapezius'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'روی نیمکت صاف بنشینید، پشت کاملاً تکیه داشته باشه و دمبل‌ها هم‌سطح شانه باشن.',
      'کف دست‌ها رو به جلو یا کمی به داخل (حدود ۴۵ درجه) باشه.',
      'دمبل‌ها را روان بالا ببرید تا دست‌ها کامل بالای سر قرار بگیرن.',
      'دمبل‌ها را کنترل‌شده تا کنار گوش پایین بیارید و تکرار کنید.'
    ],
    tips: [
      'کمر را از تکیه‌گاه جدا نکنید و شکم را سفت نگه دارید.',
      'دمبل‌ها را در بالا به هم نزنید و در کل مسیر حرکت، فشار روی عضله را حفظ کنید.'
    ]
  },
  {
    id: 'db-lateral-raise',
    name: 'نشر جانب با دمبل',
    bodyPart: 'shoulders',
    equipment: 'dumbbell',
    target: 'lateral deltoid',
    secondaryMuscles: ['supraspinatus', 'upper traps'],
    difficulty: 'beginner',
    gifUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'صاف بایستید و دمبل‌ها را کنار بدن نگه دارید؛ تنه کمی به جلو متمایل باشه.',
      'با آرنج‌های کمی خم، دمبل‌ها را به طرفین بالا ببرید تا موازی زمین بشن.',
      'حرکت را با آرنج‌ها هدایت کنید و انگشت کوچک را کمی بالاتر نگه دارید.',
      'در ارتفاع شانه کمی مکث کنید و بعد آروم کنار بدن برگردونید.'
    ],
    tips: [
      'وزنهٔ متوسط انتخاب کنید و بدن را تاب ندید و شانه‌ها را تا گوش بالا نکشید.',
      'تصور ریختن آب از لیوان در بالای حرکت، فشار را روی سرشانهٔ میانی بیشتر می‌کنه.'
    ]
  },
  {
    id: 'db-arnold-press',
    name: 'پرس آرنولد',
    bodyPart: 'shoulders',
    equipment: 'dumbbell',
    target: 'deltoids',
    secondaryMuscles: ['triceps', 'traps', 'rotator cuff'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'دمبل‌ها را جلوی سینه نگه دارید و کف دست‌ها رو به بدن باشه، مثل بالای حرکت جلو بازو.',
      'هنگام فشار به بالا، مچ‌ها را به بیرون بچرخونید تا در بالا کف دست‌ها رو به جلو بشه.',
      'در حالت کاملاً باز، دست‌ها بالای سر و کف دست‌ها رو به جلو هستن.',
      'هنگام پایین آمدن مسیر را برعکس کنید و به حالت شروع (جلو بازو) برگردید.'
    ],
    tips: [
      'چرخش را در کل مسیر پرس به‌صورت روان انجام بدید، نه ناگهانی در ابتدا یا انتها.',
      'میان‌تنه را سفت نگه دارید تا به عقب خم نشید.'
    ]
  },

  // Upper Arms (Biceps & Triceps)
  {
    id: 'db-bicep-curl',
    name: 'جلو بازو با دمبل',
    bodyPart: 'upper arms',
    equipment: 'dumbbell',
    target: 'biceps brachii',
    secondaryMuscles: ['brachialis', 'forearms'],
    difficulty: 'beginner',
    gifUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'پاها را به اندازهٔ عرض لگن باز کنید و دمبل‌ها را کنار بدن با کف دست رو به جلو نگه دارید.',
      'آرنج‌ها را به تنه بچسبونید و وزنه‌ها را به‌سمت شانه‌ها بالا بیارید.',
      'در اوج حرکت یک شمارش کامل، جلو بازو را محکم منقبض کنید.',
      'دمبل‌ها را آروم و تحت کشش به حالت شروع برگردونید.'
    ],
    tips: [
      'برای بالا بردن وزنه لگن را تاب ندید و از شتاب استفاده نکنید.',
      'در پایین هر تکرار دست‌ها را کامل باز کنید تا کشش کامل بگیرید.'
    ]
  },
  {
    id: 'db-hammer-curl',
    name: 'جلو بازو چکشی با دمبل',
    bodyPart: 'upper arms',
    equipment: 'dumbbell',
    target: 'brachialis & forearms',
    secondaryMuscles: ['biceps brachii', 'brachioradialis'],
    difficulty: 'beginner',
    gifUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'صاف بایستید و دمبل‌ها را با دستگیرهٔ خنثی (کف دست‌ها رو به هم) نگه دارید.',
      'بازوها را ثابت نگه دارید و دمبل‌ها را بالا بیارید تا ساعدها عمودی بشن.',
      'در بالا مکث کنید و عضله را فشار بدید.',
      'دمبل‌ها را کاملاً کنترل‌شده پایین بیارید.'
    ],
    tips: [
      'دستگیرهٔ خنثی فشار زیادی روی براکیالیس و ساعد میاره و ضخامت بازو را بیشتر می‌کنه.',
      'مچ‌ها را در کل تکرار صاف و قفل نگه دارید.'
    ]
  },
  {
    id: 'db-tricep-overhead-extension',
    name: 'پشت بازو بالای سر با دمبل',
    bodyPart: 'upper arms',
    equipment: 'dumbbell',
    target: 'triceps long head',
    secondaryMuscles: ['medial and lateral triceps heads'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'صاف بنشینید و یک دمبل را با دو دست (شکل لوزی، زیر صفحهٔ بالایی) بالای سر نگه دارید.',
      'فقط با خم کردن آرنج‌ها، دمبل را پشت سر پایین ببرید تا کشش پشت بازو را حس کنید.',
      'آرنج‌ها را باز کنید و دمبل را دوباره بالای سر ببرید تا کامل قفل بشه.',
      'در بالای حرکت، پشت بازو را فشار بدید.'
    ],
    tips: [
      'آرنج‌ها را رو به جلو نگه دارید و اجازه ندید به طرفین باز بشن.',
      'شکم را سفت کنید تا کمر بیش از حد گود نشه.'
    ]
  },

  // Upper Legs (Quads & Hamstrings)
  {
    id: 'db-goblet-squat',
    name: 'اسکوات گابلت',
    bodyPart: 'upper legs',
    equipment: 'dumbbell',
    target: 'quadriceps & glutes',
    secondaryMuscles: ['hamstrings', 'calves', 'core'],
    difficulty: 'beginner',
    gifUrl: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'پاها را کمی بازتر از عرض شانه بگذارید و پنجه‌ها را ۱۵ تا ۳۰ درجه به بیرون بچرخونید.',
      'یک دمبل را عمودی جلوی سینه نگه دارید و با دو دست زیر صفحهٔ بالایی بگیرید.',
      'لگن را عقب ببرید و زانوها را خم کنید تا بین پاها پایین برید؛ سینه را بالا نگه دارید.',
      'تا جایی پایین برید که ران‌ها موازی زمین یا کمی پایین‌تر بشن.',
      'با فشار کل کف پا بلند بشید و لگن و زانوها را کامل باز کنید.'
    ],
    tips: [
      'هنگام پایین رفتن، زانوها را در جهت پنجهٔ پا به بیرون هل بدید.',
      'در پایین‌ترین نقطه، آرنج‌ها را داخل زانوها نگه دارید.'
    ]
  },
  {
    id: 'db-walking-lunge',
    name: 'لانژ راه‌رفتنی با دمبل',
    bodyPart: 'upper legs',
    equipment: 'dumbbell',
    target: 'quads & glutes',
    secondaryMuscles: ['hamstrings', 'calves', 'hip stabilizers'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'صاف بایستید و دمبل‌ها را کنار بدن، با دست‌های آزاد نگه دارید.',
      'با پای راست یک گام بزرگ و کنترل‌شده بردارید و هر دو زانو را خم کنید تا لگن پایین بیاد.',
      'تا جایی پایین برید که زانوی عقب نزدیک زمین باشه و ران جلو موازی زمین بشه.',
      'با فشار پاشنهٔ پای راست بلند بشید و با پای چپ گام بعدی را بردارید.'
    ],
    tips: [
      'در هر گام، تنه را صاف و شانه‌ها را عقب نگه دارید.',
      'اجازه ندید زانوی جلو به داخل بیفته؛ آن را در راستای انگشتان میانی پا نگه دارید.'
    ]
  },
  {
    id: 'db-bulgarian-split-squat',
    name: 'اسکوات بلغاری',
    bodyPart: 'upper legs',
    equipment: 'dumbbell',
    target: 'glutes & quads',
    secondaryMuscles: ['hamstrings', 'adductors', 'calves'],
    difficulty: 'advanced',
    gifUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'حدود ۶۰ تا ۹۰ سانتی‌متر جلوی یک نیمکت بایستید و دمبل‌ها را کنار بدن نگه دارید.',
      'روی پای عقب، پشت پا را روی نیمکت بگذارید.',
      'با خم کردن زانو و لگن پای جلو پایین برید تا ران جلو موازی زمین بشه.',
      'با فشار پاشنهٔ پای جلو به حالت شروع برگردید.'
    ],
    tips: [
      'تنه را کمی به جلو خم کنید تا باسن بیشتر درگیر بشه و کمر کمتر فشار ببینه.',
      'قبل از اضافه کردن وزنهٔ سنگین، یک حالت ایستادن پایدار پیدا کنید تا تعادلتون حفظ بشه.'
    ]
  },

  // Waist & Core
  {
    id: 'db-russian-twist',
    name: 'چرخش روسی با وزنه',
    bodyPart: 'waist',
    equipment: 'dumbbell',
    target: 'obliques',
    secondaryMuscles: ['rectus abdominis', 'transverse abdominis', 'hip flexors'],
    difficulty: 'intermediate',
    gifUrl: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'روی زیرانداز بنشینید، زانوها را خم کنید و تنه را تا زاویهٔ ۴۵ درجه به عقب متمایل کنید.',
      'یک دمبل را با دو دست جلوی سینه نگه دارید و پاها را کمی از زمین جدا کنید.',
      'تنه را روان به‌سمت راست بچرخونید و دمبل را کنار لگن به زمین نزدیک کنید.',
      'میان‌تنه را منقبض کنید و با یک ریتم پیوسته و کنترل‌شده به سمت چپ بچرخید.'
    ],
    tips: [
      'از قفسهٔ سینه و میان‌تنه بچرخید، نه فقط با حرکت دادن دست‌ها به چپ و راست.',
      'ستون فقرات را صاف نگه دارید و کمر را زیاد گرد نکنید.'
    ]
  },

  // Cardio / Full Body Conditioning
  {
    id: 'db-thruster',
    name: 'تراستر با دمبل',
    bodyPart: 'cardio',
    equipment: 'dumbbell',
    target: 'full body power',
    secondaryMuscles: ['quads', 'shoulders', 'glutes', 'triceps'],
    difficulty: 'advanced',
    gifUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    instructions: [
      'پاها را به اندازهٔ عرض شانه باز کنید و دمبل‌ها را روی شانه‌ها، در حالت جلوی سینه، نگه دارید.',
      'یک اسکوات عمیق انجام بدید تا لگن پایین‌تر از حالت موازی بره.',
      'با قدرت از اسکوات بلند بشید و از شتاب پاها برای فشار دمبل‌ها به بالای سر استفاده کنید.',
      'دست‌ها را بالای سر قفل کنید و دمبل‌ها را روان به شانه‌ها برگردونید و وارد اسکوات بعدی بشید.'
    ],
    tips: [
      'نیروی پاها و پرس بالای سر را هماهنگ کنید تا بیشترین انتقال انرژی را داشته باشید.',
      'هنگام پایین رفتن دم بگیرید و هنگام بلند شدن، قوی بازدم کنید.'
    ]
  }
];

export const BODY_PARTS = [
  'all',
  'chest',
  'back',
  'shoulders',
  'upper arms',
  'upper legs',
  'lower legs',
  'waist',
  'cardio',
] as const;
