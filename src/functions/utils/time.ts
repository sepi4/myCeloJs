import 'dayjs/locale/en'
import 'dayjs/locale/ru'
import dayjs from 'dayjs'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)
dayjs.extend(localizedFormat)

const durationFormatter = new Intl.DurationFormat('en', {
    style: 'digital',
    hours: '2-digit',
    hoursDisplay: 'always',
})

export function getTimeAgo(date: Date, language: string, withoutSuffix = false): string {
    return dayjs(date).locale(language).from(dayjs(), withoutSuffix)
}

// LL = localized long date (e.g. "March 14, 2026"), LT = time (e.g. "2:30 PM").
// The date is shown once when the game starts and ends on the same day.
export function getTimeRange(start: Date, end: Date, language: string): string {
    const s = dayjs(start).locale(language)
    const e = dayjs(end).locale(language)
    if (s.isSame(e, 'day')) {
        return `${s.format('LL LT')}–${e.format('LT')}`
    }
    return `${s.format('LL LT')} – ${e.format('LL LT')}`
}

export function getTime(ms: number): string {
    const totalSeconds = Math.trunc(ms / 1000)
    const hours = Math.trunc(totalSeconds / 3600)
    const minutes = Math.trunc((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    return durationFormatter.format({ hours, minutes, seconds })
}
