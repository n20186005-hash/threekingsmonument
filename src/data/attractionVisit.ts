import type { Lang } from '../i18n/ui';

type Copy = Record<Lang, string>;
const copy = (en: string, th: string, zh: string): Copy => ({ en, th, zh });
type VisitType = 'temple' | 'museum' | 'market' | 'park' | 'bridge' | 'gate';

const types: Record<VisitType, {
  name: Copy; hours: Copy; admission: Copy; duration: Copy; tip: Copy; stay: Copy; question: Copy; answer: Copy;
}> = {
  temple: {
    name: copy('Active Buddhist temple', 'วัดพุทธที่ประกอบศาสนกิจ', '开放参访的佛教寺院'),
    hours: copy('Visit in daylight. The courtyard and worship hall follow the temple’s own access schedule.', 'ควรมาในช่วงกลางวัน ลานวัดและวิหารเปิดตามเวลาที่วัดกำหนด', '安排白天到访。庭院与佛殿分别按寺院告示开放。'),
    admission: copy('Use the entrance notice for admission and any separate hall access.', 'ดูค่าเข้าชมและเงื่อนไขเข้าวิหารจากป้ายหน้าวัด', '入场费用及殿堂另行入场安排见寺门告示。'),
    duration: copy('Allow 20–40 minutes for the grounds and architecture.', 'เผื่อเวลา 20–40 นาทีสำหรับเดินชมบริเวณและสถาปัตยกรรม', '观赏庭院与建筑建议留 20–40 分钟。'),
    tip: copy('Cover shoulders and knees. Remove shoes at the hall threshold, and keep the steps clear during prayers.', 'แต่งกายคลุมไหล่และเข่า ถอดรองเท้าก่อนเข้าวิหาร และเว้นบันไดให้ผู้มาสักการะ', '衣着遮住肩膝，进殿前脱鞋，礼佛时给台阶留出通道。'),
    stay: copy('Choose a guesthouse inside the moat if you plan to visit several temples on foot. Leave meals and rest breaks for the streets outside the compound.', 'เลือกที่พักในคูเมืองหากจะเดินเที่ยวหลายวัด พักรับประทานอาหารตามถนนด้านนอกวัด', '打算连逛几座寺院，可住在护城河内。用餐和休息可安排在寺院外沿街。'),
    question: copy('What should I do if a service is in progress?', 'ถ้าวัดกำลังประกอบพิธีควรทำอย่างไร?', '遇到寺院正在举行法会怎么办？'),
    answer: copy('Keep the doorway and steps clear. Visit the exterior courtyard first and follow directions at the hall before entering.', 'เว้นประตูและบันไดให้โล่ง ชมลานด้านนอกก่อนและปฏิบัติตามคำแนะนำหน้าวิหาร', '先从外侧庭院参观，给门口和台阶留出通道，再按殿前指引入内。'),
  },
  museum: {
    name: copy('Municipal museum', 'พิพิธภัณฑ์เทศบาล', '市政博物馆'),
    hours: copy('Use the museum’s opening notice for gallery access.', 'ดูเวลาเข้าห้องจัดแสดงจากประกาศของพิพิธภัณฑ์', '展厅开放安排见馆方公告。'),
    admission: copy('Ask at the museum entrance about gallery and event admission.', 'สอบถามค่าเข้าชมห้องจัดแสดงและกิจกรรมที่ทางเข้า', '展厅门票及特别活动收费请在入口售票处查看。'),
    duration: copy('Allow 45–75 minutes for one museum.', 'เผื่อเวลา 45–75 นาทีต่อพิพิธภัณฑ์หนึ่งแห่ง', '参观一座博物馆建议留 45–75 分钟。'),
    tip: copy('Start with the permanent exhibition. Read the photography signs at each gallery entrance.', 'เริ่มที่นิทรรศการถาวรและดูป้ายการถ่ายภาพหน้าห้องจัดแสดง', '从常设展开始，进入各展厅前留意拍摄标识。'),
    stay: copy('Stay near Three Kings Square for short walks between museums. Plan a break between galleries if visiting two in one day.', 'พักใกล้ลานสามกษัตริย์เพื่อเดินระหว่างพิพิธภัณฑ์ได้สะดวก หากเข้าชมสองแห่งในวันเดียวให้เผื่อเวลาพัก', '住三王广场附近便于步行串馆。同一天安排两馆时，可在中间留出休息时间。'),
    question: copy('What can I do outside gallery hours?', 'นอกเวลาเปิดห้องจัดแสดงเที่ยวอะไรได้บ้าง?', '展厅闭馆时，附近还能看什么？'),
    answer: copy('Walk around Three Kings Square to see the monument and the civic buildings from the public pavement.', 'เดินชมอนุสาวรีย์และอาคารย่านราชการจากทางเท้ารอบลานสามกษัตริย์', '在三王广场外围的公共步道上看纪念碑与旧市政建筑外观。'),
  },
  market: {
    name: copy('Market and shopping streets', 'ตลาดและย่านร้านค้า', '市集与商业街区'),
    hours: copy('Individual vendors set their trading hours.', 'ผู้ค้าแต่ละร้านกำหนดเวลาเปิดเอง', '各摊位与商铺分时营业。'),
    admission: copy('Budget separately for food, drinks and shopping.', 'เตรียมงบแยกสำหรับอาหาร เครื่องดื่ม และของซื้อ', '餐饮与购物按摊位或店铺单独付费。'),
    duration: copy('Allow 30–60 minutes to browse and eat.', 'เผื่อเวลา 30–60 นาทีสำหรับเดินดูและรับประทานอาหาร', '逛摊加用餐建议留 30–60 分钟。'),
    tip: copy('Carry small baht notes for stalls, and move to the side before stopping to read menus or take photos.', 'เตรียมธนบัตรย่อยและหลบไปด้านข้างเมื่อหยุดดูเมนูหรือถ่ายภาพ', '备些小面额泰铢，停下看菜单或拍照时站到通道侧边。'),
    stay: copy('Stay near the market district if you plan to have dinner there and walk back. Choose accommodation inside the moat for a temple-heavy itinerary.', 'พักใกล้ย่านตลาดหากจะรับประทานอาหารเย็นแล้วเดินกลับ หากเน้นเที่ยววัดให้เลือกที่พักในคูเมือง', '主要安排市集晚餐，可住商业区附近步行返回。以寺院为主的行程更适合住在护城河内。'),
    question: copy('Do I need cash at the stalls?', 'ควรเตรียมเงินสดสำหรับร้านค้าไหม?', '小摊需要准备现金吗？'),
    answer: copy('Keep small Thai baht notes handy. Ask the stallholder about a card or QR payment before ordering.', 'เตรียมธนบัตรไทยย่อยไว้ และถามเรื่องบัตรหรือสแกนจ่ายก่อนสั่ง', '备好小面额泰铢。打算刷卡或扫码时，先问摊主再点单。'),
  },
  park: {
    name: copy('Municipal public park', 'สวนสาธารณะเทศบาล', '市政公园'),
    hours: copy('Daily 05:00–21:00', 'ทุกวัน 05:00–21:00 น.', '每日 05:00–21:00'),
    admission: copy('Free entry', 'เข้าฟรี', '免费入园'),
    duration: copy('Allow 25–45 minutes for a pond-side walk and a rest.', 'เผื่อเวลา 25–45 นาทีสำหรับเดินริมสระและพัก', '环池步行和休息建议留 25–45 分钟。'),
    tip: copy('Walk the pond edge early in the day or in the late afternoon. Leave space on the path for people exercising.', 'เดินริมสระช่วงเช้าหรือบ่ายแก่ ๆ และเว้นทางให้ผู้ที่ออกกำลังกาย', '早晨或傍晚绕池散步，给跑步和锻炼的游客留出通道。'),
    stay: copy('Start from the southwest corner of the Old City for a morning park walk, then head toward Samlan Road for breakfast.', 'เริ่มเดินจากมุมตะวันตกเฉียงใต้ของเมืองเก่าในตอนเช้า แล้วไปตามถนนสามล้านเพื่อรับประทานอาหารเช้า', '安排晨间散步可从古城西南角出门，逛完公园再往三兰路找早餐。'),
    question: copy('Where should I begin a short walk?', 'ถ้ามีเวลาน้อยควรเริ่มเดินจากตรงไหน?', '时间有限，园里怎么走？'),
    answer: copy('Enter from Arak Road and follow the pond path for a short loop back to the entrance.', 'เข้าจากถนนอารักษ์แล้วเดินตามทางริมสระวนกลับประตู', '从阿拉克路入园，沿池塘步道走一小圈再回入口。'),
  },
  bridge: {
    name: copy('Public river crossing', 'สะพานข้ามแม่น้ำสาธารณะ', '公共过河桥梁'),
    hours: copy('Follow crossing signs at the bridge approaches.', 'ปฏิบัติตามป้ายทางข้ามที่หัวสะพาน', '按两端桥头的通行标识过河。'),
    admission: copy('No admission ticket to cross.', 'ข้ามสะพานได้โดยไม่ต้องซื้อตั๋ว', '过桥无需购票。'),
    duration: copy('Allow 10–20 minutes for the crossing and river views.', 'เผื่อเวลา 10–20 นาทีสำหรับข้ามสะพานและชมแม่น้ำ', '步行过桥及观景建议留 10–20 分钟。'),
    tip: copy('Stay in pedestrian space and take longer photo stops from the riverbank.', 'ใช้พื้นที่คนเดินและหยุดถ่ายภาพนาน ๆ จากริมฝั่ง', '走人行区域，需要长时间拍摄时到河岸停留。'),
    stay: copy('Choose accommodation on the bank where your evening plans end. Use the bridge route to judge the walk back.', 'เลือกที่พักฝั่งเดียวกับจุดเที่ยวเย็น และดูเส้นทางข้ามสะพานเพื่อกะระยะเดินกลับ', '可住在晚间行程结束的那一岸，订房前看一下经桥步行返回的路线。'),
    question: copy('Where can I stop for photos without blocking the crossing?', 'หยุดถ่ายภาพตรงไหนจึงไม่กีดขวางทางข้าม?', '在哪儿拍照可以给过桥的人留出通道？'),
    answer: copy('Use the riverbank or a wider paved area near a bridgehead and keep the deck clear.', 'ใช้ริมฝั่งหรือบริเวณกว้างใกล้หัวสะพาน แล้วเว้นทางบนสะพานให้คนเดิน', '到河岸或桥头较宽的铺装区拍，把桥面留给通行。'),
  },
  gate: {
    name: copy('Historic city gate and public square', 'ประตูเมืองเก่าและลานสาธารณะ', '古城城门与公共广场'),
    hours: copy('Use the public square and follow event signs at the entrances.', 'ใช้พื้นที่ลานสาธารณะและปฏิบัติตามป้ายงานที่ทางเข้า', '广场按现场活动标识通行。'),
    admission: copy('No ticket to visit the public square.', 'เข้าลานสาธารณะได้โดยไม่ต้องซื้อตั๋ว', '参观公共广场无需购票。'),
    duration: copy('Allow 15–25 minutes for the wall and plaza.', 'เผื่อเวลา 15–25 นาทีสำหรับชมกำแพงและลาน', '看城墙和广场建议留 15–25 分钟。'),
    tip: copy('Use a marked crossing beside the moat and step back into the plaza for a full view of the gate.', 'ใช้ทางข้ามที่มีเครื่องหมายข้างคูเมือง แล้วถอยในลานเพื่อชมประตูทั้งบาน', '沿护城河走有标线的过街点，再到广场内退几步看城门全景。'),
    stay: copy('The east side of the moat makes a convenient base for walking between the Old City and the market streets.', 'ฝั่งตะวันออกของคูเมืองเหมาะสำหรับพักแล้วเดินระหว่างเมืองเก่ากับย่านตลาด', '住护城河东侧，步行衔接古城和市场街区比较方便。'),
    question: copy('Which side is better for a full view of the gate?', 'ชมประตูเต็มบานจากด้านไหน?', '在哪一侧能看城门全景？'),
    answer: copy('Look back from inside the pedestrian plaza, where you can see the opening and brick wall in one view.', 'มองย้อนจากลานคนเดิน จะเห็นช่องประตูกับแนวกำแพงอิฐพร้อมกัน', '从步行广场内回望，可同时看到门洞和两侧砖墙。'),
  },
};

