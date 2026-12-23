/* SHOP 화면 그리기: 메뉴 · 새로운 상품 · 일정표 · 목록 · 상세 (자료는 shop-data.js) */
(function(){
var D=window.SHOP,Q=new URLSearchParams(location.search),PV=Q.get('preview')==='1',$=function(i){return document.getElementById(i)};
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function won(n){return (Number(n)||0).toLocaleString('ko-KR')+'원'}
function url(f,o){var q=Object.keys(o||{}).filter(function(k){return o[k]}).map(function(k){return k+'='+encodeURIComponent(o[k])});if(PV)q.push('preview=1');return f+(q.length?'?'+q.join('&'):'')}
var LIST='이이장_SHOP_목록.html',DET='이이장_SHOP_상세.html',PAY='이이장_주문결제.html';
var items=D.items.filter(function(i){return i.open||PV});
function get(id){return items.find(function(i){return i.id===id})}
function cat(id){return D.cats.find(function(c){return c.id===id})}
function subsOf(c){return c.subs.filter(function(s){return items.some(function(i){return i.cat===c.id&&i.sub===s[0]})})}
var hasSale=items.some(function(i){return i.sale}),hasNew=items.some(function(i){return i.isNew});
function pay(i){return i.sale||i.price}

/* ── 신청 상태: 정원·확정 인원·신청 기간으로 저절로 정해집니다 ── */
var KST='+09:00';
function T(d,h){return new Date(d+'T'+h+':00'+KST).getTime()}
function state(s,now){now=now||Date.now();
  if(now<T(s.from,'00:00'))return {k:'soon',t:'신청 예정'};
  if(now>T(s.to,'23:59')||now>=T(s.date,s.s))return {k:'end',t:'마감'};
  if(s.booked>=s.cap)return s.waited<s.wait?{k:'wait',t:'대기 신청',go:1}:{k:'end',t:'마감'};
  if(s.booked/s.cap>=.8)return {k:'last',t:'신청하기',go:1,tag:'마감 임박'};
  return {k:'on',t:'신청하기',go:1}}
/* 끝난 수업은 목록에서 저절로 빠집니다 */
var up=D.sessions.filter(function(s){return T(s.date,s.e)>Date.now()}).sort(function(a,b){return T(a.date,a.s)-T(b.date,b.s)});
function day(s){var w='일월화수목금토'[new Date(s.date+'T12:00:00Z').getUTCDay()];return '<b>'+s.date.slice(5).replace('-','.')+'</b> ('+w+')'}
function stBtn(s,demo){var x=state(s),h=x.t+(x.go?' <i aria-hidden="true">→</i>':'');
  return x.go&&!demo?'<button type="button" class="cl-st st-'+x.k+'" data-ses="'+esc(s.id)+'">'+h+'</button>':'<span class="cl-st st-'+x.k+'">'+h+'</span>'}
function table(list){
  if(!list.length)return '<p class="lempty">예정된 일정이 없습니다. 새 일정이 정해지면 이곳에 안내합니다.</p>';
  return '<table class="cl-t"><thead><tr><th scope="col">일정</th><th scope="col">프로그램</th><th scope="col">시간</th><th scope="col">신청</th></tr></thead><tbody>'+list.map(function(s){var it=get(s.item),x=state(s);
    return '<tr><td class="c-d">'+day(s)+'</td><td class="c-p">'+(it?'<a href="'+url(DET,{id:it.id})+'">'+esc(s.title)+'</a>':esc(s.title))+(x.tag?' <em class="cl-tag">'+x.tag+'</em>':'')+'</td><td class="c-h">'+s.s+'–'+s.e+'</td><td class="c-s">'+stBtn(s)+'</td></tr>'}).join('')+'</tbody></table>'}

/* ── 상품 카드 ── */
function price(i){if(i.soon)return '<span class="lprice p-soon">'+esc(i.soon)+'</span>';
  return '<span class="lprice">'+(i.sale?'<s>'+won(i.price)+'</s><b class="p-sale">'+won(i.sale)+'</b>':won(i.price))+'</span>'}
function subName(i){var c=cat(i.cat),s=c.subs.find(function(x){return x[0]===i.sub});return s?s[1]:c.name}
function card(i){return '<a class="lcard pcard" href="'+url(DET,{id:i.id})+'"><div class="gimg'+(i.fit?' fit':'')+(i.mul?' mul':'')+'"><img src="'+esc(i.img)+'" alt="" loading="lazy">'+(i.open?'':'<span class="p-lock">비공개</span>')+(i.sale?'<span class="p-badge">SALE</span>':'')+'</div><span class="lmeta">'+esc(cat(i.cat).name)+(i.custom?' · 주문 제작':'')+'</span><h3>'+esc(i.title)+'</h3>'+price(i)+'</a>'}

/* ── 메뉴 ── */
var c=Q.get('c')||'',sb=Q.get('s')||'';
function nav(){var n=$('shNav');if(!n)return;var cur=$('shHome')?'home':c;
  var it=get(Q.get('id'));if($('pdMain')&&it){cur=it.cat;sb=it.sub}
  var h='<ul><li><a href="'+url(LIST,{c:'all'})+'"'+(cur==='all'?' aria-current="page"':'')+'>전체 상품</a></li>';
  D.cats.forEach(function(k){var S=subsOf(k);if(!S.length)return;
    h+='<li class="has"><a href="'+url(LIST,{c:k.id})+'"'+(cur===k.id?' aria-current="page"':'')+'>'+k.name+'</a><ul class="sub">'+S.map(function(s){return '<li><a href="'+url(LIST,{c:k.id,s:s[0]})+'">'+s[1]+(s[2]?'<small>'+s[2]+'</small>':'')+'</a></li>'}).join('')+'</ul></li>'});
  if(hasSale)h+='<li><a class="n-sale" href="'+url(LIST,{c:'sale'})+'"'+(cur==='sale'?' aria-current="page"':'')+'>SALE</a></li>';
  n.innerHTML=h+'</ul>';var a=n.querySelector('[aria-current]');if(a&&n.scrollWidth>n.clientWidth){var ar=a.getBoundingClientRect();n.scrollLeft+=ar.left-n.clientWidth/2+ar.width/2}}
nav();
if(PV){var b=document.createElement('p');b.className='pv-bar';b.innerHTML='비공개 상품까지 보이는 관리자용 미리보기입니다. 방문자에게는 보이지 않습니다. <a href="'+location.pathname.split('/').pop()+'?'+(function(){Q.delete('preview');return Q.toString()})()+'">방문자 화면으로 보기</a>';($('shNav')||document.body).parentNode.insertBefore(b,$('shNav'))}

/* ── SHOP 첫 화면 ── */
if($('shNew')){$('shNew').innerHTML=items.filter(function(i){return i.isNew}).slice(0,4).map(card).join('');$('shNewAll').href=url(LIST,{c:'new'});$('shNewWrap').hidden=!hasNew;
  $('clMain').innerHTML=table(up.slice(0,4));$('clAll').href=url(LIST,{c:'schedule'})}

/* ── 목록 ── */
if($('plGrid')){var k=cat(c),title,L=[],S=[];
  if(c==='new'){title='새로운 상품';L=items.filter(function(i){return i.isNew})}
  else if(c==='sale'){title='SALE';L=items.filter(function(i){return i.sale})}
  else if(c==='schedule'){title='클래스와 워크숍 전체 일정'}
  else if(k){S=subsOf(k);var x=S.find(function(s){return s[0]===sb});if(!x)sb='';title=x?x[1]:k.name;L=items.filter(function(i){return i.cat===k.id&&(!sb||i.sub===sb)})}
  else{c='all';title='전체 상품';L=items.filter(function(i){return !i.soon})}
  $('plTitle').textContent=title;document.title=title+' — 이이장 SHOP';
  if(S.length>1){$('plSubs').innerHTML='<a href="'+url(LIST,{c:c})+'"'+(sb?'':' aria-current="page"')+'>전체</a>'+S.map(function(s){return '<a href="'+url(LIST,{c:c,s:s[0]})+'"'+(sb===s[0]?' aria-current="page"':'')+'>'+s[1]+'</a>'}).join('')}else $('plSubs').hidden=true;
  if(c==='schedule'){$('plGrid').hidden=true;$('plSch').innerHTML=table(up)+(PV?'<h3 class="cl-sh">신청 버튼 상태 견본</h3><table class="cl-t cl-demo"><thead><tr><th scope="col">모집 상태</th><th scope="col">버튼</th></tr></thead><tbody>'+D.samples.map(function(m){return '<tr><td>'+m[0]+'</td><td>'+stBtn(m[1],1)+'</td></tr>'}).join('')+'</tbody></table>':'')}
  else{$('plGrid').innerHTML=L.length?L.map(card).join(''):'<p class="lempty">준비 중입니다. 상품이 준비되면 이곳에 안내합니다.</p>';
    if(c==='class'){var U=up.filter(function(s){var i=get(s.item);return !sb||(i&&i.sub===sb)});if(U.length)$('plSch').innerHTML='<h3 class="cl-sh">다가오는 일정</h3>'+table(U)}}}

/* ── 상세 ── */
if($('pdMain')){var i=get(Q.get('id'));
  if(!i){$('pdMain').innerHTML='<div class="pd-none"><h1 class="gh2">준비 중인 상품입니다</h1><p class="gbody">상품이 준비되면 다시 안내해 드리겠습니다.</p><a class="more" href="'+url(LIST,{c:'all'})+'">전체 상품 보기</a></div>';$('pdMore').hidden=true}
  else{document.title=i.title+' — 이이장 SHOP';var cls=i.cat==='class',ck=cat(i.cat),qty=1,PH='<p class="pd-ph">상세 내용을 준비하고 있습니다.</p>';
    var H='<div class="pd-top"><div class="pd-img'+(i.fit?' fit':'')+(i.mul?' mul':'')+'"><img src="'+esc(i.img)+'" alt="'+esc(i.title)+'"></div><div class="pd-info">'+
     '<p class="pd-cr"><a href="'+url(LIST,{c:ck.id})+'">'+ck.name+'</a> <span aria-hidden="true">›</span> <a href="'+url(LIST,{c:ck.id,s:i.sub})+'">'+esc(subName(i))+'</a></p><h1>'+esc(i.title)+'</h1>'+(i.by?'<p class="pd-by">'+esc(i.by)+'</p>':'')+
     '<div class="pd-pr">'+price(i)+(i.sale?'<span class="pd-off">'+Math.round((1-i.sale/i.price)*100)+'%</span>':'')+(cls&&!i.soon?'<small>1인 기준</small>':'')+'</div>';
    if(cls){var U=up.filter(function(s){return s.item===i.id});
      H+=(i.soon?'':'<dl class="pd-dl"><dt>장소</dt><dd>감각의 정원 <small>부산광역시 연제구 월드컵대로79번길 50, 1층</small></dd></dl>')+
       (i.soon?'<p class="pd-note">개강 일정과 신청 방법은 정해지는 대로 안내합니다.</p><div class="pd-btn"><a class="pbuy" href="이이장_문의.html">과정 문의하기</a></div>':
       '<div class="pd-ses"><h2>일정 선택</h2>'+(U.length?U.map(function(s){var x=state(s);return '<div class="pd-s"><span>'+day(s)+' <em>'+s.s+'–'+s.e+'</em>'+(x.tag?' <em class="cl-tag">'+x.tag+'</em>':'')+(x.k==='on'||x.k==='last'?'<small>남은 자리 '+(s.cap-s.booked)+'명</small>':'')+'</span>'+stBtn(s)+'</div>'}).join(''):'<p class="pd-ph">예정된 일정이 없습니다.</p>')+'</div>')}
    else{H+='<dl class="pd-dl"><dt>배송비</dt><dd>4,000원 <small>50,000원 이상 구매 시 무료</small></dd><dt>발송</dt><dd>'+(i.custom?'주문 제작 상품으로, 제작 일정은 상품별로 안내합니다.':i.live?'결제 확인 후 3영업일 이내 <small>살아 있는 식물은 월요일부터 수요일까지 발송</small>':'결제 확인 후 3영업일 이내')+'</dd><dt>방문 수령</dt><dd>감각의 정원에서 무료 수령 <small>사전 협의</small></dd></dl>'+
       '<div class="pd-q"><span>수량</span><div class="cd-qty"><button type="button" data-d="-1" aria-label="수량 줄이기">−</button><em id="pdQ" aria-live="polite">1</em><button type="button" data-d="1" aria-label="수량 늘리기">+</button></div><b id="pdT">'+won(pay(i))+'</b></div>'+
       '<div class="pd-btn"><button type="button" class="padd" id="pdAdd">장바구니 담기</button><a class="pbuy" id="pdBuy" href="#">바로 구매</a></div>'}
    H+='<p class="pd-demo">※ 가격과 사진은 시안용 예시입니다.</p></div></div>';
    var tabs=cls?[['d1','클래스 소개'],['d2','진행 안내'],['d3','취소·환불'],['d4','문의']]:[['d1','상품 정보'],['d2','배송 안내'],['d3','교환·환불'],['d4','문의']];
    function sec(n,b){return '<section class="pd-sec" id="'+tabs[n][0]+'"><h2>'+tabs[n][1]+'</h2><div>'+b+'</div></section>'}
    function ul(a){return '<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}
    H+='<nav class="pd-tabs" aria-label="상세 정보">'+tabs.map(function(t){return '<a href="#'+t[0]+'">'+t[1]+'</a>'}).join('')+'</nav>';
    if(cls)H+=sec(0,'<h3>소개</h3>'+PH+'<h3>이런 분께 권합니다</h3>'+PH)+sec(1,'<h3>진행 순서</h3>'+PH+'<h3>준비물</h3>'+PH)+
      sec(2,ul(['시작일 3일 전까지 취소하면 참가비 전액을 환불합니다.','이후 취소에 따른 환불 기준은 신청 전에 이 페이지에서 안내합니다.','이이장의 사정으로 취소되는 경우 납부한 금액 전액을 환불합니다.']));
    else H+=sec(0,'<h3>소개</h3>'+(i.intro?'<p>'+esc(i.intro)+'</p>':PH)+'<h3>'+(i.fit?'책 정보':'구성과 크기')+'</h3>'+PH+(i.live?'<h3>돌보는 방법</h3>'+PH:''))+
      sec(1,ul((i.custom?['주문 제작 상품은 상품별로 안내한 일정에 따라 발송합니다.']:['결제 확인 후 3영업일 이내에 발송합니다.']).concat(['기본 배송비는 4,000원이며, 50,000원 이상 구매 시 무료로 배송합니다.','제주 및 도서·산간 지역은 추가 배송비가 발생할 수 있으며, 주문 전에 안내합니다.'],i.live?['살아 있는 식물은 배송 중 품질 유지를 위해 월요일부터 수요일까지 발송하는 것을 원칙으로 합니다.','폭염·한파 등 기상 상황에 따라 일정이 바뀌는 경우 미리 안내하고 협의합니다.']:[],['사전 협의 후 감각의 정원에서 무료로 수령할 수 있습니다.'])))+
      sec(2,ul(['상품을 받은 날부터 7일 이내에 교환·환불을 신청할 수 있습니다.','단순 변심에 따른 반품 배송비는 구매자가 부담하며, 상품의 하자나 오배송으로 인한 반품 배송비는 이이장이 부담합니다.','반품 상품을 돌려받은 날부터 3영업일 이내에 환급합니다.','상품이 멸실·훼손되었거나 사용으로 가치가 현저히 줄어든 경우 교환·환불이 제한될 수 있습니다.'].concat(i.live?['살아 있는 식물은 시간이 지나 재판매가 곤란할 정도로 가치가 현저히 줄어든 경우 교환·환불이 제한될 수 있습니다.']:[],i.custom?['주문에 따라 개별 제작하는 상품으로, 주문 전에 안내하고 동의를 받은 경우 제작이 시작된 뒤에는 교환·환불이 제한될 수 있습니다.']:[]))+'<p class="pd-law">자세한 기준은 <a href="이이장_이용약관.html#t7">이용약관</a>에서 확인할 수 있습니다.</p>');
    H+=sec(3,'<p>궁금한 점은 카카오톡 채널이나 전화로 문의해 주세요.</p><div class="pd-ask"><a class="more" href="http://pf.kakao.com/_QxkxleX" target="_blank" rel="noopener">카카오톡 채널로 문의하기</a><a class="more" href="tel:050713057358">0507-1305-7358</a></div>');
    $('pdMain').innerHTML=H;
    var R=items.filter(function(x){return x.id!==i.id&&x.cat===i.cat&&!x.soon}).concat(items.filter(function(x){return x.cat!==i.cat&&!x.soon&&x.cat!=='class'})).slice(0,4);
    if(R.length)$('pdRel').innerHTML=R.map(card).join('');else $('pdMore').hidden=true;
    function line(){return {id:i.id,title:i.title,price:pay(i),image:i.img,qty:qty,custom:i.custom?1:0}}
    if($('pdAdd')){var sync=function(){$('pdQ').textContent=qty;$('pdT').textContent=won(pay(i)*qty);$('pdBuy').href=PAY+'#'+encodeURIComponent(JSON.stringify([line()]))};sync();
      document.querySelector('.pd-q').addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;qty=Math.min(99,Math.max(1,qty+ +b.dataset.d));sync()});
      $('pdAdd').addEventListener('click',function(){window.Cart.add(line())})}
    document.querySelector('.pd-tabs').addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();var t=$(a.hash.slice(1)),y=t.getBoundingClientRect().top+scrollY-110;if(window.__lenis)window.__lenis.scrollTo(y);else scrollTo({top:y,behavior:'smooth'})})}}

/* ── 신청 창: 신청하기 / 대기 신청 ── */
var dl=$('clDlg');
if(dl){var now,last;
  function close(){dl.classList.remove('on');document.documentElement.classList.remove('cd-lock');if(last)last.focus()}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-ses]');if(!b)return;last=b;now=D.sessions.find(function(s){return s.id===b.dataset.ses});var x=state(now),w=x.k==='wait',max=w?1:Math.min(5,now.cap-now.booked);
    dl.querySelector('h3').textContent=w?'대기 신청':'클래스 신청';dl.querySelector('.cl-what').innerHTML='<b>'+esc(now.title)+'</b><br>'+day(now)+' '+now.s+'–'+now.e;
    dl.querySelector('.cl-n').innerHTML=Array.from({length:max},function(_,n){return '<option>'+(n+1)+'</option>'}).join('');dl.querySelector('.cl-nw').hidden=w;dl.querySelector('.cl-ct').hidden=!w;
    dl.querySelectorAll('.cl-ct input').forEach(function(f){f.disabled=!w;f.value=''});dl.querySelector('.cl-ok').textContent=w?'대기 신청하기':'결제로 이동';dl.querySelector('form').hidden=false;dl.querySelector('.cl-done').hidden=true;
    dl.classList.add('on');document.documentElement.classList.add('cd-lock');dl.querySelector('.cl-x').focus()});
  dl.addEventListener('click',function(e){if(e.target===dl||e.target.closest('.cl-x'))close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dl.classList.contains('on'))close()});
  dl.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var x=state(now),it=D.items.find(function(i){return i.id===now.item});
    if(x.k==='wait'){this.hidden=true;dl.querySelector('.cl-done').hidden=false;return}
    location.href=PAY+'#'+encodeURIComponent(JSON.stringify([{id:now.id,title:now.title,price:pay(it),image:it.img,qty:+dl.querySelector('.cl-n').value,type:'class',when:now.date.slice(5).replace('-','.')+' '+now.s+'–'+now.e}]))})}
})();
