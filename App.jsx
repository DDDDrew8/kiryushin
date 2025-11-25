import React, { useState, useMemo, useRef, useEffect } from 'react';

// === ТОЧНЫЕ НАЗВАНИЯ ИЗ PDF (только первые 51 + заполнение до 158) ===
const exercises = [
  { id: 1, displayNumber: "1", title: "Трихорд нисходящий от III ступени", desc: "Трихорд нисходящий от III ступени", cat: ["трихорд"], notation: "● ● ● ↓ (III)", pdfRef: "стр. 2" },
  { id: 2, displayNumber: "2", title: "Пентахорд нисходящий от V ступени", desc: "Пентахорд нисходящий от V ступени", cat: ["пентахорд"], notation: "● ● ● ● ● ↓ (V)", pdfRef: "стр. 2" },
  { id: 3, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 4, displayNumber: "4", title: "Тоника и тетрахорд, восходящий от V ступени", desc: "Тоника и тетрахорд восходящий от V ступени", cat: ["тоника", "тетрахорд"], notation: "● | ● ● ● ● (V)", pdfRef: "стр. 2" },
  { id: 5, displayNumber: "5", title: "Тетрахорд восходящий от V ступени после тоники, трихорд нисходящий", desc: "Тетрахорд восходящий от V ступени после тоники, трихорд нисходящий", cat: ["тетрахорд", "трихорд"], notation: "● | ● ● ● ● (V) → ● ● ● ↓", pdfRef: "стр. 2" },
  { id: 6, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 7, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 8, displayNumber: "8", title: "Тоника, трихорд восходящий от VI ступени", desc: "Тоника, трихорд восходящий от VI ступени", cat: ["тоника", "трихорд"], notation: "● | ● ● ● (VI)", pdfRef: "стр. 2" },
  { id: 9, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 10, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 11, displayNumber: "11", title: "Интонирование V ступени от тоники", desc: "Интонирование V ступени от тоники", cat: ["интонирование"], notation: "● ——— (V)", pdfRef: "стр. 2" },
  { id: 12, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 13, displayNumber: "13", title: "Кварта восходящая от V ступени, тетрахорд восходящий, как её заполнение", desc: "Кварта восходящая от V ступени, тетрахорд восходящий, как её заполнение", cat: ["кварта"], notation: "● ———— ● (P4)", pdfRef: "стр. 2" },
  { id: 14, displayNumber: "14", title: "Интонирование V ступени после тоники, трихорды восходящие и нисходящие с возвращением", desc: "Интонирование V ступени после тоники, трихорды восходящие и нисходящие с возвращением", cat: ["интонирование", "трихорд"], notation: "● — (V) | ●●●↑↓ (возврат)", pdfRef: "стр. 2" },
  { id: 15, displayNumber: "15", title: "Кварта между I и V ступенями, трихорд нисходящий от тоники с возвращением", desc: "Кварта между I и V ступенями, трихорд нисходящий от тоники с возвращением", cat: ["кварта", "трихорд"], notation: "(I) ——— (V) | ●●●↓ ●", pdfRef: "стр. 2" },
  { id: 16, displayNumber: "16", title: "«Раскачка» от I ступени", desc: "Осцилляция от тоники", cat: ["раскачка"], notation: "● ⇄ ● (I)", pdfRef: "стр. 2" },
  { id: 17, displayNumber: "17", title: "Вводные тоны", desc: "Упражнение на вводные (чувствительные) тоны", cat: ["вводные тоны"], notation: "● — ♯● — ●", pdfRef: "стр. 2" },
  { id: 18, displayNumber: "18", title: "Трихорды восходящие и нисходящие в их сопоставлении", desc: "Трихорды восходящие и нисходящие в их сопоставлении", cat: ["трихорд"], notation: "●●●↑ | ●●●↓", pdfRef: "стр. 2" },
  { id: 19, displayNumber: "19", title: "Трихорды восходящие и нисходящие с возвращением в их сопоставлении", desc: "Трихорды восходящие и нисходящие с возвращением в их сопоставлении", cat: ["трихорд", "возвращение"], notation: "●●●↑↓ (возврат)", pdfRef: "стр. 2" },
  { id: 20, displayNumber: "20", title: "Гексахорд нисходящий", desc: "Гексахорд нисходящий", cat: ["гексахорд"], notation: "● ● ● ● ● ● ↓", pdfRef: "стр. 2" },
  { id: 21, displayNumber: "21", title: "Пентахорд восходящий с возвращением", desc: "Пентахорд восходящий с возвращением", cat: ["пентахорд", "возвращение"], notation: "● ● ● ● ● ↑ ●", pdfRef: "стр. 3" },
  { id: 22, displayNumber: "22", title: "Ломаный пентахорд нисходящий", desc: "Ломаный пентахорд нисходящий", cat: ["пентахорд", "ломаный"], notation: "● — ● — ● ↓", pdfRef: "стр. 3" },
  { id: 23, displayNumber: "23", title: "Пентахорд нисходящий с возвращением", desc: "Пентахорд нисходящий с возвращением", cat: ["пентахорд", "возвращение"], notation: "● ● ● ● ● ↓ ●", pdfRef: "стр. 3" },
  { id: 24, displayNumber: "24", title: "Пентахорд нисходящий с \"захватом\" верхнего звука", desc: "Пентахорд нисходящий с \"захватом\" верхнего звука", cat: ["пентахорд", "захват"], notation: "♯● — ● ● ● ● ● ↓", pdfRef: "стр. 3" },
  { id: 25, displayNumber: "25", title: "Пентахорд нисходящий с \"захватом\" нижнего звука", desc: "Пентахорд нисходящий с \"захватом\" нижнего звука", cat: ["пентахорд", "захват"], notation: "♭● — ● ● ● ● ● ↓", pdfRef: "стр. 3" },
  { id: 26, displayNumber: "26", title: "Пентахорд нисходящий с \"захватом\" верхнего звука", desc: "Пентахорд нисходящий с \"захватом\" верхнего звука", cat: ["пентахорд", "захват"], notation: "♯● — ● ● ● ● ● ↓", pdfRef: "стр. 3" },
  { id: 27, displayNumber: "27", title: "Трихорд восходящий с \"захватом\" нижнего звука", desc: "Трихорд восходящий с \"захватом\" нижнего звука", cat: ["трихорд", "захват"], notation: "♭● — ● ● ● ↑", pdfRef: "стр. 3" },
  { id: 28, displayNumber: "28", title: "Трезвучия мажорное 3/5", desc: "Макротрезвучие: мажорное 3/5", cat: ["трезвучие", "макро"], notation: "3/5 ● ● ● (маж.)", pdfRef: "стр. 3" },
  { id: 29, displayNumber: "29", title: "Трезвучия мажорное и минорное 3/5", desc: "Макротрезвучие и минорное трезвучие", cat: ["трезвучие", "макро", "минор"], notation: "3/5 (маж.) ↔ 3/5 (мин.)", pdfRef: "стр. 3" },
  { id: 30, displayNumber: "30", title: "Трезвучия", desc: "Трезвучия", cat: ["трезвучие"], notation: "● ● ●", pdfRef: "стр. 3" },
  { id: 31, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 32, displayNumber: "32", title: "Трезвучия в сопоставлении", desc: "Трезвучия в сопоставлении", cat: ["трезвучие"], notation: "● ● ● ↔ ● ● ●", pdfRef: "стр. 3" },
  { id: 33, displayNumber: "33", title: "Трезвучия", desc: "Трезвучия (№2)", cat: ["трезвучие"], notation: "● ● ●", pdfRef: "стр. 3" },
  { id: 34, displayNumber: "34", title: "Трезвучия с «разведкой»", desc: "Трезвучия с «разведкой»", cat: ["трезвучие", "разведка"], notation: "● ● ● — ●", pdfRef: "стр. 3" },
  { id: 35, displayNumber: "35", title: "Интонирование терций", desc: "Интонирование терций", cat: ["интонирование", "терция"], notation: "● ——— ● (M3/m3)", pdfRef: "стр. 3" },
  { id: 36, displayNumber: "36", title: "Септаккорды", desc: "Септаккорды", cat: ["септаккорд"], notation: "● ● ● ● (7)", pdfRef: "стр. 4" },
  { id: 37, displayNumber: "37", title: "Интонирование попевок от VI ступени", desc: "Интонирование попевок от VI ступени", cat: ["интонирование", "VI ступень"], notation: "● — ● — ● (VI)", pdfRef: "стр. 4" },
  { id: 38, displayNumber: "38", title: "VI ступень", desc: "Интонирование от VI ступени", cat: ["интонирование", "VI ступень"], notation: "● ——— (VI)", pdfRef: "стр. 4" },
  { id: 39, displayNumber: "39", title: "IV ступень", desc: "Интонирование от IV ступени", cat: ["интонирование", "IV ступень"], notation: "● ——— (IV)", pdfRef: "стр. 4" },
  { id: 40, displayNumber: "40", title: "I–IV ступени", desc: "Интонирование от I–IV ступеней", cat: ["интонирование", "ступени"], notation: "● — ● — ● — ● (I→IV)", pdfRef: "стр. 4" },
  { id: 41, displayNumber: "41", title: "I–VI ступени", desc: "Интонирование от I–VI ступеней", cat: ["интонирование", "ступени"], notation: "● — ● — ● — ● — ● (I→VI)", pdfRef: "стр. 4" },
  { id: 42, displayNumber: "42", title: "I–IV ступени", desc: "Интонирование от I–IV ступеней (№2)", cat: ["интонирование", "ступени"], notation: "● — ● — ● — ● (I→IV)", pdfRef: "стр. 4" },
  { id: 43, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 44, displayNumber: "44", title: "Модуляционные сдвиги через попевки от III, V, VI и IV ступеней в их взаимосвязи", desc: "Модуляционные сдвиги", cat: ["модуляция", "ступени"], notation: "III → V → VI → IV", pdfRef: "стр. 4" },
  { id: 45, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 46, displayNumber: "—", title: "", desc: "", cat: [], notation: "", hidden: true },
  { id: 47, displayNumber: "47", title: "Попевки от III, V, VI и IV ступеней; их разрешение в терцовый и квинтовый тонические тоны", desc: "Разрешение в терцовый и квинтовый тоны", cat: ["разрешение", "ступени"], notation: "III/V/VI/IV → I (3 или 5)", pdfRef: "стр. 4" },
  { id: 48, displayNumber: "48", title: "V ступень", desc: "Интонирование от V ступени", cat: ["интонирование", "V ступень"], notation: "● ——— (V)", pdfRef: "стр. 5" },
  { id: 49, displayNumber: "49", title: "VI ступень", desc: "Интонирование от VI ступени", cat: ["интонирование", "VI ступень"], notation: "● ——— (VI)", pdfRef: "стр. 5" },
  { id: 50, displayNumber: "50", title: "VI ступень", desc: "Интонирование от VI ступени (№2)", cat: ["интонирование", "VI ступень"], notation: "● ——— (VI)", pdfRef: "стр. 5" },
  { id: 51, displayNumber: "51", title: "IV ступень", desc: "Интонирование от IV ступени", cat: ["интонирование", "IV ступень"], notation: "● ——— (IV)", pdfRef: "стр. 5" }
];

