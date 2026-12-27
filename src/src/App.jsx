import React, { useEffect, useMemo, useState } from "react";
import { Bell, Compass, MapPin, Moon, Volume2, VolumeX } from "lucide-react";

const WILAYAS = [
  { code: "01", name: "أدرار", lat: 27.8743, lng: -0.2939 },
  { code: "02", name: "الشلف", lat: 36.1654, lng: 1.3345 },
  { code: "03", name: "الأغواط", lat: 33.8078, lng: 2.863 },
  { code: "04", name: "أم البواقي", lat: 35.8754, lng: 7.1135 },
  { code: "05", name: "باتنة", lat: 35.5559, lng: 6.1741 },
  { code: "06", name: "بجاية", lat: 36.7509, lng: 5.0567 },
  { code: "07", name: "بسكرة", lat: 34.8449, lng: 5.7248 },
  { code: "08", name: "بشار", lat: 31.6167, lng: -2.2167 },
  { code: "09", name: "البليدة", lat: 36.4702, lng: 2.8277 },
  { code: "10", name: "البويرة", lat: 36.3692, lng: 3.9006 },
  { code: "11", name: "تمنراست", lat: 22.785, lng: 5.5228 },
  { code: "12", name: "تبسة", lat: 35.4042, lng: 8.1242 },
  { code: "13", name: "تلمسان", lat: 34.8783, lng: -1.315 },
  { code: "14", name: "تيارت", lat: 35.3711, lng: 1.317 },
  { code: "15", name: "تيزي وزو", lat: 36.7118, lng: 4.0459 },
  { code: "16", name: "الجزائر", lat: 36.7538, lng: 3.0588 },
  { code: "17", name: "الجلفة", lat: 34.6728, lng: 3.263 },
  { code: "18", name: "جيجل", lat: 36.8206, lng: 5.7667 },
  { code: "19", name: "سطيف", lat: 36.1911, lng: 5.4137 },
  { code: "20", name: "سعيدة", lat: 34.8303, lng: 0.1517 },
  { code: "21", name: "سكيكدة", lat: 36.8665, lng: 6.9061 },
  { code: "22", name: "سيدي بلعباس", lat: 35.1975, lng: -0.63 },
  { code: "23", name: "عنابة", lat: 36.9, 7.7667 },
  { code: "24", name: "قالمة", lat: 36.4621, lng: 7.4331 },
  { code: "25", name: "قسنطينة", lat: 36.365, lng: 6.6147 },
  { code: "26", name: "المدية", lat: 36.2642, lng: 2.7539 },
  { code: "27", name: "مستغانم", lat: 35.9311, lng: 0.0892 },
  { code: "28", name: "المسيلة", lat: 35.7058, lng: 4.5419 },
  { code: "29", name: "معسكر", lat: 35.3966, lng: 0.1403 },
  { code: "30", name: "ورقلة", lat: 31.9527, lng: 5.3335 },
  { code: "31", name: "وهران", lat: 35.6971, lng: -0.6308 },
  { code: "32", name: "البيض", lat: 33.6831, lng: 1.0193 },
  { code: "33", name: "إليزي", lat: 26.4833, lng: 8.4667 },
  { code: "34", name: "برج بوعريريج", lat: 36.0732, lng: 4.7611 },
  { code: "35", name: "بومرداس", lat: 36.7664, lng: 3.4772 },
  { code: "36", name: "الطارف", lat: 36.7672, lng: 8.3138 },
  { code: "37", name: "تندوف", lat: 27.6711, lng: -8.1474 },
  { code: "38", name: "تيسمسيلت", lat: 35.6072, lng: 1.8111 },
  { code: "39", name: "الوادي", lat: 33.3561, lng: 6.8632 },
  { code: "40", name: "خنشلة", lat: 35.4358, lng: 7.1433 },
  { code: "41", name: "سوق أهراس", lat: 36.2864, lng: 7.9511 },
  { code: "42", name: "تيبازة", lat: 36.5892, lng: 2.4475 },
  { code: "43", name: "ميلة", lat: 36.4503, lng: 6.2644 },
  { code: "44", name: "عين الدفلى", lat: 36.2641, lng: 1.9679 },
  { code: "45", name: "النعامة", lat: 33.2667, lng: -0.3167 },
  { code: "46", name: "عين تموشنت", lat: 35.2975, lng: -1.1403 },
  { code: "47", name: "غرداية", lat: 32.4909, lng: 3.6735 },
  { code: "48", name: "غليزان", lat: 35.7373, lng: 0.5559 },
  { code: "49", name: "تيميمون", lat: 29.2639, lng: 0.231 },
  { code: "50", name: "برج باجي مختار", lat: 21.3333, lng: 0.95 },
  { code: "51", name: "أولاد جلال", lat: 34.4333, lng: 5.0667 },
  { code: "52", name: "بني عباس", lat: 30.1333, lng: -2.1667 },
  { code: "53", name: "عين صالح", lat: 27.193, lng: 2.4607 },
  { code: "54", name: "عين قزام", lat: 19.5667, lng: 5.7667 },
  { code: "55", name: "تقرت", lat: 33.1075, lng: 6.0639 },
  { code: "56", name: "جانت", lat: 24.5542, lng: 9.4847 },
  { code: "57", name: "المغير", lat: 33.95, lng: 5.9167 },
  { code: "58", name: "المنيعة", lat: 30.5792, lng: 2.8792 },
  { code: "59", name: "أفلو", lat: 34.1167, lng: 2.1 },
  { code: "60", name: "بريكة", lat: 35.4, 5.3667 },
  { code: "61", name: "القنطرة", lat: 35.2167, lng: 5.6833 },
  { code: "62", name: "بئر العاتر", lat: 34.7667, lng: 8.0833 },
  { code: "63", name: "العريشة", lat: 34.1833, lng: -1.25 },
  { code: "64", name: "القصر", lat: 36.6667, lng: 4.8667 },
  { code: "65", name: "بو سعادة", lat: 35.2167, lng: 4.1667 },
  { code: "66", name: "مسعد", lat: 34.1667, lng: 3.5 },
  { code: "67", name: "قصر الشلالة", lat: 35.2167, lng: 2.3167 },
  { code: "68", name: "عين وسارة", lat: 35.45, lng: 2.9 },
  { code: "69", name: "الأبيض سيدي الشيخ", lat: 32.9, 0.5333 },
];

