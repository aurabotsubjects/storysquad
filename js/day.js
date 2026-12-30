(function(){
var $=function(i){return document.getElementById(i)};
var d=window.STORY_DAYS[window.DAY||new URLSearchParams(location.search).get('day')]||window.STORY_DAYS.mon;
var COLOUR='img/print/'+d.pic+'.webp',LINE='img/print/'+d.pic+'-line.webp';
if(window.PICS){COLOUR=PICS[0];LINE=PICS[1]}
document.title=d.day+' with '+d.who;
function all(s,f){[].forEach.call(document.querySelectorAll(s),f)}
var colour={};d.tasks.forEach(function(t){colour[t.k]=t.c});
function marks(x){return x.replace(/\{(\d+):([^}]+)\}/g,function(_,k,w){return '<span class="a" data-k="'+k+'" style="--c:'+colour[k]+'"><sup>'+k+'</sup>'+w+'</span>'})}
function story(){return d.paragraphs.map(function(p){return '<p>'+p.match(/[^.!?]+[.!?]+”?\s*/g).map(function(s){return '<span class="s">'+marks(s)+'</span>'}).join('')+'</p>'}).join('')}
function fix(screen){return d.fix.replace(/\{([^|]+)\|([^}]+)\}/g,function(_,w,r){return screen?'<span class="m"><s>'+w+'</s><b>'+r+'</b></span>':'<span class="m" data-r="'+r+'"><s>'+w+'</s><b>'+r+'</b></span>'})}
all('h1,.title',function(n){n.textContent=d.title});
all('.learn',function(n){n.innerHTML='<b>★ New: '+d.heading+'.</b> '+d.learn});
all('.turn',function(n){n.textContent=d.yourTurn});
$('story').innerHTML=story();$('paper').innerHTML=story();
$('fix').innerHTML=fix(true);$('paperFix').innerHTML=fix(false);
var current=null;
[].forEach.call(document.querySelectorAll('.pic'),function(n){n.src=COLOUR;n.alt=d.alt});
var band=document.querySelector('.a4 .band');band.querySelector('b').textContent=d.day+' with '+d.who;
[band,document.querySelector('.bar')].forEach(function(n){n.style.background=d.band;n.style.color=d.ink});
[].forEach.call(document.querySelectorAll('.bar a,.bar label'),function(n){n.style.color=d.ink});
function show(k,on){all('#story .a[data-k="'+k+'"]',function(n){n.classList.toggle('on',on)});$('k'+k).setAttribute('aria-pressed',on)}
function unhint(){all('.s.lit',function(n){n.classList.remove('lit')})}
d.tasks.forEach(function(t){
 var b=document.createElement('button');b.id='k'+t.k;b.style.setProperty('--c',t.c);b.setAttribute('aria-pressed','false');
 b.innerHTML='<b>'+t.k+'  '+t.n+'</b><small>'+t.p+'</small><small><i>'+t.test+'</i></small>';
 b.onclick=function(){current=t;unhint();var on=b.getAttribute('aria-pressed')!=='true';show(t.k,on);$('note').textContent=on?'Why: '+t.why:'Hidden.'};
 $('keys').appendChild(b);
 var li=document.createElement('li');li.innerHTML='<i style="--c:'+t.c+'">'+t.k+'</i><span><b>'+t.n+'</b><small>'+t.p+'</small><small><em>'+t.test+'</em></small></span><u></u>';$('hunt').appendChild(li);
});
document.addEventListener('keydown',function(e){var b=$('k'+e.key);if(b&&!$('screen').hidden)b.click()});
$('hint').onclick=function(){unhint();if(!current){$('note').textContent='Pick a key first, then Hint.';return}show(current.k,false);
 all('#story .s',function(n){if(current.hint.some(function(h){return n.textContent.replace(/^\d/,'').indexOf(h)===0||n.textContent.indexOf(h)>-1}))n.classList.add('lit')});$('note').textContent='Look in the underlined sentence.'};
$('all').onclick=function(){d.tasks.forEach(function(t){show(t.k,true)})};
$('clear').onclick=function(){d.tasks.forEach(function(t){show(t.k,false)});unhint();all('#fix .m',function(n){n.classList.remove('on')});$('note').textContent='Pick a key to mark it.'};
$('nextFix').onclick=function(){var n=document.querySelector('#fix .m:not(.on)');if(n)n.classList.add('on')};
var left=600,run=null;
$('timer').onclick=function(){if(run){clearInterval(run);run=null;return}run=setInterval(function(){left=Math.max(0,left-1);$('timer').textContent='Timer '+Math.floor(left/60)+':'+('0'+left%60).slice(-2);if(!left){clearInterval(run);run=null}},1000)};
function view(s){$('sheet').hidden=!s;$('screen').hidden=s;$('vSheet').setAttribute('aria-pressed',s);$('vScreen').setAttribute('aria-pressed',!s);all('.sheetOnly',function(n){n.hidden=!s})}
$('vSheet').onclick=function(){view(true)};$('vScreen').onclick=function(){view(false)};view(false);
$('line').onchange=function(){$('sheetPic').src=this.checked?LINE:COLOUR};
$('ans').onchange=function(){var on=this.checked;all('#paper .a,#paperFix .m',function(n){n.classList.toggle('on',on)})};
$('print').onclick=function(){var i=$('sheetPic');(i.decode?i.decode():Promise.resolve()).then(function(){window.print()},function(){window.print()})};
})();
