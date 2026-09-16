const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const root=path.resolve(__dirname,'..');
function loadTS(file){const module={exports:{}};vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(root,file),'utf8'),{compilerOptions:{esModuleInterop:true,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{module,exports:module.exports,require:(name)=>require(path.resolve(root,path.dirname(file),name))});return module.exports}
const data=loadTS('lib/lessons.ts'),progress=loadTS('lib/progress.ts');
assert.equal(data.lessons.length,30);assert.equal(new Set(data.journey).size,30);assert.equal(Object.keys(data.mansionLevels).length,28);
for(let i=0;i<30;i++){const l=data.lessons[i],ids=data.starSets[i].map(s=>s.id);assert.equal(l.steps.length,l.targets.length);assert.equal(l.hints.length,l.targets.length);for(const id of [...l.targets,...data.reviewTargets[i]])assert(ids.includes(id),`Missing target ${id}`);for(const [a,b] of data.lineSets[i])assert(data.starSets[i][a]&&data.starSets[i][b]);assert(data.quizzes[i].options[data.quizzes[i].answer]);}
let p=progress.readProgress(null,'[0,1,2,2,99]');assert.equal(JSON.stringify(p.done),'[0,1,2]');assert.equal(p.records[2].grade,1);assert.equal(JSON.stringify(progress.readProgress('{bad','[1]').done),'[1]');assert.equal(progress.readProgress('{"done":[6,-1,9,"1"],"records":{"6":{"grade":99,"runs":-1}}}',null).records[6].grade,1);
p=progress.recordCompletion(p,3,true,1000);assert.equal(p.records[3].grade,2);p=progress.recordCompletion(p,3,false,2000);assert.equal(p.records[3].grade,2);assert.equal(p.records[3].runs,2);assert.throws(()=>progress.recordCompletion(p,30,false,1));
const source=fs.readFileSync(path.join(root,'app/page.tsx'),'utf8');const ast=ts.createSourceFile('page.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);let functions='';
for(const node of ast.statements)if(ts.isFunctionDeclaration(node)&&node.name?.text==='Home')for(const child of node.body.statements)if(ts.isFunctionDeclaration(child)&&['start','complete','reveal','beginReview','pick','chooseRegion','answer'].includes(child.name.text))functions+=child.getText(ast)+'\n';
const vars={chapter:'-1',tab:'sky',level:0,step:0,hint:1,found:[],done:[],message:'',success:false,review:false,pan:{x:0,y:0},saved:true,round:0,assisted:false,quiz:false,records:{},lastAnswer:null,atlasFound:false};let harness='';for(const [k,v]of Object.entries(vars)){harness+=`let ${k}=${JSON.stringify(v)};function set${k[0].toUpperCase()+k.slice(1)}(v){${k}=v;}\n`;}
harness+='const attempt={current:0};let lesson,stars;function sync(){lesson=lessons[level];stars=starSets[level];}\n'+functions;
harness+=`
for(const n of journey){start(n);sync();assert.equal(success,false);assert.equal(round,0);if(n===2){chooseRegion(2);assert(quiz);}else{pick('not-a-star');assert.equal(step,0);for(const id of lesson.targets)pick(id);assert(review);assert(!quiz);assert.equal(hint,0);pick(reviewTargets[n][0]);assert.equal(round,1);assert(!success);pick(reviewTargets[n][1]);assert(quiz);}assert(!success);answer(quizzes[n].answer);assert(success);assert.equal(records[n].grade,2);}
assert.equal(done.length,30);assert.equal(JSON.parse(storage.value).done.length,30);
start(3,true);sync();assert(review);reveal();assert(assisted);pick(reviewTargets[3][0]);pick(reviewTargets[3][1]);answer(quizzes[3].answer);assert.equal(records[3].grade,2);assert.equal(records[3].runs,2);
start(5,true);sync();pick('extra1');assert(assisted);assert.equal(round,0);pick('pleiades');pick('pleiades');answer((quizzes[5].answer+1)%3);assert(!success);answer(quizzes[5].answer);assert(success);
start(2);sync();chooseRegion(0);assert(!quiz);assert(assisted);chooseRegion(2);assert(quiz);answer(quizzes[2].answer);assert(success);
start(4);sync();pick('alnilam');start(6);sync();assert.equal(step,0);assert.equal(found.length,0);assert(!review);assert(!quiz);
localStorage.setItem=()=>{throw Error('storage unavailable')};start(6,true);sync();pick('sadalsuud');pick('kitalpha');answer(quizzes[6].answer);assert(success);assert(!saved);
const previousLevel=level;start(99);assert.equal(level,previousLevel);
`;
const storage={value:''};vm.runInNewContext(ts.transpileModule(harness,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText,{...data,...progress,assert,storage,Date,localStorage:{setItem:(k,v)=>storage.value=v}});
console.log('PASS: thirty complete journeys, twenty-eight mansion entries, variable step counts, two review rounds, hint and wrong-answer grading, quizzes, atlas regions, restart, record migration, no downgrade, and unavailable storage.');

for(let i=7;i<30;i++){for(const s of data.starSets[i]){assert(Number.isFinite(s.x)&&Number.isFinite(s.y));assert(s.x>=270&&s.x<=770&&s.y>=170&&s.y<=510);assert(s.hitRadius>0);}}
assert.deepEqual(JSON.parse(JSON.stringify(progress.readProgress('{"done":[0,1,2,3,4,5,6],"records":{}}',null).done)),[0,1,2,3,4,5,6]);