const toRad = (deg) => (deg * Math.PI) / 180;
const toDeg = (rad) => (rad * 180) / Math.PI;

function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / 86400000);
}

function sunTimeUTC(date, lat, lng, zenith, isSunrise) {
  const n = dayOfYear(date);
  const lngHour = lng / 15;
  const t = n + ((isSunrise ? 6 : 18) - lngHour) / 24;
  const M = 0.9856 * t - 3.289;
  let L = M + 1.916 * Math.sin(toRad(M)) + 0.02 * Math.sin(toRad(2 * M)) + 282.634;
  L = ((L % 360) + 360) % 360;

  let RA = toDeg(Math.atan(0.91764 * Math.tan(toRad(L))));
  RA = ((RA % 360) + 360) % 360;
  const Lquadrant = Math.floor(L / 90) * 90;
  const RAquadrant = Math.floor(RA / 90) * 90;
  RA = (RA + (Lquadrant - RAquadrant)) / 15;

  const sinDec = 0.39782 * Math.sin(toRad(L));
  const cosDec = Math.cos(Math.asin(sinDec));
  const cosH =
    (Math.cos(toRad(zenith)) - sinDec * Math.sin(toRad(lat))) /
    (cosDec * Math.cos(toRad(lat)));

  if (cosH > 1 || cosH < -1) return null;
  const H = (isSunrise ? 360 - toDeg(Math.acos(cosH)) : toDeg(Math.acos(cosH))) / 15;
  const T = H + RA - 0.06571 * t - 6.622;
  const UT = (((T - lngHour) % 24) + 24) % 24;
  return UT;
}

function formatHoursToTime(utcHours, tzOffsetHours = 1) {
  if (utcHours == null) return "--:--";
  const local = (((utcHours + tzOffsetHours) % 24) + 24) % 24;
  const h = Math.floor(local);
  const m = Math.round((local - h) * 60);
  const hh = String(m === 60 ? (h + 1) % 24 : h).padStart(2, "0");
  const mm = String(m === 60 ? 0 : m).padStart(2, "0");
  return `${hh}:${mm}`;
}

function computePrayers(date, lat, lng) {
  const tz = 1; // CET (Algeria)
  const fajrUtc = sunTimeUTC(date, lat, lng, 108, true); // 18 deg below horizon
  const sunriseUtc = sunTimeUTC(date, lat, lng, 90.833, true);
  const noonUtc = 12 - lng / 15;
  const asrAngle = 62; // Shafi'i / Maliki / Hanbali approx
  const asrUtc = sunTimeUTC(date, lat, lng, asrAngle, false);
  const maghribUtc = sunTimeUTC(date, lat, lng, 90.833, false);
  const ishaUtc = sunTimeUTC(date, lat, lng, 108, false);

  return [
    { key: "fajr", label: "الفجر", time: formatHoursToTime(fajrUtc, tz) },
    { key: "sunrise", label: "الشروق", time: formatHoursToTime(sunriseUtc, tz) },
    { key: "dhuhr", label: "الظهر", time: formatHoursToTime(noonUtc, tz) },
    { key: "asr", label: "العصر", time: formatHoursToTime(asrUtc, tz) },
    { key: "maghrib", label: "المغرب", time: formatHoursToTime(maghribUtc, tz) },
    { key: "isha", label: "العشاء", time: formatHoursToTime(ishaUtc, tz) },
  ];
}

