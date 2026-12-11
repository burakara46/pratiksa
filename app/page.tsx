 "use client";

import { useMemo, useState } from "react";
import {
  Search, Calculator, FileText, Wallet, Image as ImageIcon, Type,
  QrCode, Clock3, ArrowRight, Sparkles, Menu, X, Percent,
  Fuel, CalendarDays, ReceiptText, Copy, Check, Zap
} from "lucide-react";

type Tool = { title: string; desc: string; category: string; icon: React.ElementType; color: string; tag?: string };

const tools: Tool[] = [
  { title: "Yüzde hesaplama", desc: "Bir sayının yüzdesini saniyeler içinde bul.", category: "Hesaplama", icon: Percent, color: "purple", tag: "Popüler" },
  { title: "İndirim hesaplama", desc: "İndirimli fiyatı ve kazancını öğren.", category: "Alışveriş", icon: Wallet, color: "pink" },
  { title: "KDV hesaplama", desc: "KDV dahil ve hariç tutarı hesapla.", category: "Finans", icon: ReceiptText, color: "orange" },
  { title: "Kredi hesaplama", desc: "Aylık taksitini ve toplam geri ödemeneni hesapla.", category: "Finans", icon: Calculator, color: "green" },
  { title: "Yakıt masrafı", desc: "Yolculuğunun tahmini yakıt maliyetini hesapla.", category: "Ulaşım", icon: Fuel, color: "green" },
  { title: "Tarih farkı", desc: "İki tarih arasındaki gün sayısını bul.", category: "Tarih", icon: CalendarDays, color: "blue" },
  { title: "Yaş hesaplama", desc: "Doğum tarihinden yaşını ve bir sonraki doğum gününe kalan süreyi öğren.", category: "Tarih", icon: CalendarDays, color: "cyan" },
  { title: "Birim dönüştürücü", desc: "Uzunluk, ağırlık ve sıcaklık birimlerini dönüştür.", category: "Dönüştürücü", icon: Calculator, color: "blue" },
  { title: "Kelime sayacı", desc: "Metnindeki kelime ve karakterleri say.", category: "Metin", icon: Type, color: "yellow" },
  { title: "Metin karşılaştırma", desc: "İki metin arasındaki farklılıkları kolayca bul.", category: "Metin", icon: FileText, color: "blue" },
  { title: "PDF araçları", desc: "PDF işlemleri için pratik araçlar.", category: "Dosya", icon: FileText, color: "red", tag: "Yakında" },
  { title: "QR kod oluşturucu", desc: "Bağlantını QR koda dönüştür.", category: "Görsel", icon: QrCode, color: "cyan", tag: "Yakında" },
  { title: "Şifre oluşturucu", desc: "Güçlü ve güvenli şifreler oluştur.", category: "Güvenlik", icon: Check, color: "cyan" },
  { title: "Pomodoro sayacı", desc: "Odaklanma seanslarını planla.", category: "Zaman", icon: Clock3, color: "indigo", tag: "Yakında" },
];

const categories = ["Tümü", "Hesaplama", "Finans", "Alışveriş", "Ulaşım", "Tarih", "Metin", "Dosya", "Görsel", "Zaman"];

function MiniCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("20");
  const [mode, setMode] = useState<"percent" | "discount" | "vat" | "vatRemove">("percent");
  const a = Number(amount) || 0;
  const r = Number(rate) || 0;
  const result =
  mode === "percent" ? a * r / 100 :
  mode === "discount" ? a * (1 - r / 100) :
  mode === "vat" ? a * (1 + r / 100) :
  a / (1 + r / 100);  const money = (n: number) => new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(n);
  return <div className="calc-card">
    <div className="calc-head"><div><span className="eyebrow">HIZLI HESAPLAMA</span><h3>Hemen hesapla</h3></div><span className="calc-icon"><Calculator size={21}/></span></div>
    <div className="tabs">
      <button className={mode === "percent" ? "tab active" : "tab"} onClick={() => setMode("percent")}>Yüzde</button>
      <button className={mode === "discount" ? "tab active" : "tab"} onClick={() => setMode("discount")}>İndirim</button>
      <button className={mode === "vat" ? "tab active" : "tab"} onClick={() => setMode("vat")}>KDV ekle</button>
      <button className={mode === "vatRemove" ? "tab active" : "tab"} onClick={() => setMode("vatRemove")}>KDV çıkar</button>
    </div>
    <label className="field-label">Tutar (₺)<input value={amount} onChange={e => setAmount(e.target.value)} inputMode="decimal" /></label>
    <label className="field-label">{mode === "vat" ? "KDV oranı (%)" : "Oran (%)"}<input value={rate} onChange={e => setRate(e.target.value)} inputMode="decimal" /></label>
    <div className="result-box"><span>{mode === "percent" ? "Hesaplanan yüzde" : mode === "discount" ? "İndirimli fiyat" : mode === "vat" ? "KDV dahil tutar" : "KDV hariç tutar"}</span><strong>{money(result)} ₺</strong>{mode === "discount" && <small>{money(a * r / 100)} ₺ indirim</small>}</div>
    
  </div>;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tümü");
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(() => tools.filter(t =>
    (category === "Tümü" || t.category === category) &&
    (t.title.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr")) ||
     t.desc.toLocaleLowerCase("tr").includes(query.toLocaleLowerCase("tr")))
  ), [query, category]);
    const [text, setText] = useState("");
    const [compareText1, setCompareText1] = useState("");
    const [compareText2, setCompareText2] = useState("");
    const [passwordLength, setPasswordLength] = useState(16);
const [includeUppercase, setIncludeUppercase] = useState(true);
const [includeLowercase, setIncludeLowercase] = useState(true);
const [includeNumbers, setIncludeNumbers] = useState(true);
const [includeSymbols, setIncludeSymbols] = useState(true);
const [generatedPassword, setGeneratedPassword] = useState("");
const [passwordCopied, setPasswordCopied] = useState(false);
const generatePassword = () => {
  const characterSets = [];

  if (includeLowercase) characterSets.push("abcdefghijklmnopqrstuvwxyz");
  if (includeUppercase) characterSets.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (includeNumbers) characterSets.push("0123456789");
  if (includeSymbols) characterSets.push("!@#$%^&*()-_=+[]{};:,.?");

  if (characterSets.length === 0) {
    setGeneratedPassword("");
    return;
  }

  const allCharacters = characterSets.join("");

  const randomIndex = (max: number) => {
    const limit = Math.floor(256 / max) * max;
    const bytes = new Uint8Array(1);
    let value = 0;

    do {
      window.crypto.getRandomValues(bytes);
      value = bytes[0];
    } while (value >= limit);

    return value % max;
  };

  const passwordCharacters = characterSets.map(
    set => set[randomIndex(set.length)]
  );

  while (passwordCharacters.length < passwordLength) {
    passwordCharacters.push(
      allCharacters[randomIndex(allCharacters.length)]
    );
  }

  for (let i = passwordCharacters.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [passwordCharacters[i], passwordCharacters[j]] =
      [passwordCharacters[j], passwordCharacters[i]];
  }

  setGeneratedPassword(passwordCharacters.join(""));
  setPasswordCopied(false);
};
const comparisonResult = compareText1 === compareText2
  ? "Metinler tamamen aynı."
  : "Metinler birbirinden farklı.";

const words1 = compareText1.trim() ? compareText1.trim().split(/\s+/) : [];
const words2 = compareText2.trim() ? compareText2.trim().split(/\s+/) : [];

const differentWords1 = words1.filter(word => !words2.includes(word));
const differentWords2 = words2.filter(word => !words1.includes(word));
    const [birthDate, setBirthDate] = useState("");
const [loanAmount, setLoanAmount] = useState("100000");
const [loanRate, setLoanRate] = useState("3.50");
const [loanMonths, setLoanMonths] = useState("12");
const principal = Number(loanAmount);
const monthlyRate = Number(loanRate) / 100;
const months = Number(loanMonths);

const monthlyPayment =
  monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1);

const totalPayment = monthlyPayment * months;
const totalInterest = totalPayment - principal;