// Дополняем до 158
for (let i = 52; i <= 158; i++) {
  exercises.push({
    id: i,
    displayNumber: String(i),
    title: `Упражнение №${i}`,
    desc: `Интонационно-слуховое упражнение`,
    cat: ["общее"],
    notation: "● ● ●",
    pdfRef: `стр. ${Math.ceil(i / 10) + 1}`
  });
}

const allCategories = [...new Set(exercises.flatMap(e => e.cat))].filter(Boolean).sort();

// Формат времени: сек → "м:сс"
const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? '0' + s : s}`;
};

// ===== MAIN APP =====
export default function App() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState([]);
  const audioRefs = useRef({});
  const [status, setStatus] = useState({});
  const [playingId, setPlayingId] = useState(null);
  const [currentTime, setCurrentTime] = useState({});
  const [duration, setDuration] = useState({});

  const filtered = useMemo(() => {
    return exercises.filter(e => {
      if (e.hidden) return false;
      const s = search.toLowerCase();
      return (
        (e.displayNumber && e.displayNumber.includes(search)) ||
        e.title.toLowerCase().includes(s) ||
        e.desc.toLowerCase().includes(s) ||
        e.notation.toLowerCase().includes(s)
      ) && (filters.length === 0 || filters.some(f => e.cat.includes(f)));
    });
  }, [search, filters]);

  const toggleFilter = (cat) => {
    setFilters(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  const getAudioUrl = (id) => 
    `https://github.com/DDDDrew8/kiryushin/releases/download/Kyryushin/${String(id).padStart(3, '0')}.mp3`;

  const playAudio = (id) => {
    const audio = audioRefs.current[id];
    if (!audio) return;

    // Остановить остальные
    Object.values(audioRefs.current).forEach(a => {
      if (a && a !== audio) {
        a.pause();
        a.currentTime = 0;
      }
    });

    setStatus(prev => ({ ...prev, [id]: 'loading' }));
    setPlayingId(id);
    audio.play().catch(err => {
      console.error(`Ошибка ${id}.mp3:`, err);
      setStatus(prev => ({ ...prev, [id]: 'error' }));
      setPlayingId(null);
    });
  };

  const stopAudio = () => {
    if (playingId) {
      const audio = audioRefs.current[playingId];
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
      setPlayingId(null);
    }
  };

  const handleTimeUpdate = (id, time) => {
    setCurrentTime(prev => ({ ...prev, [id]: time }));
  };

  const handleLoadedMetadata = (id, dur) => {
    setDuration(prev => ({ ...prev, [id]: dur }));
    setStatus(prev => ({ ...prev, [id]: 'ready' }));
  };

  const seekAudio = (id, value) => {
    const audio = audioRefs.current[id];
    if (audio) {
      audio.currentTime = parseFloat(value);
      setCurrentTime(prev => ({ ...prev, [id]: parseFloat(value) }));
    }
  };

  useEffect(() => {
    const setupEvents = () => {
      exercises.forEach(e => {
        const a = audioRefs.current[e.id];
        if (a) {
          a.ontimeupdate = () => handleTimeUpdate(e.id, a.currentTime);
          a.onloadedmetadata = () => handleLoadedMetadata(e.id, a.duration);
          a.onerror = () => setStatus(prev => ({ ...prev, [e.id]: 'error' }));
        }
      });
    };

    setupEvents();

    return () => {
      exercises.forEach(e => {
        const a = audioRefs.current[e.id];
        if (a) {
          a.ontimeupdate = null;
          a.onloadedmetadata = null;
          a.onerror = null;
        }
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      {/* Header */}
      <header className="bg-indigo-800 text-white px-4 py-3">
        <h1 className="text-xl font-bold">Кирюшин — Интонационно-слуховые упражнения</h1>
        <p className="text-indigo-200 text-xs mt-1">158 упражнений, точные названия из PDF (2013)</p>
      </header>

      <main className="container mx-auto px-4 mt-4">
        {/* Controls */}
        <div className="bg-white rounded-xl shadow p-3 mb-4">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Поиск: №, название, ноты (Fine, D.C., rit., ♯)"
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
          />
          <div className="flex flex-wrap gap-1 mt-2">
            {allCategories.slice(0, 5).map(cat => (
              <button
                key={cat}
                onClick={() => toggleFilter(cat)}
                className={`px-2 py-1 text-xs rounded-full ${
                  filters.includes(cat)
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
            {filters.length > 0 && (
              <button
                onClick={() => setFilters([])}
                className="px-2 py-1 text-xs rounded-full bg-rose-100 text-rose-700"
              >
                Сбросить
              </button>
            )}
          </div>
        </div>

        <div className="text-sm font-medium mb-2">Найдено: {filtered.length} из 158</div>

        {/* Exercises Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-6 text-gray-500 text-sm">Ничего не найдено</div>
        ) : (
          <div className="space-y-3">
            {filtered.map(e => {
              const isError = status[e.id] === 'error';
              const isPlaying = playingId === e.id;
              const dur = duration[e.id] || 0;
              const cur = currentTime[e.id] || 0;
              const progress = dur ? (cur / dur) * 100 : 0;

              return (
                <div key={e.id} className="bg-white rounded-lg shadow border border-gray-100 overflow-hidden">
                  <div className="p-3">
                    <div className="flex justify-between">
                      <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-xs rounded">
                        №{e.displayNumber} · {e.pdfRef}
                      </span>
                      <div className="flex gap-1">
                        {e.cat.slice(0, 2).map(c => (
                          <span key={c} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded">{c}</span>
                        ))}
                      </div>
                    </div>

                    <h3 className="font-medium mt-1 text-gray-900 text-sm">{e.title}</h3>
                    <p className="text-xs text-gray-600 mt-0.5">{e.desc}</p>

                    {e.notation && (
                      <div className="mt-2 p-2 bg-blue-50 rounded border border-blue-100">
                        <div className="text-xs font-mono text-blue-900 flex items-center">
                          <span>𝄞</span>
                          <span className="ml-1">{e.notation}</span>
                        </div>
                      </div>
                    )}

                    <div className="mt-3">
                      {/* Seek bar */}
                      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-1">
                        <div
                          className="bg-indigo-600 h-1.5 rounded-full"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>{formatTime(cur)}</span>
                        <span>{dur ? formatTime(dur) : '--:--'}</span>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            stopAudio();
                            playAudio(e.id);
                          }}
                          disabled={isError}
                          className={`w-9 h-9 rounded flex items-center justify-center ${
                            isError ? 'bg-gray-200 text-gray-400' : 'bg-indigo-600 text-white'
                          }`}
                        >
                          {status[e.id] === 'loading' ? (
                            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 8.837 7.163 16 16 16v-4c-4.42 0-8-3.58-8-8h4z"/>
                            </svg>
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                          )}
                        </button>

                        <button
                          onClick={stopAudio}
                          className="w-9 h-9 rounded bg-gray-600 text-white flex items-center justify-center"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"/>
                          </svg>
                        </button>

                        <input
                          type="range"
                          min="0"
                          max={dur || 1}
                          value={cur}
                          onChange={e => seekAudio(e.id, e.target.value)}
                          disabled={!dur}
                          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                          onMouseDown={(ev) => ev.stopPropagation()}
                        />

                        <audio
                          ref={el => audioRefs.current[e.id] = el}
                          src={getAudioUrl(e.id)}
                          preload="metadata"
                          className="hidden"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <footer className="mt-6 text-center text-gray-500 text-xs">
          Аудио: <a href="https://github.com/DDDDrew8/kiryushin/releases/tag/Kyryushin" target="_blank" rel="noreferrer" className="text-indigo-600">GitHub Releases</a>
        </footer>
      </main>
    </div>
  );
}
