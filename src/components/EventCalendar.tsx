import { useState } from 'react'
import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, Disc3, Star } from 'lucide-react'
import { agendaEntries, type AgendaEntry } from '../data/agenda'
import { brand, formatEventDate } from '../data/content'
import { assetUrl } from '../lib/assets'
import { ExternalAnchor } from './Primitives'
import './EventCalendar.css'

type Filter = 'all' | AgendaEntry['kind']
const filters: { value: Filter; label: string }[] = [{ value: 'all', label: 'Todos' }, { value: 'release', label: 'Estrenos' }, { value: 'event', label: 'Eventos' }]
const weekdays = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
const weekdayShort = ['LU', 'MA', 'MI', 'JU', 'VI', 'SÁ', 'DO']
const monthLabel = (month: string) => new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${month}-01T12:00:00Z`))
const longDate = (date: string) => new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`))

function localDate(now: Date) {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now)
  const value = (type: string) => parts.find(part => part.type === type)!.value
  return `${value('year')}-${value('month')}-${value('day')}`
}

function preferredDate(entries: AgendaEntry[], today: string) {
  return entries.find(entry => entry.date >= today)?.date ?? entries.at(-1)?.date ?? today
}

function changeMonth(month: string, direction: number) {
  const [year, number] = month.split('-').map(Number)
  const date = new Date(Date.UTC(year, number - 1 + direction, 1))
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`
}

function monthCells(month: string) {
  const [year, number] = month.split('-').map(Number)
  const first = (new Date(Date.UTC(year, number - 1, 1)).getUTCDay() + 6) % 7
  const length = new Date(Date.UTC(year, number, 0)).getUTCDate()
  return Array.from({ length: Math.ceil((first + length) / 7) * 7 }, (_, index) => {
    const day = index - first + 1
    return day > 0 && day <= length ? `${month}-${String(day).padStart(2, '0')}` : null
  })
}

export function EventCalendar({ now }: { now: Date }) {
  const today = localDate(now)
  const [filter, setFilter] = useState<Filter>('all')
  const [month, setMonth] = useState(() => preferredDate(agendaEntries, today).slice(0, 7))
  const [selectedDate, setSelectedDate] = useState<string | null>(() => preferredDate(agendaEntries, today))
  const entries = agendaEntries.filter(entry => filter === 'all' || entry.kind === filter)
  const selectedEntries = entries.filter(entry => entry.date === selectedDate)
  const cells = monthCells(month)
  const hasUpcoming = agendaEntries.some(entry => entry.date >= today)

  function selectMonth(value: string) {
    setMonth(value)
    setSelectedDate(entries.find(entry => entry.date.startsWith(value))?.date ?? null)
  }

  function selectFilter(value: Filter) {
    const date = preferredDate(agendaEntries.filter(entry => value === 'all' || entry.kind === value), today)
    setFilter(value)
    setMonth(date.slice(0, 7))
    setSelectedDate(date)
  }

  function selectDate(date: string) {
    setMonth(date.slice(0, 7))
    setSelectedDate(date)
  }

  return <section id="calendario" className="event-calendar" aria-labelledby="calendar-title">
    <div className="calendar-intro"><div><span className="event-directory-kicker"><CalendarDays size={12} aria-hidden="true" />ESTRENOS + EVENTOS</span><h3 id="calendar-title" aria-label="La agenda del 28."><span>Agenda</span><span className="calendar-title-number"><img src={assetUrl('images/brand-28.svg?v=2')} alt="28" width="497" height="390" /><span aria-hidden="true">.</span></span></h3></div><div className="calendar-filters" role="group" aria-label="Filtrar calendario">{filters.map(item => <button key={item.value} type="button" aria-pressed={filter === item.value} onClick={() => selectFilter(item.value)}>{item.label}</button>)}</div></div>
    <div className="calendar-layout">
      <div className="calendar-sheet"><div className="calendar-card">
      <div className="calendar-month-panel">
        <div className="calendar-toolbar"><div aria-live="polite"><span>{month < today.slice(0, 7) ? 'ARCHIVO' : month === today.slice(0, 7) ? 'MES ACTUAL' : 'PRÓXIMOS MESES'}</span><h4 id="calendar-month-label" aria-label={monthLabel(month)}><span>{monthLabel(month).split(' de ')[0]}</span><small>{month.slice(0, 4)}</small></h4></div><div className="calendar-month-actions"><button type="button" onClick={() => selectMonth(today.slice(0, 7))} aria-label="Ir al mes actual">Hoy</button><button type="button" onClick={() => selectMonth(changeMonth(month, -1))} aria-label="Mes anterior"><ChevronLeft size={18} aria-hidden="true" /></button><button type="button" onClick={() => selectMonth(changeMonth(month, 1))} aria-label="Mes siguiente"><ChevronRight size={18} aria-hidden="true" /></button></div></div>
        <table className="calendar-month" aria-labelledby="calendar-month-label"><thead><tr>{weekdays.map((day, index) => <th scope="col" key={day} abbr={day}>{weekdayShort[index]}</th>)}</tr></thead><tbody>{Array.from({ length: cells.length / 7 }, (_, row) => <tr key={row}>{cells.slice(row * 7, row * 7 + 7).map((date, column) => {
          const dates = entries.filter(entry => entry.date === date)
          const todayStar = date === today ? <Star className="calendar-today-star" aria-hidden="true" /> : null
          return <td key={date ?? `empty-${column}`} data-date={date ?? undefined} data-today={date === today || undefined}>{date ? dates.length > 0 ? <button type="button" className="calendar-marked-day" onClick={() => selectDate(date)} aria-pressed={selectedDate === date} aria-current={date === today ? 'date' : undefined} aria-label={`${longDate(date)}: ${dates.map(entry => entry.title).join(', ')}`}>{todayStar}<time dateTime={date}>{Number(date.slice(-2))}</time><span className="calendar-day-markers" aria-hidden="true">{[...new Set(dates.map(entry => entry.kind))].map(kind => <span key={kind} data-kind={kind} />)}</span></button> : <span className="calendar-plain-day">{todayStar}<time dateTime={date} aria-current={date === today ? 'date' : undefined}>{Number(date.slice(-2))}</time></span> : <span aria-hidden="true" />}</td>
        })}</tr>)}</tbody></table>
        <div className="calendar-legend" aria-label="Leyenda del calendario"><span><i data-kind="release" aria-hidden="true" />Estreno</span><span><i data-kind="event" aria-hidden="true" />Evento</span><span className="calendar-today-key">Estrella / hoy</span></div>
      </div>
      </div></div>
      <div className="calendar-date-panel" aria-live="polite" aria-atomic="true">
        {selectedEntries.length > 0 && selectedDate ? <><span className="calendar-detail-label">EN ESTA FECHA</span><h4>{longDate(selectedDate)}</h4>{selectedEntries.map(entry => <article className="calendar-entry" key={entry.id} data-kind={entry.kind}><div className="calendar-entry-tags"><span>{entry.kind === 'release' ? <Disc3 size={12} aria-hidden="true" /> : <CalendarDays size={12} aria-hidden="true" />}{entry.kind === 'release' ? 'ESTRENO' : 'EVENTO'}</span><span>{entry.date === today ? 'HOY' : entry.date > today ? 'ANUNCIADO' : entry.kind === 'release' ? 'ESTRENADO' : 'REALIZADO'}</span></div><h5>{entry.title}</h5><p>{entry.description}</p>{entry.external ? <ExternalAnchor className="calendar-entry-link" href={entry.href}>{entry.linkLabel}<ArrowUpRight size={15} aria-hidden="true" /></ExternalAnchor> : <a className="calendar-entry-link" href={entry.href}>{entry.linkLabel}<ArrowUpRight size={15} aria-hidden="true" /></a>}</article>)}</> : <div className="calendar-empty"><CalendarDays size={24} aria-hidden="true" /><h4>Este mes no tiene fechas confirmadas.</h4><p>Explora las fechas marcadas o vuelve al mes actual.</p></div>}
      </div>
    </div>
    <details className="calendar-dates"><summary>VER LAS {entries.length} FECHAS CONFIRMADAS</summary><div>{[...entries].reverse().map(entry => <button key={entry.id} type="button" onClick={() => selectDate(entry.date)} aria-pressed={entry.date === selectedDate} aria-label={`Ir a ${entry.title}, ${formatEventDate(entry.date)}`}><span data-kind={entry.kind}>{entry.kind === 'release' ? 'ESTRENO' : 'EVENTO'}</span><strong>{entry.title}</strong><time dateTime={entry.date}>{formatEventDate(entry.date)}</time></button>)}</div></details>
    <div className="calendar-footer"><p>{hasUpcoming ? 'Estrenos y eventos, en la misma agenda.' : 'Las próximas fechas se anunciarán aquí.'}</p><ExternalAnchor href={brand.instagram}>Entérate en Instagram<ArrowUpRight size={16} aria-hidden="true" /></ExternalAnchor></div>
  </section>
}
