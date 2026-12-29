/* =====================================================================
   SHOP 상품·클래스 자료 (시안용)
   · open:false  → 비공개. 목록과 메뉴에 나오지 않습니다. 상품이 준비되면 true 로 바꾸면 바로 보입니다.
   · 공개 상품이 하나도 없는 메뉴는 저절로 숨겨집니다. SALE 메뉴는 sale(할인가)이 있는 공개 상품이 있을 때만 나옵니다.
   · Wix로 옮기면: 상품 = Wix Stores 상품(노출 여부·할인·재고), 클래스 = Wix Bookings 서비스와 일정에 대응합니다.
   · real:true 는 업체 자료(12/23)로 채운 상품입니다. 나머지 비공개 상품의 가격·사진은 예시입니다.
   ===================================================================== */
window.SHOP={
cats:[
 {id:'press',name:'압화',subs:[['frame','식물 압화 액자'],['sea','부산 바다 해조류 압화 액자'],['print','압화 아트 프린트'],['kit','압화 키트']]},
 {id:'plant',name:'식물과 화분',subs:[['plants','식물'],['pots','화분'],['set','식물과 화분 세트'],['pouch','루트 파우치']]},
 {id:'book',name:'책과 기록',subs:[['sense','『감각의 정원』'],['diary','가드닝 다이어리'],['card','식물 엽서']]},
 {id:'class',name:'클래스와 워크숍',subs:[['design','정원 디자인 클래스'],['indoor','실내식물 마스터 클래스'],['pressing','압화 워크숍'],['repot','반려식물 심기 워크숍'],['bulb','구근 심기 워크숍'],['cert','정원힐링돌봄전문가 민간자격과정','(2027년 4월 개강 예정)']]}
],
items:[
 /* ── 공개: 이니시스 검수용으로 업체가 상세 내용을 보내 주기로 한 상품 ── */
 {id:'araucaria',cat:'plant',sub:'plants',title:'아라우카리아 소형',tag:'사계절이 푸른 작은 크리스마스 트리',en:'Norfolk Island Pine',price:15000,sale:12000,from:true,isNew:true,open:true,live:true,real:true,img:'../수정6/자료/web/pa_1.jpg',imgs:['pa_1','r7_arau','pa_pot','pa_saucer'],
  opts:[{n:'구성 선택',c:[{t:'식물만 구매',price:15000,sale:12000},{t:'앙비까사 콘형 토분 + 플라스틱 원형 밤색 받침',price:30000,sale:27000,note:'크리스마스 오너먼트 제외'}]},{n:'포장 옵션',c:[{t:'나의 반려식물이에요. (+0원)',s:'기본 포장'},{t:'선물입니다. (+0원)',s:'리본 포장'}]}]},
 {id:'tulip',cat:'plant',sub:'plants',title:'튤립 구근',price:15000,sale:12000,open:false,live:true,img:'../수정6/자료/web/sh_tulip.jpg'},
 {id:'frame',cat:'press',sub:'frame',title:'압화 액자',price:28000,custom:true,open:false,img:'../수정6/자료/web/sh_frame.jpg'},
 {id:'pouch',cat:'plant',sub:'pouch',title:'루트 파우치',price:15000,open:false,img:'../수정6/자료/web/sh_pouch.jpg'},
 {id:'sense-book',cat:'book',sub:'sense',title:'감각의 정원',tag:'식물 감각을 통한 인지증 정원치유 여정',by:'이혜숙 지음 · 발코니',price:16800,sale:15120,isNew:true,open:true,real:true,fit:true,img:'../수정6/자료/web/sh_book.webp',imgs:['sh_book.webp','pb_front','pb_back','pb_toc','pb_in']},
 {id:'indoor',cat:'class',sub:'indoor',title:'실내식물 마스터 클래스',price:50000,open:false,img:'../수정6/자료/web/sh_indoor.jpg'},
 {id:'pressing',cat:'class',sub:'pressing',title:'압화 워크숍',en:'Pressed Flower Workshop',tag:'계절의 꽃과 잎을 담는 시간',price:33000,from:true,isNew:true,open:true,real:true,img:'../수정7/자료/web/r7_press.jpg',imgs:['r7_press','pw_4','pw_3','pw_2','pw_1','pw_5'],
  book:[{t:'압화 액자 만들기',price:33000,s:'1회'},{t:'식물 압화부터 액자까지',price:60000,s:'총 2회',next:7}]},
 {id:'cert',cat:'class',sub:'cert',title:'정원힐링돌봄전문가 민간자격과정',soon:'2027년 4월 개강 예정',open:true,real:true,img:'../수정7/자료/web/r7_cert.jpg'},
 /* ── 비공개: 상품이 준비되면 open:true ── */
 {id:'sea',cat:'press',sub:'sea',title:'부산 바다 해조류 압화 액자',price:45000,custom:true,open:false,img:'../수정6/자료/web/sh_print.jpg'},
 {id:'print',cat:'press',sub:'print',title:'압화 아트 프린트',price:18000,open:false,img:'../수정6/자료/web/sh_kit.jpg'},
 {id:'kit',cat:'press',sub:'kit',title:'압화 키트',price:25000,open:false,img:'../수정6/자료/web/sh_card.jpg'},
 {id:'pot',cat:'plant',sub:'pots',title:'토분',price:12000,open:false,img:'../수정6/자료/web/sh_pot.jpg'},
 {id:'plantset',cat:'plant',sub:'set',title:'식물과 화분 세트',price:32000,open:false,live:true,img:'../수정6/자료/web/sh_set.jpg'},
 {id:'diary',cat:'book',sub:'diary',title:'가드닝 다이어리',price:16000,open:false,img:'../수정6/자료/web/sh_diary.jpg'},
 {id:'card',cat:'book',sub:'card',title:'식물 엽서',price:5000,open:false,img:'../수정6/자료/web/sh_card.jpg'},
 {id:'design',cat:'class',sub:'design',title:'정원 디자인 클래스',price:60000,open:false,img:'../수정6/자료/web/sh_ds.jpg'},
 {id:'repot',cat:'class',sub:'repot',title:'반려식물 심기 워크숍',price:35000,open:false,img:'../수정6/자료/web/sh_repot.jpg'},
 {id:'bulb',cat:'class',sub:'bulb',title:'구근 심기 워크숍',price:35000,open:false,img:'../수정6/자료/web/sh_bulb.jpg'}
],
/* 매주 반복 수업: 요일(0=일 … 6=토), 시간, 정원만 적으면 앞으로 weeks주 일정이 저절로 만들어집니다. start=첫 수업 날짜, skip=쉬는 날짜 목록 */
weekly:[{item:'pressing',title:'압화 워크숍',dow:6,times:[['14:00','15:00'],['16:00','17:00']],cap:8,weeks:8,start:'2027-01-09'}],
/* 그 밖의 일정(예시, 비공개 수업). from=신청 시작, to=신청 마감, cap=정원, booked=확정 인원, wait=대기 정원, waited=대기 인원 (인원은 예시) */
sessions:[
 {id:'s2',item:'indoor',title:'실내식물 마스터 클래스',date:'2027-01-23',s:'10:00',e:'12:00',from:'2026-12-20',to:'2027-01-21',cap:10,booked:4,wait:3,waited:0},
 {id:'s3',item:'bulb',title:'튤립 구근 심기 워크숍',date:'2027-01-30',s:'14:00',e:'15:30',from:'2027-01-11',to:'2027-01-28',cap:10,booked:0,wait:3,waited:0},
 {id:'s4',item:'repot',title:'반려식물 심기 워크숍',date:'2027-02-06',s:'10:00',e:'12:00',from:'2027-01-18',to:'2027-02-04',cap:10,booked:0,wait:3,waited:0}
],
/* 달력을 넘겨 볼 수 있는 마지막 달 */
calTo:'2027-12',
/* 달력에 표시할 공휴일 (구글 캘린더 '대한민국의 휴일' 기준) */
holidays:{"2026-12-25": "성탄절", "2027-01-01": "신정", "2027-02-06": "설날 연휴", "2027-02-07": "설날", "2027-02-08": "설날 연휴", "2027-02-09": "대체공휴일", "2027-03-01": "삼일절", "2027-05-01": "노동절", "2027-05-03": "대체공휴일", "2027-05-05": "어린이날", "2027-05-13": "부처님오신날", "2027-06-06": "현충일", "2027-07-17": "제헌절", "2027-07-19": "대체공휴일", "2027-08-15": "광복절", "2027-08-16": "대체공휴일", "2027-09-14": "추석 연휴", "2027-09-15": "추석", "2027-09-16": "추석 연휴", "2027-10-03": "개천절", "2027-10-04": "대체공휴일", "2027-10-09": "한글날", "2027-10-11": "대체공휴일", "2027-12-25": "성탄절", "2027-12-27": "대체공휴일"},
/* 버튼 상태 견본: 미리보기에서만 보입니다 */
samples:[
 ['모집 예정',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2098-12-01',to:'2099-01-08',cap:10,booked:0,wait:3,waited:0}],
 ['모집 중',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2026-01-01',to:'2099-01-08',cap:10,booked:3,wait:3,waited:0}],
 ['마감 임박 (정원의 80% 이상)',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2026-01-01',to:'2099-01-08',cap:10,booked:8,wait:3,waited:0}],
 ['정원 마감',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2026-01-01',to:'2099-01-08',cap:10,booked:10,wait:3,waited:1}],
 ['대기 신청까지 마감',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2026-01-01',to:'2099-01-08',cap:10,booked:10,wait:3,waited:3}]
]};
