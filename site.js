const localIdentity=location.origin==='http://127.0.0.1:4173'
const $=s=>document.querySelector(s),timer='https://kafeevbogdan347-ui.github.io/asosh-timer-site/'
let en=localStorage.lang==='en',t=(ru,eng)=>en?eng:ru
const products={
 mail:['Gent Mail','Gent Mail','Локальная тестовая почта Gent ID.','Local Gent ID test mail.'],
timer:['АСОШ Таймер','ASOSH Timer','Расписание, домашние задания и время до звонка.','Timetable, homework and a countdown to the bell.'],
id:['Gent ID','Gent ID','Один вход в продукты Gent.','One sign-in for Gent products.'],
plus:['Gent Plus','Gent Plus','Дополнительные возможности для вашего Gent ID.','Extra features for your Gent ID.'],
assistant:['Асошик','Asoshik','Помощник внутри АСОШ Таймера.','An assistant inside ASOSH Timer.'],
studio:['ASOSH Developer Studio','ASOSH Developer Studio','Закрытые инструменты управления продуктами.','Private product management tools.'],
launcher:['ASOSH Launcher','ASOSH Launcher','Альфа 0.1 · интерфейс и новости. Запуск Minecraft недоступен.','Alpha 0.1 · interface and news. Minecraft launch is unavailable.'],
world:['ASOSH World','ASOSH World','Игровой мир. Сервер ещё не открыт.','A game world. The server is not open yet.'],
terror:['Survive the Terror','Survive the Terror','Игра в разработке. Дата выхода не объявлена.','In development. No release date announced.']}
const pages={home:['Главная','Home'],about:['О компании','About','Gent Inc. объединяет школьные приложения, игры и инструменты разработчика. Начали с Таймера. Следующий шаг — единый вход без передачи школьных данных в публичный профиль.','Gent Inc. brings together school apps, games and developer tools. We started with Timer. Next comes a shared account that keeps school data private.'],products:['Наши продукты','Products'],games:['Игры','Games'],apps:['Приложения','Apps'],news:['Новости','News','19 декабря 2026 · Старт Operation Genesis\nСобираем каталог Gent Inc. и проверяем Gent ID на тестовых аккаунтах. Вход в Таймер пока остаётся прежним.','19 December 2026 · Operation Genesis begins\nWe are building the catalog and testing Gent ID with test accounts. Timer sign-in remains unchanged.'],downloads:['Центр загрузок','Downloads','Публичные сборки доступны на сайте Таймера.','Public builds are available on the Timer website.'],support:['Поддержка','Support'],security:['Центр безопасности','Security','Используйте уникальный пароль. Никому не передавайте коды и ссылки восстановления. При подозрительном входе смените пароль и завершите остальные сеансы. В локальном Gent ID доступны MFA и резервные коды.','Use a unique password. Never share codes or recovery links. If a sign-in looks unfamiliar, reset your password and end other sessions. MFA and backup codes are available in the local Gent ID.'],status:['Статус сервисов','Service status','Этапы разработки обновляются вручную. Автоматического мониторинга нет.','Manually updated development stages. No live monitoring.'],privacy:['Конфиденциальность','Privacy','Проект политики · 19.12.2026\nСайт хранит выбор языка в браузере. Аналитики и рекламы нет. Хостинг GitHub Pages получает сетевые данные, включая IP-адрес. При переходе на сайт Таймера действуют его правила.\nВ тестовом Gent ID используйте только вымышленные данные. Почта нужна для входа и восстановления, псевдоним — для кабинета. Сеансы и события входа приватны. Удаление тестовой записи доступно в кабинете. Регистрация для реальных пользователей закрыта.','Draft · 19 Dec 2026\nLanguage is stored in this browser. No analytics or ads. GitHub Pages receives network details including your IP address. Timer has its own policies.\nUse fictional data only in the test environment. Email supports login and recovery. The alias appears in your private account. Sessions and login events are private. Delete your test account in settings. Public registration is closed.'],terms:['Условия использования','Terms','Проект условий · Каталог доступен бесплатно. Не пытайтесь получить доступ к чужим аккаунтам. Тестовые данные могут быть сброшены. Платежи отключены. Условия для несовершеннолетних ещё согласуются.','Draft · Browsing is free. Do not access other accounts. Test data may be reset. Payments are disabled. Terms for minors are under review.'],account:['Личный кабинет','Account'],...products}
const keys=Object.keys(products),name=k=>pages[k][+en],desc=k=>pages[k][2+Number(en)]||'',stage=k=>({mail:'0.2 · '+t('Локально','Local'),launcher:'0.1 Alpha',timer:t('Доступен','Available'),assistant:t('В Таймере','In Timer'),studio:t('Внутренний','Internal')})[k]||t('В разработке','In development')
const link=(k,c='',title=name(k))=>`<a class="${c}" href="#${k}">${title}</a>`,links=s=>s.split(' ').map(k=>link(k)).join('')
const logo='<svg viewBox="0 0 480 480" aria-hidden="true"><defs><linearGradient id="l" x2=".85" y2="1"><stop stop-color="#fff"/><stop offset=".31" stop-color="#525258"/><stop offset=".49" stop-color="#fff"/><stop offset=".72" stop-color="#222226"/><stop offset="1" stop-color="#ddd"/></linearGradient></defs>'+Array.from({length:42},(_,i)=>`<path transform="rotate(${(41-i)*.54} 240 240) translate(${(41-i)*-.62} ${(41-i)*.6})" d="M383 135 A171 171 0 1 0 399 244 H238 L278 202 H446 A210 210 0 1 1 410 106 Z" fill="${i===41?'url(#l)':'#101012'}" stroke="url(#l)" stroke-width="1.5"/>`).join('')+'</svg>'
const cards=list=>'<div class="grid">'+list.map(k=>link(k,'card',`<span>↗</span><small>${stage(k)}</small><h3>${name(k)}</h3><p>${desc(k)}</p>`)).join('')+'</div>'
function publicAccount(){
 return '<section class="account-notice"><small>GENT ID · '+t('Закрытый тест','Closed test')+'</small><h2>'+t('Публичный вход пока закрыт','Public sign-in is closed')+'</h2><p>'+
 t('Регистрация ещё не открыта. На этой странице мы не запрашиваем пароли, коды и личные данные. Для входа в АСОШ Таймер используйте привычный способ.',
 'Registration is closed. This page never asks for passwords, codes or personal details. Keep using your usual ASOSH Timer sign-in.')+
 '</p><div class="row"><a class="btn primary" href="'+timer+'" rel="noreferrer">'+name('timer')+' ↗</a>'+link('security','btn')+link('privacy','btn')+'</div></section>'+
 '<details><summary>'+t('Как проходит проверка Gent ID?','How is Gent ID being tested?')+'</summary><p>'+
 t('Мы проверяем вход через OpenID Connect на вымышленных аккаунтах. Интернет-доступ для участников ещё не запущен. Приложения и сайт Таймера работают отдельно.',
 'We are testing OpenID Connect with fictional accounts. Remote testing is not available yet. Timer apps and the Timer site remain separate.')+'</p></details>'
}
function render(){
let k=location.hash.slice(1);if(!Object.hasOwn(pages,k))k='home'
document.documentElement.lang=en?'en':'ru';document.title=name(k)+' · Gent Inc.'
$('header').innerHTML=link('home','','<b>Gent Inc.</b>')+'<nav>'+links('products games news downloads support')+'</nav><div class="row"><button id="lang">'+t('EN','RU')+'</button>'+'<div id="account-nav" class="row"></div></div>'
window.renderAccountBadge?.()
$('#lang').onclick=()=>{localStorage.lang=t('en','ru');location.reload()}
$('footer').innerHTML=links('about apps downloads id plus mail security status privacy terms account')
$('main').innerHTML=k==='home'?`<section class="hero"><article><small>01 &nbsp; / &nbsp; Operation Genesis</small><h1>${t('Вселенная<br>Gent Inc.','The Gent<br>universe.')}</h1><p>${t('От школьного расписания до игровых миров.','From school schedules to game worlds.')}</p><div class="row">${link('products','btn primary')}${link('about','btn')}</div></article>${logo}</section><h2>${name('products')}</h2>${cards(keys.slice(0,3))}`:
`<h1>${name(k)}</h1><p>${desc(k)}</p>`+
(['products','games','apps','status'].includes(k)?'<nav>'+links('products apps games')+'</nav><br>'+cards(k==='games'?keys.slice(-2):k==='apps'?keys.filter(x=>['timer','studio','assistant','launcher','mail'].includes(x)):keys):'')+
(['downloads','timer','assistant'].includes(k)?`<a class="btn primary" href="${timer}">${name('timer')} ↗</a>`:'')+
(['launcher','downloads','news'].includes(k)?'<article><h2>ASOSH Launcher · 0.1 Alpha</h2><p>'+t('Windows x64 требует Edge WebView2. Пакет Linux рассчитан на Ubuntu 24.04 amd64 с WebKitGTK 4.1. Для этих систем доступны и веб-версии. В публичной версии нет входа и запуска Minecraft. Сборка macOS без нотариального заверения. Android использует временную тестовую подпись.','Windows x64 requires Edge WebView2. Linux targets Ubuntu 24.04 amd64 with WebKitGTK 4.1. Both also have web editions. No public sign-in or Minecraft launch. Mac build is not notarized. Android uses a temporary test signature.')+'</p><a class="btn primary" href="https://github.com/kafeevbogdan347-ui/gent-inc/releases/tag/v0.1.0-alpha">'+t('Скачать и проверить SHA-256','Downloads and SHA-256')+' ↗</a><p class="row">'+[['macOS · Intel / Apple Silicon','macOS.zip'],['Windows x64','Windows-x64.zip'],['Linux amd64','amd64.deb'],['Android APK','Alpha.apk']].map(([label,file])=>'<a class="btn" href="https://github.com/kafeevbogdan347-ui/gent-inc/releases/download/v0.1.0-alpha/ASOSH-Launcher-'+file+'">'+label+' ↓</a>').join('')+'</p></article>':'')+
(k==='mail'?'<article><h2>Gent Mail 0.2</h2><p>'+t('Тестовый почтовый ящик с Gent ID. Доставка только между вымышленными аккаунтами @example.test. Поиск, черновики, избранное, архив и корзина. Внешняя доставка недоступна.','Gent ID test mailbox. Delivery is limited to fictional @example.test accounts. Search, drafts, favorites, archive and trash. External delivery is unavailable.')+'</p><p>'+t('На Mac с запущенным тестовым сервером откройте Gent Mail через ASOSH Launcher.','On a Mac running the test server, open Gent Mail through ASOSH Launcher.')+'</p></article>':'')+
(k==='status'?'<article><h2>'+t('Состояние сервисов','Service status')+'</h2><p>'+t('Сайт и публичный каталог доступны. Gent ID, Plus и Mail работают в локальной тестовой среде. ASOSH World в подготовке, дата открытия не объявлена.','The site and public catalog are available. Gent ID, Plus and Mail run in a local test environment. ASOSH World is in preparation with no announced date.')+'</p></article>':'')+
(k==='plus'?'<h2>Gent Free</h2><p>'+t('Базовый доступ.','Basic access.')+'</p><h2>Gent Plus</h2><p>'+t('Пробный, срочный или бессрочный доступ. Продажи закрыты.','Trial, timed or permanent access. Sales are closed.')+'</p>':'')+
(k==='support'?[['Как скачать Таймер?','How do I get Timer?','downloads'],['Как восстановить вход?','How do I recover access?','account'],['Когда откроется World?','When does World open?','world']].map(a=>'<details><summary>'+a[+en]+'</summary><p>'+desc(a[2])+'</p>'+link(a[2],'btn')+'</details>').join(''):'')+
(k==='account'?window.gentPilot?'<div id="pilot-account" aria-live="polite"></div>':!localIdentity?publicAccount():'<div class="account-notice"><small>GENT ID</small><p>'+t('Единый аккаунт Gent Inc. Вход и регистрация доступны в локальной тестовой среде. OpenID Connect проходит проверку. Интернет-авторизация ещё не запущена.','One Gent Inc. account. Sign-in and registration are available in the local test environment. OpenID Connect is in testing. Internet sign-in is not live yet.')+'</p>'+'<p><a class="btn primary" href="http://127.0.0.1:4180/">'+t('Тест OpenID Connect','Test OpenID Connect')+'</a></p><div class="row">'+[['launcher','ASOSH Launcher'],['mail','Gent Mail'],['studio','Developer Studio'],['timer','АСОШ Таймер · тест'],['games','Gent Games · тест']].map(([id,label])=>'<a class="btn" href="/identity/?client='+id+'">'+label+' ↗</a>').join('')+'</div>'+'</div><div id="auth"></div>':k==='id'?link('account','btn primary'):products[k]?'<p>'+stage(k)+'</p>'+link('products','btn'):'')
window.gentPilot?.(k)
if(localIdentity&&window.account)window.account()
if(localIdentity&&typeof api==='function')api('me').then(me=>window.renderAccountBadge(me)).catch(()=>{})
scrollTo(0,0)}
window.renderAccountBadge=me=>{
 const nav=$('#account-nav')
 if(!nav)return
 if(!me&&!localIdentity){
  nav.innerHTML=link('account','btn primary',window.gentPilot?t('Войти','Sign in'):'Gent ID')
  return
 }
 if(!me){
  nav.innerHTML=link('account','btn',t('Войти','Sign in'))+'<button id="create-id" class="primary">'+t('Создать Gent ID','Create Gent ID')+'</button>'
  $('#create-id').onclick=()=>{sessionStorage.setItem('gent-account-mode','register');if(location.hash==='#account')window.account?.();else location.hash='account'}
  return
 }
 nav.replaceChildren()
 const a=document.createElement('a');a.href='#account';a.className='account-pill'
 const avatar=document.createElement('span');avatar.className='avatar';avatar.textContent=Array.from(me.name.trim())[0]?.toUpperCase()||'G'
 const text=document.createElement('span');text.textContent=me.name
 a.append(avatar,text);nav.append(a)
}
onhashchange=render;render()

