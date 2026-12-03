'use client'

import { useState } from 'react'
import { Check, Headphones, Play, Search } from 'lucide-react'

type Reciter = { identifier: string; name: string; englishName: string }

export default function QuranReciterLibrary({ reciters, selected, onSelect, onPlay, onSave }: {
  reciters: readonly Reciter[]
  selected: string
  onSelect: (identifier: string) => void
  onPlay: () => void
  onSave: () => void
}) {
  const [query, setQuery] = useState('')
  const normalize = (value: string) => value.normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g, '').replace(/[أإآٱ]/g, 'ا').toLowerCase().trim()
  const matches = reciters.filter(reciter => normalize(`${reciter.name} ${reciter.englishName}`).includes(normalize(query)))

  return <section className="quran-learning-card" aria-labelledby="quran-reciters-title">
    <div className="quran-section-heading is-compact">
      <span className="quran-heading-icon"><Headphones aria-hidden="true" /></span>
      <div><h2 id="quran-reciters-title">مكتبة القراء والاستماع</h2><p>اختر قارئًا للاستماع إلى السورة المفتوحة أو آية منها في المصحف.</p></div>
    </div>
    <label className="quran-search-field"><Search size={18} aria-hidden="true" /><span className="sr-only">البحث عن قارئ</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="ابحث عن اسم القارئ" /></label>
    <div className="quran-reciter-list" role="group" aria-label="اختيار القارئ">
      {matches.map(reciter => <button type="button" key={reciter.identifier} aria-pressed={selected === reciter.identifier} onClick={() => onSelect(reciter.identifier)}><span>{reciter.name}</span>{selected === reciter.identifier && <Check size={16} aria-hidden="true" />}</button>)}
      {!matches.length && <p className="quran-muted-copy">لا يوجد قارئ بهذا الاسم.</p>}
    </div>
    <div className="quran-inline-actions"><button type="button" onClick={onPlay}><Play size={15} />تشغيل السورة الحالية</button><button type="button" onClick={onSave}><Check size={15} />حفظ القارئ في إعداداتي</button></div>
  </section>
}