const validLoan =
  loanAmount.trim() !== "" &&
  loanRate.trim() !== "" &&
  loanMonths.trim() !== "" &&
  Number.isFinite(principal) &&
  Number.isFinite(monthlyRate) &&
  Number.isFinite(months) &&
  principal > 0 &&
  monthlyRate >= 0 &&
  Number.isInteger(months) &&
  months > 0 &&
  Number.isFinite(monthlyPayment);

const loanMoney = (value: number) =>
  new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2,
  }).format(value);
    const [convertType, setConvertType] = useState("length");
    const [convertValue, setConvertValue] = useState("1");
    const [fromUnit, setFromUnit] = useState("km");
    const [toUnit, setToUnit] = useState("m");

const unitOptions = {
  length: [
    { value: "mm", label: "Milimetre", factor: 0.001 },
    { value: "cm", label: "Santimetre", factor: 0.01 },
    { value: "m", label: "Metre", factor: 1 },
    { value: "km", label: "Kilometre", factor: 1000 },
  ],
  weight: [
    { value: "mg", label: "Miligram", factor: 0.000001 },
    { value: "g", label: "Gram", factor: 0.001 },
    { value: "kg", label: "Kilogram", factor: 1 },
    { value: "ton", label: "Ton", factor: 1000 },
  ],
  temperature: [
    { value: "c", label: "Santigrat (°C)" },
    { value: "f", label: "Fahrenhayt (°F)" },
    { value: "k", label: "Kelvin (K)" },
  ],
};

const currentUnits: { value: string; label: string; factor?: number }[] =
  unitOptions[convertType as keyof typeof unitOptions] as
    { value: string; label: string; factor?: number }[];

const convertTemperature = (value: number, from: string, to: string) => {
  let celsius = from === "f" ? (value - 32) * 5 / 9 : from === "k" ? value - 273.15 : value;
  return to === "f" ? celsius * 9 / 5 + 32 : to === "k" ? celsius + 273.15 : celsius;
};

const convertedValue = convertType === "temperature"
  ? convertTemperature(Number(convertValue), fromUnit, toUnit)
  : Number(convertValue) *
    (currentUnits.find(u => u.value === fromUnit)?.factor ?? 1) /
    (currentUnits.find(u => u.value === toUnit)?.factor ?? 1);
    const [copied, setCopied] = useState(false);
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return <main>
    
<header className="topbar">
  <a className="brand" href="#" aria-label="Pratiksa ana sayfa">
    <span className="brand-mark">
      <Zap size={24} fill="currentColor" />
    </span>
    <span className="brand-text">
      <span className="brand-name">
        Pratik<span className="brand-accent">sa</span>
      </span>
      <span className="brand-tagline">İşini kolaylaştır.</span>
    </span>
  </a>

  <nav className={menuOpen ? "nav open" : "nav"}>
    <a href="#araclar" onClick={() => setMenuOpen(false)}>Araçlar</a>
    <a href="#hakkinda" onClick={() => setMenuOpen(false)}>Nasıl çalışır?</a>
    <a href="#rehberler" onClick={() => setMenuOpen(false)}>Rehberler</a>
  </nav>

  <a className="header-cta" href="#araclar">
    Araçları keşfet <ArrowRight size={16} />
  </a>

  <button
    className="mobile-menu"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Menüyü aç/kapat"
  >
    {menuOpen ? <X /> : <Menu />}
  </button>
</header>


    <section className="hero">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="hero-content">
        <div className="pill"><Sparkles size={14}/> Günlük dijital işlerin için pratik çözümler</div>
        <h1>İşini <span>tek tıkla</span><br/>kolaylaştır.</h1>
        <p>Hesapla, dönüştür, düzenle ve zaman kazan. İhtiyacın olan kullanışlı internet araçları tek bir yerde.</p>
        
<div className="search-area">
  <div className="searchbar">
    <Search size={20}/>
    <input
      value={query}
      onChange={e => {
        setQuery(e.target.value);
        setCategory("Tümü");
      }}
      placeholder="Hangi işlemi yapmak istiyorsun?"
    />
    <kbd>⌘ K</kbd>
  </div>

  {query.trim() !== "" && (
    <div className="search-suggestions">
      {filtered.length > 0 ? (
        filtered.slice(0, 6).map(t => {
          const Icon = t.icon;

          const target =
            t.title === "Kelime sayacı" ? "#kelime-sayaci" :
            t.title === "Yaş hesaplama" ? "#yas-hesaplama" :
            t.title === "Birim dönüştürücü" ? "#birim-donusturucu" :
            t.title === "Kredi hesaplama" ? "#kredi-hesaplama" :
            t.title === "Metin karşılaştırma" ? "#metin-karsilastirma" :
            t.title === "Şifre oluşturucu" ? "#sifre-olusturucu" :
            "#hizli-hesapla";

          return (
            <a
              href={target}
              className="search-suggestion"
              key={t.title}
              onClick={() => setQuery("")}
            >
              <span className={`tool-icon ${t.color}`}>
                <Icon size={19}/>
              </span>
              <span className="search-suggestion-info">
                <strong>{t.title}</strong>
                <small>{t.desc}</small>
              </span>
              <ArrowRight size={17}/>
            </a>
          );
        })
      ) : (
        <div className="search-no-results">
          Aradığın araç bulunamadı.
        </div>
      )}
    </div>
  )}
</div>
        <div className="hero-note"><span className="dot"/> Ücretsiz araçlar <span className="dot"/> Üyelik gerektirmez <span className="dot"/> Türkçe</div>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="float-card card-a"><span className="float-emoji">%</span><b>Hızlı hesapla</b><small>Sonuç hazır!</small></div><div className="float-card card-b"><span className="float-emoji">✓</span><b>Kolay ve pratik</b><small>İşlem tamamlandı</small></div><div className="art-center"><Zap size={58} fill="currentColor"/></div><div className="art-spark spark-a">✦</div><div className="art-spark spark-b">✳</div></div>
    </section>

    <section className="trust-strip"><div><b>Pratik</b><span>Gereksiz adım yok</span></div><div><b>Hızlı</b><span>Sonuca hemen ulaş</span></div><div><b>Kolay</b><span>Herkes kullanabilir</span></div><div><b>Türkçe</b><span>Türkiye'ye uygun</span></div></section>

    <section className="section tools-section" id="araclar">
      <div className="section-heading"><div><span className="eyebrow">ARAÇ KÜTÜPHANESİ</span><h2>Ne yapmak istersin?</h2><p>İhtiyacına uygun aracı seç, işlemini hemen tamamla.</p></div><span className="count-badge">{filtered.length} araç</span></div>
      <div className="category-row">{categories.map(c => <button key={c} className={category === c ? "category active" : "category"} onClick={() => setCategory(c)}>{c}</button>)}</div>
      <div className="tool-grid">{filtered.map((t) => {const Icon = t.icon; return <article className="tool-card" key={t.title}><div className={`tool-icon ${t.color}`}><Icon size={23}/></div><div className="tool-card-title">{t.title}{t.tag && <span className={t.tag === "Yakında" ? "soon" : "popular"}>{t.tag}</span>}</div><p>{t.desc}</p><a href={
  t.title === "Kelime sayacı" ? "#kelime-sayaci" :
  t.title === "Yaş hesaplama" ? "#yas-hesaplama" :
  t.title === "Birim dönüştürücü" ? "#birim-donusturucu" :
  t.title === "Kredi hesaplama" ? "#kredi-hesaplama" :
  t.title === "Metin karşılaştırma" ? "#metin-karsilastirma" :
  t.title === "Şifre oluşturucu" ? "#sifre-olusturucu" :
  "#hizli-hesapla"
}>Aracı aç <ArrowRight size={16}/></a></article>})}</div>
      {filtered.length === 0 && <div className="empty">Aradığın araç bulunamadı. Başka bir kelime deneyebilirsin.</div>}
    </section>

    <section className="section split-section" id="hizli-hesapla"><div className="split-copy"><span className="eyebrow">KÜÇÜK BİR KOLAYLIK</span><h2>Hesap makinesini<br/><span>aramana gerek yok.</span></h2><p>En çok ihtiyaç duyulan hesaplamaları doğrudan pratiksa üzerinden yap. Sonucunu anında gör, kolayca kullan.</p><div className="feature-line"><span>✓</span> Anlık sonuç</div><div className="feature-line"><span>✓</span> Basit ve anlaşılır</div><div className="feature-line"><span>✓</span> Mobil uyumlu</div></div><MiniCalculator/></section>

    <section className="section word-section" id="kelime-sayaci"><div><span className="eyebrow">METİN ARAÇLARI</span><h2>Metnini tanı.</h2><p>Kelime ve karakter sayısını anında öğren.</p><textarea value={text} onChange={e => setText(e.target.value)} placeholder="Metnini buraya yaz veya yapıştır..."/><div className="word-stats"><span><b>{words}</b> kelime</span><span><b>{text.length}</b> karakter</span><span><b>{text.replace(/\s/g, "").length}</b> boşluksuz karakter</span>
