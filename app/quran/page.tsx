import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import QuranExperience from '@/components/quran/quran-experience'
import { isQuranLocale } from '@/lib/quran/i18n'
import { getQuranAdminContext } from '@/lib/quran/admin'

export const metadata: Metadata = {
  title: 'القرآن الكريم | بصيرة',
  description: 'اقرأ القرآن الكريم واستمع إليه مع ترجمات موثوقة، تفاسير، علامات مرجعية، متابعة قراءة، حفظ وختمة شخصية.',
  alternates: { canonical: '/quran' },
}

export default async function QuranPage({ searchParams }: { searchParams: Promise<{ surah?: string | string[]; ayah?: string | string[] }> }) {
  const [cookieStore, params, adminContext] = await Promise.all([cookies(), searchParams, getQuranAdminContext()])
  const localeValue = cookieStore.get('basseera-quran-language')?.value
  const initialLocale = isQuranLocale(localeValue) ? localeValue : 'ar'
  const theme = cookieStore.get('basseera-theme')?.value === 'light' ? 'light' : 'dark'
  const rawSurah = Array.isArray(params.surah) ? params.surah[0] : params.surah
  const requestedSurah = Number(rawSurah)
  const initialSurah = Number.isInteger(requestedSurah) && requestedSurah >= 1 && requestedSurah <= 114 ? requestedSurah : 1
  const rawAyah = Array.isArray(params.ayah) ? params.ayah[0] : params.ayah
  const requestedAyah = Number(rawAyah)
  const initialAyah = Number.isInteger(requestedAyah) && requestedAyah >= 1 && requestedAyah <= 286 ? requestedAyah : null

  return <QuranExperience initialLocale={initialLocale} initialTheme={theme} initialSurah={initialSurah} initialAyah={initialAyah} isAdmin={adminContext.authorized} />
}
