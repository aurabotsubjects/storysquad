// Run: node tools/validate.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const window={};
for(const f of ['t1w01','t1w02','t1w03','t1w04','t1w05','t1w06','t1w07','t1w08','t1w09','t1w10'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../data/'+f+'.js'),'utf8'),{window});
const words=s=>s.replace(/<[^>]+>/g,'').split(/\s+/).filter(Boolean).length;
let bad=0;
for(const [wk,days] of [[1,window.STORY_DAYS],[2,window.STORY_WEEK2],[3,window.STORY_WEEK3],[4,window.STORY_WEEK4],[5,window.STORY_WEEK5],[6,window.STORY_WEEK6],[7,window.STORY_WEEK7],[8,window.STORY_WEEK8],[9,window.STORY_WEEK9],[10,window.STORY_WEEK10]]){
  for(const k of ['mon','tue','wed','thu','fri']){
    const d=days[k],err=m=>{bad++;console.log(`Week ${wk} ${k}: ${m}`)};
    if(!d){bad++;console.log(`Week ${wk}: ${k} is missing`);continue}
    const raw=d.paragraphs.join(' '),plain=raw.replace(/\{\d+:([^}]+)\}/g,'$1');
    const n=words(plain); if(n<70||n>110)err(`story is ${n} words`);
    if(d.paragraphs.length!==2)err('needs 2 paragraphs');
    const marks=[...raw.matchAll(/\{(\d+):[^}{]+\}/g)].map(m=>+m[1]);
    if(marks.length!==12)err(`${marks.length} finds`);
    if(d.tasks.length!==6)err('needs 6 keys');
    for(const t of d.tasks){
      if(!marks.includes(t.k))err(`key ${t.k} has no marks`);
      for(const h of t.hint)if(!plain.includes(h))err(`key ${t.k} hint "${h}" not in story`);
    }
    for(const m of marks)if(!d.tasks.some(t=>t.k===m))err(`mark ${m} has no task`);
    const fx=(d.fix.match(/\{[^|}]+\|[^}]+\}/g)||[]).length; if(fx!==5)err(`${fx} fixes`);
    if(words(d.learn)>45)err('learn box over 45 words');
  }
}
console.log(bad?bad+' problem(s)':'All checks passed');
process.exit(bad?1:0);
