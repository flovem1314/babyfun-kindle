var S = {
  eggState:[0,0,0,0,0,0],
  cardCat:'all',
  cardIdx:0,
  stars:0,
  learnCat:null,
  learnIdx:0,
  findDiff:2,
  findTarget:null,
  findOptions:[],
  findScore:0,
  goIdx:2,
  goStep:0,
  magicN:0
};

/* =========================================================
   工具
   ========================================================= */
function $(id){ return document.getElementById(id); }

function svgIcon(key, cls){
  var body = ICONS[key] || '';
  return '<svg class="ic ' + (cls||'') + '" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">' + body + '</svg>';
}

/* 墨水屏清屏：黑→白闪一下，把残影压掉 */
var flashTimer = null;
function flash(){
  var o = $('flash');
  o.style.background = '#000';
  o.style.display = 'block';
  if(flashTimer){ clearTimeout(flashTimer); }
  flashTimer = setTimeout(function(){
    o.style.background = '#fff';
    flashTimer = setTimeout(function(){
      o.style.display = 'none';
      o.style.background = '#000';
    }, 110);
  }, 130);
}

function nav(v){
  var list = ['home','egg','card','learn','find','go','magic'];
  for(var i=0;i<list.length;i++){
    var el = $('v-' + list[i]);
    if(el){ el.className = (list[i] === v) ? 'view' : 'view hidden'; }
  }
  window.scrollTo(0,0);
  if(v === 'egg'){ renderEggs(); }
  if(v === 'card'){ renderCard(); }
  if(v === 'learn'){ renderLearnCats(); learnShowCats(); }
  if(v === 'find'){ findRound(); }
  if(v === 'go'){ renderGo(); }
  flash();
}

function rnd(n){ return Math.floor(Math.random() * n); }
function shuffle(a){
  for(var i=a.length-1;i>0;i--){ var j=rnd(i+1); var t=a[i]; a[i]=a[j]; a[j]=t; }
  return a;
}

/* =========================================================
   1 · 孵动物蛋
   ========================================================= */
function renderEggs(){
  var html = '';
  for(var i=0;i<EGG_ANIMALS.length;i++){
    var a = EGG_ANIMALS[i], st = S.eggState[i], inner = '';
    if(st === 0){
      inner = svgIcon('egg','box120') +
              '<div class="cn">点我敲一敲</div><div class="sub">谁在里面？</div>';
    } else if(st === 1){
      inner = svgIcon('eggCrack','box120') +
              '<div class="cn">再敲一下！</div><div class="sub">蛋壳裂开了</div>';
    } else {
      inner = svgIcon(a.k,'box120') +
              '<div class="cn">' + a.n + '</div><div class="sub">' + a.sound + '</div>';
    }
    html += '<div class="cell"><div class="card" onclick="tapEgg(' + i + ')">' + inner + '</div></div>';
  }
  $('eggGrid').innerHTML = html;
}

function tapEgg(i){
  var st = S.eggState[i];
  if(st < 2){ S.eggState[i] = st + 1; }
  else { S.eggState[i] = 0; }
  renderEggs();

  var a = EGG_ANIMALS[i], now = S.eggState[i], txt;
  if(now === 1){
    txt = '蛋壳裂开啦！再敲一下，看看是谁～';
  } else if(now === 2){
    txt = a.n + '出来啦！' + a.sound;
  } else {
    txt = '再把' + a.n + '放回蛋里，敲一敲试试';
  }
  $('eggBanner').innerHTML = txt;

  var allOut = true;
  for(var j=0;j<S.eggState.length;j++){ if(S.eggState[j] !== 2){ allOut = false; } }
  if(allOut){ $('eggBanner').innerHTML = '6 只小动物都出来啦！我们一起学它们叫～'; }
}

/* =========================================================
   2 · 亲子任务卡
   ========================================================= */
function cardList(){
  if(S.cardCat === 'speak'){ return SPEAK_CARDS; }
  if(S.cardCat === 'act'){ return ACT_CARDS; }
  return SPEAK_CARDS.concat(ACT_CARDS);
}

function setCat(c){
  S.cardCat = c;
  S.cardIdx = 0;
  var ids = ['all','speak','act'];
  for(var i=0;i<ids.length;i++){
    $('tab-' + ids[i]).className = (ids[i] === c) ? 'on' : '';
  }
  renderCard();
}

function renderStars(){
  var h = '';
  for(var i=0;i<6;i++){
    h += '<span class="st">' + svgIcon('star', (i < S.stars ? 'fillblack' : '')) + '</span>';
  }
  return h;
}