function parseTodayTime(hhmm, baseDate) {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date(baseDate);
  d.setHours(h, m, 0, 0);
  return d;
}

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default function App() {
  const [selectedCode, setSelectedCode] = useState(() => {
    return localStorage.getItem("adan_am_wilaya") || "15";
  });
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem("adan_am_sound") !== "false";
  });
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    localStorage.setItem("adan_am_wilaya", selectedCode);
  }, [selectedCode]);

  useEffect(() => {
    localStorage.setItem("adan_am_sound", String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const wilaya = useMemo(
    () => WILAYAS.find((w) => w.code === selectedCode) || WILAYAS[14],
    [selectedCode]
  );

  const prayers = useMemo(
    () => computePrayers(now, wilaya.lat, wilaya.lng),
    [now, wilaya]
  );

  const nextPrayer = useMemo(() => {
    for (const p of prayers) {
      if (p.time === "--:--") continue;
      const dt = parseTodayTime(p.time, now);
      if (dt > now) return { ...p, target: dt };
    }
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowPrayers = computePrayers(tomorrow, wilaya.lat, wilaya.lng);
    const fajr = tomorrowPrayers[0];
    return { ...fajr, target: parseTodayTime(fajr.time, tomorrow), isTomorrow: true };
  }, [prayers, now, wilaya]);

  const remaining = formatDuration(nextPrayer.target - now);

  const playChime = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch (_) {}
  };

  return (
    <div dir="rtl" className="min-h-screen bg-black text-white flex flex-col justify-between p-4 max-w-md mx-auto">
      <div>
        <header className="flex items-center justify-between py-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Moon className="w-6 h-6 text-emerald-400" />
            <div>
              <h1 className="text-lg font-bold leading-tight">Adan AM</h1>
              <p className="text-xs text-zinc-400">مواقيت الصلاة — الجزائر (69 ولاية)</p>
            </div>
          </div>
          <button
            onClick={() => {
              setSoundEnabled((s) => !s);
              if (!soundEnabled) playChime();
            }}
            className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-emerald-400"
            aria-label="تبديل الصوت"
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-zinc-500" />}
          </button>
        </header>

        <section className="mt-4 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <label htmlFor="wilaya-select" className="flex items-center gap-1.5 text-sm text-zinc-300">
              <MapPin className="w-4 h-4 text-emerald-400" />
              الولاية
            </label>
            <select
              id="wilaya-select"
              value={selectedCode}
              onChange={(e) => setSelectedCode(e.target.value)}
              className="bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-1.5 text-sm text-white focus:outline-none focus:border-emerald-400"
            >
              {WILAYAS.map((w) => (
                <option key={w.code} value={w.code}>
                  {w.code} - {w.name}
                </option>
              ))}
            </select>
          </div>

          <div className="text-center py-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
              <Bell className="w-3.5 h-3.5" />
              الصلاة القادمة: {nextPrayer.label}
              {nextPrayer.isTomorrow ? " (غداً)" : ""}
            </div>
            <div className="text-4xl font-mono font-bold tracking-wider mt-3 text-white">
              {remaining}
            </div>
            <div className="text-xs text-zinc-400 mt-1">
              الساعة الآن: {now.toLocaleTimeString("ar-DZ", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </div>
          </div>
        </section>

        <section className="mt-4 space-y-2">
          {prayers.map((p) => {
            const isNext = p.key === nextPrayer.key && !nextPrayer.isTomorrow;
            return (
              <div
                key={p.key}
                className={`flex items-center justify-between px-4 py-3 rounded-xl border ${
                  isNext
                    ? "bg-emerald-950/50 border-emerald-500/60 text-emerald-200"
                    : "bg-zinc-900/60 border-zinc-800/80 text-zinc-200"
                }`}
              >
                <span className="font-medium">{p.label}</span>
                <span className="font-mono text-base font-semibold">{p.time}</span>
              </div>
            );
          })}
        </section>
      </div>

      <footer className="mt-6 pt-3 border-t border-zinc-900 flex items-center justify-between text-xs text-zinc-500">
        <span className="flex items-center gap-1">
          <Compass className="w-3.5 h-3.5" />
          {wilaya.lat.toFixed(2)}°, {wilaya.lng.toFixed(2)}°
        </span>
        <button onClick={playChime} className="text-emerald-400/80 hover:text-emerald-300">
          تجربة التنبيه
        </button>
      </footer>
    </div>
  );
}
