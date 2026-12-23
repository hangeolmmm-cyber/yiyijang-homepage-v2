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
/* 매주 반복 수업의 일정을 만듭니다 (+2주는 2회차 수업의 두 번째 날짜용) */
var LIM={};(D.weekly||[]).forEach(function(w){var t0=Date.now()+324e5;for(var d=0;d<(w.weeks+2)*7;d++){var x=new Date(t0+d*864e5);if(x.getUTCDay()!==w.dow)continue;var ds=x.toISOString().slice(0,10);
  w.times.forEach(function(t){D.sessions.push({id:w.item+'-'+ds+'-'+t[0].replace(':',''),item:w.item,title:w.title,date:ds,s:t[0],e:t[1],from:'2020-01-01',to:ds,cap:w.cap,booked:0,wait:3,waited:0,over:d>=w.weeks*7})})}});
function ses(id){return D.sessions.find(function(s){return s.id===id})}
/* 끝난 수업과 비공개 수업은 목록에서 저절로 빠집니다 */
var up=D.sessions.filter(function(s){return !s.over&&get(s.item)&&T(s.date,s.e)>Date.now()}).sort(function(a,b){return T(a.date,a.s)-T(b.date,b.s)});
function day(s){var w='일월화수목금토'[new Date(s.date+'T12:00:00Z').getUTCDay()];return '<b>'+s.date.slice(5).replace('-','.')+'</b> ('+w+')'}
function stBtn(s,demo){var x=state(s),h=x.t+(x.go?' <i aria-hidden="true">→</i>':''),bi=!demo&&get(s.item);
  if(bi&&bi.book&&(x.k==='on'||x.k==='last'))return '<a class="cl-st st-'+x.k+'" href="'+url(DET,{id:bi.id,ses:s.id})+'">'+h+'</a>';
  return x.go&&!demo?'<button type="button" class="cl-st st-'+x.k+'" data-ses="'+esc(s.id)+'">'+h+'</button>':'<span class="cl-st st-'+x.k+'">'+h+'</span>'}
function table(list){
  if(!list.length)return '<p class="lempty">예정된 일정이 없습니다. 새 일정이 정해지면 이곳에 안내합니다.</p>';
  return '<table class="cl-t"><thead><tr><th scope="col">일정</th><th scope="col">프로그램</th><th scope="col">시간</th><th scope="col">신청</th></tr></thead><tbody>'+list.map(function(s){var it=get(s.item),x=state(s);
    return '<tr><td class="c-d">'+day(s)+'</td><td class="c-p">'+(it?'<a href="'+url(DET,{id:it.id})+'">'+esc(s.title)+'</a>':esc(s.title))+(x.tag?' <em class="cl-tag">'+x.tag+'</em>':'')+'</td><td class="c-h">'+s.s+'–'+s.e+'</td><td class="c-s">'+stBtn(s)+'</td></tr>'}).join('')+'</tbody></table>'}

/* ── 상품 카드 ── */
function price(i){if(i.soon)return '<span class="lprice p-soon">'+esc(i.soon)+'</span>';
  return '<span class="lprice">'+(i.sale?'<s>'+won(i.price)+'</s><b class="p-sale">'+won(i.sale)+'</b>':won(i.price))+(i.from?'<i class="p-from">부터</i>':'')+'</span>'}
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
if($('shNew')){$('shNew').classList.toggle('g3',items.filter(function(i){return i.isNew}).length===3);$('shNew').innerHTML=items.filter(function(i){return i.isNew}).slice(0,4).map(card).join('');$('shNewAll').href=url(LIST,{c:'new'});$('shNewWrap').hidden=!hasNew;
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
    if(c==='class'){var U=up.filter(function(s){var i=get(s.item);return !sb||(i&&i.sub===sb)});if(U.length)$('plSch').innerHTML='<h3 class="cl-sh">다가오는 일정</h3>'+table(U.slice(0,4))+(U.length>4?'<div class="sh-all"><a class="more" href="'+url(LIST,{c:'schedule'})+'">전체 일정 보기</a></div>':'')}}}

