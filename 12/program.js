/* 제12회 율림피아노 연주회 — 이 파일만 고치면 됩니다 */
/* =========================================================
   ✏️ 여기만 고치면 됩니다 (빈 칸 "" 은 화면에 '추후 안내'로 표시)
   ========================================================= */
const INFO = {
  edition:  12,                       // 회차 (제목·주소에 쓰임)
  theme:    "",                       // 디자인: "" 기본(무대 막) · "grand" · "spring" · "score"
  slogan:   "건반 위에 피어난 열두 번째 무대",
  date:     "2027년 2월 19일 (금) 오후 7시",
  dateNote: "",                       // 예: "입장 6시 30분 · 공연 약 90분"
  place:    "클라라 하우스",
  address:  "대전 유성구 도룡동 397-27",
  parking:  "",                       // 예: "건물 앞 주차장 이용 · 만차 시 인근 공영주차장"
  phone:    "",                       // 예: "042-000-0000"
  instagram:"yullim_piano",           // @ 없이
  breakLen: "10분",
  about:    "",                       // 학원 소개 2~3문장
  history:  [                         // [연도, 내용]
    ["", "율림피아노 개원"],
    ["", "제1회 연주회"],
    ["2027", "제12회 연주회 (오늘)"]
  ]
};

/* 연주자 사진 (구글 드라이브 공유 링크를 "" 안에 붙여 넣기)
   - 드라이브에서 사진 → 공유 → 일반 액세스: "링크가 있는 모든 사용자" → 링크 복사
   - 비워두면 이름 첫 글자 동그라미로 표시됩니다 */
const PHOTOS = {
  "임상아": "",
  "고연서": "",
  "고연준": "",
  "손혜윤": "",
  "신태율": "",
  "이승아": "",
  "김시온": "",
  "박서율": "",
  "김주호": "",
  "김주은": "",
  "윤지윤": "",
  "강아린": "",
  "강해린": "",
  "장은서": "",
  "문로아": "",
  "이아림": "",
  "김지윤": "",
  "배은하": "",
  "김서윤": "",
  "안서준": "",
  "강윤성": "",
  "안상훈": "",
  "백도율": "",
  "송준영": "",
  "배하진": "",
  "김채윤": "",
  "최윤서": "",
  "류연휘": "",
};

/* 연주자별 소개 영상 주소 (유튜브 '일부 공개' 링크). 비워두면 '영상 준비 중' */
const VIDEOS = {
  // "임상아": "https://youtu.be/xxxxxxxx",
};

/* 곡 정보: t=곡명, c=작곡가, w=나무위키 문서 제목, k=연결 종류
   k: song(곡 문서) · film(영화 문서) · composer(작곡가 문서) · form(음악 형식 문서) · book(피아노 소곡집 문서) */
const P = (t, c, w, k) => ({t, c, w, k});
const BOOK = (t, c="") => P(t, c, "피아노 소곡집", "book");