function renderCard(){
  var list = cardList();
  if(S.cardIdx >= list.length){ S.cardIdx = 0; }
  var c = list[S.cardIdx];
  var isAct = (ACT_CARDS.indexOf(c) >= 0);

  var stHtml = '';
  for(var i=0;i<6;i++){
    var cls = (i < S.stars) ? ' style="fill:#000"' : '';
    stHtml += '<span class="st"><svg class="ic" viewBox="0 0 100 100"' + cls + '><path d="M50 8 l12 26 l28 4 l-20 20 l5 28 l-25 -14 l-25 14 l5 -28 l-20 -20 l28 -4 z"/></svg></span>';
  }
  $('cardStars').innerHTML = stHtml;
  $('cardIcon').innerHTML = svgIcon(isAct ? 'hand' : 'bubble','');
  $('cardEn').innerHTML = c.en || '';
  $('cardCn').innerHTML = c.w;
  $('cardTip').innerHTML = c.tip;

  if(S.stars >= 6){
    $('cardTip').innerHTML = '★ 集满 6 颗星！张开手臂，给宝宝一个大大的熊抱 ★<br>' + c.tip;
  }
}

function nextCard(done){
  if(done){
    S.stars = S.stars + 1;
    if(S.stars > 6){ S.stars = 6; }
  }
  S.cardIdx = S.cardIdx + 1;
  if(S.cardIdx >= cardList().length){ S.cardIdx = 0; }
  renderCard();
}

/* =========================================================
   3 · 认一认
   ========================================================= */
function renderLearnCats(){
  var h = '';
  for(var i=0;i<CATS.length;i++){
    var c = CATS[i];
    h += '<div class="cell"><div class="card catcard" onclick="openCat(' + i + ')">' +
         svgIcon(c.items[0].k,'box80') +
         '<div class="catname">' + c.name + '</div>' +
         '<div class="catnum">' + c.items.length + ' 种</div>' +
         '</div></div>';
  }
  $('learnCatGrid').innerHTML = h;
}

function learnShowCats(){
  $('learnCats').className = '';
  $('learnListWrap').className = 'hidden';
  $('learnDetail').className = 'hidden';
}

function openCat(i){
  S.learnCat = i;
  S.learnIdx = 0;
  var c = CATS[i];
  $('learnCatName').innerHTML = c.name + '（' + c.items.length + ' 种）';
  var h = '';
  for(var j=0;j<c.items.length;j++){
    var it = c.items[j];
    h += '<div class="cell"><div class="card itemcard" onclick="openItem(' + j + ')">' +
         svgIcon(it.k,'box80') + '<div class="itemname">' + it.n + '</div></div></div>';
  }
  $('learnList').innerHTML = h;
  $('learnCats').className = 'hidden';
  $('learnListWrap').className = '';
  $('learnDetail').className = 'hidden';
  window.scrollTo(0,0);
  flash();
}

function learnBack(){
  learnShowCats();
  flash();
}

function openItem(j){
  S.learnIdx = j;
  var it = CATS[S.learnCat].items[j];
  $('ldIcon').innerHTML = svgIcon(it.k,'');
  $('ldName').innerHTML = it.n;
  $('ldEn').innerHTML = it.en || '';
  $('learnListWrap').className = 'hidden';
  $('learnDetail').className = '';
  window.scrollTo(0,0);
}

function learnPrev(){
  var n = CATS[S.learnCat].items.length;
  S.learnIdx = (S.learnIdx - 1 + n) % n;
  openItem(S.learnIdx);
}

function learnNext(){
  var n = CATS[S.learnCat].items.length;
  S.learnIdx = (S.learnIdx + 1) % n;
  openItem(S.learnIdx);
}

function learnClose(){
  $('learnDetail').className = 'hidden';
  $('learnListWrap').className = '';
  window.scrollTo(0,0);
}

/* =========================================================
   4 · 找谁呀
   ========================================================= */
function setDiff(d){
  S.findDiff = d;
  $('fd2').className = (d === 2) ? 'on' : '';
  $('fd3').className = (d === 3) ? 'on' : '';
  findRound();
}

function findRound(){
  var t = FIND_POOL[rnd(FIND_POOL.length)];
  S.findTarget = t;
  var opts = [t], guard = 0;
  while(opts.length < S.findDiff && guard < 300){
    guard++;
    var c = FIND_POOL[rnd(FIND_POOL.length)];
    var dup = false;
    for(var i=0;i<opts.length;i++){ if(opts[i].k === c.k){ dup = true; } }
    if(!dup){ opts.push(c); }
  }
  shuffle(opts);
  S.findOptions = opts;
  $('findBanner').innerHTML = '找一找：' + t.n;
  renderFind();
}

