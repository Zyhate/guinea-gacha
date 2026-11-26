const fs=require('fs');
const vm=require('vm');
const assert=require('node:assert/strict');
const base=require('path').resolve(__dirname,'..')+'/';
const runtime=fs.readFileSync(base+'i18n.js','utf8');
const compiled=fs.readFileSync(base+'index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const json=x=>JSON.parse(JSON.stringify(x));
function memory(initial={}){const map=new Map(Object.entries(initial));return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k),map};}
function context({lang='en',saved={},query='',storage,blocked=false}={}){
 const local=storage??memory(saved),session=memory();let destination;
 const document={documentElement:{lang:'en'},title:'',createElement(tag){return {tag,children:[],attributes:{},listeners:{},setAttribute(k,v){this.attributes[k]=v;},append(c){this.children.push(c);},addEventListener(k,v){this.listeners[k]=v;}};}};
 const sandbox={console,URL,document,navigator:{languages:[lang],language:lang},localStorage:local,sessionStorage:session,location:{href:'https://zyhate.github.io/guinea-gacha/'+query,assign(url){destination=url;}},setTimeout:fn=>{fn();return 0;},clearTimeout:()=>{},setInterval:()=>0,clearInterval:()=>{},matchMedia:()=>({matches:true,addEventListener(){}})};
 if(blocked){Object.defineProperty(sandbox,'localStorage',{get(){throw Error('blocked');}});Object.defineProperty(sandbox,'sessionStorage',{get(){throw Error('blocked');}});}
 const ctx=vm.createContext(sandbox);vm.runInContext(runtime,ctx);
 return {ctx,local,session,document,destination:()=>destination};
}
function engine(c,source=compiled){
 const anchor='  installTextures();\n  applyTuningVars();\n  var game =';
 assert.ok(source.includes(anchor));
 const exposed='  globalThis.testing={createGame,CONFIG,CARDS,CATALOG,PIGS,PAIRS,GUIDE,ACHIEVEMENTS,POSTCARDS,cardOf,timeLeft,stars,variantLabel,createApp,createPacksScreen,createCollectionScreen,createHomeScreen,createPlayScreen,createShopScreen}; return;\n';
 vm.runInContext(source.replace(anchor,exposed+anchor),c.ctx);return c.ctx.testing;
}
const en=context(),zh=context({lang:'zh-Hans-SG'}),EN=engine(en),ZH=engine(zh);
assert.equal(zh.ctx.I18n.language,'zh-CN');assert.equal(zh.document.documentElement.lang,'zh-CN');assert.equal(zh.document.title,'豚鼠抽卡屋');
assert.equal(en.ctx.I18n.t('Packs'),'Packs');assert.equal(zh.ctx.I18n.t('Packs'),'卡包');
assert.equal(zh.ctx.I18n.t('not-in-dictionary'),'not-in-dictionary');
assert.equal(ZH.cardOf('biscuit').name,'饼干');assert.equal(EN.cardOf('biscuit').name,'Biscuit');
for(const c of ZH.CARDS)assert.match(c.name+c.type+c.flavor,/[\u4e00-\u9fff]/);
for(const [key,c]of Object.entries(ZH.CATALOG))for(const item of c)assert.match(item.name,/[\u4e00-\u9fff]/,`${key}/${item.id}`);
for(const p of Object.values(ZH.PIGS))for(const line of p.story)assert.match(line,/[\u4e00-\u9fff]/);
for(const list of Object.values(ZH.POSTCARDS))for(const line of list)assert.match(line,/[\u4e00-\u9fff]/);
for(const g of ZH.GUIDE)for(const k of ['name','fact','hint'])assert.match(g[k],/[\u4e00-\u9fff]/);
for(const a of ZH.ACHIEVEMENTS)for(const k of ['title','text'])assert.match(a[k],/[\u4e00-\u9fff]/);
assert.equal(ZH.timeLeft(3660000),'1小时 01分');assert.equal(EN.timeLeft(3660000),'1h 01m');
assert.equal(ZH.timeLeft(42000),'42秒');assert.equal(ZH.timeLeft(120000),'2分钟');
assert.match(ZH.stars(3,5),/aria-label="3\/5 星"/);
assert.equal(ZH.variantLabel({finish:'rainbow',shiny:true}),'彩虹 · 闪光');
assert.match(zh.ctx.I18n.msg('m127',[7,'pulls','<i></i>']),/还剩 <b>7<\/b> 抽/);
assert.equal(context({lang:'zh-CN',saved:{'gpgacha:language':'en'}}).ctx.I18n.language,'en');
assert.equal(context({lang:'en',saved:{'gpgacha:language':'en'},query:'?lang=zh-CN'}).ctx.I18n.language,'zh-CN');
assert.equal(context({lang:'fr-FR'}).ctx.I18n.language,'en');
assert.equal(context({lang:'en',query:'?lang=invalid'}).ctx.I18n.language,'en');
assert.equal(context({lang:'zh-CN',blocked:true}).ctx.I18n.language,'zh-CN');
const picker=zh.ctx.I18n.picker();assert.equal(picker.value,'zh-CN');assert.equal(picker.attributes['aria-label'],'Language / 语言');assert.deepEqual(picker.children.map(x=>x.textContent),['English','简体中文']);
// A seeded play session has identical pulls, currency, inventory, friendship,
// garden, job, and race effects in both languages. Existing saves import intact.
function play(engine,store){
 let seed=12345,now=Date.UTC(2026,10,26,12);
 const game=engine.createGame({storage:store,now:()=>new Date(now),rand:()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296)});
 game.claimStreak();game.grant({carrots:10000,tickets:100,golden:1});
 const pulled=[...game.pull(10),...game.pull(10,'xmas'),...game.pullGolden()];
 const first=pulled[0].card;assert.ok(game.placePig(first));assert.ok(game.pet(first)>0);assert.ok(game.giveTreat(first,'pepper'));
 assert.ok(game.buy('outfits','bow-pink'));assert.ok(game.setOutfit(first,'head','bow-pink'));
 assert.ok(game.buy('furniture','ball'));assert.ok(game.placeItem('ball'));assert.ok(game.plant(0,'baby'));now+=31*60000;assert.ok(game.harvest(0));
 const worker=pulled.find(p=>p.card!==first).card;assert.ok(game.startJob(worker,'bakery'));now+=61*60000;
 assert.ok(game.collectJob(worker));game.finishRace(first,1);
 return {game,save:game.exportSave(),pulled:pulled.map(({name,...r})=>r)};
}
const a=play(EN,memory()),b=play(ZH,memory());
assert.deepEqual(json(a.pulled),json(b.pulled));
const clean=s=>{s=json(s);delete s.sid;return s;};
assert.deepEqual(clean(a.save),clean(b.save));
const restored=ZH.createGame({storage:memory(),now:()=>new Date(Date.UTC(2026,10,26,14))});
assert.ok(restored.importSave(a.save));assert.equal(restored.data.carrots,a.save.carrots);assert.deepEqual(json(restored.data.owned),json(a.save.owned));assert.deepEqual(json(restored.data.inv),json(a.save.inv));
(async()=>{
 const before=JSON.stringify(a.save);en.local.setItem('gpgacha:save:v1',before);en.ctx.__game={app:{current:()=> 'home'}};
 await en.ctx.I18n.change('zh-CN');assert.equal(en.local.getItem('gpgacha:save:v1'),before);assert.equal(en.local.getItem('gpgacha:language'),'zh-CN');assert.equal(en.session.getItem('gpgacha:language-section'),'home');assert.match(en.destination(),/lang=zh-CN/);
 const reload=context({storage:en.local});assert.equal(reload.ctx.I18n.language,'zh-CN');
 console.log('PASS: English parity; Chinese content; dynamic counts, timers and ARIA; locale selection; gameplay parity; save import; persistent language switching.');
})().catch(e=>{console.error(e);process.exitCode=1;});
