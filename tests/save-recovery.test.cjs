// Run with: node --test tests/save-recovery.test.cjs
// Exercise the actual inline save functions using isolated browser-storage doubles.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const functions=script.slice(script.indexOf('function validateImport('),script.indexOf('function workshopCost('));
const KEY='THE_TOWER_IDLE_SAVE_V1';
function setup(raw,options={}){
  const store=new Map(raw===undefined?[]:[[KEY,raw]]),nodes=new Map();
  const context=vm.createContext({
    SAVE_KEY:KEY,WORKSHOP:{baseDamage:{}},ACHIEVEMENTS:{firstBlood:{}},
    cap:(n,a,b)=>Math.min(b,Math.max(a,n)),save:{coins:0,baseDamage:{lvl:0}},
    Date:{now:()=>123},console:{warn(){}},notify:()=>{},
    el:id=>{if(!nodes.has(id))nodes.set(id,{textContent:'',classList:{remove(){},toggle(){}}});return nodes.get(id);},
    localStorage:{
      getItem(key){if(options.readFail)throw Error('denied');return store.get(key)??null;},
      setItem(key,value){if(options.writeFail)throw Error('quota');store.set(key,options.badBackup&&key!==KEY?'wrong':value);}
    }
  });
  vm.runInContext(functions,context);
  return {store,nodes,run:code=>vm.runInContext(code,context)};
}
test('whole game JavaScript parses',()=>{new vm.Script(script);});
test('missing save starts normally without a recovery backup',()=>{
  const s=setup();s.run('loadSave();persist()');
  assert.equal(JSON.parse(s.store.get(KEY)).coins,0);assert.equal(s.store.size,1);
});
test('valid legacy save preserves coins and Workshop; fills new defaults',()=>{
  const s=setup(JSON.stringify({coins:42,baseDamage:{lvl:3}}));s.run('loadSave();persist()');
  const saved=JSON.parse(s.store.get(KEY));assert.equal(saved.coins,42);assert.equal(saved.baseDamage.lvl,3);
  assert.equal(saved.totalKills,0);assert.equal(s.store.size,1);assert.equal(s.nodes.size,0);
});
test('current save keeps achievement flags and lifetime totals',()=>{
  const s=setup(JSON.stringify({coins:100,totalKills:22,totalWaves:8,achievements:{firstBlood:true}}));
  s.run('loadSave();persist()');const saved=JSON.parse(s.store.get(KEY));
  assert.equal(saved.achievements.firstBlood,true);assert.equal(saved.totalWaves,8);assert.equal(saved.totalKills,22);
});
for(const raw of ['{broken','', 'null','[]','{}','42','{"other":"game"}']){
  test('unreadable/unrecognized save is preserved exactly: '+JSON.stringify(raw),()=>{
    const s=setup(raw);s.run('loadSave()');
    assert.equal(s.store.get(KEY),raw);assert.equal(s.store.get(KEY+'_RECOVERY_123'),raw);
    assert.equal(s.run('recoveryRaw'),raw);assert.match(s.nodes.get('save-warning-text').textContent,/backed up/);
    s.run('save.coins=12;persist()');assert.equal(JSON.parse(s.store.get(KEY)).coins,12);
    assert.equal(s.store.get(KEY+'_RECOVERY_123'),raw);
  });
}
test('existing backup is never overwritten and reload keeps backups',()=>{
  const s=setup('bad');s.store.set(KEY+'_RECOVERY_123','older');s.run('loadSave();persist();loadSave()');
  assert.equal(s.store.get(KEY+'_RECOVERY_123'),'older');assert.equal(s.store.get(KEY+'_RECOVERY_123_1'),'bad');
});
test('failed backup blocks all writes to original, including imported in-memory data',()=>{
  const s=setup('bad',{writeFail:true});s.run('loadSave();save=validateImport({coins:99});persist()');
  assert.equal(s.store.get(KEY),'bad');assert.equal(s.run('saveWritesBlocked'),true);
  assert.match(s.nodes.get('save-warning-text').textContent,/saving is disabled/);
});
test('backup readback mismatch also blocks original replacement',()=>{
  const s=setup('bad',{badBackup:true});s.run('loadSave();persist()');assert.equal(s.store.get(KEY),'bad');
  assert.equal(s.run('saveWritesBlocked'),true);
});
test('storage read failure never permits later writes',()=>{
  const s=setup('valuable original',{readFail:true});s.run('loadSave();persist()');
  assert.equal(s.store.get(KEY),'valuable original');assert.equal(s.run('saveWritesBlocked'),true);
  assert.match(s.nodes.get('save-warning-text').textContent,/could not be read/);
});
test('ordinary write failure returns false',()=>{
  const s=setup(undefined,{writeFail:true});s.run('loadSave()');assert.equal(s.run('persist()'),false);
});
test('Space preserves native recovery-button activation, but pauses on battlefield',()=>{
  let handler,pauses=0,prevented=0;
  const context=vm.createContext({document:{addEventListener:(type,fn)=>{handler=fn;}},
    el:()=>({classList:{contains:()=>true}}),togglePause:()=>pauses++});
  const start=script.indexOf("document.addEventListener('keydown'");
  vm.runInContext(script.slice(start,script.indexOf("el('btn-export').onclick",start)),context);
  for(const id of ['btn-recovery-download','btn-recovery-dismiss']){
    handler({key:' ',target:{id,tagName:'BUTTON',closest:()=>({})},preventDefault:()=>prevented++});
  }
  assert.equal(pauses,0);assert.equal(prevented,0);
  handler({key:' ',target:{tagName:'CANVAS',closest:()=>null},preventDefault:()=>prevented++});
  assert.equal(pauses,1);assert.equal(prevented,1);
});
