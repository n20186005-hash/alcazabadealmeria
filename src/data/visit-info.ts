import type { Locale } from '@/i18n/routing';

const schedules = {
  cisterns: ['Tue–Sun 10:30–13:30. Fri and Sat evenings 17:00–20:00 Oct–May, 18:00–21:00 Jun–Sep.', 'Mar–dom 10:30–13:30. Vie y sáb por la tarde 17:00–20:00 de oct a may y 18:00–21:00 de jun a sep.', '周二至周日 10:30–13:30。周五、周六另开晚场，10 月至次年 5 月为 17:00–20:00，6 至 9 月为 18:00–21:00。'],
  weekend: ['Sat and Sun 10:30–13:30. Fri and Sat evenings 17:00–20:00 Oct–May, 18:00–21:00 Jun–Sep.', 'Sáb y dom 10:30–13:30. Vie y sáb por la tarde 17:00–20:00 de oct a may y 18:00–21:00 de jun a sep.', '周六、周日 10:30–13:30。周五、周六另开晚场，10 月至次年 5 月为 17:00–20:00，6 至 9 月为 18:00–21:00。'],
  photography: ['Tue–Sun 10:30–14:00 and 18:00–21:30.', 'Mar–dom 10:30–14:00 y 18:00–21:30.', '周二至周日 10:30–14:00、18:00–21:30。'],
  interpretation: ['Mon–Sun 10:30–13:30. Mon–Sat evenings 17:00–20:00 in winter and 18:00–21:00 in summer.', 'Lun–dom 10:30–13:30. Lun–sáb por la tarde 17:00–20:00 en invierno y 18:00–21:00 en verano.', '周一至周日 10:30–13:30。周一至周六另开晚场，冬季 17:00–20:00，夏季 18:00–21:00。'],
  archaeology: ['Booked groups Wed–Sun 10:00–14:00. Saturday guided visit at 12:00.', 'Grupos con reserva de mié a dom 10:00–14:00. Visita guiada los sábados a las 12:00.', '周三至周日 10:00–14:00 接待预约团体，周六 12:00 有导览。'],
  municipal: ['Tue–Sun 10:30–13:30. Tue–Sat evenings 17:00–20:00 Oct–May, 18:00–21:00 Jun–Sep.', 'Mar–dom 10:30–13:30. Mar–sáb por la tarde 17:00–20:00 de oct a may y 18:00–21:00 de jun a sep.', '周二至周日 10:30–13:30。周二至周六另开晚场，10 月至次年 5 月为 17:00–20:00，6 至 9 月为 18:00–21:00。'],
  museum: ['Tue–Sat 09:00–21:00, Sun and public holidays 09:00–15:00. Check the seasonal calendar.', 'Mar–sáb 09:00–21:00, dom y festivos 09:00–15:00. Consulta el calendario de temporada.', '周二至周六 09:00–21:00，周日及节假日 09:00–15:00。请另查季节性调整。'],
  realism: ['Tue–Sat 10:00–14:00 and 16:30–20:30, Sun 10:00–15:00. Closed Mondays.', 'Mar–sáb 10:00–14:00 y 16:30–20:30, dom 10:00–15:00. Lunes cerrado.', '周二至周六 10:00–14:00、16:30–20:30，周日 10:00–15:00，周一闭馆。'],
  quarter: ['Tue–Sat 10:00–20:00 Oct–May, 10:00–21:00 Jun–Sep.', 'Mar–sáb 10:00–20:00 de oct a may y 10:00–21:00 de jun a sep.', '周二至周六开放，10 月至次年 5 月 10:00–20:00，6 至 9 月 10:00–21:00。'],
  dock: ['Daily 09:00–19:30 according to the Port Authority. Check weather closures.', 'Todos los días 09:00–19:30 según la Autoridad Portuaria. Consulta posibles cierres por el tiempo.', '港务局公布每日 09:00–19:30 开放，出发前查看天气原因导致的临时关闭。'],
  market: ['Mon–Fri 09:00–15:00 and 17:00–20:30, Sat 09:00–15:00. Individual stalls vary.', 'Lun–vie 09:00–15:00 y 17:00–20:30, sáb 09:00–15:00. Cada puesto puede tener su propio horario.', '周一至周五 09:00–15:00、17:00–20:30，周六 09:00–15:00。各摊位营业时段可能不同。'],
  cathedral: ['Mon–Fri 10:00–14:30 and 16:00–19:00, Sat 10:00–19:00, Sun 15:00–18:00. Last admission 45 minutes before closing.', 'Lun–vie 10:00–14:30 y 16:00–19:00, sáb 10:00–19:00, dom 15:00–18:00. Último acceso 45 minutos antes del cierre.', '周一至周五 10:00–14:30、16:00–19:00，周六 10:00–19:00，周日 15:00–18:00。闭馆前 45 分钟停止入场。'],
} as const;

