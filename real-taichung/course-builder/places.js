/* 코스 만들기에 나오는 장소 목록. 장소를 더하거나 고칠 때는 이 파일만 바꾸면 됩니다.
   id    공유 링크와 저장된 코스에 쓰이는 이름. 한번 공개하면 바꾸지 마세요.
   cat   spot 명소 · food 식당 · cafe 카페 · shop 숍
   area  city 시내 · west 서쪽 · lake 일월담
   at    [위도, 경도]
   stay  머무는 시간(분)
   best  추천 시간대 [시작, 끝]. 자동 동선이 이 시간에 맞춰 순서를 짭니다.
   img   images/ 안의 사진 이름, 없으면 art(그림 이름)를 씁니다. */
const PLACES=[
 {id:"park",cat:"spot",area:"city",n:"타이중공원 호심정",zh:"台中公園 湖心亭",at:[24.1441,120.6845],stay:50,best:["09:00","18:00"],img:"park",d:"호수 위 쌍둥이 지붕 정자가 타이중의 상징인 1908년 개장 공원."},
 {id:"oldstation",cat:"spot",area:"city",n:"옛 타이중역",zh:"台中舊站",at:[24.1371,120.6861],stay:50,best:["09:00","19:00"],img:"oldstation",d:"1917년 붉은 벽돌 역사와 폐선 철길을 걷는 산책로."},
 {id:"theater",cat:"spot",area:"city",n:"국립 타이중 극장",zh:"臺中國家歌劇院",at:[24.1628,120.6406],stay:60,best:["11:30","20:00"],img:"theater",d:"이토 도요가 설계한 동굴 같은 곡면 건물. 로비와 옥상 정원은 무료예요."},
 {id:"artmuseum",cat:"spot",area:"city",n:"국립대만미술관",zh:"國立台灣美術館",at:[24.1412,120.6633],stay:90,best:["10:00","17:00"],art:"museum",d:"조각 정원을 품은 대형 미술관. 심계신촌과 가까워요.",tip:"월요일 휴관"},
 {id:"science",cat:"spot",area:"city",n:"국립자연과학박물관",zh:"國立自然科學博物館",at:[24.1562,120.6664],stay:120,best:["09:00","17:00"],art:"dino",d:"공룡 화석과 식물원까지 있어 아이와 함께 가기 좋은 박물관.",price:"전시장 NT$120",tip:"월요일 휴관"},
 {id:"manga",cat:"spot",area:"city",n:"국가만화박물관",zh:"國家漫畫博物館",at:[24.1345,120.6739],stay:60,best:["10:00","19:00"],art:"book",d:"일본 통치기 형무소 연무장과 목조 관사에 들어선 만화 박물관.",tip:"화요일 휴관으로 알려져 있어요"},
 {id:"rainbow",cat:"spot",area:"west",n:"무지개 마을",zh:"彩虹眷村",at:[24.1337,120.6098],stay:40,best:["09:00","17:00"],art:"rainbow",d:"퇴역 군인 마을 담벼락을 알록달록한 그림으로 채운 골목.",price:"무료",tip:"월요일 휴무"},
 {id:"luce",cat:"spot",area:"west",n:"동하이대학 루쓰이 교회",zh:"東海大學 路思義教堂",at:[24.1790,120.6006],stay:50,best:["09:00","18:00"],img:"luce",d:"곡선 지붕 두 장이 맞닿은 교회와 넓은 캠퍼스 산책로."},
 {id:"gaomei",cat:"spot",area:"west",n:"가오메이 습지",zh:"高美濕地",at:[24.3121,120.5497],stay:90,best:["16:00","18:30"],img:"gaomei",d:"풍력 발전기 너머로 해가 지는 타이중 최고의 일몰 명소.",tip:"일몰은 겨울 17시, 여름 18시 40분 전후"},
 {id:"xuanguang",cat:"spot",area:"lake",n:"일월담 유람선 · 쉬안광쓰",zh:"日月潭 玄光寺",at:[23.8522,120.9136],stay:60,best:["09:00","16:30"],img:"xuanguang",d:"배를 타고 호수를 건너 전망 좋은 절 앞 선착장에 내려요."},
 {id:"xiangshan",cat:"spot",area:"lake",n:"샹산 방문자 센터",zh:"向山遊客中心",at:[23.8516,120.9022],stay:50,best:["09:00","17:00"],img:"xiangshan",d:"노출 콘크리트 건물 너머로 호수가 펼쳐지는 전망 명소."},
 {id:"wenwu",cat:"spot",area:"lake",n:"일월담 문무묘",zh:"日月潭 文武廟",at:[23.8699,120.9274],stay:50,best:["08:00","18:00"],art:"temple",d:"호수를 내려다보는 언덕 위 사원. 366개 계단에 풍경이 달려 있어요."},

 {id:"market2",cat:"food",area:"city",n:"제2시장",zh:"第二市場",at:[24.1423,120.6791],stay:70,best:["10:30","14:00"],img:"market2",d:"1917년에 문을 연 시장. 루러우판과 차이터우궈를 조금씩 나눠 드세요.",price:"루러우판 NT$50~70"},
 {id:"meatball",cat:"food",area:"city",n:"타이중러우위안",zh:"台中肉員",at:[24.1343,120.6828],stay:40,best:["11:00","19:00"],art:"bowl",d:"80년을 이어 온 고기 완자 노포. 쫀득한 피에 달큰한 소스를 끼얹어요."},
 {id:"qinyuan",cat:"food",area:"city",n:"친위안춘",zh:"沁園春",at:[24.1394,120.6827],stay:70,best:["11:30","20:00"],img:"xiaolongbao",d:"1949년부터 이어 온 강남식 노포. 샤오룽바오가 대표 메뉴예요.",price:"샤오룽바오 NT$230~275",tip:"수요일 휴무로 알려져 있어요"},
 {id:"dingwang",cat:"food",area:"city",n:"딩왕 마라 훠궈",zh:"鼎王麻辣鍋 精誠店",at:[24.1575,120.6573],stay:90,best:["17:30","22:00"],art:"hotpot",d:"타이중에서 시작한 훠궈 체인. 마라탕과 쏸차이탕을 반반으로.",price:"테이블 최소 NT$650"},
 {id:"fengjia",cat:"food",area:"city",n:"펑자 야시장",zh:"逢甲夜市",at:[24.1762,120.6456],stay:120,best:["17:30","23:00"],img:"fengjia",d:"타이중에서 가장 큰 야시장. 지파이와 다창바오샤오창부터 시작하세요.",price:"지파이 NT$100"},
 {id:"yizhong",cat:"food",area:"city",n:"이중제 먹자골목",zh:"一中街",at:[24.1492,120.6853],stay:70,best:["15:00","22:00"],img:"yizhong",d:"학교 앞이라 값싸고 양 많은 길거리 음식이 모인 거리."},
 {id:"wuqi",cat:"food",area:"west",n:"우치 어항",zh:"梧棲漁港",at:[24.2879,120.5150],stay:80,best:["11:00","20:00"],img:"wuqi",d:"고른 해산물을 바로 조리해 주는 항구 수산시장. 가오메이 습지와 묶기 좋아요.",price:"1인 NT$400~650"},
 {id:"teaegg",cat:"food",area:"lake",n:"아포 차예단",zh:"阿婆茶葉蛋",at:[23.8527,120.9132],stay:20,best:["09:00","16:30"],img:"teaegg",d:"쉬안광쓰 선착장 앞 명물. 홍차와 표고버섯으로 졸인 달걀이에요.",price:"1개 NT$13~15"},
 {id:"itathao",cat:"food",area:"lake",n:"이다사오 먹자골목",zh:"伊達邵老街",at:[23.8483,120.9309],stay:80,best:["11:00","17:00"],img:"itathao",d:"사오족 마을 상점가. 일월담 민물생선 총통어가 명물이에요.",price:"총통어 NT$250~500"},

 {id:"miyahara",cat:"cafe",area:"city",n:"미야하라",zh:"宮原眼科",at:[24.1379,120.6835],stay:50,best:["10:00","21:00"],img:"miyahara",d:"옛 안과를 되살린 디저트 가게. 토핑을 골라 얹는 아이스크림이 인기예요.",price:"1스쿱 NT$90"},
 {id:"fourth",cat:"cafe",area:"city",n:"제4신용합작사",zh:"第四信用合作社",at:[24.1390,120.6820],stay:40,best:["10:00","21:00"],art:"icecream",d:"옛 은행 건물에서 즐기는 아이스크림. 미야하라의 자매 매장이에요."},
 {id:"chunshuitang",cat:"cafe",area:"city",n:"춘수당 쓰웨이 본점",zh:"春水堂 四維創始店",at:[24.1377,120.6757],stay:60,best:["10:00","21:00"],img:"chunshuitang",d:"버블티를 처음 만들었다고 알려진 찻집의 1호점.",price:"버블티 NT$110부터"},
 {id:"hausinc",cat:"cafe",area:"city",n:"하우징크 1035",zh:"HAUSINC 1035",at:[24.1398,120.6801],stay:70,best:["10:00","17:00"],art:"coffee",d:"백 년 된 안과 건물을 고친 카페. 직접 볶은 커피와 푸딩, 브런치.",price:"1인 최소 NT$350"},
 {id:"wuwei",cat:"cafe",area:"city",n:"무위초당",zh:"無為草堂",at:[24.1510,120.6496],stay:80,best:["10:30","21:00"],art:"teapot",d:"연못을 둘러싼 목조 누각에서 대만 차를 마시는 정원 찻집."},
 {id:"fengrenbing",cat:"cafe",area:"city",n:"펑런빙",zh:"一中豐仁冰",at:[24.1490,120.6866],stay:30,best:["11:00","21:30"],art:"ice",d:"70년 넘게 사랑받은 학교 앞 빙수. 새콤한 매실 얼음에 팥을 얹어요.",price:"NT$45"},
 {id:"dairy",cat:"cafe",area:"west",n:"동하이 유제품 가게",zh:"東海乳品小棧",at:[24.1794,120.6052],stay:30,best:["10:00","17:30"],art:"milk",d:"대학 목장 우유로 만든 우유와 아이스크림.",tip:"현금만 받아요"},

 {id:"shenji",cat:"shop",area:"city",n:"심계신촌",zh:"審計新村",at:[24.1447,120.6629],stay:80,best:["11:00","18:00"],img:"shenji",d:"옛 공무원 관사에 소품점과 공방이 모인 골목."},
 {id:"greenray",cat:"shop",area:"city",n:"판터시 녹광계획",zh:"范特喜 綠光計畫",at:[24.1476,120.6626],stay:50,best:["12:00","18:00"],art:"house",d:"수도 회사 옛 사택을 고쳐 만든 골목. 수공예품과 편집숍을 구경해요."},
 {id:"parklane",cat:"shop",area:"city",n:"파크레인 (친메이 청핀)",zh:"勤美誠品綠園道",at:[24.1511,120.6638],stay:80,best:["11:00","21:30"],art:"bag",d:"서점과 디자인 브랜드가 모인 쇼핑몰. 초록 벽면이 눈에 띄어요."},
 {id:"suncake",cat:"shop",area:"city",n:"쯔유루 태양병 거리",zh:"自由路 太陽餅",at:[24.1391,120.6809],stay:40,best:["09:30","20:00"],img:"suncake",d:"타이중 대표 과자 태양병 가게가 모인 길.",price:"10개입 NT$300~380"},
 {id:"dawncake",cat:"shop",area:"city",n:"일출 대지점",zh:"日出 大地",at:[24.1386,120.6632],stay:40,best:["10:00","20:00"],art:"pineapple",d:"토종 파인애플 펑리수와 치즈케이크로 이름난 선물 가게.",price:"펑리수 NT$550~600"},
 {id:"lemoncake",cat:"shop",area:"city",n:"이푸탕",zh:"一福堂",at:[24.1606,120.6537],stay:30,best:["09:00","22:00"],art:"lemon",d:"레몬 초콜릿을 입힌 레몬 케이크로 유명한 타이중 노포.",price:"12개입 NT$400~420"},
 {id:"junmei",cat:"shop",area:"city",n:"쥔메이",zh:"俊美食品",at:[24.1459,120.6528],stay:30,best:["10:00","20:00"],art:"cookie",d:"잣을 듬뿍 넣은 바삭한 쑹쯔수를 파는 과자점.",price:"9개입 NT$405"},
 {id:"redtea",cat:"shop",area:"lake",n:"일월담 홍차 가게",zh:"日月潭 紅玉紅茶",at:[23.8484,120.9307],stay:30,best:["10:00","17:00"],art:"tea",d:"이다사오 상점가에서 계피와 박하 향이 나는 홍옥 홍차를 골라 보세요.",price:"1캔 NT$390"}
];
/* 사진: 위키미디어 공용. [작가, 라이선스, 라이선스 경로, 파일 이름, 음식 예시 사진이면 1] */
const PHOTOS={"market2": ["Fcuk1203", "CC BY-SA 3.0", "by-sa/3.0", "台中第二市場.jpg"],
 "park": ["xiquinhosilva", "CC BY 2.0", "by/2.0", "Taichung_Park_Lake_Pavilion_2017-10-29.jpg"],
 "miyahara": ["Ralff Nestor Nacor", "CC BY-SA 4.0", "by-sa/4.0", "Miyahara,_Taichung,_Aug_2024.jpg"],
 "oldstation": ["Ralff Nestor Nacor", "CC BY-SA 4.0", "by-sa/4.0", "Taichung_Old_Station_Railway,_Aug_2024.jpg"],
 "fengjia": ["Chensiyuan", "CC BY-SA 4.0", "by-sa/4.0", "1_fengjia_night_market_2019.jpg"],
 "chunshuitang": ["ayustety", "CC BY-SA 2.0", "by-sa/2.0", "Bubble_tea_of_Chunshuitang.jpg"],
 "theater": ["teste", "CC BY 2.0", "by/2.0", "2017-10-29_National_Taichung_Theater.jpg"],
 "luce": ["xiquinhosilva", "CC BY 2.0", "by/2.0", "Luce_Memorial_Chapel_2017.jpg"],
 "gaomei": ["周慧珍", "CC BY-SA 4.0", "by-sa/4.0", "台中高美濕地夕陽.jpg"],
 "wuqi": ["Brian Yang", "CC BY-SA 4.0", "by-sa/4.0", "梧棲漁港.jpg"],
 "xuanguang": ["Bernard Gagnon", "CC BY-SA 3.0", "by-sa/3.0", "Xuanguang_Temple_01.jpg"],
 "teaegg": ["Fumikas Sagisavas", "CC0", "../publicdomain/zero/1.0", "Tea_eggs.jpg", 1],
 "itathao": ["ironypoisoning", "CC BY-SA 2.0", "by-sa/2.0", "View_of_Ita_Thao_from_a_ferry_on_Sun_Moon_Lake_20150719.jpg"],
 "xiangshan": ["Norton Ip", "CC BY-SA 2.0", "by-sa/2.0", "Xiangshan_Visitor_Center_2012-10-09.jpg"],
 "yizhong": ["Neillin1202", "CC BY-SA 3.0", "by-sa/3.0", "Taiwan_Taichung_City_Yizhong_Street.JPG"],
 "shenji": ["Fcuk1203", "CC BY-SA 4.0", "by-sa/4.0", "審計新村文創聚落.jpg"],
 "xiaolongbao": ["Bodhikun", "CC BY 3.0", "by/3.0", "Xiaolongbao.jpg", 1],
 "suncake": ["Meguromaguro", "CC BY-SA 4.0", "by-sa/4.0", "Suncake.jpg", 1]};
