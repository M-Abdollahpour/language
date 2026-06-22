import type { APPLE, Language } from "~/types/language-selector";
import { nanoid } from "nanoid";
export const translations: Record<
  Language,
  { title: string; discript: string; apple: APPLE[] }
> = {
  en: {
    title: "AirPods Pro 3",
    discript: "The world’s best in-ear Active Noise Cancellation.",
    apple: [
      { id: nanoid(), name: "Store" },
      { id: nanoid(), name: "Mac" },
      { id: nanoid(), name: "iPad" },
      { id: nanoid(), name: "iPhone" },
      { id: nanoid(), name: "Watch" },
      { id: nanoid(), name: "Vision" },
      { id: nanoid(), name: "AirPods" },
      { id: nanoid(), name: "TV & Home" },
      { id: nanoid(), name: "Entertainment" },
      { id: nanoid(), name: "Accesssories" },
      { id: nanoid(), name: "Support" },
    ],
  },
  fa: {
    title: "AirPods Pro 3",
    discript: "بهترین حذف نویز فعال درون‌گوشی در جهان",
    apple: [
      { id: nanoid(), name: "فروشگاه" },
      { id: nanoid(), name: "مک" },
      { id: nanoid(), name: "آیپد" },
      { id: nanoid(), name: "آیفون" },
      { id: nanoid(), name: "اپل واچ" },
      { id: nanoid(), name: "ویژن" },
      { id: nanoid(), name: "ایرپادز" },
      { id: nanoid(), name: "تلویزیون و خانه" },
      { id: nanoid(), name: "سرگرمی" },
      { id: nanoid(), name: "لوازم جانبی" },
      { id: nanoid(), name: "پشتیبانی" },
    ],
  },
  ar: {
    title: "AirPods Pro 3",
    discript: "أفضل تقنية إلغاء الضوضاء النشط داخل الأذن في العالم",
    apple: [
      { id: nanoid(), name: "المتجر" },
      { id: nanoid(), name: "ماك" },
      { id: nanoid(), name: "آيباد" },
      { id: nanoid(), name: "آيفون" },
      { id: nanoid(), name: "ساعة آبل" },
      { id: nanoid(), name: "فيجن" },
      { id: nanoid(), name: "إيربودز" },
      { id: nanoid(), name: "التلفاز والمنزل" },
      { id: nanoid(), name: "الترفيه" },
      { id: nanoid(), name: "الإكسسوارات" },
      { id: nanoid(), name: "الدعم" },
    ],
  },
  fr: {
    title: "AirPods Pro 3",
    discript:
      "La meilleure réduction active du bruit intra-auriculaire au monde",
    apple: [
      { id: nanoid(), name: "Boutique" },
      { id: nanoid(), name: "Mac" },
      { id: nanoid(), name: "iPad" },
      { id: nanoid(), name: "iPhone" },
      { id: nanoid(), name: "Watch" },
      { id: nanoid(), name: "Vision" },
      { id: nanoid(), name: "AirPods" },
      { id: nanoid(), name: "TV et Maison" },
      { id: nanoid(), name: "Divertissement" },
      { id: nanoid(), name: "Accessoires" },
      { id: nanoid(), name: "Assistance" },
    ],
  },
};
