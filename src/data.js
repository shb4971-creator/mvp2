export const temples = [
  { id: "haeinsa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Haeinsa%20Temple%2001.jpg", photoCredit: "Wikimedia Commons",, name: "해인사", region: "경남 합천", sect: "대한불교조계종", address: "경남 합천군 가야면 해인사길 122", desc: "팔만대장경이 봉안된 법보종찰", imageTone: "green", giwa: true, lantern: true, active: true },
  { id: "tongdosa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Tongdosa%20Temple%2001.jpg", photoCredit: "Wikimedia Commons",, name: "통도사", region: "경남 양산", sect: "대한불교조계종", address: "경남 양산시 하북면 통도사로 108", desc: "부처님의 진신사리를 모신 사찰", imageTone: "blue", giwa: true, lantern: true, active: true },
  { id: "bulguksa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Geungnakjeon%2C%20Bulguksa%2001.jpg", photoCredit: "Wikimedia Commons",, name: "불국사", region: "경북 경주", sect: "대한불교조계종", address: "경북 경주시 불국로 385", desc: "신라의 대표 사찰, 세계문화유산", imageTone: "gold", giwa: true, lantern: true, active: true },
  { id: "songgwangsa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Korea-Songgwangsa-01.jpg", photoCredit: "Wikimedia Commons",, name: "송광사", region: "전남 순천", sect: "대한불교조계종", address: "전남 순천시 송광면 송광사안길 100", desc: "조계산 자락의 승보사찰", imageTone: "forest", giwa: true, lantern: true, active: true },
  { id: "magoksa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Magoksa.JPG", photoCredit: "Wikimedia Commons",, name: "마곡사", region: "충남 공주", sect: "대한불교조계종", address: "충남 공주시 사곡면 마곡사로 966", desc: "백범 김구 선생이 출가한 사찰", imageTone: "stone", giwa: true, lantern: true, active: true },
  { id: "jikjisa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Jikjitempleentrance.jpg", photoCredit: "Wikimedia Commons",, name: "직지사", region: "경북 김천", sect: "대한불교조계종", address: "경북 김천시 대항면 직지사길 95", desc: "직지심체요절의 고장", imageTone: "red", giwa: true, lantern: false, active: false },
  { id: "beomeosa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Beomeosa-temple-busan-hillside.jpg", photoCredit: "Wikimedia Commons",, name: "범어사", region: "부산 금정구", sect: "대한불교조계종", address: "부산 금정구 범어사로 250", desc: "금정산의 대표 사찰", imageTone: "blue", giwa: false, lantern: true, active: false },
  { id: "sudeoksa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/%EC%88%98%EB%8D%95%EC%82%AC%20%EB%A7%88%EB%8B%B9.jpg", photoCredit: "Wikimedia Commons",, name: "수덕사", region: "충남 예산", sect: "대한불교조계종", address: "충남 예산군 덕산면 수덕사안길 79", desc: "덕숭산의 천년 고찰", imageTone: "gold", giwa: true, lantern: true, active: true },
  { id: "woljeongsa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Woljeongsa%20Administrative%20Temple.jpg", photoCredit: "Wikimedia Commons",, name: "월정사", region: "강원 평창", sect: "대한불교조계종", address: "강원 평창군 진부면 오대산로 374-8", desc: "오대산의 대표 사찰", imageTone: "snow", giwa: true, lantern: true, active: true },
  { id: "hwasomsa", photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Hwaeomsa%28Temple%29.jpg", photoCredit: "Wikimedia Commons",, name: "화엄사", region: "전남 구례", sect: "대한불교조계종", address: "전남 구례군 마산면 화엄사로 539", desc: "지리산 화엄의 도량", imageTone: "forest", giwa: true, lantern: true, active: true }
];

export const initialApplications = [
  { id: 101, templeId: "haeinsa", templeName: "해인사", serviceType: "기와불사", code: "HG-01-08", name: "김보현", message: "가족의 평안과 건강을 발원합니다.", amount: 30000, status: "승인대기", paidAt: "2026-05-07 14:21", color: "#ffa502" },
  { id: 102, templeId: "haeinsa", templeName: "해인사", serviceType: "연등불사", code: "LD-02-11", name: "이서연", message: "좋은 인연과 지혜를 기원합니다.", amount: 50000, status: "승인완료", paidAt: "2026-05-07 14:35", color: "#ff4757" },
  { id: 103, templeId: "bulguksa", templeName: "불국사", serviceType: "기와불사", code: "HG-04-19", name: "박지훈", message: "부모님의 무병장수를 발원합니다.", amount: 100000, status: "숨김", paidAt: "2026-05-07 15:02", color: "#feca57" },
  { id: 104, templeId: "tongdosa", templeName: "통도사", serviceType: "연등불사", code: "LD-05-03", name: "한마음회", message: "모든 생명의 평화를 기원합니다.", amount: 200000, status: "승인대기", paidAt: "2026-05-07 15:17", color: "#1e90ff" },
  { id: 105, templeId: "sudeoksa", templeName: "수덕사", serviceType: "기와불사", code: "HG-08-22", name: "정다은", message: "아이의 앞날에 밝은 길이 열리길 바랍니다.", amount: 50000, status: "승인완료", paidAt: "2026-05-07 16:10", color: "#2ed573" }
];

export const regions = ["전체", "경남", "경북", "전남", "충남", "부산", "강원"];
export const won = (n) => new Intl.NumberFormat("ko-KR").format(n);