<span><b>{text.length === 0 ? 0 : text.split(/\r\n|\r|\n/).length}</b> satır</span>
<button onClick={() => {navigator.clipboard?.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1400);}}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? "Kopyalandı" : "Metni kopyala"}</button></div></div></section>

<section className="section" id="yas-hesaplama">
  <div className="section-heading">
    <div>
      <span className="eyebrow">TARİH ARAÇLARI</span>
      <h2>Kaç yaşındasın?</h2>
      <p>Doğum tarihini gir, yaşını hemen öğren.</p>
    </div>
  </div>

  <div className="calc-card">
    <label className="field-label">
      Doğum tarihin
      <input
        type="date"
        value={birthDate}
        max={new Date().toLocaleDateString("en-CA")}
        onChange={e => setBirthDate(e.target.value)}
      />
    </label>

    {birthDate && (() => {
      const birth = new Date(birthDate + "T00:00:00");
      const today = new Date();
      let age = today.getFullYear() - birth.getFullYear();

      if (
        today.getMonth() < birth.getMonth() ||
        (today.getMonth() === birth.getMonth() &&
          today.getDate() < birth.getDate())
      ) {
        age--;
      }

      return (
        <div className="result-box">
          <span>Hesaplanan yaşın</span>
          <strong>{age >= 0 ? age + " yaşındasın" : "Geçerli bir tarih seç"}</strong>
        </div>
      );
    })()}
  </div>
</section>

<section className="section" id="birim-donusturucu">
  <div className="section-heading">
    <div>
      <span className="eyebrow">DÖNÜŞTÜRÜCÜ</span>
      <h2>Birimleri kolayca dönüştür.</h2>
      <p>Uzunluk, ağırlık ve sıcaklık birimlerini anında çevir.</p>
    </div>
  </div>

  <div className="calc-card">
    <div className="unit-type-area">
  <span className="field-label">Dönüşüm türünü seç</span>

  <div className="unit-type-grid">
    <button
      className={convertType === "length" ? "unit-type-button active" : "unit-type-button"}
      onClick={() => {
        setConvertType("length");
        setFromUnit("km");
        setToUnit("m");
      }}
    >
      <span>📏</span>
      <strong>Uzunluk</strong>
      <small>mm, cm, m, km</small>
    </button>

    <button
      className={convertType === "weight" ? "unit-type-button active" : "unit-type-button"}
      onClick={() => {
        setConvertType("weight");
        setFromUnit("kg");
        setToUnit("g");
      }}
    >
      <span>⚖️</span>
      <strong>Ağırlık</strong>
      <small>mg, g, kg, ton</small>
    </button>

    <button
      className={convertType === "temperature" ? "unit-type-button active" : "unit-type-button"}
      onClick={() => {
        setConvertType("temperature");
        setFromUnit("c");
        setToUnit("f");
      }}
    >
      <span>🌡️</span>
      <strong>Sıcaklık</strong>
      <small>°C, °F, K</small>
    </button>
  </div>
</div>

    <label className="field-label">
      Dönüştürülecek değer
      <input
        type="number"
        value={convertValue}
        onChange={e => setConvertValue(e.target.value)}
      />
    </label>

    
<div className="unit-select-grid">
  <label className="unit-select-box">
    <span>BAŞLANGIÇ BİRİMİ</span>
    <select value={fromUnit} onChange={e => setFromUnit(e.target.value)}>
      {currentUnits.map(unit => (
        <option key={unit.value} value={unit.value}>{unit.label}</option>
      ))}
    </select>
  </label>

  <div className="unit-arrow">→</div>

  <label className="unit-select-box">
    <span>HEDEF BİRİM</span>
    <select value={toUnit} onChange={e => setToUnit(e.target.value)}>
      {currentUnits.map(unit => (
        <option key={unit.value} value={unit.value}>{unit.label}</option>
      ))}
    </select>
  </label>
