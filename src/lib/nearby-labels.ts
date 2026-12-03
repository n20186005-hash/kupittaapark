import type { Locale } from '@/i18n/routing';
import type { Area } from './nearby';

type Labels = {
  title: string;
  intro: string;
  home: string;
  management: string;
  official: string;
  history: string;
  plan: string;
  walk: string;
  transit: string;
  placeMap: string;
  areaMap: string;
  location: string;
  photo: string;
  faq: string;
  accessQuestion: string;
  nearbyQuestion: string;
  accessAnswer: string;
  onward: string;
  groups: Record<Area, string>;
};

export const nearbyLabels: Record<Locale, Labels> = {
  en: {
    title: 'Places to visit near Kupittaa Park',
    intro: 'Explore Kupittaa’s sports and family stops, Turku’s old town, the city centre and the Aura River. Choose an area and check the walking map before setting out.',
    home: 'Kupittaa Park', management: 'Who runs this place?',
    official: 'Visit information', history: 'History',
    plan: 'Plan your visit', walk: 'Walking route from Kupittaa Park', transit: 'Plan by bus with Föli',
    placeMap: 'Open the place on Google Maps', areaMap: 'Map of the surrounding area', location: 'Find the place',
    photo: 'Photography',
    faq: 'Frequently asked questions', nearbyQuestion: 'What can I visit nearby on the same walk?', accessQuestion: 'Where can I check access before leaving?',
    accessAnswer: 'For the walk from Kupittaa Park, set the venue entrance as your destination.',
    onward: 'Continue exploring',
    groups: { kupittaa: 'In and around Kupittaa', 'old-town': 'Old Turku and Cathedral Quarter', centre: 'Turku city centre', river: 'Along the lower Aura River' },
  },
  fi: {
    title: 'Käyntikohteita Kupittaanpuiston lähellä',
    intro: 'Tutustu Kupittaan liikunta- ja perhekohteisiin, vanhaan Turkuun, keskustaan ja Aurajokeen. Valitse alue ja tarkista kävelyreitti ennen lähtöä.',
    home: 'Kupittaanpuisto', management: 'Kuka vastaa kohteesta?',
    official: 'Käyntitiedot', history: 'Historia',
    plan: 'Suunnittele käynti', walk: 'Kävelyreitti Kupittaanpuistosta', transit: 'Suunnittele bussimatka Fölillä',
    placeMap: 'Avaa kohde Google Mapsissa', areaMap: 'Lähialueen kartta', location: 'Kohteen sijainti',
    photo: 'Valokuvaus',
    faq: 'Usein kysyttyä', nearbyQuestion: 'Mihin voin jatkaa samalla kävelyllä?', accessQuestion: 'Mistä tarkistan pääsyn ennen lähtöä?',
    accessAnswer: 'Jos kävelet Kupittaanpuistosta, valitse kartalta kohteen sisäänkäynti.',
    onward: 'Jatka tutustumista',
    groups: { kupittaa: 'Kupittaa ja lähikohteet', 'old-town': 'Vanha Turku ja tuomiokirkon ympäristö', centre: 'Turun keskusta', river: 'Aurajoen alajuoksu' },
  },
  sv: {
    title: 'Besöksmål nära Kuppisparken',
    intro: 'Upptäck idrott och familjeutflykter i Kuppis, gamla Åbo, stadskärnan och Aura å. Välj ett område och kontrollera gångvägen före avfärd.',
    home: 'Kuppisparken', management: 'Vem ansvarar för platsen?',
    official: 'Besöksinformation', history: 'Historia',
    plan: 'Planera besöket', walk: 'Gångväg från Kuppisparken', transit: 'Planera bussresan med Föli',
    placeMap: 'Öppna platsen på Google Maps', areaMap: 'Karta över närområdet', location: 'Hitta platsen',
    photo: 'Fotografering',
    faq: 'Vanliga frågor', nearbyQuestion: 'Vad kan jag besöka på samma promenad?', accessQuestion: 'Var kontrollerar jag tillträdet före avfärd?',
    accessAnswer: 'Om du går från Kuppisparken, välj besöksmålets entré på kartan.',
    onward: 'Fortsätt upptäcka Åbo',
    groups: { kupittaa: 'Kuppis med omnejd', 'old-town': 'Gamla Åbo och domkyrkokvarteren', centre: 'Åbo centrum', river: 'Längs Aura ås nedre lopp' },
  },
  zh: {
    title: '库皮塔公园周边景点',
    intro: '从库皮塔的亲子与运动场所出发，探索图尔库旧城、市中心及奥拉河。按区域选择目的地，出门前查看步行地图。',
    home: '库皮塔公园', management: '场地管理方',
    official: '查看参观信息', history: '历史',
    plan: '游览和交通', walk: '从库皮塔公园步行', transit: '用 Föli 规划公交',
    placeMap: '在 Google 地图打开地点', areaMap: '查看周边地区地图', location: '地点地图',
    photo: '拍照建议',
    faq: '常见问题', nearbyQuestion: '同一趟步行还能游览哪里？', accessQuestion: '出发前如何确认能否参观？',
    accessAnswer: '从库皮塔公园步行时，把场馆入口设为目的地。',
    onward: '继续游览',
    groups: { kupittaa: '库皮塔及近邻', 'old-town': '图尔库旧城与教堂街区', centre: '图尔库市中心', river: '奥拉河下游' },
  },
};

