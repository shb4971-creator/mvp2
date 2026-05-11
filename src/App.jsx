import { useMemo, useState } from "react";
import { loadTossPayments } from "@tosspayments/payment-sdk";
import { temples, initialApplications, regions, won } from "./data.js";

const CLIENT_KEY = import.meta.env.VITE_TOSS_CLIENT_KEY;
const BASE_URL = import.meta.env.VITE_APP_BASE_URL || window.location.origin;
const LANTERN_COLORS = ["#ff4757", "#ffa502", "#feca57", "#2ed573", "#1e90ff", "#a55eea"];

function makeSlots(prefix, total, cols, serviceType) {
  return Array.from({ length: total }, (_, i) => ({
    code: `${prefix}-${String(Math.floor(i / cols) + 1).padStart(2, "0")}-${String((i % cols) + 1).padStart(2, "0")}`,
    index: i,
    serviceType
  }));
}

function TempleArt({ temple, mini = false }) {
  return (
    <div className={`templeArt tone-${temple.imageTone} ${mini ? "mini" : ""}`}>
      {temple.photoUrl ? (
        <>
          <img className="templePhoto" src={temple.photoUrl} alt={`${temple.name} 사진`} loading="lazy" />
          <div className="photoShade" />
          <div className="photoCredit">{temple.photoCredit || "Photo"}</div>
        </>
      ) : (
        <>
          <div className="sky" />
          <div className="mountain one" />
          <div className="mountain two" />
          <div className="ground" />
          <div className="roof" />
          <div className="deepRoof" />
          <div className="body" />
          <div className="columns">{Array.from({ length: 8 }, (_, i) => <span key={i} />)}</div>
          <div className="sign">{temple.name}</div>
        </>
      )}
      {!mini && <div className="yardPath" />}
      {!mini && <div className="sampleLanterns" />}
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [templeId, setTempleId] = useState("haeinsa");
  const [adminTab, setAdminTab] = useState("temples");
  const [applications, setApplications] = useState(initialApplications);
  const [region, setRegion] = useState("전체");
  const [keyword, setKeyword] = useState("");
  const [serviceMode, setServiceMode] = useState("기와불사");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", message: "", amount: 30000, color: "#ffa502" });
  const [filterStatus, setFilterStatus] = useState("전체");

  const currentTemple = temples.find(t => t.id === templeId) || temples[0];
  const giwaSlots = useMemo(() => makeSlots("HG", 360, 30, "기와불사"), []);
  const lanternSlots = useMemo(() => makeSlots("LD", 90, 18, "연등불사"), []);
  const slots = serviceMode === "기와불사" ? giwaSlots : lanternSlots;

  const filteredTemples = useMemo(() => {
    return temples.filter(t => {
      const regionOk = region === "전체" || t.region.includes(region);
      const keyOk = !keyword.trim() || [t.name, t.region, t.desc, t.address].join(" ").includes(keyword.trim());
      return regionOk && keyOk;
    });
  }, [region, keyword]);

  const approvedForTemple = applications.filter(a => a.templeId === currentTemple.id && a.status === "승인완료");
  const occupiedCodes = new Set(approvedForTemple.filter(a => a.serviceType === serviceMode).map(a => a.code));

  const openTemple = (id) => {
    setTempleId(id);
    setServiceMode("기와불사");
    setSelectedSlot(null);
    setPage("temple");
  };

  const openSlot = (slot) => {
    setSelectedSlot(slot);
    const defaultAmount = serviceMode === "기와불사" ? 30000 : 20000;
    setForm({ name: "", message: "", amount: defaultAmount, color: LANTERN_COLORS[slot.index % LANTERN_COLORS.length] });
    setModal(true);
  };

  const demoSubmit = () => {
    if (!form.name.trim() || !form.message.trim()) {
      alert("이름과 발원문을 입력해 주세요.");
      return;
    }
    const newApp = {
      id: Date.now(),
      templeId: currentTemple.id,
      templeName: currentTemple.name,
      serviceType: serviceMode,
      code: selectedSlot.code,
      name: form.name.trim(),
      message: form.message.trim(),
      amount: Number(form.amount),
      status: "승인대기",
      paidAt: new Date().toLocaleString("ko-KR", { hour12: false }),
      color: form.color
    };
    setApplications(prev => [newApp, ...prev]);
    setModal(false);
    alert("신청이 접수되었습니다. 관리자 승인 후 노출됩니다.");
  };

  const startPayment = async () => {
    if (!form.name.trim() || !form.message.trim()) {
      alert("이름과 발원문을 입력해 주세요.");
      return;
    }
    if (!CLIENT_KEY || CLIENT_KEY.includes("여기에")) {
      alert("토스페이먼츠 테스트 키가 없어 데모 등록으로 진행해 주세요.");
      return;
    }
    const amount = Number(form.amount);
    const orderId = `${currentTemple.id}_${serviceMode}_${selectedSlot.code}_${Date.now()}`;
    sessionStorage.setItem("pendingDonation", JSON.stringify({
      templeId: currentTemple.id, templeName: currentTemple.name, serviceType: serviceMode, code: selectedSlot.code,
      name: form.name.trim(), message: form.message.trim(), amount, color: form.color, orderId
    }));
    const toss = await loadTossPayments(CLIENT_KEY);
    await toss.requestPayment("카드", {
      amount,
      orderId,
      orderName: `${currentTemple.name} ${serviceMode} ${selectedSlot.code}`,
      customerName: form.name.trim(),
      successUrl: `${BASE_URL}/success`,
      failUrl: `${BASE_URL}/fail`
    });
  };

  const updateStatus = (id, status) => setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  const deleteApp = (id) => setApplications(prev => prev.filter(a => a.id !== id));

  if (page === "admin") {
    const visibleApps = applications.filter(a => filterStatus === "전체" || a.status === filterStatus);
    const totalAmount = applications.reduce((s, a) => s + a.amount, 0);
    return (
      <main className="adminShell">
        <aside className="adminSide">
          <div className="brand" onClick={() => setPage("home")}>해인사 관리자</div>
          <button className={adminTab === "dashboard" ? "on" : ""} onClick={() => setAdminTab("dashboard")}>대시보드</button>
          <button className={adminTab === "temples" ? "on" : ""} onClick={() => setAdminTab("temples")}>사찰 관리</button>
          <button className={adminTab === "donations" ? "on" : ""} onClick={() => setAdminTab("donations")}>후원 관리</button>
          <button onClick={() => setPage("home")}>사용자 화면</button>
        </aside>
        <section className="adminContent">
          <h1>{adminTab === "temples" ? "사찰 관리" : adminTab === "donations" ? "후원 관리" : "대시보드"}</h1>

          {adminTab === "dashboard" && (
            <div className="dashboardGrid">
              <div><b>{temples.length}</b><span>등록 사찰</span></div>
              <div><b>{applications.length}</b><span>총 신청</span></div>
              <div><b>{applications.filter(a => a.status === "승인대기").length}</b><span>승인대기</span></div>
              <div><b>{won(totalAmount)}원</b><span>결제합계</span></div>
            </div>
          )}

          {adminTab === "temples" && (
            <div className="tableCard">
              <div className="adminToolbar"><input placeholder="사찰명 검색" /><button>사찰 추가</button></div>
              <table>
                <thead><tr><th>ID</th><th>사찰명</th><th>지역</th><th>기와불사</th><th>연등불사</th><th>상태</th><th>관리</th></tr></thead>
                <tbody>{temples.map((t, i) => (
                  <tr key={t.id}>
                    <td>{i + 1}</td><td>{t.name}</td><td>{t.region}</td><td>{t.giwa ? "사용" : "미사용"}</td><td>{t.lantern ? "사용" : "미사용"}</td>
                    <td><span className={`badge ${t.active ? "승인완료" : "숨김"}`}>{t.active ? "활성" : "비활성"}</span></td>
                    <td><button onClick={() => openTemple(t.id)}>보기</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}

          {adminTab === "donations" && (
            <div className="tableCard">
              <div className="adminToolbar">
                <div className="tabs">{["전체", "승인대기", "승인완료", "숨김"].map(s => <button key={s} className={filterStatus === s ? "on" : ""} onClick={() => setFilterStatus(s)}>{s}</button>)}</div>
              </div>
              <table>
                <thead><tr><th>사찰</th><th>종류</th><th>코드</th><th>이름</th><th>금액</th><th>상태</th><th>관리</th></tr></thead>
                <tbody>{visibleApps.map(a => (
                  <tr key={a.id}>
                    <td>{a.templeName}</td><td>{a.serviceType}</td><td>{a.code}</td><td>{a.name}</td><td>{won(a.amount)}원</td><td><span className={`badge ${a.status}`}>{a.status}</span></td>
                    <td className="rowActions"><button onClick={() => updateStatus(a.id, "승인완료")}>승인</button><button onClick={() => updateStatus(a.id, "숨김")}>숨김</button><button onClick={() => deleteApp(a.id)}>삭제</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    );
  }

  if (page === "temple") {
    return (
      <main className="page">
        <header className="topbar">
          <div className="logo" onClick={() => setPage("home")}>해인사</div>
          <nav><button onClick={() => setPage("home")}>전국 사찰</button><button onClick={() => setPage("admin")}>관리자</button></nav>
        </header>

        <section className="templeHero">
          <TempleArt temple={currentTemple} />
          <div className="templeHeroText">
            <button className="backBtn" onClick={() => setPage("home")}>← 전국 사찰</button>
            <h1>{currentTemple.name}</h1>
            <p>{currentTemple.address}</p>
            <p>{currentTemple.desc}</p>
            {currentTemple.photoCredit && <p className="creditLine">사진 출처: {currentTemple.photoCredit}</p>}
          </div>
        </section>

        <section className="servicePanel">
          <div className="serviceTabs">
            {currentTemple.giwa && <button className={serviceMode === "기와불사" ? "on" : ""} onClick={() => { setServiceMode("기와불사"); setSelectedSlot(null); }}>기와불사</button>}
            {currentTemple.lantern && <button className={serviceMode === "연등불사" ? "on" : ""} onClick={() => { setServiceMode("연등불사"); setSelectedSlot(null); }}>연등불사</button>}
          </div>
          <div className="serviceInfo">
            <h2>{serviceMode}</h2>
            <p>{serviceMode === "기와불사" ? "원하는 지붕 기와 위치를 선택해 이름과 발원문을 남길 수 있습니다." : "대웅전 앞마당 연등 위치를 선택하고 연등 색상과 발원문을 등록할 수 있습니다."}</p>
          </div>

          <div className={`slotScene ${serviceMode === "연등불사" ? "lanternMode" : ""}`}>
            <TempleArt temple={currentTemple} />
            <div className={serviceMode === "기와불사" ? "giwaGrid" : "lanternGrid"}>
              {slots.map(slot => {
                const filled = occupiedCodes.has(slot.code);
                return (
                  <button key={slot.code} className={`${serviceMode === "기와불사" ? "giwaSlot" : "lanternSlot"} ${filled ? "filled" : ""}`} onClick={() => !filled && openSlot(slot)} title={slot.code}>
                    {serviceMode === "기와불사" ? (filled ? "卍" : "") : <span />}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="approvedList">
          <h2>승인된 서원</h2>
          <div className="cards">{approvedForTemple.map(a => <div key={a.id} className="donationCard"><b>{a.serviceType} {a.code}</b><strong>{a.name}</strong><p>{a.message}</p><span>{won(a.amount)}원</span></div>)}</div>
        </section>

        {modal && selectedSlot && (
          <div className="modalBg" onClick={() => setModal(false)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <span className="code">{selectedSlot.code}</span>
              <h2>{currentTemple.name} {serviceMode} 신청</h2>
              <label>이름 / 단체명</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="예: 김지은" />
              <label>기도/소원</label>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="소원성취, 가족건강 등" />
              <label>후원금액</label>
              <select value={form.amount} onChange={e => setForm({ ...form, amount: Number(e.target.value) })}>
                {serviceMode === "기와불사" ? <><option value={30000}>30,000원</option><option value={50000}>50,000원</option><option value={100000}>100,000원</option></> : <><option value={20000}>20,000원</option><option value={30000}>30,000원</option><option value={50000}>50,000원</option></>}
              </select>
              {serviceMode === "연등불사" && <div className="colorRow">{LANTERN_COLORS.map(c => <button key={c} style={{ background: c }} className={form.color === c ? "picked" : ""} onClick={() => setForm({ ...form, color: c })} />)}</div>}
              <div className="modalActions"><button onClick={() => setModal(false)}>취소</button><button onClick={demoSubmit}>데모 신청</button><button className="primary" onClick={startPayment}>결제하기</button></div>
            </div>
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="logo">해인사</div>
        <nav><button onClick={() => setPage("home")}>전국 사찰</button><button onClick={() => setPage("admin")}>관리자</button></nav>
      </header>

      <section className="homeHero">
        <div>
          <span className="eyebrow">전국 사찰 기와·연등불사 플랫폼</span>
          <h1>마음의 기와 한 장,<br/>부처님의 가피가 되길</h1>
          <p>전국 주요 사찰의 기와불사와 연등불사를 온라인으로 신청하고, 관리자 승인 후 디지털 서원으로 노출하는 MVP입니다.</p>
          <button onClick={() => document.querySelector(".templeList")?.scrollIntoView({ behavior: "smooth" })}>전국 사찰 둘러보기</button>
        </div>
      </section>

      <section className="templeList">
        <h2>전국 사찰 리스트</h2>
        <div className="filters">
          <input value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="사찰명, 지역 검색" />
          <select value={region} onChange={e => setRegion(e.target.value)}>{regions.map(r => <option key={r}>{r}</option>)}</select>
        </div>
        <div className="templeGrid">{filteredTemples.map(t => (
          <article className="templeCard" key={t.id}>
            <TempleArt temple={t} mini />
            <div><h3>{t.name}</h3><span>{t.region}</span><p>{t.desc}</p><button onClick={() => openTemple(t.id)}>서비스 페이지</button></div>
          </article>
        ))}</div>
      </section>
    </main>
  );
}