/* 무대 목록: 이 배열 순서가 곧 연주 순서입니다. 줄을 위아래로 옮기면 순서가 바뀝니다. */
const PART1 = [
  {who:["임상아"],  pieces:[P("에델바이스","R. 로저스","에델바이스(노래)","song"), BOOK("Fiesta Is Fun")]},
  {who:["고연서"],  pieces:[BOOK("Galactic Intruder","M. Mier")]},
  {who:["고연준"],  pieces:[BOOK("인디언 춤","W. Gillock")]},
  {who:["손혜윤"],  pieces:[BOOK("Puppet Dance","B. Eric"), P("사랑의 인사","E. Elgar","사랑의 인사","song")]},
  {who:["신태율"],  pieces:[P("Firefly Fantasy","D. Vandall","환상곡","form")]},
  {who:["이승아"],  pieces:[BOOK("미스테리 마녀")]},
  {who:["김시온"],  pieces:[P("Alla Capriccio","W. Gillock","기상곡","form"), P("Part of Your World","영화 〈인어공주〉 OST","Part of Your World","song")]},
  {who:["박서율"],  pieces:[BOOK("In Classic Style","W. Gillock")]},
  {who:["김주호"],  pieces:[BOOK("반딧불","R. Faber")]},
  {who:["김주은"],  pieces:[P("Sonatina","H. Lichner","소나티네","form"), BOOK("Swans in the Sunset","M. Bober")]},
  {who:["윤지윤"],  pieces:[P("Sonatine","W. Gillock","소나티네","form"), P("Melody in F, Op.3 No.1","A. Rubinstein","안톤 루빈시테인","composer")]},
  {who:["강아린"],  pieces:[P("Caprice","","기상곡","form"), BOOK("고양이 피아노")]},
  {who:["강해린"],  pieces:[P("The Rainbow Connection","영화 〈머펫 무비〉 OST","머펫 무비","film")]},
  {who:["장은서"],  pieces:[P("Third Sonatina in G","","소나티네","form"), BOOK("꿈꾸던…")]},
  {who:["김시온","박서율"], kind:"duo", pieces:[P("여우야","전래동요","여우야 여우야","song")]},
  {who:["문로아","강아린","강해린"], kind:"duo", pieces:[P("라데츠키 행진곡","J. Strauss I","라데츠키 행진곡","song")]},
  {who:["이아림","김지윤"], kind:"duo", pieces:[P("Butterfly","영화 〈국가대표〉 OST","Butterfly(러브홀릭스)","song")]}
];
const PART2 = [
  {who:["배은하"],  pieces:[BOOK("Holiday in Paris","W. Gillock")]},
  {who:["문로아"],  pieces:[P("Forest Fantasy","","환상곡","form"), P("오페레타 〈박쥐〉 서곡 중","J. Strauss II","박쥐(오페레타)","song")]},
  {who:["김서윤"],  pieces:[P("Sonatina","","소나티네","form")]},
  {who:["이아림"],  pieces:[BOOK("Spiritoso Vivace","W. Gillock")]},
  {who:["안서준"],  pieces:[P("Theme from Concerto in A minor","E. Grieg","피아노 협주곡(그리그)","song")]},
  {who:["강윤성"],  pieces:[P("Etude Tempestoso","","연습곡","form"), P("Jurassic Park Theme","J. Williams","쥬라기 공원(영화)","film")]},
  {who:["안상훈"],  pieces:[P("Toccata and Fugue in D minor","J. S. Bach","토카타와 푸가(BWV 565)","song"), BOOK("Secret Agent")]},
  {who:["백도율"],  pieces:[P("Toccata Ritmico","D. Alexander","TOCCATA","form")]},
  {who:["송준영"],  pieces:[P("Flight of the Bumblebee","N. Rimsky-Korsakov","왕벌의 비행","song"), P("He's a Pirate","영화 〈캐리비안의 해적〉 OST","캐리비안의 해적 시리즈","film")]},
  {who:["배하진"],  pieces:[P("어둠의 토카타","","TOCCATA","form")]},
  {who:["김채윤"],  pieces:[BOOK("문라이트 소네트")]},
  {who:["최윤서"],  pieces:[BOOK("Storm Chasers","K. Olson")]},
  {who:["류연휘"],  pieces:[P("Revolutionary Etude, Op.10 No.12","F. Chopin","프레데리크 쇼팽/에튀드","song")]},
  {who:["안서준","백도율"], kind:"duo", pieces:[P("Mission Impossible Theme","L. Schifrin","미션 임파서블 시리즈","film")]},
  {who:["김채윤","선생님"], kind:"duo", pieces:[P("캐논 변주곡","J. Pachelbel","카논(음악)","song")]},
  {who:["송준영","선생님"], kind:"fin", pieces:[P("죽음의 무도","C. Saint-Saëns","죽음의 무도(교향시)","song")]}
];