const centreHours = copy('Wednesday–Sunday 08:30–16:30. Closed Monday and Tuesday.', 'พุธ–อาทิตย์ 08:30–16:30 น. ปิดวันจันทร์และอังคาร', '周三至周日 08:30–16:30，周一、周二闭馆。');
const centrePrice = copy('Adults ฿90, children ฿40.', 'ผู้ใหญ่ 90 บาท เด็ก 40 บาท', '成人 90 泰铢，儿童 40 泰铢。');
const facts: Record<string, {hours?: Copy; admission?: Copy; source: string}> = {
  'chiang-mai-city-arts-cultural-centre': { hours: centreHours, admission: centrePrice, source: 'https://cmocity.com/chiang-mai-art-cultural-centre/' },
  'lanna-folklife-museum': { hours: centreHours, admission: centrePrice, source: 'https://cmocity.com/lanna-folklife-museum/' },
  'chiang-mai-historical-centre': {
    hours: copy('The museum announces a temporary closure for partial renovation. Visit the cultural centre next door during the closure.', 'พิพิธภัณฑ์ประกาศปิดชั่วคราวเพื่อปรับปรุงบางส่วน ระหว่างนี้เข้าชมหอศิลปวัฒนธรรมเมืองที่อยู่ข้างกัน', '馆方公告暂时闭馆，进行局部整修。闭馆期间可改访旁边的清迈城市艺术文化中心。'),
    source: 'https://cmocity.com/chiang-mai-history-centre/',
  },
  'nong-buak-hard-park': { source: 'https://www.lovethailand.org/travel/en/1-Chiang-Mai/16659-Nong-Buak-Haad-Public-Park.html' },
  'wat-inthakhin-sadue-mueang': {
    hours: copy('Daily 08:00–18:00', 'ทุกวัน 08:00–18:00 น.', '每日 08:00–18:00'),
    source: 'https://www.thailandtourismdirectory.go.th/en/attraction/340',
  },
  'sunday-walking-street': {
    hours: copy('Sunday evenings, usually 16:00–22:00. Follow the posted event and street-closure calendar.', 'เย็นวันอาทิตย์โดยทั่วไป 16:00–22:00 น. ดูปฏิทินกิจกรรมและประกาศปิดถนน', '通常在周日 16:00–22:00，活动日期及封路以当期公告为准。'),
    source: 'https://thailand.go.th/public/useful-information-detail/chiang-mai-walking-street',
  },
};

