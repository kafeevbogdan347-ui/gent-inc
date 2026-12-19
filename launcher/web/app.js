const $=s=>document.querySelector(s),t=ru=>ru,link=k=>'<a href="https://kafeevbogdan347-ui.github.io/gent-inc/#'+k+'">'+(k==='terms'?'Условия':'Конфиденциальность')+'</a>'
const local=false
const titles={home:'Главная',play:'Играть',world:'ASOSH World',news:'Новости',states:'Государства',events:'События',achievements:'Достижения',help:'Асошик',timer:'АСОШ Таймер',plus:'Gent Plus',account:'Профиль',settings:'Настройки',updates:'Обновления'}
const info={play:'Запуск Minecraft не входит в эту версию. Сервер ещё не открыт.',states:'Список появится после открытия мира.',achievements:'Достижения появятся после начала игры.',timer:'Для расписания и домашних заданий используйте прежний аккаунт Таймера.',plus:'Подписка привязана к тестовому Gent ID. Платежи отключены.',account:'Вход доступен только на локальном стенде. Используйте вымышленные данные.'}
const base='https://firestore.googleapis.com/v1/projects/gent-ecosystem-19d26/databases/(default)/documents/public/'
async function read(k){
 const r=await fetch((local?'/public/':base)+k,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)})
 if(!r.ok)throw Error()
 const data=await r.json();return local?data:{ru:data.fields.ru.stringValue,utc:data.fields.utc.stringValue}
}
const go=(k,label=titles[k])=>'<a href="#'+k+'">'+label+'</a>'
let clock
function render(){
 clearInterval(clock)
 const route=location.hash.slice(1),k=Object.hasOwn(titles,route)?route:'home'
 document.body.classList.toggle('compact',localStorage.compact==='1')
 $('aside nav').innerHTML=Object.keys(titles).map(x=>'<a class="'+(x===k?'on':'')+'" href="#'+x+'">'+titles[x]+'</a>').join('')
 $('aside nav .on').scrollIntoView({block:'nearest',inline:'nearest'})
 $('main').innerHTML='<small>GENT INC. &nbsp; / &nbsp; ASOSH LAUNCHER</small><h1>'+titles[k]+'</h1>'+(info[k]?'<p>'+info[k]+'</p>':'')
 function card(html){const a=document.createElement('article');a.innerHTML=html;$('main').append(a);return a}
 function feed(key){let a=card('<small>GENT CLOUD</small><p>Проверяем данные…</p>');read(key).then(d=>a.lastChild.textContent=d.ru+(d.utc?'\n'+d.utc:'')).catch(()=>a.lastChild.textContent='Данные недоступны. Проверьте подключение.')}
 if(k==='home'){
 const a=card('<b class="brand">Gent Inc.</b><h2>Добро пожаловать</h2><p>Тестовая версия · только вымышленные аккаунты</p><div>'+['login','register','reset'].map((m,i)=>'<a class="'+(i?'':'primary')+'" href="#account" data-mode="'+m+'">'+['Войти в Gent ID','Создать аккаунт','Восстановить доступ'][i]+'</a>').join('')+'</div>')
 a.className='welcome';a.querySelector('p').textContent='Публичная альфа · Gent ID доступен только на локальном стенде';a.querySelector('div').innerHTML=go('world')+go('help');a.querySelectorAll('a').forEach(el=>el.onclick=()=>sessionStorage.mode=el.dataset.mode)
 if(local&&window.account)api('me').then(me=>{a.querySelector('h2').textContent='Привет, '+me.name;a.querySelector('div').innerHTML=go('account',me.plus?'Gent Plus':'Gent Free')+go('help')}).catch(()=>{})
 }
 if(['home','world','events'].includes(k)){
 const a=card('<small>ASOSH WORLD &nbsp; / &nbsp; ПРЕДВАРИТЕЛЬНО</small><h2>До предполагаемого открытия</h2><time>…</time><p></p>'+go('world')+go('news'))
 read('events').then(v=>{
 if(!a.isConnected)return
 const target=Date.parse(v.utc);if(!Number.isFinite(target))throw Error()
 a.querySelector('p').textContent=new Date(target).toLocaleString('ru')+' · доступ не гарантирован'
 const tick=()=>{const n=Math.max(0,Math.ceil((target-Date.now())/1000));a.querySelector('time').textContent=n?[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(' : '):'Подготовка к открытию'}
 tick();clock=setInterval(tick,1000)
 }).catch(()=>a.querySelector('time').textContent='Дата уточняется')
 feed('status')
 }
 if(k==='play')card('<button disabled>Запуск недоступен</button>'+go('world'))
 if(['news','updates'].includes(k))feed(k)
 if(k==='timer')card('<a class="primary" href="https://kafeevbogdan347-ui.github.io/asosh-timer-site/">Открыть сайт Таймера ↗</a>')
 if(k==='plus')card(go('account','Проверить подписку'))
 if(k==='settings'){const a=card('<label><input type="checkbox"> Компактный интерфейс</label>'+go('account','Управление сеансами'));let c=a.querySelector('input');c.checked=localStorage.compact==='1';c.onchange=()=>{localStorage.compact=c.checked?'1':'0';render()}}
 if(k==='account'&&local&&window.account){
 $('main').insertAdjacentHTML('beforeend','<section id="auth"></section>')
 const mode=sessionStorage.mode;sessionStorage.removeItem('mode')
 window.account().then(()=>{if(['register','reset'].includes(mode))$('#auth [data-op='+mode+']')?.click()})
 }
 if(k==='help'){
 const a=card('<h2>Привет! Я Асошик</h2><p>Локальная справка. Выберите тему или задайте вопрос.</p><div></div><form><input required maxlength="160" placeholder="Как войти?"><button type="submit">Спросить</button></form><output></output><section></section>')
 const answer=async q=>{
 let text=/новост|обнов/i.test(q)?(await read('news').catch(()=>({ru:'Новости недоступны.'}))).ru:/мир|сервер|world/i.test(q)?(await read('status').catch(()=>({ru:'Статус недоступен.'}))).ru:/войти|id|парол/i.test(q)?'В разделе «Профиль» используйте вымышленную почту @example.test. Подтверждение проходит в эмуляторе.':/настро/i.test(q)?'В настройках можно включить компактный режим и перейти к управлению сеансами.':'Откройте ASOSH World для отсчёта, а в разделе «Новости» читайте объявления. Игра пока недоступна.'
 a.querySelector('output').textContent=text
 const s=a.querySelector('section');s.replaceChildren()
 const f=Asoshik.followupSuggestions(text)[0];if(f){const b=document.createElement('button');b.textContent=f.label;b.onclick=()=>a.querySelector('output').textContent=text.split('.')[0]+'.';s.append(b)}
 }
 for(const q of ['Как начать?','Gent ID','Сервер','Новости','Настройки']){let b=document.createElement('button');b.textContent=q;b.onclick=()=>answer(q);a.querySelector('div').append(b)}
 a.querySelector('form').onsubmit=e=>{e.preventDefault();answer(a.querySelector('input').value)}
 }
 scrollTo(0,0)
}
onhashchange=render
if(local){let s=document.createElement('script');s.src='/account.js';s.onload=render;document.head.append(s)}else render()