/* ── 상세 ── */
function IM(n){return '자료/web/'+n+(/\./.test(n)?'':'.jpg')}
var INTRO={araucaria:'<p class="pd-lead">층층이 펼쳐지는 가지와 부드러운 바늘잎이 매력적인 상록식물입니다. 겨울에는 작은 크리스마스 트리로, 사계절 반려식물로 즐길 수 있습니다.</p><ul class="pd-spec"><li><b>학명</b><i>Araucaria heterophylla</i></li><li><b>영명</b>Norfolk Island Pine</li><li><b>분류</b>아라우카리아과</li><li><b>자생지</b>남태평양 오스트레일리아령 노퍽섬</li><li><b>모종 식물 크기</b>높이 20-25cm</li><li><b>화분 완제품 크기</b>지름 20cm × 높이 27-32cm</li><li><b>관리 난이도</b>쉬운 편</li></ul><p class="pd-lead pd-sm">식물은 개체마다 수형이 다르며, 강한 식물을 선별하여 발송해 드리니 참고해 주세요.</p>',
pressing:'<p class="pd-lead">계절마다 만나는 식물의 색과 형태를 관찰하고, 나만의 감각으로 배치해 하나의 작품을 완성합니다.</p><ul class="pd-spec"><li><b>운영 일정</b>매주 토요일 14:00 / 16:00</li><li><b>소요 시간</b>회당 60분</li><li><b>참여 인원</b>최대 8명</li><li><b>참여 방법</b>사전 예약</li></ul>'};
var KK='<a class="pd-kk" href="http://pf.kakao.com/_QxkxleX" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 4C7 4 3 7.100 3 11c0 2.500 1.700 4.700 4.200 5.900l-.8 3.100c-.1.300.2.500.5.400l3.700-2.500c.5.100.9.100 1.400.100 5 0 9-3.100 9-7S17 4 12 4z"/></svg>톡문의</a>';
if($('pdMain')){var i=get(Q.get('id'));
  if(!i){$('pdMain').innerHTML='<div class="pd-none"><h1 class="gh2">준비 중인 상품입니다</h1><p class="gbody">상품이 준비되면 다시 안내해 드리겠습니다.</p><a class="more" href="'+url(LIST,{c:'all'})+'">전체 상품 보기</a></div>';$('pdMore').hidden=true}
  else{document.title=i.title+' — 이이장 SHOP';var cls=i.cat==='class',ck=cat(i.cat),qty=1,sel=[0,0],BD=(window.SHOP_BODY||{})[i.id],PH='<p class="pd-ph">상세 내용을 준비하고 있습니다.</p>';
    var H='<div class="pd-top"><div class="pd-gal"><div class="pd-img'+(i.fit?' fit':'')+(i.mul?' mul':'')+'" id="pdImg"><img src="'+esc(i.img)+'" alt="'+esc(i.title)+'"></div>'+(i.imgs?'<div class="pd-th">'+i.imgs.map(function(n,k){return '<button type="button" data-im="'+IM(n)+'" aria-label="사진 '+(k+1)+'"'+(k?'':' aria-current="true"')+'><img src="'+IM(n)+'" alt="" loading="lazy"></button>'}).join('')+'</div>':'')+'</div><div class="pd-info">'+
     '<p class="pd-cr"><a href="'+url(LIST,{c:ck.id})+'">'+ck.name+'</a> <span aria-hidden="true">›</span> <a href="'+url(LIST,{c:ck.id,s:i.sub})+'">'+esc(subName(i))+'</a></p><h1>'+esc(i.title)+'</h1>'+(i.tag?'<p class="pd-tag">'+esc(i.tag)+'</p>':'')+(i.en?'<p class="pd-en">'+esc(i.en)+'</p>':'')+(i.by?'<p class="pd-by">'+esc(i.by)+'</p>':'')+
     '<div class="pd-pr">'+price(i)+(i.sale?'<span class="pd-off">'+Math.round((1-i.sale/i.price)*100)+'%</span>':'')+(cls&&!i.soon?'<small>1인 기준</small>':'')+'</div>'+(INTRO[i.id]||'');
    if(cls){var U=up.filter(function(s){return s.item===i.id});
      H+=(i.soon?'':'<dl class="pd-dl"><dt>장소</dt><dd>감각의 정원 <small>부산광역시 연제구 월드컵대로79번길 50, 1층</small></dd></dl>')+
       (i.soon?'<p class="pd-note">개강 일정과 신청 방법은 정해지는 대로 안내합니다.</p><div class="pd-btn"><a class="pbuy" href="이이장_문의.html">과정 문의하기</a></div>':
       i.book?'<div class="bk" id="pdBook"></div>'+KK:'<div class="pd-ses"><h2>일정 선택</h2>'+(U.length?U.map(function(s){var x=state(s);return '<div class="pd-s"><span>'+day(s)+' <em>'+s.s+'–'+s.e+'</em>'+(x.tag?' <em class="cl-tag">'+x.tag+'</em>':'')+(x.k==='on'||x.k==='last'?'<small>남은 자리 '+(s.cap-s.booked)+'명</small>':'')+'</span>'+stBtn(s)+'</div>'}).join(''):'<p class="pd-ph">예정된 일정이 없습니다.</p>')+'</div>')}
    else{H+='<dl class="pd-dl"><dt>배송비</dt><dd>3,500원 (2개 이상 구매 시 4,000원) <small>50,000원 이상 구매 시 무료 · 제주·도서산간 추가 금액 발생</small></dd></dl>'+
       (i.opts?i.opts.map(function(o,k){return '<label class="pd-op">'+o.n+'<select data-op="'+k+'">'+o.c.map(function(c,j){return '<option value="'+j+'">'+esc(c.t)+(c.price?' — '+won(c.sale||c.price):'')+'</option>'}).join('')+'</select></label>'}).join('')+'<p class="pd-on" id="pdOn"></p>':'')+
       '<div class="pd-q"><span>수량</span><div class="cd-qty"><button type="button" data-d="-1" aria-label="수량 줄이기">−</button><em id="pdQ" aria-live="polite">1</em><button type="button" data-d="1" aria-label="수량 늘리기">+</button></div><b id="pdT">'+won(pay(i))+'</b></div>'+
       '<div class="pd-btn"><button type="button" class="padd" id="pdAdd">장바구니 담기</button><a class="pbuy" id="pdBuy" href="#">바로 구매</a></div>'+KK}
    H+=(i.real?'':'<p class="pd-demo">※ 가격과 사진은 시안용 예시입니다.</p>')+'</div></div>';
    var tabs=cls?[['d1','클래스 소개'],['d2',BD?'장소 안내':'진행 안내'],['d3','취소·환불'],['d4','문의']]:[['d1','상품 정보'],['d2','배송 안내'],['d3','교환·환불'],['d4','문의']];
    function sec(n,b){return '<section class="pd-sec" id="'+tabs[n][0]+'"><h2>'+tabs[n][1]+'</h2><div>'+b+'</div></section>'}
    function dl2(a){return '<dl class="pd-pol">'+a.map(function(x){return '<dt>'+x[0]+'</dt><dd>'+x[1]+'</dd>'}).join('')+'</dl>'}
    function SHIPT(i){return (i.live?ul(['감각의 정원은 건강한 식물을 선별하여 안전하게 포장한 뒤 발송합니다.','<b>배송 중 파손되거나 식물 건강에 이상이 있으면 무상으로 교환·환불</b>해 드립니다.','수형이나 식물의 상태를 미리 확인하고 싶으시면 주문 후 카카오톡 채널 ‘감각의 정원’으로 문의해 주세요. 발송 전 실물 사진을 보내드립니다.'])+'<h3>구매 전 확인</h3>'+ul(['식물은 살아 있는 생명체라 수형과 잎의 형태, 작은 상처가 개체마다 다릅니다. 이런 자연스러운 차이로는 교환과 환불이 어렵습니다.','수형 때문에 교환을 원하시면 왕복 배송비 7,000원이 발생합니다.'])+'<h3>배송 정보</h3>':'')+
      dl2([['배송 업체','로젠택배'],['배송 지역','대한민국 전 지역'],['배송 비용','상품 1개 3,500원, 2개 이상 구매 시 4,000원<br>50,000원 이상 구매 시 무료<br>도서·산간 지역은 추가 금액이 발생합니다.'],['배송 기간',(i.custom?'주문 제작 상품은 상품별로 안내한 일정에 따라 발송합니다.':'상품 준비 1~3일, 배송 1~2일<br>월·화·수·목요일에 발송합니다. (금요일·주말·공휴일 제외)<br>결제일부터 최대 14일 안에 배송을 마칩니다. 준비 기간과 발송하지 않는 날, 주문량이나 공급 사정에 따른 지연을 모두 포함한 기간입니다.')],['유의 사항','목요일 오전 10시 이후 주문은 다음 주 월요일부터 발송합니다.<br>주문이 몰리거나 공급 사정이 있으면 품절될 수 있습니다.<br>배송이 더 오래 걸리거나 품절된 상품은 따로 연락드립니다.'],['방문 수령','사전 협의 후 감각의 정원에서 무료로 수령할 수 있습니다.']])}
    function BACK(i){return dl2([['신청 방법','상품을 받은 날부터 <b>'+(i.live?'식물은 3일 이내':'7일 이내')+'</b>에 카카오톡 채널 ‘감각의 정원’으로 접수해 주세요.<br>홈페이지에 로그인한 뒤 주문내역에서도 신청할 수 있습니다.<br>2~3영업일 안에 택배사에서 상품을 수거합니다.'],['상담 시간','월~금요일 오전 10시~오후 5시 (공휴일 휴무)'],['배송 비용','배송비를 뺀 금액을 환불하는 것이 원칙이며, 처음에 무료로 배송받으셨다면 왕복 배송비를 부담하셔야 합니다.<br>반품(편도): 1개 3,500원 / 2개 이상 4,000원<br>교환(왕복): 1개 7,000원 / 2개 이상 8,000원 (교환 상품에 동봉)']])+
      (i.live?'<h3>식물 교환·환불</h3>'+ul(['상품 하자나 오배송은 받은 날부터 3일 이내에 카카오톡 채널로 접수하시면 교환·반품해 드립니다. (배송비 무료)','식물 건강에 이상이 있거나 운송 중 화분이 깨지는 등 문제가 분명한 경우 무상으로 교환·환불해 드립니다. 운송 중 뿌리가 조금 흔들리거나 잎이 떨어지는 일은 생길 수 있습니다.','살아 있는 식물의 특성상 단순 변심으로는 교환·반품이 어렵습니다.','수형, 높이, 목대 굵기가 조금씩 다를 수 있으며, 이런 차이로는 무상 교환·환불이 어렵습니다.','배송지를 잘못 입력해 생긴 배송 지연과 분실, 손상은 교환·환불이 어렵습니다. 주문 전에 배송지를 꼭 확인해 주세요.','부주의로 손상·파손된 경우나 사용한 경우에는 교환·반품할 수 없습니다. 상태를 확인하려고 포장을 연 경우는 해당하지 않습니다.']):
      '<h3>식물 외 상품 교환·환불</h3>'+ul(['단순 변심은 받은 날부터 7일 이내에 교환·반품할 수 있습니다. (배송비 고객 부담)','상품 하자나 오배송은 받은 날부터 7일 이내에 카카오톡 채널로 접수하시면 교환·반품해 드립니다. (배송비 무료)','운송 중 파손처럼 문제가 분명한 경우 무상으로 교환·환불해 드립니다.','상품을 사용했거나 부주의로 손상·파손된 경우에는 교환·반품할 수 없습니다. 내용을 확인하려고 포장을 연 경우는 해당하지 않습니다.'].concat(i.custom?['주문에 따라 개별 제작하는 상품으로, 주문 전에 안내하고 동의를 받은 경우 제작이 시작된 뒤에는 교환·환불이 제한될 수 있습니다.']:[])))+'<p class="pd-law">자세한 기준은 <a href="이이장_이용약관.html#t7">이용약관</a>에서 확인할 수 있습니다.</p>'}
    function ul(a){return '<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}
    H+='<nav class="pd-tabs" aria-label="상세 정보">'+tabs.map(function(t){return '<a href="#'+t[0]+'">'+t[1]+'</a>'}).join('')+'</nav>';
    var relH=items.filter(function(x){return x.id!==i.id&&!x.soon&&x.cat!==i.cat}).slice(0,4).map(card).join('');
    if(BD)H+='<div class="bd" id="d1">'+BD.replace('{{rel}}',relH)+'</div>'+(cls?sec(1,'<p>감각의 정원<br>부산광역시 연제구 월드컵대로79번길 50, 1층</p>')+
      sec(2,ul(['시작일 3일 전까지 취소하면 참가비 전액을 환불합니다.','이후 취소에 따른 환불 기준은 신청 전에 이 페이지에서 안내합니다.','이이장의 사정으로 취소되는 경우 납부한 금액 전액을 환불합니다.'])):sec(1,SHIPT(i))+sec(2,BACK(i)));
    else if(cls)H+=sec(0,'<h3>소개</h3>'+PH+'<h3>이런 분께 권합니다</h3>'+PH)+sec(1,'<h3>진행 순서</h3>'+PH+'<h3>준비물</h3>'+PH)+
      sec(2,ul(['시작일 3일 전까지 취소하면 참가비 전액을 환불합니다.','이후 취소에 따른 환불 기준은 신청 전에 이 페이지에서 안내합니다.','이이장의 사정으로 취소되는 경우 납부한 금액 전액을 환불합니다.']));
    else H+=sec(0,'<h3>소개</h3>'+(i.intro?'<p>'+esc(i.intro)+'</p>':PH)+'<h3>'+(i.fit?'책 정보':'구성과 크기')+'</h3>'+PH+(i.live?'<h3>돌보는 방법</h3>'+PH:''))+
      sec(1,SHIPT(i))+sec(2,BACK(i));
    H+=sec(3,'<p>궁금한 점은 카카오톡 채널이나 전화로 문의해 주세요.</p><div class="pd-ask"><a class="more" href="http://pf.kakao.com/_QxkxleX" target="_blank" rel="noopener">카카오톡 채널로 문의하기</a><a class="more" href="tel:050713057358">0507-1305-7358</a></div>');
    $('pdMain').innerHTML=H;
    var R=items.filter(function(x){return x.id!==i.id&&x.cat===i.cat&&!x.soon}).concat(items.filter(function(x){return x.cat!==i.cat&&!x.soon})).slice(0,4);
    if(R.length){$('pdRel').innerHTML=R.map(card).join('');$('pdRel').classList.toggle('few',R.length<4)}else $('pdMore').hidden=true;
    if(BD&&BD.indexOf('{{rel}}')>-1)$('pdMore').hidden=true;
    function O0(){return i.opts?i.opts[0].c[sel[0]]:i}
    function line(){var o=i.opts,t=o?i.title+' ('+o[0].c[sel[0]].t+' · '+o[1].c[sel[1]].s+')':i.title;return {id:i.id+(o?'-'+sel.join(''):''),title:t,price:pay(O0()),image:o&&sel[0]?IM('pa_2'):i.img,qty:qty,custom:i.custom?1:0}}
    var gal=document.querySelector('.pd-th');function show(src){var m=$('pdImg');m.querySelector('img').src=src;m.classList.toggle('fit',/sh_book|pb_/.test(src));gal.querySelectorAll('button').forEach(function(b){b.dataset.im===src?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')})}
    if(gal)gal.addEventListener('click',function(e){var b=e.target.closest('button');if(b)show(b.dataset.im)});
    document.querySelectorAll('[data-op]').forEach(function(x){x.addEventListener('change',function(){sel[+x.dataset.op]=+x.value;if(x.dataset.op==='0')show(IM(sel[0]?'pa_2':'pa_1'));sync()})});
    if(i.book)booking(i);
    if($('pdAdd')){var sync=function(){$('pdQ').textContent=qty;$('pdT').textContent=won(pay(O0())*qty);if(i.opts){var oo=O0();document.querySelector('.pd-pr').innerHTML='<span class="lprice"><s>'+won(oo.price)+'</s><b class="p-sale">'+won(oo.sale)+'</b></span><span class="pd-off">'+Math.round((1-oo.sale/oo.price)*100)+'%</span>';$('pdOn').textContent=oo.note?'※ '+oo.note:'';}$('pdBuy').href=PAY+'#'+encodeURIComponent(JSON.stringify([line()]))};sync();
      document.querySelector('.pd-q').addEventListener('click',function(e){var b=e.target.closest('[data-d]');if(!b)return;qty=Math.min(99,Math.max(1,qty+ +b.dataset.d));sync()});
      $('pdAdd').addEventListener('click',function(){window.Cart.add(line())})}
    document.querySelector('.pd-tabs').addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();var t=$(a.hash.slice(1)),y=t.getBoundingClientRect().top+scrollY-110;if(window.__lenis)window.__lenis.scrollTo(y);else scrollTo({top:y,behavior:'smooth'})})}}

/* ── 워크숍 예약: 옵션 → 날짜 → 시간 → 인원 → 금액 (Wix Bookings 연결 자리) ── */
function booking(i){var el=$('pdBook'),L=up.filter(function(s){return s.item===i.id}),o=0,n=1,cur=ses(Q.get('ses'))||null;if(cur&&L.indexOf(cur)<0)cur=null;
  var days=L.map(function(s){return s.date}).filter(function(d,k,a){return a.indexOf(d)===k}),dd=cur?cur.date:days[0];
  function left(s){return s?Math.max(0,s.cap-s.booked):0}
  function second(s){var k=i.book[o].next;if(!k||!s)return null;var d=new Date(s.date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+k);return ses(i.id+'-'+d.toISOString().slice(0,10)+'-'+s.s.replace(':',''))}
  function can(s){var x=state(s).k;if(x!=='on'&&x!=='last')return 0;if(!i.book[o].next)return left(s);var z=second(s);return z?Math.min(left(s),left(z)):0}
  function draw(){
    if(!L.length){el.innerHTML='<p class="pd-ph">예정된 일정이 없습니다.</p>';return}
    var T2=L.filter(function(s){return s.date===dd});if(cur&&(cur.date!==dd||!can(cur)))cur=null;var mx=cur?can(cur):0;n=Math.min(Math.max(1,n),mx||1);var z=second(cur),b=i.book[o];
    el.innerHTML='<h2>옵션</h2><div class="bk-o">'+i.book.map(function(x,k){return '<button type="button" data-o="'+k+'" aria-pressed="'+(k===o)+'"><b>'+x.t+'</b><span>'+won(x.price)+' · 1인 / '+x.s+'</span></button>'}).join('')+'</div>'+
     '<h2>'+(b.next?'첫 번째 날짜':'날짜')+'</h2><div class="bk-d">'+days.map(function(d){return '<button type="button" data-d="'+d+'" aria-pressed="'+(d===dd)+'">'+day({date:d})+'</button>'}).join('')+'</div>'+
     '<h2>시간</h2><div class="bk-t">'+T2.map(function(s){var c=can(s);return '<button type="button" data-s="'+s.id+'" aria-pressed="'+(cur===s)+'"'+(c?'':' disabled')+'><b>'+s.s+'–'+s.e+'</b><span>'+(c?'남은 자리 '+c+'명':'마감')+(state(s).tag?' · 마감 임박':'')+'</span></button>'}).join('')+'</div>'+
     (z?'<p class="bk-2">두 번째 방문은 일주일 뒤 '+day(z)+' '+z.s+'–'+z.e+'로 함께 예약됩니다.</p>':'')+
     '<div class="pd-q"><span>인원</span><div class="cd-qty"><button type="button" data-n="-1" aria-label="인원 줄이기">−</button><em aria-live="polite">'+n+'</em><button type="button" data-n="1" aria-label="인원 늘리기">+</button></div><b>'+won(b.price*n)+'</b></div>'+
     '<div class="pd-btn"><button type="button" class="pbuy" id="bkGo"'+(cur?'':' disabled')+'>'+(cur?'예약하고 결제하기':'시간을 선택해 주세요')+'</button></div>'}
  draw();if(cur)setTimeout(function(){var y=el.getBoundingClientRect().top+scrollY-120;window.__lenis?window.__lenis.scrollTo(y):scrollTo(0,y)},500);
  el.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var k=b.dataset;
    if(k.o)o=+k.o;else if(k.d)dd=k.d;else if(k.s)cur=ses(k.s);else if(k.n)n=Math.min(cur?can(cur):1,n+ +k.n);
    else if(b.id==='bkGo'){var z=second(cur),f=function(s){return s.date.slice(5).replace('-','.')+' '+s.s};location.href=PAY+'#'+encodeURIComponent(JSON.stringify([{id:cur.id+'-'+o,title:i.title+' · '+i.book[o].t,price:i.book[o].price,image:i.img,qty:n,type:'class',when:f(cur)+(z?' / '+f(z):'')}]));return}
    var q=k.o?'[data-o="'+k.o+'"]':k.d?'[data-d="'+k.d+'"]':k.s?'[data-s="'+k.s+'"]':'[data-n="'+k.n+'"]';draw();var r=el.querySelector(q);if(r)r.focus({preventScroll:true})})}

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