const localeIndex = { en: 0, es: 1, zh: 2 } as const;

export function publishedHours(schedule: string | null, locale: Locale) {
  return schedule ? schedules[schedule as keyof typeof schedules]?.[localeIndex[locale]] : undefined;
}

export const visitorLabels = {
  en: { introduction: 'Explore the attraction', tips: 'Visiting tips', features: 'What to see', category: 'Attraction type', district: 'Area', operator: 'Management and visitor contact', hours: 'Opening hours', tickets: 'Tickets and prices', heritage: 'History, architecture and culture', notes: 'Before you go', stay: 'Where to stay', location: 'Address and map', all: 'Browse all nearby guides', rates: 'Google Maps ratings', ticketNote: 'Check the operator for admission, reservations and published prices where applicable.', verify: 'Check the official page for holidays, special events and temporary changes.', walk: 'Walking from the Alcazaba' },
  es: { introduction: 'Descubre el lugar', tips: 'Consejos para la visita', features: 'Qué ver', category: 'Tipo de lugar', district: 'Zona', operator: 'Gestión y contacto de visita', hours: 'Horario de apertura', tickets: 'Entradas y precios', heritage: 'Historia, arquitectura y cultura', notes: 'Antes de ir', stay: 'Dónde alojarse', location: 'Dirección y mapa', all: 'Ver todas las guías cercanas', rates: 'Valoraciones de Google Maps', ticketNote: 'Consulta con el gestor las condiciones de acceso, reservas y tarifas aplicables.', verify: 'Consulta la página oficial para festivos, actos especiales y cambios temporales.', walk: 'A pie desde la Alcazaba' },
  zh: { introduction: '探索景点', tips: '游览建议', features: '景点特色', category: '景点类型', district: '所在片区', operator: '管理与参观联系', hours: '开放时间', tickets: '门票价格', heritage: '历史、建筑与文化', notes: '游览须知', stay: '住宿建议', location: '交通指南与地图', all: '浏览全部周边专页', rates: 'Google 地图评分', ticketNote: '开放参观、预约及适用票价以管理方发布的安排为准。', verify: '节假日、特别活动和临时变动请查官方页面。', walk: '从阿尔卡萨瓦步行出发' },
} satisfies Record<Locale, Record<string, string>>;

const districtInfo = {
  old: [
    ['Historic old town', 'Stay near Plaza Vieja or the cathedral for short walks between monuments. Check the hotel’s drop-off or parking arrangements if arriving by car.'],
    ['Casco histórico', 'Busca alojamiento cerca de la Plaza Vieja o la catedral para ir a pie entre monumentos. Si llegas en coche, consulta el acceso y el aparcamiento.'],
    ['历史老城', '住老广场或主教座堂附近，方便步行串联古迹。自驾可先向住宿方确认车辆抵达和停车安排。'],
  ],
  center: [
    ['Central Almería', 'Look around Puerta de Purchena for a city-center base, or near the intermodal station if you have an early rail or coach departure.'],
    ['Centro de Almería', 'Busca alojamiento junto a Puerta de Purchena si prefieres el centro o cerca de la estación intermodal si sales temprano en tren o autocar.'],
    ['阿尔梅里亚市中心', '想住在市中心可选普尔切纳门广场附近，若次日需赶早班火车或长途巴士，可住综合交通站一带。'],
  ],
  coast: [
    ['Waterfront', 'El Zapillo suits a stay by the promenade. Choose the old town instead if most of your other stops are historic monuments.'],
    ['Litoral', 'El Zapillo es una opción junto al paseo marítimo. Para enlazar principalmente monumentos, conviene alojarse en el casco histórico.'],
    ['滨海片区', '想住在海滨步道附近可考虑埃尔萨皮约；若行程主要游览古迹，住老城更方便串联。'],
  ],
  east: [
    ['Eastern Almería', 'Base yourself near the intermodal station if using public transport. Check both the outbound and return journeys before heading to this attraction.'],
    ['Almería oriental', 'Si viajas en transporte público, busca alojamiento cerca de la estación intermodal. Comprueba la ida y la vuelta antes de salir.'],
    ['阿尔梅里亚东部', '依赖公共交通时可住综合交通站附近，前往该景点前先核对去程和返程线路。'],
  ],
} as const;

export function districtDetails(area: string, locale: Locale) {
  return districtInfo[area as keyof typeof districtInfo][localeIndex[locale]];
}
