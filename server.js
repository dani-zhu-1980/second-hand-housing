import jsonServer from 'json-server';
import fs from 'fs';

const db = JSON.parse(fs.readFileSync('./db.json', 'utf-8'));
const server = jsonServer.create();
const router = jsonServer.router('./db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);

// ========== 自定义中间件路由 ==========

// GET /stats/districts — 区域房源数量分布
server.get('/stats/districts', (req, res) => {
  const houses = db.houses;
  const result = {};
  for (const h of houses) {
    result[h.district] = (result[h.district] || 0) + 1;
  }
  res.jsonp(Object.entries(result).map(([name, count]) => ({
    name,
    count,
    avgPrice: Math.round(
      houses.filter(h => h.district === name).reduce((s, h) => s + h.price, 0) / count
    ),
  })));
});

// GET /stats/price-range — 价格区间统计
server.get('/stats/price-range', (req, res) => {
  const houses = db.houses;
  const ranges = [
    { label: '100万以下', min: 0, max: 100 },
    { label: '100-200万', min: 100, max: 200 },
    { label: '200-300万', min: 200, max: 300 },
    { label: '300-500万', min: 300, max: 500 },
    { label: '500万以上', min: 500, max: Infinity },
  ];
  const result = ranges.map(r => ({
    ...r,
    count: houses.filter(h => h.price >= r.min && h.price < r.max).length,
  }));
  res.jsonp(result);
});

server.use(router);

server.listen(3001, () => {
  console.log('🚀 json-server 启动: http://localhost:3001');
  console.log('📊 中间件: /stats/districts, /stats/price-range');
});