function renderFind(){
  var h = '';
  var w = (S.findDiff === 2) ? 50 : 33.33;
  for(var i=0;i<S.findOptions.length;i++){
    var it = S.findOptions[i];
    h += '<div class="cell" style="width:' + w + '%"><div class="card" onclick="pickFind(\'' + it.k + '\')">' +
         svgIcon(it.k,'box120') + '</div></div>';
  }
  $('findGrid').innerHTML = h;
  $('findTip').innerHTML = '已经找到 ' + S.findScore + ' 个';
}

function pickFind(k){
  if(!S.findTarget){ return; }
  if(k === S.findTarget.k){
    S.findScore = S.findScore + 1;
    $('findBanner').innerHTML = '★ 对啦！这是' + S.findTarget.n + '！';
    $('findTip').innerHTML = '已经找到 ' + S.findScore + ' 个';
    setTimeout(function(){ findRound(); }, 900);
  } else {
    var wrong = '';
    for(var i=0;i<S.findOptions.length;i++){
      if(S.findOptions[i].k === k){ wrong = S.findOptions[i].n; }
    }
    $('findBanner').innerHTML = '这是' + wrong + '，再找找' + S.findTarget.n + '～';
  }
}

function findScoreClear(){
  S.findScore = 0;
  $('findTip').innerHTML = '已经找到 0 个';
  findRound();
}

/* =========================================================
   5 · 嘀嘀出发
   ========================================================= */
function renderGo(){
  var h = '';
  for(var i=0;i<GO_LIST.length;i++){
    var g = GO_LIST[i];
    h += '<div class="pc"><button class="' + (i === S.goIdx ? 'on' : '') + '" onclick="pickGo(' + i + ')">' +
         g.n + '</button></div>';
  }
  $('goChips').innerHTML = h;
  renderGoScene();
}

function pickGo(i){
  S.goIdx = i;
  S.goStep = 0;
  renderGo();
  $('goBanner').innerHTML = GO_LIST[i].n + '呼噜呼噜，准备出发！';
}

function renderGoScene(){
  var g = GO_LIST[S.goIdx];
  var left = 18 + S.goStep * 10.5;
  $('goVeh').style.left = left + '%';
  $('goVeh').innerHTML = svgIcon(g.k,'');
  var dots = '';
  for(var i=0;i<5;i++){
    dots += '<span class="d' + (i < S.goStep ? ' on' : '') + '"></span>';
  }
  $('goDots').innerHTML = dots;
}

function honk(){
  var g = GO_LIST[S.goIdx];
  $('goBanner').innerHTML = '「' + HONKS[rnd(HONKS.length)] + '」' + g.n + '按了一下喇叭';
}

function goAhead(){
  var g = GO_LIST[S.goIdx];
  if(S.goStep < 5){ S.goStep = S.goStep + 1; }
  renderGoScene();
  if(S.goStep >= 5){
    $('goBanner').innerHTML = '到站啦！' + g.n + '停下来休息，辛苦啦～';
  } else if(S.goStep === 0){
    $('goBanner').innerHTML = g.n + '还在停车场，按一下往前开';
  } else {
    $('goBanner').innerHTML = g.n + '往前走了一步，还剩 ' + (5 - S.goStep) + ' 步到小旗子';
  }
}

/* =========================================================
   6 · 点点变魔法
   ========================================================= */
function magicTap(e){
  var board = $('magicBoard');
  var rect = board.getBoundingClientRect();
  var x, y;
  if(e && e.touches && e.touches.length){
    x = e.touches[0].clientX - rect.left;
    y = e.touches[0].clientY - rect.top;
  } else if(e){
    x = e.clientX - rect.left;
    y = e.clientY - rect.top;
  } else { x = 100; y = 100; }

  var kinds = ['star','heart','flower'];
  var k = kinds[rnd(kinds.length)];
  var el = document.createElement('div');
  el.className = 'sh';
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.innerHTML = svgIcon(k,'');
  board.appendChild(el);

  var hint = $('magicHint');
  if(hint){ hint.style.display = 'none'; }

  S.magicN = S.magicN + 1;
  $('magicCount').innerHTML = '已经变出 ' + S.magicN + ' 个';
}

function magicClear(){
  var board = $('magicBoard');
  var shapes = board.getElementsByTagName('div');
  var kill = [];
  for(var i=0;i<shapes.length;i++){
    if(shapes[i].className === 'sh'){ kill.push(shapes[i]); }
  }
  for(var j=0;j<kill.length;j++){ board.removeChild(kill[j]); }
  var hint = $('magicHint');
  if(hint){ hint.style.display = ''; }
  S.magicN = 0;
  $('magicCount').innerHTML = '已经变出 0 个';
}

/* =========================================================
   启动
   ========================================================= */
renderEggs();
renderCard();
renderLearnCats();
renderFind();
renderGo();
