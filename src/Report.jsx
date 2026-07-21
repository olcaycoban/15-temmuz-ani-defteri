import { useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const COLORS = {
  crimson: "#9B1B30",
  gold: "#C5A84F",
  darkSlate: "#1E2A38",
  warmGray: "#6B6560",
  ivory: "#FAF8F3",
  lightGold: "#F5EDD6",
  muted: "#8C8279",
  accent: "#D4483B",
  teal: "#2A6B60",
  softRed: "#E8D0CE",
};

const PAL = ["#9B1B30","#C5A84F","#2A6B60","#D4483B","#1E2A38","#8C8279","#6B8E5A","#B07D4B","#5B4A8A","#3A7CA5"];

const data = {
  total: 144,
  named: 58,
  anonymous: 86,
  ages: [6,8,9,9,9,11,11,11,11,12,13,14,14,15,16,16],
  themes: [
    { name: "Vatan Sevgisi", value: 55, pct: 38.2 },
    { name: "Din / İman / Dua", value: 54, pct: 37.5 },
    { name: "Millet Birliği", value: 51, pct: 35.4 },
    { name: "Şehitler", value: 49, pct: 34.0 },
    { name: "Dilek / Temenni", value: 32, pct: 22.2 },
    { name: "Cesaret", value: 29, pct: 20.1 },
    { name: "Hatıra / Hafıza", value: 19, pct: 13.2 },
    { name: "Demokrasi / İrade", value: 15, pct: 10.4 },
    { name: "Cumhurbaşkanı", value: 7, pct: 4.9 },
    { name: "Bayrak", value: 5, pct: 3.5 },
  ],
  words: [
    ["temmuz",52],["allah",40],["vatan",22],["yaşatmasın",20],["rahmet",17],
    ["şehit",16],["türk",15],["rabbim",15],["millet",11],["zafer",10],
    ["birlik",9],["aziz",10],["cennet",5],["bayrak",5],["demokrasi",5],
    ["irade",7],["cesaret",5],["milletimiz",5],["unutmayacağız",5],["şad",5],
    ["feda",8],["selam",8],["milli",7],["mutlu",7],["güzel",7],
    ["teşekkür",6],["hatırlatıyor",6],["vatanımızı",6],["kahramanlık",3],
    ["dayanışma",3],["bağımsızlık",3],["hürriyet",2],["sancak",2],
    ["toprak",4],["mekan",3],["gazi",4],["dua",3],["iman",3],
    ["inşallah",4],["eylesin",9],["korusun",3],["sabır",2],
    ["korumak",4],["savaş",5],["mücadele",4],["göstermesin",3],
    ["umut",2],["kardeşlik",2],["huzur",2],["ecdad",2]
  ],
  avgWords: 18.4,
  totalWords: 2650,
  medianWords: 13,
  maxWords: 140,
  institutions: 10,
  lengthBuckets: [
    { range: "1–5", count: 22 },
    { range: "6–10", count: 30 },
    { range: "11–20", count: 42 },
    { range: "21–40", count: 30 },
    { range: "41–70", count: 12 },
    { range: "71+", count: 8 },
  ],
  ageBuckets: [
    { range: "6–9", count: 5 },
    { range: "10–12", count: 5 },
    { range: "13–16", count: 6 },
  ],
};

function WordCloud({ words }) {
  const maxFreq = words[0][1];
  const minSize = 11, maxSize = 42;
  const cloudColors = ["#9B1B30","#C5A84F","#2A6B60","#D4483B","#1E2A38","#8C8279","#6B8E5A","#B07D4B","#5B4A8A","#3A7CA5"];
  
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", justifyContent: "center",
      alignItems: "center", gap: "6px 12px", padding: "24px 16px",
      lineHeight: 1.5,
    }}>
      {words.map(([word, freq], i) => {
        const size = minSize + ((freq / maxFreq) * (maxSize - minSize));
        const opacity = 0.5 + (freq / maxFreq) * 0.5;
        return (
          <span key={i} style={{
            fontSize: `${size}px`,
            fontWeight: freq > maxFreq * 0.4 ? 700 : freq > maxFreq * 0.2 ? 600 : 400,
            color: cloudColors[i % cloudColors.length],
            opacity,
            fontFamily: "'Georgia', 'Times New Roman', serif",
            cursor: "default",
            transition: "transform 0.2s",
          }}
          title={`${freq} kez`}
          onMouseEnter={e => e.target.style.transform = "scale(1.15)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}

function StatCard({ number, label, sub, accent }) {
  return (
    <div style={{
      background: "white", borderRadius: 12, padding: "24px 20px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      borderTop: `3px solid ${accent || COLORS.crimson}`,
      textAlign: "center", flex: "1 1 140px", minWidth: 140,
    }}>
      <div style={{ fontSize: 36, fontWeight: 700, color: accent || COLORS.crimson, fontFamily: "Georgia, serif" }}>{number}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.darkSlate, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function Section({ title, children, id }) {
  return (
    <section id={id} style={{ marginBottom: 40 }}>
      <h2 style={{
        fontFamily: "Georgia, serif", fontSize: 20, fontWeight: 700,
        color: COLORS.darkSlate, borderBottom: `2px solid ${COLORS.gold}`,
        paddingBottom: 8, marginBottom: 20,
      }}>{title}</h2>
      {children}
    </section>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "white", border: "1px solid #e0ddd8", borderRadius: 8,
      padding: "8px 14px", fontSize: 13, boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <div style={{ fontWeight: 600, color: COLORS.darkSlate }}>{label || payload[0].name}</div>
      <div style={{ color: COLORS.crimson }}>{payload[0].value} kayıt</div>
    </div>
  );
};

export default function Report() {
  const [activeTab, setActiveTab] = useState("overview");
  
  const tabs = [
    { id: "overview", label: "Genel Bakış" },
    { id: "themes", label: "Tema Analizi" },
    { id: "wordcloud", label: "Kelime Bulutu" },
    { id: "demographics", label: "Demografik" },
    { id: "findings", label: "Bulgular" },
  ];

  const identityPie = [
    { name: "İsimli", value: data.named },
    { name: "İsimsiz", value: data.anonymous },
  ];

  const writerType = [
    { name: "Bireysel Vatandaş", value: 124 },
    { name: "Kurum / Grup", value: data.institutions },
    { name: "Resmî (Vali, Komutan, Belediye Bşk.)", value: 3 },
    { name: "Öğrenci Grubu", value: 7 },
  ];

  return (
    <div style={{
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      background: COLORS.ivory, minHeight: "100vh", color: COLORS.darkSlate,
    }}>
      {/* Header */}
      <header style={{
        background: `linear-gradient(135deg, ${COLORS.darkSlate} 0%, #2D3E50 100%)`,
        padding: "36px 24px 28px", textAlign: "center",
      }}>
        <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: COLORS.gold, marginBottom: 8, fontWeight: 600 }}>
          İstatistiksel Analiz Raporu
        </div>
        <h1 style={{
          fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 700,
          color: "white", margin: "0 0 6px",
        }}>
          15 Temmuz Anı Defteri
        </h1>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
          Taş Bina Kültür Sanat Merkezi · Konya · Temmuz 2026
        </div>
      </header>

      {/* Tab Navigation */}
      <nav style={{
        display: "flex", gap: 0, background: "white",
        borderBottom: "1px solid #e0ddd8", overflowX: "auto",
        position: "sticky", top: 0, zIndex: 10,
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            padding: "14px 20px", border: "none", cursor: "pointer",
            fontSize: 13, fontWeight: activeTab === t.id ? 700 : 500,
            color: activeTab === t.id ? COLORS.crimson : COLORS.muted,
            background: "transparent",
            borderBottom: activeTab === t.id ? `2px solid ${COLORS.crimson}` : "2px solid transparent",
            whiteSpace: "nowrap", transition: "all 0.2s",
          }}>{t.label}</button>
        ))}
      </nav>

      <main style={{ maxWidth: 800, margin: "0 auto", padding: "32px 20px" }}>

        {activeTab === "overview" && (
          <>
            <Section title="Özet Göstergeler" id="summary">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 28 }}>
                <StatCard number={data.total} label="Toplam Kayıt" sub="Anı defterine yazılan" accent={COLORS.crimson} />
                <StatCard number={data.named} label="İsimli Kayıt" sub={`%${((data.named/data.total)*100).toFixed(0)}`} accent={COLORS.teal} />
                <StatCard number={data.anonymous} label="İsimsiz Kayıt" sub={`%${((data.anonymous/data.total)*100).toFixed(0)}`} accent={COLORS.gold} />
                <StatCard number={data.totalWords} label="Toplam Kelime" sub={`Ort. ${data.avgWords} kelime/kayıt`} accent={COLORS.darkSlate} />
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
                <StatCard number={data.institutions} label="Kurumsal Ziyaret" sub="Kurum/okul/dernek" accent="#6B8E5A" />
                <StatCard number={3} label="Protokol" sub="Vali, komutan, belediye" accent="#5B4A8A" />
                <StatCard number={16} label="Yaş Belirtilen" sub="6–16 yaş aralığında" accent="#B07D4B" />
                <StatCard number={20} label="Sayfa" sub="Belge uzunluğu" accent={COLORS.muted} />
              </div>
            </Section>

            <Section title="Kimlik Dağılımı" id="identity">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center" }}>
                <div style={{ flex: "1 1 220px", minWidth: 220 }}>
                  <ResponsiveContainer width="100%" height={240}>
                    <PieChart>
                      <Pie data={identityPie} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                        dataKey="value" paddingAngle={3} strokeWidth={2} stroke={COLORS.ivory}>
                        <Cell fill={COLORS.teal} />
                        <Cell fill={COLORS.gold} />
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: "flex", justifyContent: "center", gap: 20, fontSize: 13 }}>
                    <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: COLORS.teal, marginRight: 6 }}/>İsimli (%40)</span>
                    <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: COLORS.gold, marginRight: 6 }}/>İsimsiz (%60)</span>
                  </div>
                </div>
                <div style={{ flex: "1 1 280px", minWidth: 280 }}>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: 15, marginBottom: 12, color: COLORS.darkSlate }}>Katılımcı Profili</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={writerType} layout="vertical" margin={{ left: 10, right: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e0" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 11, fill: COLORS.muted }} />
                      <YAxis type="category" dataKey="name" width={180} tick={{ fontSize: 11, fill: COLORS.darkSlate }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="value" fill={COLORS.crimson} radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Section>

            <Section title="Metin Uzunluk Dağılımı" id="length">
              <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 16 }}>
                Kayıtlar ortalama {data.avgWords} kelime, ortanca değer {data.medianWords} kelime. En uzun kayıt {data.maxWords} kelimeyle Ahmet AKKUŞ'a ait.
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={data.lengthBuckets} margin={{ left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e0" vertical={false} />
                  <XAxis dataKey="range" tick={{ fontSize: 11, fill: COLORS.muted }} label={{ value: "Kelime sayısı", position: "bottom", fontSize: 11, fill: COLORS.muted, offset: -2 }} />
                  <YAxis tick={{ fontSize: 11, fill: COLORS.muted }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill={COLORS.gold} radius={[4, 4, 0, 0]} barSize={36} name="Kayıt sayısı" />
                </BarChart>
              </ResponsiveContainer>
              <p style={{ fontSize: 12, color: COLORS.muted, marginTop: 8, fontStyle: "italic" }}>
                Kayıtların %64'ü 20 kelimeden kısa, çoğu kısa ve duygusal ifadelerden oluşuyor.
              </p>
            </Section>
          </>
        )}

        {activeTab === "themes" && (
          <>
            <Section title="Tema Dağılımı" id="themes-chart">
              <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 20 }}>
                Her kayıt birden fazla temayı barındırabilir. Aşağıdaki grafik, her temanın toplam 144 kayıt içindeki geçiş oranını göstermektedir.
              </p>
              <ResponsiveContainer width="100%" height={380}>
                <BarChart data={data.themes} layout="vertical" margin={{ left: 20, right: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e0" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: COLORS.muted }}
                    label={{ value: "Kayıt sayısı", position: "bottom", fontSize: 11, fill: COLORS.muted, offset: -2 }} />
                  <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 12, fill: COLORS.darkSlate }} />
                  <Tooltip formatter={(val, name, props) => [`${val} kayıt (%${props.payload.pct})`, "Geçiş"]} />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={24}>
                    {data.themes.map((_, i) => <Cell key={i} fill={PAL[i]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Section>

            <Section title="Radar: Tema Profili" id="radar">
              <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 16 }}>
                Defterin genel duygusal ağırlığını gösteren çok boyutlu profil.
              </p>
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={data.themes.slice(0, 8).map(t => ({ ...t, fullMark: 60 }))}>
                  <PolarGrid stroke="#e0ddd8" />
                  <PolarAngleAxis dataKey="name" tick={{ fontSize: 10, fill: COLORS.darkSlate }} />
                  <PolarRadiusAxis angle={90} domain={[0, 60]} tick={{ fontSize: 9, fill: COLORS.muted }} />
                  <Radar dataKey="value" stroke={COLORS.crimson} fill={COLORS.crimson} fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </Section>

            <Section title="Tema Açıklamaları" id="theme-notes">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
                {[
                  { t: "Vatan Sevgisi", d: "Kayıtların %38'i doğrudan \"vatan\", \"toprak\" veya \"vatanım\" ifadeleri içeriyor. Bu, defterin baskın duygusal zemini.", c: COLORS.crimson },
                  { t: "Din / İman / Dua", d: "Neredeyse eş oranla %37.5 kayıt dini referans taşıyor. \"Allah\", \"Rabbim\", \"rahmet\" gibi ifadeler çok yoğun.", c: COLORS.gold },
                  { t: "Millet Birliği", d: "%35 kayıt birlik, beraberlik ve dayanışma mesajı veriyor. 15 Temmuz'un birleştirici etkisi net.", c: COLORS.teal },
                  { t: "Şehitler", d: "Kayıtların üçte biri (%34) doğrudan şehitleri anıyor, onlara dua ediyor veya fedakârlıklarına atıfta bulunuyor.", c: COLORS.accent },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: "white", borderRadius: 10, padding: "16px 18px",
                    borderLeft: `4px solid ${item.c}`, boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                  }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: item.c }}>{item.t}</div>
                    <div style={{ fontSize: 12, lineHeight: 1.6, color: COLORS.warmGray }}>{item.d}</div>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}

        {activeTab === "wordcloud" && (
          <>
            <Section title="Kelime Bulutu" id="wc">
              <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 8 }}>
                Tüm kayıtlardan çıkarılan en sık kullanılan 50 kelime. Boyut, frekansla doğru orantılıdır.
              </p>
              <div style={{
                background: "white", borderRadius: 14, padding: 16,
                boxShadow: "0 1px 6px rgba(0,0,0,0.06)", minHeight: 200,
              }}>
                <WordCloud words={data.words} />
              </div>
              <p style={{ fontSize: 11, color: COLORS.muted, marginTop: 10, textAlign: "center", fontStyle: "italic" }}>
                İpucu: Kelimelerin üzerine gelerek frekans değerini görebilirsiniz.
              </p>
            </Section>

            <Section title="En Sık 15 Kelime" id="top-words">
              <ResponsiveContainer width="100%" height={340}>
                <BarChart data={data.words.slice(0, 15).map(([w, f]) => ({ word: w, freq: f }))} margin={{ bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e0" vertical={false} />
                  <XAxis dataKey="word" tick={{ fontSize: 11, fill: COLORS.darkSlate, angle: -35, textAnchor: "end" }} interval={0} height={60} />
                  <YAxis tick={{ fontSize: 11, fill: COLORS.muted }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="freq" radius={[4, 4, 0, 0]} barSize={30} name="Frekans">
                    {data.words.slice(0, 15).map((_, i) => <Cell key={i} fill={PAL[i % PAL.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <p style={{ fontSize: 12, color: COLORS.muted, marginTop: 6 }}>
                "Temmuz" (52) açık farkla en sık kelime; ardından "Allah" (40) ve "vatan" (22) geliyor.
                Dini ve vatansever ifadeler, defterin dilini belirliyor.
              </p>
            </Section>
          </>
        )}

        {activeTab === "demographics" && (
          <>
            <Section title="Yaş Dağılımı" id="age">
              <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 16 }}>
                144 kayıttan yalnızca 16'sında yaş bilgisi var. Yaş belirtenler ağırlıklı olarak çocuk ve ergen ziyaretçiler.
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={data.ageBuckets} margin={{ bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e8e5e0" vertical={false} />
                  <XAxis dataKey="range" tick={{ fontSize: 12, fill: COLORS.darkSlate }}
                    label={{ value: "Yaş aralığı", position: "bottom", fontSize: 11, fill: COLORS.muted, offset: -2 }} />
                  <YAxis tick={{ fontSize: 11, fill: COLORS.muted }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill={COLORS.teal} radius={[4, 4, 0, 0]} barSize={50} name="Kişi" />
                </BarChart>
              </ResponsiveContainer>
              <div style={{
                background: "white", borderRadius: 10, padding: "14px 18px", marginTop: 16,
                fontSize: 13, color: COLORS.warmGray, lineHeight: 1.7,
                borderLeft: `4px solid ${COLORS.teal}`,
              }}>
                <strong style={{ color: COLORS.darkSlate }}>Dikkat çekici:</strong> Yaş belirten tüm ziyaretçiler 6–16 yaş arasında.
                Bu durum, serginin özellikle gençlik merkezleri ve kurs grupları üzerinden okul çağı çocuklarına ulaştığını gösteriyor.
                Yetişkin ziyaretçilerin ise yaş belirtme ihtiyacı duymadığı anlaşılıyor.
              </div>
            </Section>

            <Section title="Kurumsal Katılım" id="inst">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
                {[
                  "Selçuklu Müftülüğü Gençlik Merkezi",
                  "Selçuklu Aile Gençlik Merkezi",
                  "Diyanet Gençlik Merkezi",
                  "7-14 Yaş Selçuklu Gençlik Merkezi",
                  "Boğaziçi Koleji",
                  "Fatih Kur'an Kursu",
                  "Maliha Ercan Huzurevi",
                  "Türkiye Muharip Gaziler Derneği",
                  "Konya Valiliği",
                  "Konya Büyükşehir Belediyesi",
                ].map((inst, i) => (
                  <div key={i} style={{
                    background: "white", borderRadius: 8, padding: "12px 16px",
                    fontSize: 12, fontWeight: 500, color: COLORS.darkSlate,
                    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                    display: "flex", alignItems: "center", gap: 10,
                  }}>
                    <span style={{
                      width: 8, height: 8, borderRadius: "50%",
                      background: PAL[i % PAL.length], flexShrink: 0,
                    }} />
                    {inst}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 12, color: COLORS.muted, marginTop: 14 }}>
                Toplamda 10 farklı kurum/kuruluş sergiye grup ziyareti gerçekleştirmiş. 
                Gençlik merkezleri ağırlıkta; huzurevi sakinlerinin de katılımı dikkat çekici.
              </p>
            </Section>

            <Section title="Coğrafi Dağılım" id="geo">
              <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 16 }}>
                Kayıtlarda belirtilen şehirler. Sergi Konya'da olduğundan büyük çoğunluk yerel ziyaretçi.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {[
                  { city: "Konya", count: "~130+", note: "Ev sahibi şehir" },
                  { city: "Afyonkarahisar", count: "3", note: "Şehir dışı ziyaret" },
                  { city: "Hatay", count: "1", note: "Şehir dışı ziyaret" },
                  { city: "Akşehir", count: "1", note: "İlçe" },
                ].map((g, i) => (
                  <div key={i} style={{
                    background: "white", borderRadius: 10, padding: "14px 20px",
                    flex: "1 1 160px", minWidth: 140, textAlign: "center",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                  }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.crimson, fontFamily: "Georgia, serif" }}>{g.count}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{g.city}</div>
                    <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 2 }}>{g.note}</div>
                  </div>
                ))}
              </div>
            </Section>
          </>
        )}

        {activeTab === "findings" && (
          <>
            <Section title="Öne Çıkan Bulgular" id="findings">
              {[
                {
                  title: "1. Dini ve Vatansever Dil İç İçe",
                  body: "Kayıtlardaki en belirgin örüntü, dini ifadelerle vatanseverlik dilinin iç içe geçmiş olması. \"Allah vatanımızı korusun\", \"Rabbim bu millete bir daha yaşatmasın\" gibi dualar, neredeyse standart bir kapanış formülü olmuş. Toplam 144 kayıttan 54'ünde dini referans, 55'inde vatan teması var ve bunların çoğu aynı kayıtlarda buluşuyor.",
                  color: COLORS.crimson,
                },
                {
                  title: "2. Çocuk ve Gençlerin Yoğun Katılımı",
                  body: "Yaş belirten 16 katılımcının tamamı 6–16 yaş arasında. Gençlik merkezleri, Kur'an kursları ve kolejler aracılığıyla organize gelen gruplar, ziyaretçi profilinde belirgin bir kanal. Çocuk kayıtlarında \"ben de olsaydım savaşırdım\" gibi özdeşleşme ifadeleri ve kısa, duygusal cümleler hâkim.",
                  color: COLORS.teal,
                },
                {
                  title: "3. İsimsiz Kayıtların Baskınlığı",
                  body: "Katılımcıların %60'ı ismini yazmamayı tercih etmiş. Bu, anı defterinin samimi ve baskısız bir ortam sunduğuna, ancak aynı zamanda iletişim takibi yapılamayacağına işaret ediyor. İsimli kayıtlar arasında protokol üyeleri (Vali, Komutan, Belediye Başkanı) öne çıkıyor.",
                  color: COLORS.gold,
                },
                {
                  title: "4. Kısa ve Duygusal İfade Biçimi",
                  body: "Ortanca metin uzunluğu yalnızca 13 kelime. Kayıtların %64'ü 20 kelimeden kısa. Bu, anı defterinin uzun analitik değerlendirmelerden çok, anlık duygusal tepkileri yansıttığını gösteriyor. Uzun kayıtlar (70+ kelime) genellikle protokol mensuplarına veya kişisel deneyimini ayrıntılı paylaşan yetişkinlere ait.",
                  color: COLORS.accent,
                },
                {
                  title: "5. \"Bir Daha Yaşatmasın\" — Ortak Dilek",
                  body: "\"Yaşatmasın\" kelimesi 20 kez geçiyor ve en sık 4. kelime. \"Allah bir daha yaşatmasın\" veya \"Rabbim bir daha göstermesin\" formülü, kayıtlarda neredeyse evrensel bir temenni. Bu, kolektif bir travma bilincinin ve tekrar korkusunun altını çiziyor.",
                  color: "#5B4A8A",
                },
                {
                  title: "6. Serginin Çok Kuşaklı Etkisi",
                  body: "9 yaşından huzurevi sakinlerine kadar geniş bir yaş yelpazesi sergiye katılım göstermiş. Çocuklar kısa ve sloganvari ifadeler kullanırken, yetişkinler kişisel hikâyelerini paylaşıyor. Protokol üyeleri ise kurumsal ve resmî bir dil kullanıyor. Sergi, farklı kuşakları ortak bir hafızada buluşturmuş.",
                  color: "#3A7CA5",
                },
              ].map((f, i) => (
                <div key={i} style={{
                  background: "white", borderRadius: 10, padding: "18px 22px",
                  borderLeft: `4px solid ${f.color}`, marginBottom: 14,
                  boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
                }}>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: 15, fontWeight: 700, color: f.color, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.75, color: COLORS.warmGray, margin: 0 }}>{f.body}</p>
                </div>
              ))}
            </Section>

            <Section title="Metodoloji Notu" id="method">
              <div style={{
                background: "white", borderRadius: 10, padding: "18px 22px",
                fontSize: 12, lineHeight: 1.8, color: COLORS.warmGray,
                borderLeft: `4px solid ${COLORS.muted}`,
              }}>
                <p style={{ margin: "0 0 8px" }}>
                  Bu analiz, 15 Temmuz Anı Defteri'nin 20 sayfalık orijinal Word belgesinden çıkarılan 144 kayda dayanmaktadır.
                  Yazım ve noktalama düzeltmesi sonrası metin üzerinden otomatik kelime frekansı, tema sınıflandırması ve
                  demografik veri çıkarımı yapılmıştır.
                </p>
                <p style={{ margin: "0 0 8px" }}>
                  <strong>Tema sınıflandırması:</strong> Anahtar kelime eşleştirmesi yöntemiyle yapılmıştır. Bir kayıt birden fazla temaya dâhil olabilir.
                  Duygu analizi yapılmamıştır; tüm kayıtlar doğası gereği duygusal ve olumlu/vatansever tondadır.
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Sınırlamalar:</strong> Yaş ve şehir bilgisi yalnızca gönüllü olarak belirtildiğinden, demografik veriler örneklemin tamamını temsil etmez.
                  Kurumsal ziyaret sayısı, kayıtlarda belirtilen kurum adlarından çıkarılmıştır; fiili grup büyüklükleri bilinmemektedir.
                </p>
              </div>
            </Section>
          </>
        )}

        <footer style={{
          textAlign: "center", padding: "24px 0 16px",
          fontSize: 11, color: COLORS.muted,
          borderTop: `1px solid #e0ddd8`, marginTop: 32,
        }}>
          15 Temmuz Anı Defteri İstatistiksel Analiz Raporu · Temmuz 2026
        </footer>
      </main>
    </div>
  );
}