export function attractionVisit(slug: string, lang: Lang) {
  const type = slug.startsWith('wat-') ? 'temple'
    : slug.endsWith('-bridge') ? 'bridge'
    : slug.endsWith('-park') ? 'park'
    : slug === 'tha-phae-gate' ? 'gate'
    : slug.includes('centre') || slug === 'lanna-folklife-museum' ? 'museum'
    : 'market';
  const base = types[type];
  const fact = facts[slug];
  return {
    type: base.name[lang],
    hours: (fact?.hours ?? base.hours)[lang],
    shortHours: type === 'park' || fact?.hours ? (fact?.hours ?? base.hours)[lang] : undefined,
    admission: (fact?.admission ?? base.admission)[lang],
    duration: base.duration[lang],
    tip: base.tip[lang],
    stay: base.stay[lang],
    faq: { q: base.question[lang], a: base.answer[lang] },
    source: fact?.source,
  };
}

export function attractionFaqs(
  lang: Lang,
  visit: ReturnType<typeof attractionVisit>,
  content: { route: string; focus: string; viewpoint: string },
) {
  return [
    { q: copy('How do I get there?', 'เดินทางไปอย่างไร?', '怎样前往？')[lang], a: content.route },
    { q: copy('When should I visit?', 'ควรมาเที่ยวเวลาไหน?', '什么时间适合参观？')[lang], a: visit.hours },
    { q: copy('What should I look for first?', 'ควรเริ่มชมอะไร?', '到场后先看什么？')[lang], a: content.focus },
    { q: copy('Where should I take photos?', 'ถ่ายรูปจากตรงไหนดี?', '在哪儿拍照？')[lang], a: content.viewpoint },
    { q: copy('How much time should I leave?', 'ควรเผื่อเวลาเท่าไร?', '建议留多少时间？')[lang], a: visit.duration },
    { q: copy('What should I budget for entry?', 'ควรเตรียมค่าเข้าชมเท่าไร?', '参观要准备多少门票预算？')[lang], a: visit.admission },
    visit.faq,
    { q: copy('What should I know before I arrive?', 'ควรรู้อะไรก่อนเดินทาง?', '到访前有什么要准备的？')[lang], a: visit.tip },
  ];
}
