/* =====================================================================
   SHOP 상품·클래스 자료 (시안용)
   · open:false  → 비공개. 목록과 메뉴에 나오지 않습니다. 상품이 준비되면 true 로 바꾸면 바로 보입니다.
   · 공개 상품이 하나도 없는 메뉴는 저절로 숨겨집니다. SALE 메뉴는 sale(할인가)이 있는 공개 상품이 있을 때만 나옵니다.
   · Wix로 옮기면: 상품 = Wix Stores 상품(노출 여부·할인·재고), 클래스 = Wix Bookings 서비스와 일정에 대응합니다.
   · 가격·사진·설명은 모두 예시입니다. 업체 자료를 받으면 교체합니다.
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
 {id:'araucaria',cat:'plant',sub:'plants',title:'아라우카리아',price:30000,sale:24000,isNew:true,open:true,live:true,mul:true,img:'자료/web/sh_arau.jpg'},
 {id:'tulip',cat:'plant',sub:'plants',title:'튤립 구근',price:15000,sale:12000,isNew:true,open:true,live:true,img:'자료/web/sh_tulip.jpg'},
 {id:'frame',cat:'press',sub:'frame',title:'압화 액자',price:28000,custom:true,isNew:true,open:true,img:'자료/web/sh_frame.jpg'},
 {id:'pouch',cat:'plant',sub:'pouch',title:'루트 파우치',price:15000,isNew:true,open:true,img:'자료/web/sh_pouch.jpg'},
 {id:'sense-book',cat:'book',sub:'sense',title:'『감각의 정원』',price:20000,open:true,fit:true,img:'자료/web/sh_book.webp',by:'이혜숙 지음, 2025',
  intro:'치매 당사자(10명)와 함께한 정원치유 16회기 프로그램 중 하반기 8회기의 현장 기록'},
 {id:'indoor',cat:'class',sub:'indoor',title:'실내식물 마스터 클래스',price:50000,open:true,img:'자료/web/sh_indoor.jpg'},
 {id:'pressing',cat:'class',sub:'pressing',title:'압화 워크숍',price:40000,open:true,img:'자료/web/sh_ws.jpg'},
 {id:'cert',cat:'class',sub:'cert',title:'정원힐링돌봄전문가 민간자격과정',soon:'2027년 4월 개강 예정',open:true,img:'자료/web/sh_cert.jpg'},
 /* ── 비공개: 상품이 준비되면 open:true ── */
 {id:'sea',cat:'press',sub:'sea',title:'부산 바다 해조류 압화 액자',price:45000,custom:true,open:false,img:'자료/web/sh_print.jpg'},
 {id:'print',cat:'press',sub:'print',title:'압화 아트 프린트',price:18000,open:false,img:'자료/web/sh_kit.jpg'},
 {id:'kit',cat:'press',sub:'kit',title:'압화 키트',price:25000,open:false,img:'자료/web/sh_card.jpg'},
 {id:'pot',cat:'plant',sub:'pots',title:'토분',price:12000,open:false,img:'자료/web/sh_pot.jpg'},
 {id:'plantset',cat:'plant',sub:'set',title:'식물과 화분 세트',price:32000,open:false,live:true,img:'자료/web/sh_set.jpg'},
 {id:'diary',cat:'book',sub:'diary',title:'가드닝 다이어리',price:16000,open:false,img:'자료/web/sh_diary.jpg'},
 {id:'card',cat:'book',sub:'card',title:'식물 엽서',price:5000,open:false,img:'자료/web/sh_card.jpg'},
 {id:'design',cat:'class',sub:'design',title:'정원 디자인 클래스',price:60000,open:false,img:'자료/web/sh_ds.jpg'},
 {id:'repot',cat:'class',sub:'repot',title:'반려식물 심기 워크숍',price:35000,open:false,img:'자료/web/sh_repot.jpg'},
 {id:'bulb',cat:'class',sub:'bulb',title:'구근 심기 워크숍',price:35000,open:false,img:'자료/web/sh_bulb.jpg'}
],
/* 일정: 업체 예시 표 그대로. from=신청 시작, to=신청 마감, cap=정원, booked=확정 인원, wait=대기 정원, waited=대기 인원 (인원은 예시) */
sessions:[
 {id:'s1',item:'pressing',title:'계절 압화 워크숍',date:'2027-01-16',s:'14:00',e:'16:00',from:'2026-12-20',to:'2027-01-14',cap:10,booked:3,wait:3,waited:0},
 {id:'s2',item:'indoor',title:'실내식물 마스터 클래스',date:'2027-01-23',s:'10:00',e:'12:00',from:'2026-12-20',to:'2027-01-21',cap:10,booked:4,wait:3,waited:0},
 {id:'s3',item:'bulb',title:'튤립 구근 심기 워크숍',date:'2027-01-30',s:'14:00',e:'15:30',from:'2027-01-11',to:'2027-01-28',cap:10,booked:0,wait:3,waited:0},
 {id:'s4',item:'repot',title:'반려식물 심기 워크숍',date:'2027-02-06',s:'10:00',e:'12:00',from:'2027-01-18',to:'2027-02-04',cap:10,booked:0,wait:3,waited:0}
],
/* 버튼 상태 견본: 미리보기에서만 보입니다 */
samples:[
 ['모집 예정',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2098-12-01',to:'2099-01-08',cap:10,booked:0,wait:3,waited:0}],
 ['모집 중',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2026-01-01',to:'2099-01-08',cap:10,booked:3,wait:3,waited:0}],
 ['마감 임박 (정원의 80% 이상)',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2026-01-01',to:'2099-01-08',cap:10,booked:8,wait:3,waited:0}],
 ['정원 마감',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2026-01-01',to:'2099-01-08',cap:10,booked:10,wait:3,waited:1}],
 ['대기 신청까지 마감',{date:'2099-01-09',s:'10:00',e:'12:00',from:'2026-01-01',to:'2099-01-08',cap:10,booked:10,wait:3,waited:3}]
]};
