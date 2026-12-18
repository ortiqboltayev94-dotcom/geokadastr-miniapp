/**
 * GeoKadastr Pro — Global configuration
 *
 * Mavsumiy mavzuni kodga tegmasdan o'zgartirish:
 *   SEASONAL_THEME: "winter"  -> Qishgi / Yangi yil dizayni (yoqilgan)
 *   SEASONAL_THEME: "default" -> Standart GIS dizayni (o'chirilgan)
 *
 * Shuningdek URL orqali sinab ko'rish mumkin:
 *   index.html?theme=default
 *   index.html?theme=winter
 */
window.GKP_CONFIG = {
  SEASONAL_THEME: 'winter', // 'winter' | 'default'
  WINTER_SNOW: true,        // Nozik qor effekti (prefers-reduced-motion ni hurmat qiladi)
  ASSETS: {
    bgDefault: './fon.webp',
    // Ixtiyoriy qishgi fon fayli qo'shsangiz yoqing (aks holda fon.webp ishlatiladi):
    bgWinter: null, // './assets/bg-winter.webp'
    // Dashboard uchun lokal qishgi banner (placeholder SVG — yakuniy dizaynga almashtirish mumkin):
    bannerWinter: './assets/banner-winter.svg'
  }
};
