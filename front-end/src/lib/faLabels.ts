/**
 * Persian display labels for exercise metadata.
 * Data keeps the original English keys (they come from the catalog / external API and are used
 * for filtering and storage). Only the display layer maps them to Persian.
 * Unknown keys fall back to the original string, so API data never renders blank.
 */

const lookup = (map: Record<string, string>, key?: string | null): string => {
  if (!key) return '';
  const k = key.trim().toLowerCase();
  return map[k] ?? key;
};

export const BODY_PART_FA: Record<string, string> = {
  all: 'همه',
  chest: 'سینه',
  back: 'پشت',
  shoulders: 'شانه',
  'upper arms': 'بازو',
  'lower arms': 'ساعد',
  'upper legs': 'ران',
  'lower legs': 'ساق پا',
  legs: 'پا',
  waist: 'شکم و پهلو',
  core: 'میان‌تنه',
  neck: 'گردن',
  cardio: 'هوازی',
  arms: 'بازو',
  'full body': 'تمام بدن',
  other: 'سایر',
};

export const EQUIPMENT_FA: Record<string, string> = {
  dumbbell: 'دمبل',
  barbell: 'هالتر',
  cable: 'کابل',
  machine: 'دستگاه',
  'body weight': 'وزن بدن',
  bodyweight: 'وزن بدن',
  kettlebell: 'کتل‌بل',
  band: 'کش مقاومتی',
  'resistance band': 'کش مقاومتی',
  'smith machine': 'اسمیت',
  'ez barbell': 'هالتر خم',
  'medicine ball': 'توپ مدیسین‌بال',
  'stability ball': 'توپ ورزشی',
  assisted: 'کمکی',
  'leverage machine': 'دستگاه اهرمی',
  rope: 'طناب',
  other: 'سایر',
};

export const DIFFICULTY_FA: Record<string, string> = {
  beginner: 'مبتدی',
  intermediate: 'متوسط',
  advanced: 'پیشرفته',
};

export const MECHANICS_FA: Record<string, string> = {
  compound: 'چندمفصلی',
  isolation: 'تک‌مفصلی',
};

export const FORCE_FA: Record<string, string> = {
  push: 'فشاری',
  pull: 'کششی',
  static: 'ایستا',
};

export const MUSCLE_FA: Record<string, string> = {
  pectorals: 'سینه‌ای',
  'upper chest': 'بالاسینه',
  'upper pectorals': 'بالاسینه',
  'clavicular pectoralis': 'سینه‌ای ناحیهٔ ترقوه',
  chest: 'سینه',
  'chest & core': 'سینه و میان‌تنه',
  'anterior deltoid': 'سرشانهٔ جلویی',
  'anterior deltoids': 'سرشانهٔ جلویی',
  'lateral deltoid': 'سرشانهٔ میانی',
  'posterior deltoids': 'سرشانهٔ پشتی',
  'rear delts': 'سرشانهٔ پشتی',
  deltoids: 'دلتوئید (سرشانه)',
  shoulders: 'شانه',
  triceps: 'سه‌سر بازو',
  'triceps brachii': 'سه‌سر بازو',
  'triceps long head': 'سر بلند سه‌سر',
  'medial and lateral triceps heads': 'سرهای میانی و کناری سه‌سر',
  biceps: 'دوسر بازو',
  'biceps brachii': 'دوسر بازو',
  'biceps short head': 'سر کوتاه دوسر',
  brachialis: 'براکیالیس',
  brachioradialis: 'براکیورادیالیس',
  forearms: 'ساعد',
  'brachialis & forearms': 'براکیالیس و ساعد',
  lats: 'لت (پشت پهن)',
  'latissimus dorsi': 'لت (پشت پهن)',
  'lats & serratus': 'لت و دندانه‌ای',
  'upper back': 'بالای پشت',
  'upper traps': 'ذوزنقهٔ بالایی',
  trapezius: 'ذوزنقه',
  traps: 'ذوزنقه',
  rhomboids: 'رومبوئید',
  'rotator cuff': 'کفیهٔ چرخاننده',
  supraspinatus: 'فوق‌خاری',
  'erector spinae': 'عضلات راست‌کنندهٔ ستون فقرات',
  'lower back & hamstrings': 'کمر و همسترینگ',
  core: 'میان‌تنه',
  'rectus abdominis': 'شکم (راست شکمی)',
  'transverse abdominis': 'شکم عرضی',
  obliques: 'پهلو (مایل شکمی)',
  quads: 'چهارسر ران',
  quadriceps: 'چهارسر ران',
  'quads & glutes': 'چهارسر و باسن',
  'quadriceps & glutes': 'چهارسر و باسن',
  'glutes & quads': 'باسن و چهارسر',
  glutes: 'باسن',
  hamstrings: 'همسترینگ (پشت ران)',
  adductors: 'نزدیک‌کننده‌های ران',
  'hip flexors': 'خم‌کننده‌های ران',
  'hip stabilizers': 'ثابت‌کننده‌های لگن',
  calves: 'ساق پا',
  'full body power': 'قدرت تمام بدن',
};

export const bodyPartLabel = (k?: string | null) => lookup(BODY_PART_FA, k);
export const equipmentLabel = (k?: string | null) => lookup(EQUIPMENT_FA, k);
export const difficultyLabel = (k?: string | null) => lookup(DIFFICULTY_FA, k);
export const mechanicsLabel = (k?: string | null) => lookup(MECHANICS_FA, k);
export const forceLabel = (k?: string | null) => lookup(FORCE_FA, k);
export const muscleLabel = (k?: string | null) => lookup(MUSCLE_FA, k);
