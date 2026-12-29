(()=>{
'use strict';
const initial=null,standalone=!!initial;
if(document.getElementById('st-gacha-shell'))return;
const host=document.createElement('div');host.id='st-gacha-shell';document.body.append(host);
const root=host.attachShadow({mode:'open'});root.innerHTML="<style>\n:host{all:initial;color-scheme:light;font:15px/1.62 system-ui,'PingFang SC','Microsoft YaHei',sans-serif;color:#213b40}*{box-sizing:border-box}button,input,select,textarea{font:inherit;line-height:1.5;color:inherit;border:1px solid #dbddd4;background:#fffef9;border-radius:12px;padding:9px 13px;max-width:100%;min-width:0}button,select{cursor:pointer}button{transition:background .17s,transform .17s}button:hover{background:#f7e4d2}button:active{transform:scale(.98)}button:disabled{opacity:.42;cursor:default}button.primary{background:#174f50;color:#fff;border-color:#174f50;font-weight:600}button.primary:hover{background:#266668}button:focus-visible,input:focus,textarea:focus,select:focus{outline:2px solid #cc6641;outline-offset:1px}dialog{margin:auto;color:inherit;padding:0;border:0;background:#faf8f1;border-radius:24px;width:min(660px,96vw);max-width:100%;max-height:94dvh;box-shadow:0 20px 60px #08272b29;overscroll-behavior:contain;overflow-y:auto;scrollbar-width:thin}dialog::backdrop{background:#10282dc4}dialog.offline{position:relative;max-height:none;margin:3vh auto}header{background:#134b4d;color:#fff6dc;display:flex;align-items:center;justify-content:space-between;padding:16px 5%;position:sticky;top:0;z-index:3}header b{font-size:18px;letter-spacing:.09em}header button{background:none;color:inherit;border:1px solid #ffffff4a;padding:4px 9px;font-size:14px}header button:hover{background:#216062}nav,.row,footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}nav{padding:12px 5%;background:#fffef9;border-bottom:1px solid #ebe9df;gap:3px}nav button{flex:auto;border-color:transparent;background:none;padding:7px 4px;font-weight:500}nav .on,.on{background:#dfece5;color:#135050;font-weight:bold}main{padding:18px 5% 22px}h2,h3,p{margin:0}h2{font-size:23px;line-height:1.35;margin-bottom:10px}h3{font-size:17px;margin-bottom:7px}.sub,small{color:#526866;font-size:13px}.hero{display:flex;align-items:center;position:relative;isolation:isolate;background:linear-gradient(#f3c9aa 0%,#ffe7bb 59%,#92bfb3 59%,#76aaa3);border-radius:18px;overflow:hidden;padding:19px 5%;min-height:200px}.hero:after{content:\"\";position:absolute;z-index:-2;bottom:-40px;left:-10%;width:145%;height:128px;background:#326b67;transform:rotate(-5deg);border-radius:52% 36% 0 0}.hero svg{position:absolute;right:0;bottom:0;height:100%;width:49%;z-index:-1}.hero small{font-weight:bold;color:#84391e;letter-spacing:.12em}.hero strong{display:block;font:italic 60px/1.08 Georgia,serif;letter-spacing:-2px}.hero strong span{font:14px system-ui;letter-spacing:0}.hero button{background:#fffbeb;color:#173d3f;margin-top:20px;font-size:18px;padding:10px 20px;font-weight:700;border-radius:40px;border:0;box-shadow:0 4px #193d38}.hero button:hover{background:#ffe2b5}#view{padding-top:13px}.card{border-radius:16px;background:#fffef9;padding:20px;border:1px solid #e6e3d9}.badge{color:#a3452d;font-size:13px;letter-spacing:.05em;font-weight:600}.card h2{margin:6px 0 10px;font-family:'Songti SC',SimSun,serif}.prompt{font-size:16px;line-height:1.86;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text}.actions{border-top:1px solid #e8e6dc;margin-top:14px;padding-top:14px}.actions button{flex:auto}.row{justify-content:space-between}#types{margin-top:13px}select,input{flex:1}#types select{max-width:58%}.list{display:grid;gap:6px;margin-top:12px}.list button{text-align:left;display:flex;align-items:center;gap:10px;width:100%;overflow-wrap:anywhere}.list button small{margin-left:auto;white-space:nowrap}.list b{font:italic 17px Georgia;color:#ab482e;min-width:31px}.empty{padding:22px 4px;text-align:center}textarea{width:100%;resize:vertical;height:145px;margin:10px 0}#notice{background:#893f2e;color:white;position:sticky;bottom:0;padding:10px 5%;z-index:5;font-size:14px}#notice:empty,[hidden]{display:none!important}#review{margin:14px 0}.preview{white-space:pre-wrap;overflow:auto;max-height:170px;font-size:14px;border-left:3px solid #e7b798;padding:6px 10px;overflow-wrap:anywhere}footer{padding:0 5% 15px;justify-content:space-between}footer button{font-size:13px;padding:5px 10px}.detail{margin:12px 0}#back{padding:5px 12px}.spin #knob{transform-box:fill-box;transform-origin:center;animation:spin .55s}.spin .balls{animation:jump .25s 2}.spin #prize{animation:drop .5s}@keyframes spin{to{transform:rotate(360deg)}}@keyframes jump{50%{transform:translateY(-8px)}}@keyframes drop{from{transform:translateY(-18px);opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}@media(max-width:510px){:host{font-size:14px}dialog{width:100vw;max-height:97dvh;border-radius:17px}.hero{min-height:166px;padding:13px 6%}.hero strong{font-size:47px}.hero button{font-size:16px;padding:9px 15px}.hero svg{width:54%}main{padding:13px 4%}.card{padding:14px}.prompt{font-size:15px}h2{font-size:20px}nav{padding:9px 3%}button,input,select{padding:8px}header{padding:12px 4%}.actions button{padding:9px 8px}footer{padding:0 4% 13px}footer small{font-size:12px}}\n#syncbar{font-size:13px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 5%;background:#e4eee7;color:#184e43}\n#syncbar.bad{color:#8c3422;background:#ffe8de}\n#syncbar button{padding:4px 10px;flex-shrink:0;border-radius:8px;font-size:13px}\n#syncstate{overflow-wrap:anywhere}#legacy{margin-bottom:10px}#legacy button{font-size:14px}#legacy p{margin:4px 0 8px}\n</style>\n<dialog aria-label=\"番外扭蛋机\">\n<header><b>番外扭蛋机</b><button id=\"close\">关闭 ×</button></header>\n<nav><button data-tab=\"draw\">扭一颗</button><button data-tab=\"pool\">未使用</button><button data-tab=\"history\">已使用</button><button data-tab=\"add\">添加</button></nav>\n<div id=\"syncbar\" hidden><span id=\"syncstate\" role=\"status\"></span><button id=\"reload\">刷新</button></div>\n<main>\n<section id=\"machine\"><div class=\"hero\"><div><small>可抽番外</small><strong id=\"count\">0</strong><button id=\"roll\">扭一颗 ↗</button></div>\n<svg viewBox=\"0 0 250 210\" aria-hidden=\"true\">\n<defs><linearGradient id=\"glass\" x2=\".9\" y2=\"1\"><stop stop-color=\"#fff\" stop-opacity=\".8\"/><stop offset=\".6\" stop-color=\"#d5fff9\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#398981\" stop-opacity=\".7\"/></linearGradient><linearGradient id=\"paint\"><stop stop-color=\"#a43428\"/><stop offset=\".15\" stop-color=\"#ff8052\"/><stop offset=\".72\" stop-color=\"#e64e30\"/><stop offset=\"1\" stop-color=\"#ac3225\"/></linearGradient><g id=\"ball\"><circle r=\"15.6\" fill=\"#ffecc0\" stroke=\"#193937\" stroke-width=\"1.2\"/><path d=\"M-15.6 0A15.6 15.6 0 0 1 15.6 0Q0 5 -15.6 0\" fill=\"currentColor\" stroke=\"#193937\"/><path d=\"M-9 -6Q-7 -10 -2 -11\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></defs>\n<circle cx=\"65\" cy=\"62\" r=\"39\" fill=\"#fff4ca\"/><path d=\"M5 76Q16 71 20 80Q24 70 36 68M28 53Q34 51 38 55Q40 50 47 49\" stroke=\"#245250\" fill=\"none\" stroke-width=\"2\"/>\n<ellipse cx=\"145\" cy=\"194\" rx=\"92\" ry=\"9\" fill=\"#113938\" opacity=\".5\"/>\n<g stroke=\"#243c37\" stroke-width=\"2\"><rect x=\"78\" y=\"22\" width=\"118\" height=\"110\" rx=\"36\" fill=\"url(#glass)\"/><rect x=\"85\" y=\"16\" width=\"104\" height=\"16\" rx=\"8\" fill=\"url(#paint)\"/><path d=\"M87 110H187L200 181Q201 189 194 189H80Q73 189 74 181Z\" fill=\"url(#paint)\"/><rect x=\"72\" y=\"181\" width=\"130\" height=\"12\" rx=\"5\" fill=\"#e86442\"/></g>\n<g class=\"balls\"><use href=\"#ball\" transform=\"translate(95 96) rotate(-35)\" color=\"#f77849\"/><use href=\"#ball\" transform=\"translate(125 100) rotate(32)\" color=\"#1b8f82\"/><use href=\"#ball\" transform=\"translate(152 99) rotate(125)\" color=\"#ffb927\"/><use href=\"#ball\" transform=\"translate(178 90) rotate(12)\" color=\"#e25843\"/><use href=\"#ball\" transform=\"translate(111 71) rotate(65)\" color=\"#ffb927\"/><use href=\"#ball\" transform=\"translate(141 74) rotate(-27)\" color=\"#e95845\"/><use href=\"#ball\" transform=\"translate(167 61) rotate(50)\" color=\"#228883\"/><use href=\"#ball\" transform=\"translate(127 48) rotate(-25)\" color=\"#167f81\"/></g>\n<path d=\"M88 63 Q88 46 103 40\" stroke=\"white\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" opacity=\".85\"/>\n<g stroke=\"#243c37\" stroke-width=\"2\"><rect x=\"78\" y=\"109\" width=\"118\" height=\"9\" rx=\"4\" fill=\"#fde2ab\"/><g id=\"knob\"><circle cx=\"137\" cy=\"139\" r=\"17\" fill=\"#f9dda9\"/><rect x=\"124\" y=\"135\" width=\"26\" height=\"8\" rx=\"4\" fill=\"#fff9e8\" transform=\"rotate(-24 137 139)\"/></g><rect x=\"110\" y=\"161\" rx=\"5\" width=\"54\" height=\"17\" fill=\"#233e3b\"/></g>\n<g id=\"prize\"><use href=\"#ball\" transform=\"translate(64 181) rotate(35)\" color=\"#eb7353\"/><use href=\"#ball\" transform=\"translate(196 186) rotate(-22)\" color=\"#fac348\"/></g></svg></div>\n<div class=\"row\" id=\"types\"><span id=\"sum\" class=\"sub\"></span><select aria-label=\"按类型抽取\" id=\"kind\"><option value=\"\">所有类型</option><option>消息体</option><option>长篇</option><option>其他</option></select></div></section>\n<section id=\"library\" hidden><input style=\"width:100%\" id=\"search\" placeholder=\"搜索编号、标题、正文或分类\" type=\"search\"></section>\n<section id=\"add\" hidden><h2>把新番外放进来</h2><p class=\"sub\">可粘贴一条或多条。整段括号指令自动识别，普通文本用单独一行 --- 分隔。可在每条指令前一行写标题。</p><textarea id=\"paste\" placeholder=\"海风来信&#10;（暂停主线，为我生成一个番外……）\"></textarea><div class=\"row\"><button id=\"filebtn\">导入文件</button><button class=\"primary\" id=\"parse\">预览粘贴内容</button></div><input id=\"files\" type=\"file\" hidden multiple accept=\".txt,.md,.json,.jsonl,.docx\"><p class=\"sub\" style=\"margin-top:9px\">TXT、Markdown、Word（.docx）、JSON、JSONL，可多选。</p><div id=\"review\"></div><p class=\"sub\">相同正文自动跳过。导入本机导出的备份可恢复使用记录，合并时保留两边的已使用标记。</p></section>\n<div id=\"view\"></div></main>\n<footer><small id=\"storage-note\">仅存当前浏览器 · 换设备前请备份</small><button id=\"backup\">导出备份</button></footer><div role=\"status\" id=\"notice\"></div></dialog>\n";
const $=id=>root.getElementById(id),dlg=root.querySelector('dialog'),view=$('view'),key=standalone?'gacha.personal.v1':'st.gacha.v1';
let tab='draw',current=null,details=false,deck=[],pending=[],tick,batch=0,bag=[];
function say(m){clearTimeout(tick);$('notice').textContent=m;tick=setTimeout(()=>$('notice').textContent='',4200)}
function el(tag,parent,t,cls='',fn){const e=document.createElement(tag);e.textContent=t;e.className=cls;parent.append(e);if(fn)e.onclick=fn;return e}
const btn=(p,t,fn,c)=>el('button',p,t,c,fn),norm=s=>s.replace(/\s+/gu,'').normalize('NFKC'),type=x=>/手机消息|群聊体|条消息|条聊天/.test(x.prompt)?'消息体':/万字|\d{4,}字/.test(x.prompt)?'长篇':'其他',num=x=>String(x.id).padStart(3,'0');
const cloudName='story_gacha_library_v2.txt',cloudPath='user/files/'+cloudName
let owner='',revision='',loaded=false,working=false,oldData=null,dbOffline=null
function valid(rows){
 return Array.isArray(rows)&&rows.every((x,i)=>x&&x.id===i+1&&typeof x.title==='string'&&typeof x.prompt==='string'&&x.prompt.trim()&&(!x.used||Number.isFinite(x.used)))
}
function statusLine(s,bad=false){
 if(standalone){$('storage-note').textContent=s;return}
 $('syncbar').hidden=false;$('syncbar').classList.toggle('bad',bad);$('syncstate').textContent=s
}
function lock(on){
 working=on
 root.querySelector('main').inert=on
 root.querySelector('nav').inert=on
 $('reload').disabled=on
}
function readOld(){
 try{
  const raw=localStorage.getItem(key)
  if(!raw)return null
  const rows=JSON.parse(raw)
  if(valid(rows))return rows
  return null
 }catch{return null}
}
async function api(path,data){
 const c=window.SillyTavern?.getContext?.()
 if(!c?.getRequestHeaders)throw Error('酒馆未就绪，请稍后刷新')
 if(!['/api/users/me','/api/files/verify','/api/files/list','/api/files/upload','/'+cloudPath].includes(path))throw Error('路径异常')
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),30000)
 try{
  const res=await fetch(path,{method:data?'POST':'GET',headers:c.getRequestHeaders(),body:data?JSON.stringify(data):undefined,cache:'no-store',credentials:'same-origin',redirect:'error',signal:ctrl.signal})
  if(!res.ok)throw Object.assign(Error(res.status===401||res.status===403?'登录已失效或没有权限':res.status===413?'服务器限制了上传大小':res.status===507?'酒馆服务器空间不足':'酒馆接口返回 '+res.status),{code:res.status})
  const raw=await res.text()
  try{return JSON.parse(raw)}catch{throw Error('服务器返回的不是题库数据，请检查酒馆登录状态')}
 }catch(e){if(e.name==='AbortError')throw Error('服务器响应超时');if(e.name==='TypeError')throw Error('无法连接酒馆，请检查网络或登录状态');throw e}
 finally{clearTimeout(timer)}
}
async function who(){
 const profile=await api('/api/users/me')
 if(typeof profile?.handle!=='string'||!profile.handle)throw Error('无法确认当前酒馆账号')
 return profile.handle
}
async function readCloud(){
 let exists
 try{
  const v=await api('/api/files/verify',{urls:[cloudPath]})
  exists=v[cloudPath]
 }catch(e){
  if(e.code!==404&&e.code!==405)throw e
  const list=await api('/api/files/list',{prefix:cloudName})
  if(Array.isArray(list))exists=list.includes(cloudName)
 }
 if(typeof exists!=='boolean')throw Error('当前酒馆的文件接口不兼容')
 if(!exists)return {revision:'',stories:[]}
 const x=await api('/'+cloudPath)
 if(x?.version!==2||!x.revision||!valid(x.stories))throw Error('云端题库格式异常，已停止覆盖')
 return x
}
function encodeCloud(x){
 const buf=new TextEncoder().encode(JSON.stringify(x))
 let s=''
 for(let i=0;i<buf.length;i+=8192)s+=String.fromCharCode(...buf.subarray(i,i+8192))
 return btoa(s)
}
function showOld(){
 const box=$('legacy');if(!box)return
 box.replaceChildren()
 if(!oldData?.length)return
 const known=new Map(deck.map(x=>[norm(x.prompt),x]))
 const todo=oldData.filter(x=>!known.has(norm(x.prompt))||x.used&&!known.get(norm(x.prompt)).used)
 if(!todo.length)return
 el('p',box,'检测到旧版本地题库，可能含同站点其他账号的数据。请核对后再合并，原件保留。','sub')
 btn(box,'预览旧题库 · '+oldData.length+' 条',()=>{try{preview(oldData.map(x=>makeEntry(x.prompt,x.title,x.tag,x.used)))}catch(e){say(e.message)}})
}
function ready(){
 statusLine('云端 · '+owner+' · '+deck.length+' 条')
 showOld()
}
async function refreshCloud(){
 if(working)return
 lock(true);statusLine('正在读取酒馆云端题库…')
 try{
  const user=await who()
  if(owner&&user!==owner){deck=[];loaded=false;revision='';current=null;bag=[];details=false;reset();$('paste').value='';render()}
  owner=user
  const x=await readCloud()
  if(revision!==x.revision||!loaded){
   const prev=deck.find(b=>b.id===current)
   deck=x.stories;revision=x.revision;bag=[]
   if(!prev||deck.find(b=>b.id===current)?.prompt!==prev.prompt){current=null;details=false}
   if(pending.length&&loaded){reset();say('云端题库已更新，请重新预览后再合并。')}
  }
  loaded=true;ready();render()
 }catch(e){
  loaded=false;statusLine('未连接 · '+e.message+'。请刷新重试。',true)
 }finally{lock(false)}
}
async function saveCloud(next){
 if(working)return false
 if(!loaded){say('请先点「刷新」连接到酒馆，再确认保存。');return false}
 lock(true);statusLine('正在保存到酒馆服务器…')
 try{
  const user=await who()
  if(owner!==user){loaded=false;deck=[];current=null;details=false;reset();$('paste').value='';render();throw Error('账号已变，请刷新后重试')}
  const before=await readCloud()
  if(before.revision!==revision||JSON.stringify(before.stories)!==JSON.stringify(deck)){
   loaded=false;throw Error('另一台设备修改了题库，请刷新后重试')
  }
  const bytes=crypto.getRandomValues(new Uint8Array(16))
  const change={version:2,revision:Array.from(bytes,v=>v.toString(16).padStart(2,'0')).join(''),stories:next}
  if(!valid(next))throw Error('题库格式异常，未上传')
  const result=await api('/api/files/upload',{name:cloudName,data:encodeCloud(change)})
  if(![cloudPath,'/'+cloudPath].includes(result?.path))throw Error('返回路径异常，请刷新核对')
  const after=await api('/'+cloudPath)
  if(after?.revision!==change.revision||JSON.stringify(after.stories)!==JSON.stringify(next))throw Error('云端回读不一致，请刷新核对')
  deck=after.stories;revision=after.revision;ready();return true
 }catch(e){statusLine('未确认保存 · '+e.message,true);say('没有确认写入成功。请保留原文件，刷新核对。');return false}
 finally{lock(false)}
}
const save=saveCloud;
function go(t){if(t!=='add')reset();tab=t;details=false;$('search').value='';render();dlg.scrollTop=0}
const pool=()=>deck.filter(x=>!x.used&&(!$('kind').value||type(x)===$('kind').value));
function render(){
view.replaceChildren();root.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
const left=deck.filter(x=>!x.used).length;
const tabs=root.querySelectorAll('nav button');tabs[1].textContent='未使用 '+left;tabs[2].textContent='已使用 '+(deck.length-left);
$('add').hidden=tab!=='add';$('library').hidden=details||!['history','pool'].includes(tab);$('machine').hidden=tab!=='draw';$('backup').disabled=!deck.length;
if(tab==='add')return;
if(tab==='draw'){
const n=pool().length;$('count').textContent=n;el('span',$('count'),' 颗');$('roll').textContent=!deck.length?'导入题库':n?current?'再扭一颗 ↗':'扭一颗 ↗':'已抽完';$('roll').disabled=!!deck.length&&!n;
$('sum').textContent='共 '+deck.length+' 条 · 已用 '+(deck.length-left);
if(!current){let c=el('div',view,'','card');el('h3',c,!deck.length?'放入第一批番外':!n?'这个池子暂时空了':'今天想看哪一个故事？');el('p',c,!deck.length?'在「添加」中导入私人的题库文件，或直接粘贴指令。':!n?'试试其他类型，或从「已使用」中放回喜欢的番外。':'只抽未使用的番外。抽到后可以换一颗，标记用过才会移出待抽池。','sub');return}
return card(current)}
if(details&&current){btn(view,'‹ 返回列表',()=>{details=false;render()});card(current);return}
const q=$('search').value.toLowerCase().trim();let list=deck.filter(x=>!!x.used===(tab==='history')&&(num(x)+x.title+x.prompt+(x.tag||'')).toLowerCase().includes(q));
if(tab==='history')list.sort((a,b)=>b.used-a.used);el('p',view,'共 '+list.length+' 条','sub');
if(!list.length)el('p',view,q?'没有匹配项':tab==='history'?'标记用过的番外会保存在这里。':'这里暂时没有番外。','empty');
const ul=el('div',view,'','list');let pos=0;function more(){for(let x of list.slice(pos,pos+60)){let b=btn(ul,'',()=>{current=x.id;details=true;render();dlg.scrollTop=0});el('b',b,num(x));el('span',b,x.title);el('small',b,type(x))}pos+=60;if(pos<list.length){let b=btn(ul,'显示更多',()=>{b.remove();more()})}}more()
}
function card(id){const x=deck.find(t=>t.id===id);if(!x)return;
const box=el('div',view,'','card detail');el('div',box,[num(x),x.tag,type(x),x.used?'已使用':'未使用'].filter(Boolean).join('　·　'),'badge');el('h2',box,x.title);const p=el('div',box,x.prompt,'prompt');
const actions=el('div',box,'','row actions');
btn(actions,'复制指令',async()=>{try{await navigator.clipboard.writeText(x.prompt);say('已复制，使用后记得标记。')}catch{const ta=el('textarea',box,'');ta.value=x.prompt;ta.select();if(document.execCommand('copy')){ta.remove();say('已复制')}else say('请手动复制选中的文字。')}});
if(!standalone)fillActions(box,actions,x.prompt);
btn(actions,x.used?'放回待抽池':'标为已使用',async()=>{
let state=!x.used;if(!await save(deck.map(y=>y.id===id?{...y,used:state?Date.now():0}:y)))return;
bag=[];if(tab!=='draw'){details=false;current=null}render();say(state?'已移入「已使用」，随时可以放回。':'已放回待抽池。')
},standalone?'primary':'')}
$('roll').onclick=()=>{if(!deck.length)return go('add');const poolNow=pool();if(!poolNow.length)return;
if(!bag.length)bag=poolNow.map(x=>x.id);let choices=bag.filter(id=>id!==current);if(!choices.length)choices=bag;
current=choices[Math.floor(Math.random()*choices.length)];bag=bag.filter(id=>id!==current);
let hero=root.querySelector('.hero');hero.classList.remove('spin');void hero.offsetWidth;hero.classList.add('spin');render()};
$('kind').onchange=()=>{current=null;bag=[];render()};$('search').oninput=render;
root.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{if(tab!=='draw')current=null;go(b.dataset.tab)});
function makeEntry(raw,title='',tag='',used=0){
if(typeof raw!=='string'||!raw.trim())throw Error('有条目缺少正文，请检查格式。');
const prompt=raw.trim(),name=String(title||'').replace(/^#+\s*/,'').replace(/^\s*\d{1,5}[\s.、)）-]+/,'').trim();
return {title:name.slice(0,110)||prompt.replace(/^[（(]?暂停主线[^。]*。/,'').slice(0,23)||prompt.slice(0,23),prompt,tag:String(tag||'自选').slice(0,32),used:used===true?Date.now():Number(used)>0?Number(used):0}}
function readText(s,ext=''){
s=s.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim();if(!s)return [];
if(ext==='json'||ext==='jsonl'||/^[{\[]/.test(s)){
let o;try{o=ext==='jsonl'?s.split('\n').filter(l=>l.trim()).map(l=>JSON.parse(l)):JSON.parse(s)}catch{if(ext==='json'||ext==='jsonl')throw Error('JSON 格式不正确。')}
if(o){let a=Array.isArray(o)?o:(o.stories||o.items||[o]);if(!Array.isArray(a))throw Error('请导入番外数组。');return a.map(x=>typeof x==='string'?makeEntry(x):makeEntry(x?.prompt??x?.text??x?.正文??x?.指令,x?.title??x?.标题,x?.tag,x?.used))}}
const chunks=s.split(/^\s*---+\s*$/m).map(x=>x.trim()).filter(Boolean);
return chunks.flatMap(v=>{let out=[],last=0;const re=/[（(]\s*暂停主线/g;let match;
while((match=re.exec(v))){let start=match.index,k=start,depth=0;for(;k<v.length;k++){if(/[（(]/.test(v[k]))depth++;else if(/[）)]/.test(v[k])&&--depth===0){k++;break}}
if(depth)throw Error('有条“暂停主线”指令括号未闭合，请核对后再添加。');
let head=v.slice(last,start).trim().split('\n').pop();out.push(makeEntry(v.slice(start,k),head));last=re.lastIndex=k}
if(out.length){if(v.slice(last).trim())throw Error('最后一条指令后还有文字，请用单独一行 --- 分开。');return out}
return v.split(/\n(?=(?:#{1,3}\s+|\d{1,4}[.、]\s*))/).filter(x=>x.trim()).map(str=>{let a=str.trim().split('\n');return a.length>1&&a[0].length<55?makeEntry(a.slice(1).join('\n'),a[0]):makeEntry(str)})})}
async function word(buf){
const v=new DataView(buf),u=i=>v.getUint16(i,true),l=i=>v.getUint32(i,true);
let pos=v.byteLength-22;for(;pos>=Math.max(0,v.byteLength-65557)&&l(pos)!==0x06054b50;pos--){}
if(pos<0||l(pos)!==0x06054b50)throw Error('需要未加密的 .docx 文件。');let k=l(pos+16);
for(let j=0;j<u(pos+10);j++){if(l(k)!==0x02014b50)break;let len=u(k+28),file=new TextDecoder().decode(new Uint8Array(buf,k+46,len));
if(file==='word/document.xml'){
let local=l(k+42),start=local+30+u(local+26)+u(local+28),size=l(k+24);
if(size>16000000)throw Error('文档正文过大，请分批导入。');
let bytes=new Uint8Array(buf,start,l(k+20));if(u(k+10)===8){
let stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')),chunks=[],total=0;
for await(const chunk of stream){total+=chunk.length;if(total>size)throw Error('文档长度异常');chunks.push(chunk)}bytes=new Uint8Array(await new Blob(chunks).arrayBuffer())
}else if(u(k+10)!==0)throw Error('请另存为标准 DOCX');
const xml=new DOMParser().parseFromString(new TextDecoder().decode(bytes),'application/xml');return [...xml.getElementsByTagNameNS('*','p')].map(p=>[...p.getElementsByTagNameNS('*','t')].map(t=>t.textContent).join('')).join('\n')}
k+=46+len+u(k+30)+u(k+32)}throw Error('无法读取 Word 正文，请改用粘贴。')}
function reset(){pending=[];batch++;$('review').replaceChildren()}
function preview(arr){reset();let rev=$('review'),map=new Map(deck.map(x=>[norm(x.prompt),{...x}])),n=deck.length,added=[],merged=0
if(!arr.length)throw Error('没有找到指令。');
for(const x of arr){let k=norm(x.prompt),old=map.get(k);if(old){if(x.used&&!old.used){old.used=x.used;merged++}continue}let r={...x,id:++n};map.set(k,r);added.push(r)}
pending=[...map.values()];el('h3',rev,'新增 '+added.length+' 条 · 重复 '+(arr.length-added.length)+' 条');if(merged)el('p',rev,'合并使用标记 '+merged+' 条');if(!added.length&&!merged)return;
let box=el('div',rev,'','preview');for(const x of added){let det=el('details',box,'');el('summary',det,x.title);el('p',det,x.prompt)}
if(!standalone)el('p',rev,'确认后将题库和使用记录以明文保存到本酒馆服务器。服务器管理员、同账号使用者可能看到。','sub')
btn(rev,standalone?'确认加入':'确认加入云端',async()=>{if(!pending.length||!await save(pending))return;reset();$('paste').value='';current=null;bag=[];$('kind').value='';go('draw');say('已加入 '+added.length+' 条，现有 '+deck.length+' 条。')},'primary')}
$('paste').oninput=reset;$('parse').onclick=()=>{reset();try{preview(readText($('paste').value))}catch(e){say(e.message)}};
$('filebtn').onclick=()=>$('files').click();
$('files').onchange=async e=>{reset();let id=batch,arr=[],files=Array.from(e.target.files);e.target.value='';try{for(let f of files){let ext=f.name.split('.').pop().toLowerCase();if(f.size>16000000)throw Error('请分批导入小于 16 MB 的文件。');
let buf=await f.arrayBuffer(),s;if(ext==='docx')s=await word(buf);else if(['txt','md','json','jsonl'].includes(ext)){try{s=new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch{s=new TextDecoder('gb18030').decode(buf)}}else throw Error('不支持此格式，请使用 TXT、MD、DOCX、JSON 或 JSONL。');
arr.push(...readText(s,ext))}if(batch===id)preview(arr)}catch(e){say('未导入。'+e.message)}};
$('backup').onclick=()=>{const a=el('a',dlg,'');a.download='番外题库-'+deck.length+'条.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,stories:deck},null,2)],{type:'application/json'}));a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)};
// Keep the target and selection from the instant the dialog opens.
const editors='#chat .mes .mes_text textarea.edit_textarea, #chat .mes textarea#curEditTextarea';
const isMine=e=>e.closest('.mes')?.matches('[is_user="true"]:not([is_system="true"])');
const editing=()=>[...document.querySelectorAll(editors)].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
function chatKey(){
 try{const c=window.SillyTavern?.getContext?.();return c?JSON.stringify([c.groupId,c.characterId,c.chatId]):''}catch{return ''}
}
let target=null;
function open(preferred){
 if(dlg.open)return;
 const all=editing(),e=preferred||all.find(el=>el===document.activeElement)||all[0];
 const field=e||document.getElementById('send_textarea');
 target={field,editor:!!e,blocked:!!e&&(!isMine(e)||(!preferred&&all.length>1)),key:chatKey(),row:e?.closest('.mes'),id:e?.closest('.mes')?.getAttribute('mesid'),value:field?.value,start:field?.selectionStart,end:field?.selectionEnd};
 dlg.showModal();render();dlg.scrollTop=0;refreshCloud()
}
function fillActions(box,actions,prompt){
 const t=target;if(!t)return;
 const {field,editor,value,start,end}=t;
 if(t.blocked){el('p',box,'请先结束其他消息的编辑，或从自己的编辑框上方打开扭蛋机。','sub');return}
 const selected=editor&&start<end;
 function apply(mode){
   const stale=()=>say('编辑目标或文字已变化。请关闭扭蛋机，回到目标消息重新打开。');
   if(!field?.isConnected||field.disabled||field.readOnly||t.key!==chatKey())return stale();
   if(editor){
    if(!editing().includes(field)||field.closest('.mes')!==t.row||t.row.getAttribute('mesid')!==t.id||!isMine(field)||field.value!==value)return stale()
   }else if(editing().length||field!==document.getElementById('send_textarea'))return stale();
   let from=0,to=field.value.length,insert=prompt;
   if(mode==='selection'){from=start;to=end}
   if(mode==='append'){
    if(field.value.includes(prompt))return say('这条已在输入框中。');
    if(!editor&&field.value.trim()&&!confirm('输入框里已有草稿。要保留草稿并在末尾追加此番外吗？'))return;
    from=to;if(to)insert='\n\n'+prompt;
   }
   if(mode==='replace'&&value.trim()&&!deck.some(x=>norm(x.prompt)===norm(value))&&!confirm('将替换正在编辑的整条消息，包括已有文字。确定继续吗？'))return;
   if(field.value.slice(from,to)===insert)return say('当前已是这条指令。');
   field.setRangeText(insert,from,to,'end');
   field.dispatchEvent(new Event('input',{bubbles:true}));dlg.close();field.focus();
 }
 if(!editor){btn(actions,'填入酒馆',()=>apply('append'),'primary');return}
 el('p',box,'正在编辑自己的已发消息。填入后按酒馆的编辑设置保存，不会自动发送或重抽回复。','sub');
 btn(actions,selected?'替换选中内容':value.trim()?'替换本条':'填入编辑框',()=>apply(selected?'selection':'replace'),'primary');
 if(value.trim())btn(actions,'追加到末尾',()=>apply('append'));
}
if(standalone){$('close').hidden=true;dlg.classList.add('offline');dlg.show();offlineInit()}
else{
 oldData=readOld()
 $('storage-note').textContent='酒馆云端 · v1.2.0'
 const oldBox=document.createElement('div');oldBox.id='legacy';$('add').prepend(oldBox)
 $('reload').onclick=refreshCloud
 render()
 $('close').onclick=()=>dlg.close();
 dlg.addEventListener('close',()=>{if(!dlg.open)target=null});
 dlg.addEventListener('keydown',e=>e.stopPropagation());
 function mount(){
  for(let [s,id] of [['#extensionsMenu','extra-gacha'],['#extensions_settings2, #extensions_settings','settings-gacha']]){
   let p=document.querySelector(s);if(!p||document.getElementById(id))continue;
   let b=document.createElement('div');b.id=id;b.setAttribute('role','button');b.tabIndex=0;b.className=id==='extra-gacha'?'list-group-item flex-container flexGap5':'menu_button menu_button_icon';b.style.cursor='pointer';b.onclick=()=>open();b.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();open()}};el('i',b,'','fa-solid fa-dice');el('span',b,'番外扭蛋机');p.prepend(b)
  }
  for(const b of document.querySelectorAll('#chat .st-gacha-edit')){
   if(!b.nextElementSibling?.matches('textarea.edit_textarea,textarea#curEditTextarea')||!isMine(b))b.remove()
  }
  for(const e of document.querySelectorAll(editors)){
   if(!isMine(e)||e.previousElementSibling?.classList.contains('st-gacha-edit'))continue;
   const b=document.createElement('button');b.type='button';b.className='st-gacha-edit menu_button menu_button_icon';
   b.style.cssText='display:flex;align-items:center;gap:6px;width:fit-content;max-width:100%;font:inherit;font-size:14px;line-height:1.5;margin:0 0 6px;padding:5px 10px;cursor:pointer';
   el('i',b,'','fa-solid fa-dice');el('span',b,'扭番外');
   b.addEventListener('mousedown',ev=>ev.preventDefault());
   b.onclick=ev=>{ev.stopPropagation();open(b.nextElementSibling)};e.before(b)
  }
 }
 let queued=false;mount();new MutationObserver(records=>{
  if(queued||!records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1)))return;
  queued=true;requestAnimationFrame(()=>{queued=false;mount()})
 }).observe(document.body,{childList:true,subtree:true})
}
})();