</div>


    <div className="result-box">
      <span>Dönüştürülmüş sonuç</span>
      <strong>
        {convertValue.trim() === "" || !Number.isFinite(convertedValue)
          ? "Geçerli bir değer gir"
          : new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 6 }).format(convertedValue)}
      </strong>
    </div>
  </div>
</section>
<section className="section" id="kredi-hesaplama">
  <div className="section-heading">
    <div>
      <span className="eyebrow">FİNANS ARAÇLARI</span>
      <h2>Kredi hesaplama</h2>
      <p>Kredi tutarını ve faiz oranını gir, geri ödemeni öğren.</p>
    </div>
  </div>

  <div className="calc-card">
    <label className="field-label">
      Kredi tutarı (₺)
      <input type="number" value={loanAmount} onChange={e => setLoanAmount(e.target.value)} />
    </label>

    <label className="field-label">
      Aylık faiz oranı (%)
      <input type="number" step="0.01" value={loanRate} onChange={e => setLoanRate(e.target.value)} />
    </label>

    <label className="field-label">
      Vade (ay)
      <input type="number" min="1" step="1" value={loanMonths} onChange={e => setLoanMonths(e.target.value)} />
    </label>

    {validLoan ? (
      <div className="result-box">
        <span>Aylık taksit</span>
        <strong>{loanMoney(monthlyPayment)}</strong>
        <small>Toplam faiz: {loanMoney(totalInterest)}</small>
        <small>Toplam geri ödeme: {loanMoney(totalPayment)}</small>
      </div>
    ) : (
      <div className="result-box">
        <span>Hesaplama sonucu</span>
        <strong>Geçerli değerler gir</strong>
      </div>
    )}
  </div>
</section>

