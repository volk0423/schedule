(()=>{'use strict';
const KEY='schedule_theme_fine_v2';
const presets={
 forest:{name:'Лесная',bg:'#101713',surface:'#19231e',accent:'#c7f36b'},
 midnight:{name:'Ночная',bg:'#101522',surface:'#1b2433',accent:'#8fb7ff'},
 ocean:{name:'Океан',bg:'#0c1820',surface:'#172832',accent:'#67d9d0'},
 plum:{name:'Сливовая',bg:'#19131d',surface:'#28202f',accent:'#d7a4f5'},
 light:{name:'Светлая',bg:'#eef2ed',surface:'#ffffff',accent:'#547d20'}
};
const defaults={preset:'forest',bg:'#101713',surface:'#19231e',accent:'#c7f36b',scale:100,radius:20,spacing:100};
let s={...defaults};try{s={...s,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const $=id=>document.getElementById(id);
function apply(){const r=document.documentElement;r.style.setProperty('--ui-bg',s.bg);r.style.setProperty('--ui-surface',s.surface);r.style.setProperty('--ui-surface2',s.surface);r.style.setProperty('--ui-line',s.preset==='light'?'#d7dfd7':'#344239');r.style.setProperty('--ui-text',s.preset==='light'?'#1c2920':'#f3f6f1');r.style.setProperty('--ui-muted',s.preset==='light'?'#647268':'#a5b1a8');r.style.setProperty('--ui-accent',s.accent);r.style.setProperty('--ui-radius',s.radius+'px');r.style.setProperty('--ui-scale',s.scale/100);r.style.setProperty('--ui-space',s.spacing/100);r.style.setProperty('--a-bg',s.bg);r.style.setProperty('--a-card',s.surface);r.style.setProperty('--a-accent',s.accent);r.style.setProperty('--accent',s.accent);r.style.colorScheme=s.preset==='light'?'light':'dark';document.querySelector('meta[name="theme-color"]')?.setAttribute('content',s.bg)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}apply()}
function sync(){[['Bg','bg'],['Surface','surface'],['Accent','accent']].forEach(([id,k])=>{if($('tf'+id))$('tf'+id).value=s[k]});[['Scale','scale','%'],['Radius','radius','px'],['Spacing','spacing','%']].forEach(([id,k,u])=>{if($('tf'+id)){$('tf'+id).value=s[k];$('tf'+id+'Out').textContent=s[k]+u}});if($('siteThemeSelect'))$('siteThemeSelect').value=s.preset}
function mount(){
let host=document.querySelector('.top-buttons');if(!host){host=document.createElement('div');host.className='top-buttons';document.body.appendChild(host)}
const select=document.createElement('select');select.id='siteThemeSelect';select.setAttribute('aria-label','Цветовая тема');select.title='Цветовая тема';select.innerHTML=Object.entries(presets).map(([v,p])=>'<option value="'+v+'">'+p.name+'</option>').join('');
select.addEventListener('change',()=>{s={...s,...presets[select.value],preset:select.value};save();sync()});
const trigger=document.createElement('button');trigger.type='button';trigger.className='theme-advanced-trigger';trigger.textContent='⚙';trigger.title='Тонкая настройка темы';trigger.setAttribute('aria-label','Тонкая настройка темы');
const panel=document.createElement('section');panel.id='themeFinePanel';panel.hidden=true;
panel.innerHTML='<header class="tf-head"><div><div class="tf-kicker">ВНЕШНИЙ ВИД</div><h2>Настройка темы</h2></div><button type="button" class="tf-close" aria-label="Закрыть">×</button></header><label class="tf-field">Цвет фона<input id="tfBg" type="color"></label><label class="tf-field">Цвет карточек<input id="tfSurface" type="color"></label><label class="tf-field">Акцентный цвет<input id="tfAccent" type="color"></label><label class="tf-field">Размер текста <output id="tfScaleOut"></output><input id="tfScale" type="range" min="85" max="120"></label><label class="tf-field">Скругление карточек <output id="tfRadiusOut"></output><input id="tfRadius" type="range" min="8" max="32"></label><label class="tf-field">Плотность интерфейса <output id="tfSpacingOut"></output><input id="tfSpacing" type="range" min="80" max="125" step="5"></label><div class="tf-actions"><button type="button" id="tfReset">Сбросить</button><button type="button" id="tfDone">Готово</button></div><p>Настройки сохраняются в этом браузере и применяются ко всем страницам.</p>';
document.body.appendChild(panel);host.append(select,trigger);
const style=document.createElement('style');style.textContent='#themeFinePanel{position:fixed;z-index:3000;right:18px;top:72px;width:min(350px,calc(100vw - 24px));padding:20px;border:1px solid var(--ui-line,#344239);border-radius:20px;background:var(--ui-surface,#19231e);color:var(--ui-text,#f3f6f1);box-shadow:0 25px 80px #0008;font:13px system-ui,sans-serif}#themeFinePanel[hidden]{display:none}#themeFinePanel .tf-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}#themeFinePanel .tf-kicker{font-size:9px;letter-spacing:2px;color:var(--ui-accent);font-weight:900}#themeFinePanel h2{font-size:22px;margin:3px 0}#themeFinePanel .tf-close{border:1px solid var(--ui-line);border-radius:10px;background:transparent;color:var(--ui-text);font-size:23px;width:35px;height:35px}#themeFinePanel .tf-field{display:grid;grid-template-columns:1fr auto;gap:9px;align-items:center;padding:10px 0;border-bottom:1px solid var(--ui-line);color:var(--ui-muted);font-weight:650}#themeFinePanel input[type=color]{width:44px;height:34px;border:1px solid var(--ui-line);border-radius:9px;background:transparent;padding:2px}#themeFinePanel input[type=range]{grid-column:1/-1;width:100%;accent-color:var(--ui-accent)}#themeFinePanel output{color:var(--ui-accent);font-weight:800}#themeFinePanel .tf-actions{display:flex;gap:9px;margin-top:16px}#themeFinePanel .tf-actions button{flex:1;padding:11px;border:1px solid var(--ui-line);border-radius:11px;background:var(--ui-surface2);color:var(--ui-text);font-weight:800}#themeFinePanel #tfDone{background:var(--ui-accent);color:var(--ui-bg)}#themeFinePanel p{color:var(--ui-muted);font-size:10px;margin:12px 0 0}';
document.head.appendChild(style);
trigger.onclick=()=>{panel.hidden=!panel.hidden;sync()};panel.querySelector('.tf-close').onclick=()=>panel.hidden=true;$('tfDone').onclick=()=>panel.hidden=true;
[['Bg','bg'],['Surface','surface'],['Accent','accent']].forEach(([id,k])=>$('tf'+id).addEventListener('input',e=>{s[k]=e.target.value;s.preset='custom';save();}));
[['Scale','scale'],['Radius','radius'],['Spacing','spacing']].forEach(([id,k])=>$('tf'+id).addEventListener('input',e=>{s[k]=Number(e.target.value);save();sync()}));
$('tfReset').onclick=()=>{s={...defaults};save();sync();};
document.addEventListener('click',e=>{if(!panel.hidden&&!panel.contains(e.target)&&e.target!==trigger)panel.hidden=true});
apply();sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();