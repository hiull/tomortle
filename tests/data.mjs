import * as MD from '../market.js';
import assert from 'node:assert';
const ks=['carcheap','carlux','carsport','carev','moto','caracc'];
for(const k of ks){assert(MD.COUNTERS[k]?.f===10,k+' f');assert(MD.PROD[k]?.length>=6,k+' prod')}
assert.equal(MD.FLOORS.mall7.s,'T7'); assert.equal(MD.FLOORS.mall7.b,'mall');
for(const k of ks.slice(0,5))for(const p of MD.PROD[k]){assert(/^@car\/[0-9a-f]{6}/i.test(p[0]));assert(/^car:#[0-9a-f]{6}:/i.test(p[4]));assert(p[2]>0)}
console.log('data ok');
