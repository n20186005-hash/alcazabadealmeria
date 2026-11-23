import type { Locale } from '@/i18n/routing';
import data from './places.json';

export { exploreTitle } from './explore-labels';
export const places = data;

export const labels = {
  en: ['Home', 'About and management', 'Basic information', 'Address', 'Visiting and access', 'What to look for', 'Getting there', 'Visitor ratings and reviews', 'Check Google Maps for current ratings and recent visitor reviews.', 'Open in Google Maps', 'Official visitor information', 'More places nearby', 'From the Alcazaba,', 'Browse Almería’s old town, museums and waterfront.'],
  es: ['Inicio', 'Sobre el lugar y su gestión', 'Información básica', 'Dirección', 'Visita y acceso', 'En qué fijarse', 'Cómo llegar', 'Valoraciones y opiniones', 'Consulta la puntuación actual y las opiniones recientes en Google Maps.', 'Abrir en Google Maps', 'Información oficial de visita', 'Más lugares cercanos', 'Desde la Alcazaba,', 'Explora el casco antiguo, los museos y el litoral de Almería.'],
  zh: ['首页', '景点与管理单位', '基本信息', '地址', '开放与参观', '看点与拍照', '交通方式', '游客评分与评价', '在 Google 地图查看当前评分及近期游客评价。', '打开 Google 地图', '官方参观资讯', '更多周边景点', '从阿尔卡萨瓦出发，', '探索阿尔梅里亚老城、博物馆与海滨。'],
} satisfies Record<Locale, string[]>;

export function mapLink(name: string, address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${address}, Almería, España`)}`;
}

export const exploreLinks = {
  en: { photo: 'Photo source', bus: 'City bus routes', directions: 'Directions to this attraction' },
  es: { photo: 'Fuente de la foto', bus: 'Líneas de autobús urbano', directions: 'Cómo llegar a este lugar' },
  zh: { photo: '照片出处', bus: '查询市内公交', directions: '导航至景点' },
};

export const guideLabels = {
  en: { about: 'About {place}', route: 'Suggested route', walking: 'Walking route', photo: 'Where to take photos', faq: 'Frequently asked questions', next: 'Continue on foot to', arrival: 'At the entrance', access: 'Opening and access', fee: 'Admission', stop: 'See what to look for on site', walkMap: 'Walking directions' },
  es: { about: 'Sobre {place}', route: 'Itinerario recomendado', walking: 'Ruta a pie', photo: 'Dónde hacer fotos', faq: 'Preguntas frecuentes', next: 'Continúa a pie hasta', arrival: 'En el acceso', access: 'Horario y acceso', fee: 'Entrada', stop: 'Consulta en qué fijarte en el lugar', walkMap: 'Indicaciones a pie' },
  zh: { about: '关于{place}', route: '建议行程', walking: '步行路线', photo: '拍照机位', faq: '常见问答', next: '步行前往下一站', arrival: '抵达入口后', access: '开放与参观', fee: '门票', stop: '查看抵达后的观察重点', walkMap: '步行导航' },
} satisfies Record<Locale, Record<string, string>>;

export const admissionLabels = {
  en: { cathedral: '€8 general admission for ages 18–64. The general combined cathedral and monastery ticket is €12.', free: 'Free admission', cinema: '€3 general admission. Check the official page for reduced rates.', murec: '€5 general admission. The museum lists free entry on Sundays.', closed: 'The venue is temporarily closed. Check the official reopening notice.' },
  es: { cathedral: 'Entrada general de 18 a 64 años: 8 €. Entrada general combinada con el monasterio: 12 €.', free: 'Entrada gratuita', cinema: 'Entrada general: 3 €. Consulta las tarifas reducidas en la ficha oficial.', murec: 'Entrada general: 5 €. El museo indica entrada gratuita los domingos.', closed: 'El recinto está cerrado temporalmente. Consulta el aviso de reapertura.' },
  zh: { cathedral: '18 至 64 岁普通票 8 欧元，座堂与修道院普通联票 12 欧元。', free: '免费参观', cinema: '普通票 3 欧元。优惠票适用条件见馆方页面。', murec: '普通票 5 欧元。馆方公布周日免费。', closed: '场馆暂时关闭，请查官方重新开放通知。' },
};

export function walkingLink(origin: (typeof places)[number], destination: (typeof places)[number]) {
  const format = (place: (typeof places)[number]) => `${place.text.es[0]}, ${place.address}, Almería, España`;
  const query = new URLSearchParams({
    api: '1',
    origin: format(origin),
    destination: format(destination),
    travelmode: 'walking',
  });
  return `https://www.google.com/maps/dir/?${query}`;
}