<section className="section" id="metin-karsilastirma">
  <div className="section-heading">
    <div>
      <span className="eyebrow">METİN ARAÇLARI</span>
      <h2>Metinlerini karşılaştır.</h2>
      <p>İki metin arasındaki farklılıkları kolayca bul.</p>
    </div>
  </div>

  <div className="compare-card">
    <div className="compare-input-grid">
      <div className="compare-panel">
        <div className="compare-panel-heading">
          <span className="compare-dot first"></span>
          <strong>Birinci metin</strong>
        </div>
        <textarea
          value={compareText1}
          onChange={e => setCompareText1(e.target.value)}
          placeholder="İlk metnini buraya yaz veya yapıştır..."
          rows={8}
        />
        <small>{compareText1.length} karakter</small>
      </div>

      <div className="compare-panel">
        <div className="compare-panel-heading">
          <span className="compare-dot second"></span>
          <strong>İkinci metin</strong>
        </div>
        <textarea
          value={compareText2}
          onChange={e => setCompareText2(e.target.value)}
          placeholder="İkinci metnini buraya yaz veya yapıştır..."
          rows={8}
        />
        <small>{compareText2.length} karakter</small>
      </div>
    </div>

    <div className="compare-actions">
      <button
        type="button"
        className="compare-clear"
        onClick={() => {
          setCompareText1("");
          setCompareText2("");
        }}
      >
        Metinleri temizle
      </button>
    </div>

    <div className="compare-result">
      <div className="compare-result-heading">
        <span className="eyebrow">ANALİZ SONUCU</span>
        <strong>
          {compareText1.trim() || compareText2.trim()
            ? comparisonResult
            : "Karşılaştırmak için iki metin gir."}
        </strong>
      </div>

      <div className="compare-differences">
        <div className="difference-panel removed">
          <strong>İlk metinde farklı olanlar</strong>
          <div className="difference-words">
            {differentWords1.length > 0
              ? differentWords1.map((word, index) => (
                  <span className="diff-word" key={index}>{word}</span>
                ))
              : <small>Farklı kelime yok.</small>}
          </div>
        </div>

        <div className="difference-panel added">
          <strong>İkinci metinde farklı olanlar</strong>
          <div className="difference-words">
            {differentWords2.length > 0
              ? differentWords2.map((word, index) => (
                  <span className="diff-word" key={index}>{word}</span>
                ))
              : <small>Farklı kelime yok.</small>}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="section" id="sifre-olusturucu">
  <div className="section-heading">
    <div>
      <span className="eyebrow">GÜVENLİK ARAÇLARI</span>
      <h2>Güçlü bir şifre oluştur.</h2>
      <p>Hesapların için güvenli ve rastgele şifreler üret.</p>
    </div>
  </div>

  <div className="password-card">
    <div className="password-output">
      <div>
        <span className="eyebrow">OLUŞTURULAN ŞİFRE</span>
        <strong>{generatedPassword || "Şifren burada görünecek"}</strong>
      </div>
      <button
        type="button"
        disabled={!generatedPassword}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(generatedPassword);
            setPasswordCopied(true);
          } catch {
            setPasswordCopied(false);
          }
        }}
      >
        {passwordCopied ? "Kopyalandı ✓" : "Kopyala"}
      </button>
    </div>

    <div className="password-settings">
      <div className="password-length-heading">
        <strong>Şifre uzunluğu</strong>
        <span>{passwordLength} karakter</span>
      </div>

      <input
        type="range"
        min="8"
        max="64"
        value={passwordLength}
        onChange={e => {
          setPasswordLength(Number(e.target.value));
          setGeneratedPassword("");
        }}
      />

      <div className="password-options">
        <label>
          <input type="checkbox" checked={includeUppercase}
            onChange={e => {
              setIncludeUppercase(e.target.checked);
              setGeneratedPassword("");
            }} />
          Büyük harf (A-Z)
        </label>

        <label>
          <input type="checkbox" checked={includeLowercase}
            onChange={e => {
              setIncludeLowercase(e.target.checked);
              setGeneratedPassword("");
            }} />
          Küçük harf (a-z)
        </label>

        <label>
          <input type="checkbox" checked={includeNumbers}
            onChange={e => {
              setIncludeNumbers(e.target.checked);
              setGeneratedPassword("");
            }} />
          Rakam (0-9)
        </label>

        <label>
          <input type="checkbox" checked={includeSymbols}
            onChange={e => {
              setIncludeSymbols(e.target.checked);
              setGeneratedPassword("");
            }} />
          Özel karakter (!@#...)
        </label>
      </div>

      <button
        type="button"
        className="password-generate"
        disabled={!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols}
        onClick={generatePassword}
      >
        Şifre oluştur
      </button>

      <p className="password-note">
        <span>🔒</span> Şifren tarayıcında oluşturulur, herhangi bir yere gönderilmez.
      </p>
    </div>
  </div>
</section>





    <section className="section guide-section" id="rehberler"><div className="section-heading"><div><span className="eyebrow">BİLGİ & REHBER</span><h2>Sadece araç değil, yol gösteren bilgiler.</h2><p>Günlük işlerini daha kolay halletmen için kısa ve anlaşılır rehberler.</p></div></div><div className="guide-grid"><article><span className="guide-number">01</span><h3>Yüzde hesabı nasıl yapılır?</h3><p>İndirim, zam ve oran hesaplamanın kolay yolu.</p><span className="guide-label">Hesaplama rehberi · Yakında</span></article><article><span className="guide-number">02</span><h3>PDF dosyası nasıl küçültülür?</h3><p>Dosya boyutunu düşürürken dikkat etmen gerekenler.</p><span className="guide-label">Dosya rehberi · Yakında</span></article><article><span className="guide-number">03</span><h3>Yakıt masrafı nasıl hesaplanır?</h3><p>Yolculuk öncesi yaklaşık maliyeti öğren.</p><span className="guide-label">Ulaşım rehberi · Yakında</span></article></div></section>

    <footer><a className="brand" href="#"><span className="brand-mark"><Zap size={20} fill="currentColor"/></span><span>Pratik<span className="brand-accent">sa</span></span></a><p>Günlük dijital işlerini kolaylaştırmak için.</p><span className="copyright">© 2026 pratiksa. İlk sürüm.</span></footer>
  </main>;
}