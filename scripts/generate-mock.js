import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

// 纯 JS 随机工具
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randFloat = (min, max, dec) => +(Math.random() * (max - min) + min).toFixed(dec);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const pickN = (arr, n) => { const s = [...arr]; for (let i = s.length - 1; i > 0; i--) { const j = rand(0, i); [s[i], s[j]] = [s[j], s[i]]; } return s.slice(0, n); };
const bool = (p = 0.5) => Math.random() < p;

const bizCircles = {
  天河: ['珠江新城','体育西','天河北','天河公园','东圃','车陂'],
  越秀: ['北京路','东山口','淘金','五羊新城','二沙岛'],
  海珠: ['广州塔','江南西','客村','琶洲','滨江东'],
  番禺: ['洛溪','大石','南浦','长隆','万博'],
  白云: ['白云大道','同和','金沙洲','三元里'],
  荔湾: ['中山八','龙津路','陈家祠','芳村'],
  黄埔: ['科学城','鱼珠','长洲岛'],
  南沙: ['南沙湾','金洲','蕉门'],
  增城: ['新塘','朱村'],
  花都: ['花都湖','广州北站'],
  从化: ['街口','温泉'],
};

const districts = Object.keys(bizCircles);
const orientations = ['南','北','东','西','南北','东南','西南','东北'];
const decorations = ['精装修','简装','毛坯','豪华装修'];
const highlightAll = ['满五唯一','近地铁','精装修','拎包入住','学区房','南北通透','低密度','花园洋房','江景房','核心地段','次新房','带车位','电梯房','低总价'];
const tagAll = ['近地铁','学区','公园旁','商圈','医疗配套','新上','急售'];
const floorLabels = ['低层','中层','高层'];
const suffixes = ['花园','城','苑','家园','名都','公馆','豪庭','华府','雅苑','湾','嘉园','半岛','新天地','府邸'];
const prefixNames = ['碧桂','万科','保利','恒大','时代','越秀','中海','侨鑫','新世界','绿城','龙湖','融创','星河','雅居乐','华润'];
const lineNames = ['1','2','3','4','5','6','7','8','9','APM','广佛'];
const agentTitles = ['金牌顾问','资深经纪人','五星经纪人','销售经理'];
const surnames = ['张','李','王','刘','陈','黄','赵','周','吴','郑','梁','林','何','杨','马'];
const givenNames = ['磊','明','伟','芳','丽','敏','静','强','勇','涛','杰','浩','文','洋','娜'];

function genNearby(district, biz) {
  const items = [
    { type:'subway', name:`${pick(lineNames)}号线·${biz}站`, distance:`${rand(100,1500)}m`, icon:'🚇' },
    { type:'school', name:`${biz}${pick(['小学','中学','实验学校'])}`, distance:`${rand(100,2000)}m`, icon:'🏫' },
    { type:'hospital', name:`${district}${pick(['人民医院','中心医院','中医院'])}`, distance:`${randFloat(0.5,3,1)}km`, icon:'🏥' },
    { type:'mall', name:`${biz}${pick(['购物中心','广场','商场','百货'])}`, distance:`${rand(100,2000)}m`, icon:'🛒' },
    { type:'park', name:`${biz}${pick(['公园','生态公园','体育公园','湿地公园'])}`, distance:`${rand(50,1500)}m`, icon:'🌳' },
  ];
  return pickN(items, rand(4,5));
}

const houses = [];
for (let i = 0; i < 50; i++) {
  const id = i + 1;
  const dist = pick(districts);
  const biz = pick(bizCircles[dist]);
  const com = pick(prefixNames) + pick(suffixes);
  const rooms = rand(1,5);
  const halls = rand(1,2);

  houses.push({
    id,
    title: `${com} ${rooms}室${halls}厅`,
    price: rand(80, 800),
    unitPrice: rand(15000, 80000),
    district: dist,
    bizCircle: biz,
    community: com,
    rooms,
    halls,
    area: rand(30, 200),
    orientation: pick(orientations),
    floor: pick(floorLabels),
    totalFloor: rand(6, 33),
    year: rand(1995, 2023),
    decoration: pick(decorations),
    elevator: bool(0.7),
    highlights: pickN(highlightAll, rand(3,5)),
    images: Array.from({length: rand(6,8)}, (_, n) =>
      `https://picsum.photos/seed/house${id}-${n+1}/800/600`
    ),
    vrUrl: bool(0.3) ? `https://vr.example.com/house/${id}` : null,
    agent: {
      name: pick(surnames) + pick(givenNames),
      phone: `1${rand(30,99)}${String(rand(0,99999999)).padStart(8,'0')}`,
      avatar: `https://i.pravatar.cc/150?u=agent${id}`,
      title: pick(agentTitles),
      company: '贝壳找房',
      rating: randFloat(4.5, 5.0, 1),
    },
    nearby: genNearby(dist, biz),
    communityInfo: {
      plotRatio: randFloat(1.5, 5.0, 1),
      greenRate: rand(25, 45) + '%',
      propertyFee: randFloat(2.0, 5.0, 1) + '元/㎡/月',
      buildingCount: rand(3, 15),
      totalHouses: rand(500, 3000),
    },
    tags: pickN(tagAll, rand(1,3)),
    createdAt: new Date(Date.now() - rand(0, 30) * 86400000).toISOString(),
  });
}

const db = { houses, favorites: [] };
fs.writeFileSync(path.join(root, 'db.json'), JSON.stringify(db, null, 2), 'utf-8');
console.log(`✅ db.json 已生成，包含 ${houses.length} 条房源数据`);

const imgDir = path.join(root, 'public', 'images');
fs.mkdirSync(imgDir, { recursive: true });
fs.writeFileSync(path.join(imgDir, '.gitkeep'), '');
console.log('✅ public/images/ 目录已创建');
