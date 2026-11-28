import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";

    const SvgBase = ({ className = "h-4 w-4", style, strokeWidth = 2, children }) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
        aria-hidden="true" className={className} style={style}>
        {children}
      </svg>
    );

    const BedDouble = (p) => (
      <SvgBase {...p}><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" /><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" /><path d="M12 4v6" /><path d="M2 18h20" /></SvgBase>
    );
    const Building2 = (p) => (
      <SvgBase {...p}><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /><path d="M10 6h4" /><path d="M10 10h4" /><path d="M10 14h4" /><path d="M10 18h4" /></SvgBase>
    );
    const HeartPulse = (p) => (
      <SvgBase {...p}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" /></SvgBase>
    );
    const Activity = (p) => (
      <SvgBase {...p}><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" /></SvgBase>
    );
    const ShieldAlert = (p) => (
      <SvgBase {...p}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="M12 8v4" /><path d="M12 16h.01" /></SvgBase>
    );
    const MapPin = (p) => (
      <SvgBase {...p}><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></SvgBase>
    );
    const ArrowUpDown = (p) => (
      <SvgBase {...p}><path d="m21 16-4 4-4-4" /><path d="M17 20V4" /><path d="m3 8 4-4 4 4" /><path d="M7 4v16" /></SvgBase>
    );
    const LayoutGrid = (p) => (
      <SvgBase {...p}><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></SvgBase>
    );
    const Table2 = (p) => (
      <SvgBase {...p}><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" /></SvgBase>
    );
    const RefreshCw = (p) => (
      <SvgBase {...p}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></SvgBase>
    );
    const Search = (p) => (
      <SvgBase {...p}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></SvgBase>
    );
    const Radio = (p) => (
      <SvgBase {...p}><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" /><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" /><circle cx="12" cy="12" r="2" /><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" /><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" /></SvgBase>
    );
    const ExternalLink = (p) => (
      <SvgBase {...p}><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></SvgBase>
    );
    const TrendingUp = (p) => (
      <SvgBase {...p}><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></SvgBase>
    );
    const CheckCircle2 = (p) => (
      <SvgBase {...p}><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></SvgBase>
    );
    const ChevronDown = (p) => (
      <SvgBase {...p}><path d="m6 9 6 6 6-6" /></SvgBase>
    );
    const Check = (p) => (
      <SvgBase {...p}><path d="M20 6 9 17l-5-5" /></SvgBase>
    );
    const Cross = (p) => (
      <SvgBase {...p}><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2h-2z" /></SvgBase>
    );

    const WORKER_URL = "https://mohw-hospital-beds.readyfly321go.workers.dev";
    const MOHW_PORTAL_URL = "https://openinfo.mohw.gov.tw/";
    const SPONSOR_AD_URL = "https://uplcm.com/4/12128613";
    /* ★ 每次更新網站請修改這兩行 ★ */
    const SITE_VERSION = "v1.1.0";
    const SITE_UPDATED = "2026-11-26";

    // 統一將「臺」標準化為「台」，避免與衛福部回傳的「臺北市／臺中市／臺南市／臺東縣」比對落空
    const normCounty = (str) => String(str || "").trim().replace(/臺/g, "台");

    const COUNTY_GROUPS = [
      {
        region: "北部地區",
        items: ["基隆市", "台北市", "新北市", "桃園市", "新竹市", "新竹縣", "宜蘭縣"],
      },
      {
        region: "中部地區",
        items: ["苗栗縣", "台中市", "彰化縣", "南投縣", "雲林縣"],
      },
      {
        region: "南部地區",
        items: ["嘉義縣", "嘉義市", "台南市", "高雄市", "屏東縣"],
      },
      {
        region: "東部及離島",
        items: ["花蓮縣", "台東縣", "澎湖縣", "金門縣", "連江縣"],
      },
    ];

    const ALL_22_COUNTIES = COUNTY_GROUPS.flatMap((g) => g.items);

    const INITIAL_CACHE_HOSPITALS = [
      { id: "1140010510_A", code: "1140010510", zoneCode: "A", zoneName: "本院", name: "長庚醫療財團法人嘉義長庚紀念醫院", shortName: "嘉義長庚", county: "嘉義縣", district: "朴子市", level: "區域醫院", emergencyLevel: "重度級", acuteGeneral: 1000, psychGeneral: 25, chronicGeneral: 0, generalTotal: 1025, icu: 104, dialysis: 104, isolation: 38, erObs: 30, rcc: 16, baby: 20, specialTotal: 343, totalBeds: 1368 },
      { id: "1122010012_A", code: "1122010012", zoneCode: "A", zoneName: "本院", name: "戴德森醫療財團法人嘉義基督教醫院", shortName: "嘉義基督教醫院", county: "嘉義市", district: "東區", level: "區域醫院", emergencyLevel: "重度級", acuteGeneral: 601, psychGeneral: 33, chronicGeneral: 100, generalTotal: 734, icu: 79, dialysis: 90, isolation: 15, erObs: 45, rcc: 0, baby: 50, specialTotal: 322, totalBeds: 1056 },
      { id: "1140030012_A", code: "1140030012", zoneCode: "A", zoneName: "本院", name: "佛教慈濟醫療財團法人大林慈濟醫院", shortName: "大林慈濟醫院", county: "嘉義縣", district: "大林鎮", level: "區域醫院", emergencyLevel: "重度級", acuteGeneral: 600, psychGeneral: 90, chronicGeneral: 0, generalTotal: 690, icu: 68, dialysis: 60, isolation: 14, erObs: 15, rcc: 40, baby: 24, specialTotal: 245, totalBeds: 935 },
      { id: "0622020017_A", code: "0622020017", zoneCode: "A", zoneName: "本院", name: "臺中榮民總醫院嘉義分院", shortName: "嘉義榮民分院", county: "嘉義市", district: "西區", level: "區域醫院", emergencyLevel: "中度級", acuteGeneral: 250, psychGeneral: 225, chronicGeneral: 36, generalTotal: 511, icu: 37, dialysis: 38, isolation: 4, erObs: 5, rcc: 60, baby: 0, specialTotal: 156, totalBeds: 667 },
      { id: "1122010021_A", code: "1122010021", zoneCode: "A", zoneName: "本院", name: "天主教中華聖母修女會醫療財團法人天主教聖馬爾定醫院", shortName: "聖馬爾定醫院", county: "嘉義市", district: "東區", level: "區域醫院", emergencyLevel: "中度級", acuteGeneral: 381, psychGeneral: 0, chronicGeneral: 0, generalTotal: 381, icu: 46, dialysis: 55, isolation: 5, erObs: 14, rcc: 0, baby: 21, specialTotal: 158, totalBeds: 539 },
      { id: "0640140012_A", code: "0640140012", zoneCode: "A", zoneName: "灣橋院區", name: "臺中榮民總醫院灣橋分院", shortName: "灣橋榮民分院", county: "嘉義縣", district: "竹崎鄉", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 40, psychGeneral: 330, chronicGeneral: 40, generalTotal: 410, icu: 8, dialysis: 0, isolation: 12, erObs: 2, rcc: 36, baby: 0, specialTotal: 59, totalBeds: 469 },
      { id: "0122020517_A", code: "0122020517", zoneCode: "A", zoneName: "本院", name: "衛生福利部嘉義醫院", shortName: "部立嘉義醫院", county: "嘉義市", district: "西區", level: "地區醫院", emergencyLevel: "中度級", acuteGeneral: 290, psychGeneral: 75, chronicGeneral: 0, generalTotal: 365, icu: 16, dialysis: 16, isolation: 4, erObs: 3, rcc: 25, baby: 0, specialTotal: 70, totalBeds: 435 },
      { id: "1522011115_A", code: "1522011115", zoneCode: "A", zoneName: "本院", name: "陽明醫院", shortName: "陽明醫院", county: "嘉義市", district: "東區", level: "地區醫院", emergencyLevel: "中度級", acuteGeneral: 235, psychGeneral: 0, chronicGeneral: 0, generalTotal: 235, icu: 8, dialysis: 58, isolation: 0, erObs: 4, rcc: 40, baby: 0, specialTotal: 113, totalBeds: 348 },
      { id: "0140010028_A", code: "0140010028", zoneCode: "A", zoneName: "本院", name: "衛生福利部朴子醫院", shortName: "部立朴子醫院", county: "嘉義縣", district: "朴子市", level: "地區醫院", emergencyLevel: "中度級", acuteGeneral: 70, psychGeneral: 119, chronicGeneral: 0, generalTotal: 189, icu: 6, dialysis: 24, isolation: 2, erObs: 4, rcc: 20, baby: 0, specialTotal: 57, totalBeds: 246 },
      { id: "0922020022_A", code: "0922020022", zoneCode: "A", zoneName: "本院", name: "慶昇醫療社團法人慶昇醫院", shortName: "慶昇醫院", county: "嘉義市", district: "西區", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 20, psychGeneral: 0, chronicGeneral: 0, generalTotal: 20, icu: 0, dialysis: 28, isolation: 0, erObs: 1, rcc: 80, baby: 0, specialTotal: 110, totalBeds: 130 },
      { id: "0922020031_A", code: "0922020031", zoneCode: "A", zoneName: "本院", name: "祥太醫療社團法人祥太醫院", shortName: "祥太醫院", county: "嘉義市", district: "西區", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 0, psychGeneral: 0, chronicGeneral: 84, generalTotal: 84, icu: 0, dialysis: 22, isolation: 0, erObs: 0, rcc: 0, baby: 0, specialTotal: 22, totalBeds: 106 },
      { id: "1522021237_A", code: "1522021237", zoneCode: "A", zoneName: "本院", name: "世華醫院", shortName: "世華醫院", county: "嘉義市", district: "西區", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 0, psychGeneral: 0, chronicGeneral: 43, generalTotal: 43, icu: 0, dialysis: 0, isolation: 0, erObs: 0, rcc: 21, baby: 0, specialTotal: 21, totalBeds: 64 },
      { id: "1140040018_A", code: "1140040018", zoneCode: "A", zoneName: "本院", name: "戴德森醫療財團法人雙福基督教醫院", shortName: "雙福基督教醫院", county: "嘉義縣", district: "民雄鄉", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 45, psychGeneral: 0, chronicGeneral: 0, generalTotal: 45, icu: 0, dialysis: 14, isolation: 1, erObs: 0, rcc: 0, baby: 0, specialTotal: 17, totalBeds: 62 },
      { id: "0922020059_A", code: "0922020059", zoneCode: "A", zoneName: "本院", name: "亞人醫療社團法人盧亞人醫院", shortName: "盧亞人醫院", county: "嘉義市", district: "西區", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 33, psychGeneral: 0, chronicGeneral: 0, generalTotal: 33, icu: 5, dialysis: 0, isolation: 0, erObs: 1, rcc: 15, baby: 0, specialTotal: 21, totalBeds: 54 },
      { id: "0922020013_A", code: "0922020013", zoneCode: "A", zoneName: "本院", name: "仁德醫療社團法人陳仁德醫院", shortName: "陳仁德醫院", county: "嘉義市", district: "西區", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 20, psychGeneral: 0, chronicGeneral: 0, generalTotal: 20, icu: 0, dialysis: 10, isolation: 0, erObs: 0, rcc: 20, baby: 0, specialTotal: 30, totalBeds: 50 },
      { id: "0922020040_A", code: "0922020040", zoneCode: "A", zoneName: "本院", name: "安心醫療社團法人安心醫院", shortName: "安心醫院", county: "嘉義市", district: "西區", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 20, psychGeneral: 0, chronicGeneral: 0, generalTotal: 20, icu: 0, dialysis: 0, isolation: 0, erObs: 4, rcc: 24, baby: 0, specialTotal: 28, totalBeds: 48 },
      { id: "0922020022_B", code: "0922020022", zoneCode: "B", zoneName: "慶昇二院區", name: "慶昇醫療社團法人慶昇醫院（慶昇二院區）", shortName: "慶昇醫院（慶昇二院區）", county: "嘉義市", district: "西區", level: "地區醫院", emergencyLevel: "一般級", acuteGeneral: 0, psychGeneral: 0, chronicGeneral: 0, generalTotal: 0, icu: 0, dialysis: 0, isolation: 0, erObs: 0, rcc: 0, baby: 0, specialTotal: 0, totalBeds: 0 },
      { id: "1122010021_B", code: "1122010021", zoneCode: "B", zoneName: "民權院區", name: "天主教中華聖母修女會醫療財團法人天主教聖馬爾定醫院（民權院區）", shortName: "聖馬爾定醫院（民權院區）", county: "嘉義市", district: "東區", level: "區域醫院", emergencyLevel: "中度級", acuteGeneral: 0, psychGeneral: 0, chronicGeneral: 0, generalTotal: 0, icu: 0, dialysis: 0, isolation: 0, erObs: 0, rcc: 0, baby: 0, specialTotal: 0, totalBeds: 0 },
    ];

    const KNOWN_META = {
      "1140010510_A": { shortName: "嘉義長庚", district: "朴子市", emergencyLevel: "重度級" },
      "1122010012_A": { shortName: "嘉義基督教醫院", district: "東區", emergencyLevel: "重度級" },
      "1140030012_A": { shortName: "大林慈濟醫院", district: "大林鎮", emergencyLevel: "重度級" },
      "0622020017_A": { shortName: "嘉義榮民分院", district: "西區", emergencyLevel: "中度級" },
      "1122010021_A": { shortName: "聖馬爾定醫院", district: "東區", emergencyLevel: "中度級" },
      "0640140012_A": { shortName: "灣橋榮民分院", district: "竹崎鄉", emergencyLevel: "一般級" },
      "0122020517_A": { shortName: "部立嘉義醫院", district: "西區", emergencyLevel: "中度級" },
      "1522011115_A": { shortName: "陽明醫院", district: "東區", emergencyLevel: "中度級" },
      "0140010028_A": { shortName: "部立朴子醫院", district: "朴子市", emergencyLevel: "中度級" },
      "0922020022_A": { shortName: "慶昇醫院", district: "西區", emergencyLevel: "一般級" },
      "0922020031_A": { shortName: "祥太醫院", district: "西區", emergencyLevel: "一般級" },
      "1522021237_A": { shortName: "世華醫院", district: "西區", emergencyLevel: "一般級" },
      "1140040018_A": { shortName: "雙福基督教醫院", district: "民雄鄉", emergencyLevel: "一般級" },
      "0922020059_A": { shortName: "盧亞人醫院", district: "西區", emergencyLevel: "一般級" },
      "0922020013_A": { shortName: "陳仁德醫院", district: "西區", emergencyLevel: "一般級" },
      "0922020040_A": { shortName: "安心醫院", district: "西區", emergencyLevel: "一般級" },
      "0922020022_B": { shortName: "慶昇醫院（慶昇二院區）", district: "西區", emergencyLevel: "一般級" },
      "1122010021_B": { shortName: "聖馬爾定醫院（民權院區）", district: "東區", emergencyLevel: "中度級" },
    };

    function getScaleTier(h) {
      if (h.totalBeds >= 800) {
        return { key: "large", label: "大型重度醫院 (≥800床)", badge: "bg-teal-700 text-white", border: "border-t-4 border-teal-600", hex: "#0d9488", tint: "from-teal-50/70 via-white to-white" };
      }
      if (h.totalBeds >= 300) {
        return { key: "medium", label: "中型區域/地區 (300–799床)", badge: "bg-sky-600 text-white", border: "border-t-4 border-sky-500", hex: "#0284c7", tint: "from-sky-50/60 via-white to-white" };
      }
      return { key: "community", label: "地區社區醫院 (<300床)", badge: "bg-slate-600 text-white", border: "border-t-4 border-slate-400", hex: "#64748b", tint: "from-slate-50/70 via-white to-white" };
    }

    const METRIC_ITEMS = [
      { key: "acuteGeneral", label: "急性一般病床", color: "#0d9488", max: 1000 },
      { key: "icu", label: "重症加護 (ICU)", color: "#e11d48", max: 110 },
      { key: "dialysis", label: "血液/腹膜透析床", color: "#f59e0b", max: 110 },
      { key: "otherBeds", label: "精神/慢性/隔離/呼吸等", color: "#6366f1", max: 450 },
    ];

    function enrichHospital(h) {
      const meta = KNOWN_META[h.id] || {};
      const county = normCounty(h.county);
      const otherBeds = Math.max(0, h.totalBeds - h.acuteGeneral - h.icu - h.dialysis);
      const shortName = meta.shortName || h.shortName || h.name
        .replace(/^(?:長庚|戴德森|佛教慈濟|國泰|新光|振興|奇美|義大|童綜合|秀傳|彰基|光田|亞東|恩主公|耕莘|馬偕|中國醫藥大學|高雄醫學大學|臺北醫學大學|中山醫學大學|輔仁大學|天主教[^醫]+|[^醫]+醫療(?:財團|社團)法人)[^醫]*(?=醫院|紀念醫院|附設醫院)/, (m) => {
          return m.replace(/(?:醫療財團法人|醫療社團法人|財團法人|社團法人|天主教中華聖母修女會|戴德森|佛教|亞人|仁德|慶昇|祥太|安心)/g, "");
        })
        .replace(/^衛生福利部/, "部立")
        .replace(/^臺中榮民總醫院|^臺北榮民總醫院|^高雄榮民總醫院/, (m) => m.replace("榮民總醫院", "榮總"))
        .replace(/^國立臺灣大學醫學院附設醫院/, "臺大醫院")
        .replace(/紀念醫院$/g, "");
      return {
        ...h,
        county,
        district: h.district || meta.district || "",
        emergencyLevel: h.emergencyLevel || meta.emergencyLevel || "",
        otherBeds,
        shortName,
      };
    }

    // 讀取由 fetch_hospitals.py 產生的離線資料（hospitals-data.js）
    const STATIC_DATA = (typeof window !== "undefined" && window.HOSPITAL_DATA && Array.isArray(window.HOSPITAL_DATA.hospitals))
      ? window.HOSPITAL_DATA : null;

    const buildStaticCache = () => {
      const cache = {};
      for (const name of (STATIC_DATA.counties || ALL_22_COUNTIES)) cache[normCounty(name)] = [];
      for (const h of STATIC_DATA.hospitals.map(enrichHospital)) {
        const k = normCounty(h.county);
        if (cache[k]) cache[k].push(h);
      }
      return cache;
    };

    function ShareRing({ percent, color, size = 64 }) {
      const stroke = 6;
      const r = (size - stroke) / 2;
      const c = 2 * Math.PI * r;
      const clamped = Math.min(100, Math.max(0, percent));
      return (
        <div
          role="img"
          aria-label={`佔目前勾選縣市總床數比例 ${percent.toFixed(1)}%`}
          className="relative shrink-0"
          style={{ width: size, height: size }}
          title="佔目前勾選縣市總床數比例"
        >
          <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2e8f0" strokeWidth={stroke} />
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - clamped / 100)} className="gauge-arc" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-none" aria-hidden="true">
            <span className="text-sm font-extrabold tabular-nums text-slate-900">{percent.toFixed(1)}%</span>
            <span className="mt-0.5 text-[9px] font-semibold text-slate-600">佔比</span>
          </div>
        </div>
      );
    }

    function HospitalBedCard({ h, regionTotalBeds, index }) {
      const tier = getScaleTier(h);
      const share = regionTotalBeds > 0 ? (h.totalBeds / regionTotalBeds) * 100 : 0;
      const specialRatio = h.totalBeds > 0 ? Math.round((h.specialTotal / h.totalBeds) * 100) : 0;

      return (
        <article style={{ animationDelay: `${Math.min(index, 20) * 20}ms` }} className={`hospital-card fade-up relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${tier.tint} ${tier.border}`}>
          <Cross className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rotate-12 text-slate-900 opacity-[0.03]" strokeWidth={3} />
          <header className="mb-3 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wide ${tier.badge}`}>
                  {h.county} · {h.district || h.zoneName || "院區"}
                </span>
                {h.level && <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">{h.level}</span>}
                {h.emergencyLevel && (
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${h.emergencyLevel === "重度級" ? "bg-rose-100 text-rose-800" : "bg-slate-100 text-slate-700"}`}>
                    急救{h.emergencyLevel}
                  </span>
                )}
              </div>
              <h3 className="mt-1.5 line-clamp-1 text-lg font-extrabold leading-tight text-slate-900" title={h.name}>{h.shortName}</h3>
              <p className="mt-0.5 truncate text-[11px] text-slate-600" title={h.name}>{h.name}</p>
            </div>
            <ShareRing percent={share} color={tier.hex} />
          </header>

          <div className="mb-3 flex items-baseline justify-between rounded-xl bg-slate-900 px-3.5 py-2.5 text-white">
            <div>
              <div className="text-[10px] font-semibold tracking-wider text-slate-300">衛福部登記總病床</div>
              <div className="mt-0.5 text-[11px] text-teal-300">
                {h.totalBeds > 0 ? `一般 ${h.generalTotal} · 特殊 ${h.specialTotal} (${specialRatio}%)` : "門診／分院區（未設住院床）"}
              </div>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-3xl font-black tabular-nums text-white">{h.totalBeds.toLocaleString()}</span>
              <span className="text-xs text-slate-300">床</span>
            </div>
          </div>

          <div className="space-y-2.5">
            {METRIC_ITEMS.map((m) => {
              const val = h[m.key] || 0;
              const pct = Math.min(100, (val / m.max) * 100);
              return (
                <div key={m.key}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 font-medium text-slate-700">
                      <span className="h-2 w-2 rounded-full" style={{ background: m.color }} aria-hidden="true" />
                      {m.label}
                    </span>
                    <span className="font-mono text-sm font-extrabold tabular-nums text-slate-800">
                      {val.toLocaleString()} <span className="text-[10px] font-normal text-slate-600">床</span>
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                    <div className="bar-fill h-full rounded-full" style={{ width: `${pct}%`, background: m.color }} />
                  </div>
                </div>
              );
            })}
          </div>

          <footer className="mt-3.5 flex items-center justify-between border-t border-dashed border-slate-200 pt-2.5 text-[11px] text-slate-600">
            <span>精神：{h.psychGeneral} 床</span>
            <span>隔離：{h.isolation} 床</span>
            <span>急診觀察：{h.erObs} 床</span>
            <span>呼吸：{h.rcc} 床</span>
          </footer>
        </article>
      );
    }

    function HospitalBedTable({ list, regionTotalBeds }) {
      return (
        <div className="fade-up overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[980px] text-sm">
            <caption className="sr-only">已選縣市醫院病床規模比較表</caption>
            <thead>
              <tr className="bg-slate-900 text-[11px] uppercase tracking-wider text-slate-200">
                <th scope="col" className="px-4 py-3 text-left font-semibold">縣市 / 行政區</th>
                <th scope="col" className="px-3 py-3 text-left font-semibold">醫院名稱</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold text-teal-300">總病床數</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold">佔比</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold">急性一般</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold">精神病床</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold">加護(ICU)</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold">洗腎床</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold">隔離床</th>
                <th scope="col" className="px-3 py-3 text-right font-semibold">急診觀察</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">呼吸照護</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {list.map((h) => {
                const share = regionTotalBeds > 0 ? ((h.totalBeds / regionTotalBeds) * 100).toFixed(1) : "0.0";
                return (
                  <tr key={h.id} className="transition hover:bg-slate-50">
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">{h.county} {h.district || h.zoneName}</span>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="font-bold text-slate-900">{h.shortName}</div>
                      <div className="text-[11px] text-slate-600">{h.name}</div>
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono text-base font-black tabular-nums text-teal-700">{h.totalBeds.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right font-mono text-xs font-semibold text-slate-600">{share}%</td>
                    <td className="px-3 py-2.5 text-right font-mono font-bold tabular-nums text-slate-800">{h.acuteGeneral.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums text-indigo-600">{h.psychGeneral.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right font-mono font-bold tabular-nums text-rose-600">{h.icu.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right font-mono font-semibold tabular-nums text-amber-600">{h.dialysis.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-600">{h.isolation}</td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums text-slate-600">{h.erObs}</td>
                    <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-600">{h.rcc}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
    }

    function KpiCard({ label, value, unit, Icon, barColor, iconColor, sub }) {
      return (
        <div className="fade-up relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className={`absolute inset-y-0 left-0 w-1 ${barColor}`} />
          <Icon className={`pointer-events-none absolute -bottom-3 -right-2 h-20 w-20 opacity-[0.06] ${iconColor}`} />
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${barColor} text-white`}><Icon className="h-4 w-4" /></span>
            {label}
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="font-mono text-3xl font-black tabular-nums tracking-tight text-slate-900">{value}</span>
            <span className="text-sm text-slate-400">{unit}</span>
          </div>
          <div className="mt-1 truncate text-[11px] text-slate-500">{sub}</div>
        </div>
      );
    }

    function BedStructureChart({ data }) {
      const [hoverIdx, setHoverIdx] = useState(null);
      const topList = useMemo(() => data.filter((d) => d.totalBeds > 0).slice(0, 14), [data]);
      const maxVal = useMemo(() => {
        if (!topList.length) return 1000;
        return Math.ceil(Math.max(...topList.map((d) => d.totalBeds), 100) / 200) * 200;
      }, [topList]);
      const ticks = useMemo(() => [maxVal, maxVal * 0.75, maxVal * 0.5, maxVal * 0.25, 0], [maxVal]);

      return (
        <div className="flex h-[360px] w-full flex-col select-none">
          <div className="relative flex flex-1 pt-4 pb-2">
            <div className="flex w-14 shrink-0 flex-col justify-between pr-2 text-right text-xs text-slate-500">
              {ticks.map((t) => <span key={t} className="leading-none tabular-nums">{Math.round(t)}床</span>)}
            </div>
            <div className="relative flex flex-1 items-end border-b border-slate-300">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                {ticks.map((t, idx) => <div key={t} className={`w-full ${idx === ticks.length - 1 ? "" : "border-t border-dashed border-slate-200"}`} />)}
              </div>
              <div className="relative z-10 flex h-full w-full items-end justify-around px-1">
                {topList.map((h, i) => {
                  const isHovered = hoverIdx === i;
                  return (
                    <div key={h.id} onMouseEnter={() => setHoverIdx(i)} onMouseLeave={() => setHoverIdx(null)} className={`relative flex h-full flex-1 flex-col items-center justify-end px-1 rounded-t-lg transition-colors ${isHovered ? "bg-teal-500/[0.08]" : ""}`}>
                      {isHovered && (
                        <div className={`pointer-events-none absolute bottom-full mb-2 z-30 min-w-[185px] rounded-xl border border-slate-200 bg-white/95 p-3 text-xs shadow-xl backdrop-blur ${i > topList.length - 3 ? "right-0" : i < 2 ? "left-0" : "left-1/2 -translate-x-1/2"}`}>
                          <div className="mb-1.5 border-b border-slate-100 pb-1 font-bold text-slate-900">{h.shortName}</div>
                          {METRIC_ITEMS.map((m) => (
                            <div key={m.key} className="flex items-center justify-between gap-4 py-0.5">
                              <span className="flex items-center gap-1.5 text-slate-600"><span className="h-2 w-2 rounded-sm" style={{ background: m.color }} />{m.label}</span>
                              <span className="font-mono font-bold tabular-nums text-slate-900">{h[m.key]} 床</span>
                            </div>
                          ))}
                          <div className="mt-1.5 flex justify-between border-t border-slate-100 pt-1 font-bold text-teal-700">
                            <span>總登記病床</span>
                            <span className="font-mono tabular-nums">{h.totalBeds.toLocaleString()} 床</span>
                          </div>
                        </div>
                      )}
                      <div className="flex h-full w-full max-w-[38px] flex-col-reverse justify-start overflow-hidden rounded-t-md">
                        {METRIC_ITEMS.map((m) => (
                          <div key={m.key} className="bar-fill w-full" style={{ height: `${Math.max(0, ((h[m.key] || 0) / maxVal) * 100)}%`, background: m.color }} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex pl-14 pt-2">
            {topList.map((h) => <div key={h.id} className="flex-1 truncate px-0.5 text-center text-[10px] font-semibold text-slate-600" title={h.shortName}>{h.shortName}</div>)}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-600">
            {METRIC_ITEMS.map((m) => <span key={m.key} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: m.color }} />{m.label}</span>)}
          </div>
        </div>
      );
    }

    /* ═══════════ 病床類別快速查詢 ═══════════ */
    const LEVEL_KEYS = ["醫學中心", "區域醫院", "地區醫院", "其他"];
    const LEVEL_COLOR = { "醫學中心": "#0f766e", "區域醫院": "#0284c7", "地區醫院": "#64748b", "其他": "#a78bfa" };
    const EMERGENCY_KEYS = ["重度級", "中度級", "一般級"];

    const getLevelKey = (h) => {
      const l = h.level || "";
      if (l.includes("醫學中心")) return "醫學中心";
      if (l.includes("區域")) return "區域醫院";
      if (l.includes("地區")) return "地區醫院";
      return "其他";
    };

    // 負壓隔離病房：衛福部原始資料若有拆分欄位，下列任一欄位名稱存在即自動啟用
    const NEG_FIELDS = ["negPressure", "negativePressure", "negPressureIsolation", "negativeIsolation"];
    const readNeg = (h) => {
      for (const k of NEG_FIELDS) {
        if (h[k] !== undefined && h[k] !== null && h[k] !== "" && !Number.isNaN(Number(h[k]))) return Number(h[k]);
      }
      return null;
    };
    const getBedVal = (h, key) => (key === "negPressure" ? (readNeg(h) || 0) : (Number(h[key]) || 0));

    const BED_TYPES = [
      { key: "totalBeds",      label: "總登記病床",       color: "#0f766e", hint: "全部登記病床（含一般、特殊與其他病床）" },
      { key: "acuteGeneral",   label: "急性一般病床",     color: "#0d9488", hint: "一般急性病房病床" },
      { key: "icu",            label: "加護病床 (ICU)",   color: "#e11d48", hint: "含一般加護及燒傷加護病床" },
      { key: "negPressure",    label: "負壓隔離病房",     color: "#7c3aed", hint: "負壓隔離病床（需資料來源有單獨拆分欄位）", optional: true },
      { key: "isolation",      label: "隔離病床（含負壓）", color: "#8b5cf6", hint: "正壓／負壓／普通隔離合計，資料來源未拆分" },
      { key: "dialysis",       label: "洗腎（透析）病床", color: "#f59e0b", hint: "血液／腹膜透析病床" },
      { key: "erObs",          label: "急診觀察床",       color: "#ea580c", hint: "急診暫留觀察病床" },
      { key: "rcc",            label: "呼吸照護床",       color: "#0891b2", hint: "呼吸照護（RCC / RCW）病床" },
      { key: "psychGeneral",   label: "精神一般病床",     color: "#6366f1", hint: "精神科一般病床" },
      { key: "chronicGeneral", label: "慢性一般病床",     color: "#64748b", hint: "慢性一般病床" },
      { key: "baby",           label: "嬰兒床",           color: "#db2777", hint: "新生兒／嬰兒病床" },
    ];

    function Chip({ active, onClick, children, color }) {
      return (
        <button
          type="button"
          aria-pressed={active}
          onClick={onClick}
          className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
            active ? "border-transparent text-white shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-teal-400"
          }`}
          style={active ? { background: color || "#0f766e" } : undefined}
        >
          {children}
        </button>
      );
    }

    function BedTypeExplorer({ pool, cachedCounties, loading, onEnsure }) {
      const [scope, setScope] = useState("ALL");
      const [levels, setLevels] = useState([]);
      const [emerg, setEmerg] = useState([]);
      const [typeKey, setTypeKey] = useState("isolation");
      const [q, setQ] = useState("");
      const deferredQ = useDeferredValue(q);
      const [showAll, setShowAll] = useState(false);

      const cachedSet = useMemo(() => new Set(cachedCounties), [cachedCounties]);
      const missingCount = ALL_22_COUNTIES.filter((c) => !cachedSet.has(c)).length;
      const hasNeg = useMemo(() => pool.some((h) => readNeg(h) !== null), [pool]);
      const type = BED_TYPES.find((t) => t.key === typeKey) || BED_TYPES[0];
      const negMissing = typeKey === "negPressure" && !hasNeg;

      const toggleIn = (setter) => (v) => setter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));

      const baseList = useMemo(
        () => pool.filter((h) => (scope === "ALL" || h.county === scope) && (emerg.length === 0 || emerg.includes(h.emergencyLevel))),
        [pool, scope, emerg]
      );
      const scopedList = useMemo(
        () => (levels.length === 0 ? baseList : baseList.filter((h) => levels.includes(getLevelKey(h)))),
        [baseList, levels]
      );

      const sum = (list, key) => list.reduce((s, h) => s + getBedVal(h, key), 0);

      const typeTotals = useMemo(() => {
        const o = {};
        BED_TYPES.forEach((t) => { o[t.key] = 0; });
        for (const h of scopedList) {
          for (const t of BED_TYPES) o[t.key] += getBedVal(h, t.key);
        }
        return o;
      }, [scopedList]);

      const result = useMemo(() => {
        const total = sum(scopedList, typeKey);
        const withBeds = scopedList.filter((h) => getBedVal(h, typeKey) > 0);
        const byLevel = LEVEL_KEYS.map((k) => {
          const l = baseList.filter((h) => getLevelKey(h) === k);
          return { key: k, beds: sum(l, typeKey), hospitals: l.filter((h) => getBedVal(h, typeKey) > 0).length, all: l.length };
        }).filter((r) => r.all > 0);

        const groups = {};
        scopedList.forEach((h) => {
          const g = scope === "ALL" ? h.county : (h.district || "未標示");
          if (!groups[g]) groups[g] = { name: g, beds: 0, hospitals: 0 };
          const v = getBedVal(h, typeKey);
          groups[g].beds += v;
          if (v > 0) groups[g].hospitals += 1;
        });
        const byGroup = Object.values(groups).sort((a, b) => b.beds - a.beds);

        const kw = deferredQ.trim().toLowerCase();
        const ranking = withBeds
          .filter((h) => !kw || h.name.toLowerCase().includes(kw) || h.shortName.toLowerCase().includes(kw) || (h.county || "").includes(kw) || (h.district || "").includes(kw))
          .sort((a, b) => getBedVal(b, typeKey) - getBedVal(a, typeKey));
        return { total, withBeds: withBeds.length, byLevel, byGroup, ranking };
      }, [scopedList, baseList, typeKey, scope, deferredQ]);

      const matrix = useMemo(() => {
        const levelIndex = Object.fromEntries(LEVEL_KEYS.map((k, i) => [k, i]));
        const rows = BED_TYPES.map((t) => ({ t, cells: LEVEL_KEYS.map(() => 0), total: 0 }));
        for (const h of baseList) {
          const li = levelIndex[getLevelKey(h)];
          for (let r = 0; r < BED_TYPES.length; r++) {
            const v = getBedVal(h, BED_TYPES[r].key);
            rows[r].cells[li] += v;
            rows[r].total += v;
          }
        }
        return rows;
      }, [baseList]);
      const activeLevelKeys = LEVEL_KEYS.filter((k, i) => baseList.some((h) => getLevelKey(h) === k));

      const scopeLabel = scope === "ALL" ? "全國" : scope;
      const maxGroup = Math.max(1, ...result.byGroup.map((g) => g.beds));
      const maxLevel = Math.max(1, ...result.byLevel.map((g) => g.beds));
      const shownRank = showAll ? result.ranking : result.ranking.slice(0, 20);
      const hasFilter = scope !== "ALL" || levels.length > 0 || emerg.length > 0;

      return (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                <ShieldAlert className="h-5 w-5 text-violet-600" />
                病床類別快速查詢
              </h2>
              <p className="text-xs text-slate-500">選擇範圍（全國／縣市）、醫院層級與病床類別，立即看到總數、分布與醫院排行</p>
            </div>
            {hasFilter && (
              <button type="button" onClick={() => { setScope("ALL"); setLevels([]); setEmerg([]); setQ(""); }}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50">
                重設條件
              </button>
            )}
          </div>

          {/* 條件列 */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <MapPin className="h-4 w-4 text-teal-600" />範圍
              <select
                value={scope}
                onChange={(e) => {
                  const v = e.target.value;
                  setScope(v); setShowAll(false);
                  if (v !== "ALL" && !cachedSet.has(v)) onEnsure([v]);
                }}
                className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="ALL">全國（22 縣市）</option>
                {COUNTY_GROUPS.map((g) => (
                  <optgroup key={g.region} label={g.region}>
                    {g.items.map((c) => <option key={c} value={c}>{c}{cachedSet.has(c) ? "" : "（尚未載入）"}</option>)}
                  </optgroup>
                ))}
              </select>
            </label>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-bold text-slate-500">醫院層級</span>
              {["醫學中心", "區域醫院", "地區醫院"].map((k) => (
                <Chip key={k} active={levels.includes(k)} color={LEVEL_COLOR[k]} onClick={() => { toggleIn(setLevels)(k); setShowAll(false); }}>{k}</Chip>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-bold text-slate-500">急救責任級</span>
              {EMERGENCY_KEYS.map((k) => (
                <Chip key={k} active={emerg.includes(k)} color="#e11d48" onClick={() => { toggleIn(setEmerg)(k); setShowAll(false); }}>{k}</Chip>
              ))}
            </div>
          </div>

          {scope === "ALL" && missingCount > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              <span className="font-bold">目前僅載入 {22 - missingCount}/22 縣市，「全國」數字尚不完整。</span>
              <button type="button" disabled={loading} onClick={() => onEnsure(ALL_22_COUNTIES)}
                className="rounded-md bg-amber-400 px-2.5 py-1 font-black text-slate-950 hover:bg-amber-300 disabled:opacity-60">
                {loading ? "載入中…" : `載入其餘 ${missingCount} 縣市`}
              </button>
            </div>
          )}

          {/* 病床類別快速鈕 */}
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {BED_TYPES.map((t) => {
              const active = t.key === typeKey;
              const unavailable = t.optional && !hasNeg;
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={active}
                  title={t.hint}
                  onClick={() => { setTypeKey(t.key); setShowAll(false); }}
                  className={`rounded-xl border px-3 py-2 text-left transition ${
                    active ? "border-transparent text-white shadow-md" : "border-slate-200 bg-white hover:border-slate-400"
                  } ${unavailable && !active ? "opacity-60" : ""}`}
                  style={active ? { background: t.color } : undefined}
                >
                  <div className={`flex items-center gap-1.5 text-[11px] font-bold ${active ? "text-white/95" : "text-slate-600"}`}>
                    {!active && <span className="h-2 w-2 rounded-full" style={{ background: t.color }} aria-hidden="true" />}
                    {t.label}
                  </div>
                  <div className="font-mono text-lg font-extrabold tabular-nums">
                    {unavailable ? "—" : typeTotals[t.key].toLocaleString()}
                    {!unavailable && <span className={`ml-1 text-[10px] font-bold ${active ? "text-white/90" : "text-slate-600"}`}>床</span>}
                  </div>
                </button>
              );
            })}
          </div>

          {negMissing ? (
            <div className="mt-4 rounded-xl border border-violet-200 bg-violet-50 p-4 text-sm text-violet-900">
              <p className="font-extrabold">目前資料來源沒有「負壓隔離病房」的單獨欄位</p>
              <p className="mt-1 text-xs leading-relaxed">
                現有資料只提供「隔離病床」合計（正壓／負壓／普通隔離合併計算），無法精確拆出負壓床數。
                若日後資料檔加入 <code className="rounded bg-white px-1">negPressure</code> 欄位，此項目會自動啟用。
              </p>
              <button type="button" onClick={() => setTypeKey("isolation")} className="mt-2 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-700">
                改查「隔離病床（含負壓）」
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* 總數 + 層級分布 */}
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="text-xs font-bold text-slate-500">
                  {scopeLabel}{levels.length ? `・${levels.join("／")}` : ""}{emerg.length ? `・${emerg.join("／")}` : ""}
                </div>
                <div className="mt-0.5 text-sm font-extrabold" style={{ color: type.color }}>{type.label}</div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-mono text-4xl font-black tabular-nums text-slate-900">{result.total.toLocaleString()}</span>
                  <span className="text-sm font-bold text-slate-500">床</span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  分布於 <b className="text-slate-700">{result.withBeds}</b> 家院區（範圍內共 {scopedList.length} 家院區）
                  {typeKey === "isolation" && !hasNeg && <span className="block text-violet-600">※ 含正壓／負壓／普通隔離，未拆分</span>}
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">依醫院層級</div>
                  {result.byLevel.map((r) => {
                    const dim = levels.length > 0 && !levels.includes(r.key);
                    return (
                      <div key={r.key} className={dim ? "opacity-40" : ""}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-700">{r.key}</span>
                          <span className="font-mono font-extrabold tabular-nums text-slate-700">{r.beds.toLocaleString()} 床 <span className="font-sans font-medium text-slate-400">· {r.hospitals} 家</span></span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-slate-100">
                          <div className="bar-fill h-full rounded-full" style={{ width: `${(r.beds / maxLevel) * 100}%`, background: LEVEL_COLOR[r.key] }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 縣市／鄉鎮分布 */}
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {scope === "ALL" ? "各縣市分布" : `${scope} 各鄉鎮市區分布`}
                </div>
                <ol className="max-h-[300px] space-y-2 overflow-y-auto pr-1">
                  {result.byGroup.filter((g) => g.beds > 0).length === 0 && <li className="text-xs text-slate-400">此條件下沒有符合的病床</li>}
                  {result.byGroup.filter((g) => g.beds > 0).map((g, i) => (
                    <li key={g.name} className="flex items-center gap-2.5">
                      <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-black ${i < 3 ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500"}`}>{i + 1}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="truncate font-bold text-slate-700">{g.name}</span>
                          <span className="font-mono font-extrabold tabular-nums text-slate-700">{g.beds.toLocaleString()} <span className="font-sans font-medium text-slate-400">· {g.hospitals} 家</span></span>
                        </div>
                        <div className="mt-0.5 h-1.5 rounded-full bg-slate-100">
                          <div className="bar-fill h-full rounded-full" style={{ width: `${(g.beds / maxGroup) * 100}%`, background: type.color }} />
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* 醫院排行 */}
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">醫院排行（{result.ranking.length} 家）</div>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-500" />
                    <label htmlFor="explorer-search" className="sr-only">搜尋排行榜醫院</label>
                    <input id="explorer-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜尋醫院"
                      className="w-32 rounded-md border border-slate-200 py-1 pl-6 pr-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500" />
                  </div>
                </div>
                <ol className="max-h-[300px] space-y-1.5 overflow-y-auto pr-1">
                  {shownRank.length === 0 && <li className="text-xs text-slate-400">沒有符合的醫院</li>}
                  {shownRank.map((h, i) => (
                    <li key={h.id} className="flex items-center gap-2 text-xs">
                      <span className="w-5 shrink-0 text-right font-mono text-slate-400">{i + 1}</span>
                      <span className="min-w-0 flex-1 truncate">
                        <span className="font-bold text-slate-800">{h.shortName}</span>
                        <span className="ml-1 text-[10px] text-slate-400">{h.county}{h.district ? ` ${h.district}` : ""}・{getLevelKey(h)}</span>
                      </span>
                      <span className="shrink-0 font-mono font-extrabold tabular-nums" style={{ color: type.color }}>{getBedVal(h, typeKey).toLocaleString()}</span>
                    </li>
                  ))}
                </ol>
                {result.ranking.length > 20 && (
                  <button type="button" onClick={() => setShowAll((s) => !s)} className="mt-2 w-full rounded-md bg-slate-50 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100">
                    {showAll ? "收合" : `顯示全部 ${result.ranking.length} 家`}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 全類別 × 層級總覽 */}
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[520px] text-sm">
              <caption className="bg-slate-50 px-3 py-2 text-left text-xs font-bold text-slate-600">
                {scopeLabel}{emerg.length ? `・${emerg.join("／")}` : ""}｜各類病床 × 醫院層級總覽（點選列可切換上方查詢）
              </caption>
              <thead>
                <tr className="border-y border-slate-200 bg-white text-xs text-slate-600">
                  <th scope="col" className="px-3 py-2 text-left font-semibold">病床類別</th>
                  {activeLevelKeys.map((k) => <th scope="col" key={k} className="px-3 py-2 text-right font-semibold">{k}</th>)}
                  <th scope="col" className="px-3 py-2 text-right font-semibold">合計</th>
                </tr>
              </thead>
              <tbody>
                {matrix.map(({ t, cells, total }) => {
                  const unavailable = t.optional && !hasNeg;
                  const isActive = t.key === typeKey;
                  return (
                    <tr key={t.key}
                      className={`border-b border-slate-100 transition hover:bg-teal-50/50 ${isActive ? "bg-teal-50" : ""}`}>
                      <th scope="row" className="px-3 py-1.5 text-left font-bold text-slate-700">
                        <button
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => { setTypeKey(t.key); setShowAll(false); }}
                          className="flex w-full items-center text-left rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                        >
                          <span className="mr-1.5 inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: t.color }} aria-hidden="true" />
                          {t.label}
                        </button>
                      </th>
                      {LEVEL_KEYS.map((k, i) => activeLevelKeys.includes(k) && (
                        <td key={k} className="px-3 py-1.5 text-right font-mono tabular-nums text-slate-700">{unavailable ? "—" : cells[i].toLocaleString()}</td>
                      ))}
                      <td className="px-3 py-1.5 text-right font-mono font-extrabold tabular-nums text-slate-900">{unavailable ? "—" : total.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      );
    }

    export default function App() {
      const cacheRef = useRef(null);
      if (cacheRef.current === null) {
        cacheRef.current = STATIC_DATA ? buildStaticCache() : {
          "嘉義縣": INITIAL_CACHE_HOSPITALS.filter((h) => normCounty(h.county) === "嘉義縣").map(enrichHospital),
          "嘉義市": INITIAL_CACHE_HOSPITALS.filter((h) => normCounty(h.county) === "嘉義市").map(enrichHospital),
        };
      }
      const seqRef = useRef(0);

      const [selectedCounties, setSelectedCounties] = useState(["嘉義縣", "嘉義市"]);
      const [hospitals, setHospitals] = useState(() => STATIC_DATA
        ? ["嘉義縣", "嘉義市"].flatMap((c) => cacheRef.current[c] || [])
        : INITIAL_CACHE_HOSPITALS.map(enrichHospital));
      const [dropdownOpen, setDropdownOpen] = useState(false);
      const [sortBy, setSortBy] = useState("totalBeds");
      const [viewMode, setViewMode] = useState("grid");
      const [search, setSearch] = useState("");
      const deferredSearch = useDeferredValue(search);
      const [loading, setLoading] = useState(false);
      const [loadingProgress, setLoadingProgress] = useState("");
      const [dataSourceMode, setDataSourceMode] = useState(STATIC_DATA ? "static" : "official");
      const [lastSyncTime, setLastSyncTime] = useState(STATIC_DATA && STATIC_DATA.fetchedAt
        ? new Date(STATIC_DATA.fetchedAt).toLocaleString("zh-TW", { hour12: false })
        : "2026-11-19 官方評鑑基準");
      const [showBottomAd, setShowBottomAd] = useState(true);
      const [errorMsg, setErrorMsg] = useState("");

      const dropdownRef = useRef(null);

      useEffect(() => {
        const handleOutsideClick = (e) => {
          if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setDropdownOpen(false);
          }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
      }, []);

      const syncCountiesData = useCallback(async (countiesList, forceRefresh = false) => {
        const mySeq = ++seqRef.current;

        if (!countiesList || countiesList.length === 0) {
          setHospitals([]);
          setLoading(false);
          setLoadingProgress("");
          return;
        }

        const cachedItems = countiesList.flatMap((c) => cacheRef.current[c] || []);
        setHospitals(cachedItems);

        const missingCounties = (forceRefresh && !STATIC_DATA)
          ? countiesList
          : countiesList.filter((c) => !cacheRef.current[c]);

        if (missingCounties.length === 0) {
          setLoading(false);
          setLoadingProgress("");
          return;
        }

        setLoading(true);
        setLoadingProgress(`正在同步 ${missingCounties.join("、")}…`);

        setErrorMsg("");
        let lastError = "";
        const failedCounties = [];

        // 讀取單一批次：每批 25 秒逾時，失敗重試 1 次，並帶出 Worker 回傳的錯誤內容
        const fetchBatch = async (county, offset) => {
          for (let attempt = 0; attempt < 2; attempt++) {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 25000);
            try {
              const res = await fetch(
                `${WORKER_URL}/?county=${encodeURIComponent(county)}&offset=${offset}&limit=40`,
                { signal: controller.signal, cache: forceRefresh ? "reload" : "default" }
              );
              if (!res.ok) {
                let detail = "";
                try { detail = (await res.json()).error || ""; } catch (_) {}
                throw new Error(`HTTP ${res.status}${detail ? "：" + detail : ""}`);
              }
              const j = await res.json();
              if (!j.ok || !Array.isArray(j.hospitals)) throw new Error(j.error || "伺服器回傳格式異常");
              return j;
            } catch (err) {
              lastError = err.name === "AbortError" ? "連線逾時" : (err.message || String(err));
            } finally {
              clearTimeout(timer);
            }
          }
          return null;
        };

        try {
          let fetchedAt = "";
          let anySuccess = false;

          // 一次只查一個縣市，避免 Worker 單次請求超過 Cloudflare 免費版 50 個子請求上限
          for (let i = 0; i < missingCounties.length; i++) {
            const county = missingCounties[i];
            if (seqRef.current !== mySeq) return;
            setLoadingProgress(`正在同步 ${county}（${i + 1}/${missingCounties.length}）…`);

            let rows = [];
            let offset = 0;
            let hasMore = true;
            let countyOk = true;

            while (hasMore && offset < 400) {
              if (seqRef.current !== mySeq) return;
              const json = await fetchBatch(county, offset);
              if (!json) { countyOk = false; break; }
              rows = rows.concat(json.hospitals);
              if (json.fetchedAt) fetchedAt = json.fetchedAt;
              hasMore = Boolean(json.hasMore);
              offset = json.nextOffset || (offset + json.hospitals.length);
            }

            if (countyOk) {
              // 完整抓完才寫入快取
              cacheRef.current[county] = rows.map(enrichHospital);
              anySuccess = true;
            } else {
              failedCounties.push(county);
            }

            if (seqRef.current === mySeq) {
              setHospitals(countiesList.flatMap((c) => cacheRef.current[c] || []));
            }
          }

          if (seqRef.current === mySeq) {
            if (anySuccess) {
              setDataSourceMode("live");
              if (fetchedAt) setLastSyncTime(new Date(fetchedAt).toLocaleString("zh-TW", { hour12: false }));
            }
            if (failedCounties.length > 0) {
              setErrorMsg(`以下縣市同步失敗：${failedCounties.join("、")}（${lastError}）。請按「重新同步官網」再試。`);
            }
          }
        } catch (e) {
          if (seqRef.current === mySeq) setErrorMsg(`連線失敗：${e.message || e}`);
        } finally {
          if (seqRef.current === mySeq) {
            setLoading(false);
            setLoadingProgress("");
          }
        }
      }, []);

      useEffect(() => {
        syncCountiesData(["嘉義縣", "嘉義市"], !STATIC_DATA);
      }, [syncCountiesData]);

      const toggleCounty = (countyName) => {
        const exists = selectedCounties.includes(countyName);
        const next = exists ? selectedCounties.filter((c) => c !== countyName) : [...selectedCounties, countyName];
        setSelectedCounties(next);
        syncCountiesData(next, false);
      };

      const toggleRegionGroup = (groupItems) => {
        const allSelected = groupItems.every((c) => selectedCounties.includes(c));
        const next = allSelected
          ? selectedCounties.filter((c) => !groupItems.includes(c))
          : Array.from(new Set([...selectedCounties, ...groupItems]));
        setSelectedCounties(next);
        syncCountiesData(next, false);
      };

      const selectAllCounties = () => {
        setSelectedCounties(ALL_22_COUNTIES);
        syncCountiesData(ALL_22_COUNTIES, false);
      };

      const clearAllCounties = () => {
        ++seqRef.current;
        setSelectedCounties([]);
        setHospitals([]);
        setLoading(false);
        setLoadingProgress("");
      };

      const filtered = useMemo(() => {
        const normalizedSelected = new Set(selectedCounties.map(normCounty));
        let list = hospitals.filter((h) => normalizedSelected.has(normCounty(h.county)));

        if (deferredSearch.trim()) {
          const q = deferredSearch.trim().toLowerCase();
          list = list.filter(
            (h) =>
              h.name.toLowerCase().includes(q) ||
              h.shortName.toLowerCase().includes(q) ||
              (h.county || "").includes(q) ||
              (h.district || "").includes(q)
          );
        }

        list.sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0));
        return list;
      }, [hospitals, selectedCounties, deferredSearch, sortBy]);

      const stats = useMemo(() => {
        const totalBeds = filtered.reduce((s, h) => s + h.totalBeds, 0);
        const acuteGeneral = filtered.reduce((s, h) => s + h.acuteGeneral, 0);
        const icu = filtered.reduce((s, h) => s + h.icu, 0);
        const dialysis = filtered.reduce((s, h) => s + h.dialysis, 0);
        const isolation = filtered.reduce((s, h) => s + h.isolation, 0);
        const topHospital = filtered[0] || null;
        return { totalBeds, acuteGeneral, icu, dialysis, isolation, topHospital };
      }, [filtered]);

      // 病床類別查詢使用的資料池：所有已載入縣市（不受上方勾選影響）
      const cachedCounties = useMemo(
        () => ALL_22_COUNTIES.filter((c) => cacheRef.current[c]),
        [hospitals, loading]
      );
      const allPool = useMemo(
        () => ALL_22_COUNTIES.flatMap((c) => cacheRef.current[c] || []),
        [hospitals, loading]
      );
      const ensureCounties = (list) => {
        const next = Array.from(new Set([...selectedCounties, ...list]));
        setSelectedCounties(next);
        syncCountiesData(next, false);
      };

      const dropdownLabel = useMemo(() => {
        if (selectedCounties.length === 0) return "請勾選要比較的縣市…";
        if (selectedCounties.length === ALL_22_COUNTIES.length) return "全台 22 縣市（全部已選）";
        if (selectedCounties.length <= 3) return selectedCounties.join("、");
        return `已勾選 ${selectedCounties.length} 個縣市（${selectedCounties.slice(0, 2).join("、")} 等）`;
      }, [selectedCounties]);

      const seg = (active) =>
        `inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold transition ${
          active ? "bg-teal-700 text-white" : "bg-white text-slate-700 hover:bg-slate-50"
        }`;

      return (
        <div className="med-grid min-h-screen bg-slate-50 text-slate-800">
          <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 text-white shadow-lg">
            <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-4 px-4 py-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-600 shadow-lg shadow-teal-500/30">
                  <BedDouble className="h-7 w-7 text-white" strokeWidth={2.4} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">全國醫院病床規模監控中心</h1>
                    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-black tracking-wider ${
                      dataSourceMode === "live" || dataSourceMode === "static" ? "bg-emerald-500 text-white" : "bg-teal-400/90 text-slate-950"
                    }`}>
                      <Radio className="h-3 w-3" />
                      {dataSourceMode === "live" ? "LIVE API 全台已連動" : dataSourceMode === "static" ? "衛福部病床資料（離線檔）" : "衛福部官方病床資料"}
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-slate-300">
                    <span>資料基準：{lastSyncTime}</span>
                    <span className="inline-flex items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 text-[11px] font-bold text-slate-100">🔖 {SITE_VERSION}｜網站更新 {SITE_UPDATED}</span>
                    <a href={MOHW_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-teal-300 hover:underline">
                      來源：衛福部醫院評鑑資訊專區 (openinfo.mohw.gov.tw) <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => syncCountiesData(selectedCounties, true)}
                  disabled={loading || selectedCounties.length === 0 || Boolean(STATIC_DATA)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-teal-400 to-teal-600 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-teal-600/30 transition hover:from-teal-300 hover:to-teal-500 active:scale-95 disabled:opacity-60"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                  {loading ? (loadingProgress || "同步官網中…") : STATIC_DATA ? "資料來自離線檔" : "重新同步官網"}
                </button>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-[1800px] space-y-5 px-4 py-5">
            <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <KpiCard
                label="已勾選縣市總登記病床"
                value={stats.totalBeds.toLocaleString()}
                unit={`床 (${filtered.length} 家院區)`}
                Icon={BedDouble}
                barColor="bg-teal-600"
                iconColor="text-teal-600"
                sub={stats.topHospital ? `規模最大：${stats.topHospital.shortName} (${stats.topHospital.totalBeds.toLocaleString()} 床)` : "請從下方選單勾選至少一個縣市"}
              />
              <KpiCard
                label="急性一般病床總數"
                value={stats.acuteGeneral.toLocaleString()}
                unit="床"
                Icon={Building2}
                barColor="bg-sky-600"
                iconColor="text-sky-600"
                sub={`佔已選區域總病床 ${stats.totalBeds ? ((stats.acuteGeneral / stats.totalBeds) * 100).toFixed(1) : 0}%`}
              />
              <KpiCard
                label="重症加護病床 (ICU)"
                value={stats.icu.toLocaleString()}
                unit="床"
                Icon={HeartPulse}
                barColor="bg-rose-600"
                iconColor="text-rose-600"
                sub="含一般加護及燒傷加護病床"
              />
              <KpiCard
                label="透析與隔離病床"
                value={(stats.dialysis + stats.isolation).toLocaleString()}
                unit="床"
                Icon={ShieldAlert}
                barColor="bg-amber-500"
                iconColor="text-amber-600"
                sub={`血液/腹膜透析 ${stats.dialysis} 床 · 正負壓/普通隔離 ${stats.isolation} 床`}
              />
            </section>

            <BedTypeExplorer pool={allPool} cachedCounties={cachedCounties} loading={loading} onEnsure={ensureCounties} />

            <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative" ref={dropdownRef} onKeyDown={(e) => e.key === "Escape" && setDropdownOpen(false)}>
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-controls="county-picker-panel"
                    onClick={() => setDropdownOpen((o) => !o)}
                    className="inline-flex min-w-[260px] items-center justify-between gap-3 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-bold text-slate-800 transition hover:border-teal-500 hover:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <MapPin className="h-4 w-4 shrink-0 text-teal-700" />
                      <span className="truncate">{dropdownLabel}</span>
                    </span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-slate-600 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {dropdownOpen && (
                    <div id="county-picker-panel" role="region" aria-label="縣市篩選選單" className="absolute left-0 top-full z-40 mt-2 w-[340px] sm:w-[440px] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
                      <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                        <span className="text-xs font-extrabold text-slate-700">勾選縣市進行跨區比較（已選 {selectedCounties.length} / 22）</span>
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={selectAllCounties} className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 hover:bg-teal-100">全選全台</button>
                          <button type="button" onClick={clearAllCounties} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-200">清空</button>
                        </div>
                      </div>

                      <div className="max-h-[340px] space-y-3.5 overflow-y-auto pr-1">
                        {COUNTY_GROUPS.map((group) => {
                          const allGroupChecked = group.items.every((c) => selectedCounties.includes(c));
                          return (
                            <div key={group.region}>
                              <div className="mb-1.5 flex items-center justify-between">
                                <span className="text-[11px] font-extrabold tracking-wider text-slate-600">{group.region}</span>
                                <button type="button" onClick={() => toggleRegionGroup(group.items)} className="text-[11px] font-bold text-teal-700 hover:underline">
                                  {allGroupChecked ? "取消該區" : "勾選整區"}
                                </button>
                              </div>
                              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                                {group.items.map((county) => {
                                  const checked = selectedCounties.includes(county);
                                  return (
                                    <button
                                      key={county}
                                      type="button"
                                      role="checkbox"
                                      aria-checked={checked}
                                      onClick={() => toggleCounty(county)}
                                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
                                        checked ? "border-teal-700 bg-teal-700 text-white shadow-sm" : "border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                                      }`}
                                    >
                                      <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${checked ? "border-white bg-white text-teal-700" : "border-slate-300 bg-white"}`} aria-hidden="true">
                                        {checked && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                                      </span>
                                      <span className="truncate">{county}</span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-3 flex justify-end border-t border-slate-100 pt-2.5">
                        <button type="button" onClick={() => setDropdownOpen(false)} className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-bold text-white hover:bg-slate-800">完成勾選</button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {selectedCounties.slice(0, 6).map((c) => (
                    <span key={c} className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800 ring-1 ring-teal-200">
                      {c}
                      <button type="button" onClick={() => toggleCounty(c)} className="ml-0.5 rounded-full px-1 text-teal-600 hover:bg-teal-200/70 hover:text-teal-950" title={`移除 ${c}`}>×</button>
                    </span>
                  ))}
                  {selectedCounties.length > 6 && (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">+{selectedCounties.length - 6} 個縣市</span>
                  )}
                </div>

                {errorMsg && !loading && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-700">{errorMsg}</span>
                )}
                {loading && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    {loadingProgress || "正在同步勾選縣市病床…"}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  <label htmlFor="hospital-search" className="sr-only">搜尋醫院、縣市或鄉鎮</label>
                  <input
                    id="hospital-search"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="搜尋醫院、縣市或鄉鎮…"
                    className="w-44 rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div className="flex items-center gap-1.5">
                  <ArrowUpDown className="h-4 w-4 text-slate-500" />
                  <label htmlFor="hospital-sort" className="sr-only">排序方式</label>
                  <select id="hospital-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500">
                    <option value="totalBeds">總病床數 高 → 低</option>
                    <option value="acuteGeneral">急性一般床 高 → 低</option>
                    <option value="icu">加護病床 高 → 低</option>
                    <option value="dialysis">洗腎病床 高 → 低</option>
                    <option value="isolation">隔離病床 高 → 低</option>
                    <option value="erObs">急診觀察床 高 → 低</option>
                    <option value="rcc">呼吸照護床 高 → 低</option>
                  </select>
                </div>

                <div className="flex overflow-hidden rounded-lg ring-1 ring-slate-200" role="group" aria-label="檢視模式切換">
                  <button type="button" aria-pressed={viewMode === "grid"} onClick={() => setViewMode("grid")} className={seg(viewMode === "grid")}><LayoutGrid className="h-4 w-4" />卡片視圖</button>
                  <button type="button" aria-pressed={viewMode === "table"} onClick={() => setViewMode("table")} className={seg(viewMode === "table")}><Table2 className="h-4 w-4" />比較表格</button>
                </div>
              </div>
            </section>

            <h2 className="sr-only">醫院病床明細列表</h2>
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-14 text-center text-sm text-slate-500">
                <CheckCircle2 className="mx-auto mb-2 h-9 w-9 text-teal-500" />
                {selectedCounties.length === 0 ? "請點擊上方縣市下拉選單，勾選一個或多個縣市以檢視與比較病床規模" : loading ? "正在從衛福部抓取勾選縣市的醫院病床資料…" : "目前篩選條件下無醫院資料"}
              </div>
            ) : viewMode === "grid" ? (
              <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((h, i) => <HospitalBedCard key={h.id} h={h} regionTotalBeds={stats.totalBeds} index={i} />)}
              </section>
            ) : (
              <HospitalBedTable list={filtered} regionTotalBeds={stats.totalBeds} />
            )}

            {filtered.length > 0 && (
              <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm xl:col-span-2">
                  <div className="mb-2">
                    <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                      <Activity className="h-5 w-5 text-teal-600" />
                      各醫院病床結構堆疊對比（前 14 大院區）
                    </h2>
                    <p className="text-xs text-slate-500">跨縣市比較急性一般病床、重症加護、洗腎床與精神/慢性/隔離/呼吸等特殊床配置（滑鼠移至長條檢視明細）</p>
                  </div>
                  <BedStructureChart data={filtered} />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900">
                    <TrendingUp className="h-5 w-5 text-teal-600" />
                    已選區域總床數佔比排行
                  </h2>
                  <p className="mb-3 text-xs text-slate-500">各院總登記病床佔目前勾選縣市總量百分比</p>
                  <ol className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
                    {filtered.slice(0, 30).map((h, i) => {
                      const share = stats.totalBeds > 0 ? (h.totalBeds / stats.totalBeds) * 100 : 0;
                      const tier = getScaleTier(h);
                      return (
                        <li key={h.id} className="flex items-center gap-3">
                          <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black ${i < 3 ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500"}`}>{i + 1}</span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="truncate font-bold text-slate-800"><span className="mr-1 text-[10px] font-normal text-slate-400">[{h.county}]</span>{h.shortName}</span>
                              <span className="font-mono font-extrabold tabular-nums text-slate-700">{h.totalBeds.toLocaleString()} 床 ({share.toFixed(1)}%)</span>
                            </div>
                            <div className="mt-1 h-1.5 rounded-full bg-slate-100">
                              <div className="bar-fill h-full rounded-full" style={{ width: `${Math.min(100, share * 2.2)}%`, background: tier.hex }} />
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </section>
            )}

            <section className="overflow-hidden rounded-2xl border border-teal-200/80 bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 p-4 text-white shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40"><ExternalLink className="h-5 w-5" /></div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-black tracking-wider text-slate-950">SPONSORED · 推薦資源</span>
                      <span className="text-sm font-extrabold text-white">醫療資訊與熱門精選工具推薦</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-300">本即時病床監控系統由獨立開發者免費維護，點擊右側探索精選合作夥伴內容以支持系統持續營運。</p>
                  </div>
                </div>
                <a href={SPONSOR_AD_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-black text-slate-950 shadow-lg shadow-amber-500/25 transition hover:from-amber-300 hover:to-orange-400 active:scale-95">
                  立即前往探索
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </section>

            <footer className="space-y-1.5 pb-24 pt-3 text-center text-xs text-slate-600">
              <p className="font-bold text-slate-700">網站版本 {SITE_VERSION}　｜　網站更新日期 {SITE_UPDATED}　｜　資料基準 {lastSyncTime}</p>
              <p className="font-semibold text-slate-700">© 2026 全國醫院病床規模整合監控中心 ｜ 版權所有 · All Rights Reserved</p>
              <p className="text-slate-600">
                資料來源：衛生福利部醫院評鑑資訊專區（<a href={MOHW_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline hover:text-teal-900">openinfo.mohw.gov.tw</a>）公開數據整合呈現，實際即時空床與收治狀況請以各醫療院所現場公告為準。
              </p>
            </footer>
          </main>

          {showBottomAd && (
            <div className="fixed bottom-3 left-1/2 z-50 w-[94%] max-w-2xl -translate-x-1/2 rounded-2xl border border-slate-700/80 bg-slate-950/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <a href={SPONSOR_AD_URL} target="_blank" rel="noopener noreferrer" className="flex min-w-0 flex-1 items-center gap-2.5 group">
                  <span className="shrink-0 rounded-md bg-teal-500/20 px-2 py-0.5 text-[10px] font-black text-teal-300 ring-1 ring-teal-400/40">AD 贊助</span>
                  <span className="truncate text-xs font-bold text-slate-100 group-hover:text-amber-300 transition">🔥 點擊查看熱門精選推薦｜支持全國醫療病床即時監控平台免費營運</span>
                </a>
                <div className="flex shrink-0 items-center gap-2">
                  <a href={SPONSOR_AD_URL} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-amber-400 px-3 py-1 text-xs font-black text-slate-950 transition hover:bg-amber-300">前往看看</a>
                  <button onClick={() => setShowBottomAd(false)} aria-label="關閉廣告橫幅" className="rounded-lg px-1.5 py-1 text-xs text-slate-400 hover:bg-white/10 hover:text-white">✕</button>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }
