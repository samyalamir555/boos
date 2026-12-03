'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { BookOpen, Bookmark, Search } from 'lucide-react'

const topics = [
  { title: 'الإيمان والتوحيد', refs: [[112, 1], [2, 285], [21, 25]] },
  { title: 'الأخلاق والآداب', refs: [[68, 4], [49, 11], [16, 90]] },
  { title: 'الصبر والتوبة', refs: [[2, 153], [39, 53], [3, 135]] },
  { title: 'الرحمة والتسامح', refs: [[7, 156], [24, 22], [41, 34]] },
  { title: 'الأسرة والعلاقات', refs: [[17, 23], [30, 21], [31, 14]] },
  { title: 'قصص الأنبياء', refs: [[12, 4], [21, 87], [28, 7]] },
  { title: 'الجنة والنار', refs: [[3, 133], [39, 73], [67, 6]] },
  { title: 'اليوم الآخر', refs: [[99, 1], [99, 7], [99, 8]] },
  { title: 'الرزق والعمل', refs: [[51, 58], [62, 10], [53, 39]] },
  { title: 'الدعاء والذكر', refs: [[2, 186], [13, 28], [40, 60]] },
]

type Surah = { number: number; name: string; ayahs: { number: number; numberInSurah: number; text: string }[] }
const fetchSurahs = async (urls: string[]) => Promise.all(urls.map(async url => {
  const response = await fetch(url)
  if (!response.ok) throw new Error('تعذر تحميل الآيات')
  return response.json() as Promise<Surah>
}))

export default function QuranTopics({ onOpen, onBookmark }: { onOpen: (surah: number, ayah: number) => void; onBookmark: (surah: number, ayah: number) => void }) {
  const [active, setActive] = useState(0)
  const [query, setQuery] = useState('')
  const topic = topics[active]
  const urls = [...new Set(topic.refs.map(([surah]) => `/api/quran/${surah}`))]
  const { data, error, isLoading } = useSWR<Surah[]>(urls, fetchSurahs)
  return <section className="quran-learning-card quran-topic-explorer" aria-labelledby="quran-topics-heading">
    <div className="quran-section-heading is-compact"><span className="quran-heading-icon"><Search aria-hidden="true" /></span><div><h2 id="quran-topics-heading">موضوعات القرآن</h2><p>استكشف آيات مختارة بحسب الموضوع، ثم افتح الآية لتقرأ تفسيرها.</p></div></div>
    <label className="quran-search-field"><Search size={18} aria-hidden="true" /><span className="sr-only">البحث عن موضوع</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="ابحث عن موضوع" /></label>
    <div className="quran-topic-grid" role="group" aria-label="الموضوعات">{topics.map((item, index) => item.title.includes(query.trim()) && <button type="button" key={item.title} aria-pressed={active === index} onClick={() => setActive(index)}><span>{item.title}</span><small>{item.refs.length} آيات مختارة</small></button>)}</div>
    <div className="quran-topic-verses" aria-live="polite"><h3>{topic.title}</h3>{isLoading && <p>جارٍ تحميل الآيات…</p>}{error && <p role="alert">تعذر تحميل الآيات، يرجى المحاولة لاحقًا.</p>}{topic.refs.map(([surahNumber, ayahNumber]) => {
      const surah = data?.find(item => item.number === surahNumber)
      const ayah = surah?.ayahs.find(item => item.numberInSurah === ayahNumber)
      if (!surah || !ayah) return null
      return <article key={`${surahNumber}:${ayahNumber}`} className="quran-reflection-entry"><p lang="ar" dir="rtl" className="quran-topic-verse">{ayah.text}</p><strong>{surah.name} · الآية {ayahNumber}</strong><div className="quran-inline-actions"><button type="button" onClick={() => onOpen(surahNumber, ayahNumber)}><BookOpen size={15} aria-hidden="true" />فتح الآية والتفسير</button><button type="button" onClick={() => onBookmark(surahNumber, ayahNumber)}><Bookmark size={15} aria-hidden="true" />حفظ في المفضلة</button></div></article>
    })}</div>
  </section>
}
