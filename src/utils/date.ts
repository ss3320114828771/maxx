// utils/date.ts

// ========== DATE FORMATTING ==========

/**
 * Format date to string
 */
export function formatDate(date: Date | string | number, format: string = 'MM/DD/YYYY'): string {
  const d = new Date(date)
  if (isNaN(d.getTime())) return 'Invalid Date'

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const fullMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const fullDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

  const replacements: Record<string, string> = {
    'YYYY': d.getFullYear().toString(),
    'YY': d.getFullYear().toString().slice(-2),
    'MM': padZero(d.getMonth() + 1),
    'M': (d.getMonth() + 1).toString(),
    'MMM': months[d.getMonth()],
    'MMMM': fullMonths[d.getMonth()],
    'DD': padZero(d.getDate()),
    'D': d.getDate().toString(),
    'ddd': days[d.getDay()],
    'dddd': fullDays[d.getDay()],
    'HH': padZero(d.getHours()),
    'H': d.getHours().toString(),
    'hh': padZero(d.getHours() % 12 || 12),
    'h': (d.getHours() % 12 || 12).toString(),
    'mm': padZero(d.getMinutes()),
    'm': d.getMinutes().toString(),
    'ss': padZero(d.getSeconds()),
    's': d.getSeconds().toString(),
    'a': d.getHours() >= 12 ? 'pm' : 'am',
    'A': d.getHours() >= 12 ? 'PM' : 'AM'
  }

  return format.replace(/YYYY|YY|MMMM|MMM|MM|M|dddd|ddd|DD|D|HH|H|hh|h|mm|m|ss|s|a|A/g, 
    match => replacements[match] || match
  )
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: Date | string | number): string {
  const d = new Date(date)
  if (isNaN(d.getTime())) return 'Invalid Date'

  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)
  const diffMonth = Math.floor(diffDay / 30)
  const diffYear = Math.floor(diffDay / 365)

  if (diffSec < 10) return 'just now'
  if (diffSec < 60) return `${diffSec} seconds ago`
  if (diffMin < 60) return diffMin === 1 ? '1 minute ago' : `${diffMin} minutes ago`
  if (diffHour < 24) return diffHour === 1 ? '1 hour ago' : `${diffHour} hours ago`
  if (diffDay < 30) return diffDay === 1 ? 'yesterday' : `${diffDay} days ago`
  if (diffMonth < 12) return diffMonth === 1 ? 'last month' : `${diffMonth} months ago`
  return diffYear === 1 ? 'last year' : `${diffYear} years ago`
}

/**
 * Format time range
 */
export function formatTimeRange(start: Date | string | number, end: Date | string | number): string {
  const startDate = new Date(start)
  const endDate = new Date(end)
  
  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return 'Invalid Date Range'

  const sameDay = isSameDay(startDate, endDate)
  
  if (sameDay) {
    return `${formatDate(startDate, 'MMM D, YYYY')} · ${formatDate(startDate, 'h:mm A')} - ${formatDate(endDate, 'h:mm A')}`
  }
  
  return `${formatDate(startDate, 'MMM D, YYYY h:mm A')} - ${formatDate(endDate, 'MMM D, YYYY h:mm A')}`
}

// ========== DATE COMPARISON ==========

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1: Date | string | number, date2: Date | string | number): boolean {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate()
}

/**
 * Check if date is today
 */
export function isToday(date: Date | string | number): boolean {
  return isSameDay(date, new Date())
}

/**
 * Check if date is tomorrow
 */
export function isTomorrow(date: Date | string | number): boolean {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return isSameDay(date, tomorrow)
}

/**
 * Check if date is yesterday
 */
export function isYesterday(date: Date | string | number): boolean {
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  return isSameDay(date, yesterday)
}

/**
 * Check if date is in the past
 */
export function isPast(date: Date | string | number): boolean {
  return new Date(date) < new Date()
}

/**
 * Check if date is in the future
 */
export function isFuture(date: Date | string | number): boolean {
  return new Date(date) > new Date()
}

/**
 * Check if date is within range
 */
export function isWithinRange(date: Date | string | number, start: Date | string | number, end: Date | string | number): boolean {
  const d = new Date(date)
  const s = new Date(start)
  const e = new Date(end)
  
  return d >= s && d <= e
}

/**
 * Compare two dates
 */
export function compareDates(date1: Date | string | number, date2: Date | string | number): number {
  const d1 = new Date(date1).getTime()
  const d2 = new Date(date2).getTime()
  
  if (d1 < d2) return -1
  if (d1 > d2) return 1
  return 0
}

// ========== DATE MANIPULATION ==========

/**
 * Add days to date
 */
export function addDays(date: Date | string | number, days: number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

/**
 * Add months to date
 */
export function addMonths(date: Date | string | number, months: number): Date {
  const result = new Date(date)
  result.setMonth(result.getMonth() + months)
  return result
}

/**
 * Add years to date
 */
export function addYears(date: Date | string | number, years: number): Date {
  const result = new Date(date)
  result.setFullYear(result.getFullYear() + years)
  return result
}

/**
 * Start of day
 */
export function startOfDay(date: Date | string | number): Date {
  const result = new Date(date)
  result.setHours(0, 0, 0, 0)
  return result
}

/**
 * End of day
 */
export function endOfDay(date: Date | string | number): Date {
  const result = new Date(date)
  result.setHours(23, 59, 59, 999)
  return result
}

/**
 * Start of week (Sunday)
 */
export function startOfWeek(date: Date | string | number): Date {
  const result = new Date(date)
  const day = result.getDay()
  result.setDate(result.getDate() - day)
  return startOfDay(result)
}

/**
 * End of week (Saturday)
 */
export function endOfWeek(date: Date | string | number): Date {
  const result = new Date(date)
  const day = result.getDay()
  result.setDate(result.getDate() + (6 - day))
  return endOfDay(result)
}

/**
 * Start of month
 */
export function startOfMonth(date: Date | string | number): Date {
  const result = new Date(date)
  result.setDate(1)
  return startOfDay(result)
}

/**
 * End of month
 */
export function endOfMonth(date: Date | string | number): Date {
  const result = new Date(date)
  result.setMonth(result.getMonth() + 1)
  result.setDate(0)
  return endOfDay(result)
}

/**
 * Start of year
 */
export function startOfYear(date: Date | string | number): Date {
  const result = new Date(date)
  result.setMonth(0, 1)
  return startOfDay(result)
}

/**
 * End of year
 */
export function endOfYear(date: Date | string | number): Date {
  const result = new Date(date)
  result.setMonth(11, 31)
  return endOfDay(result)
}

// ========== DATE DIFFERENCES ==========

/**
 * Get difference in days
 */
export function diffInDays(date1: Date | string | number, date2: Date | string | number): number {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diffMs = Math.abs(d1.getTime() - d2.getTime())
  return Math.floor(diffMs / (1000 * 60 * 60 * 24))
}

/**
 * Get difference in hours
 */
export function diffInHours(date1: Date | string | number, date2: Date | string | number): number {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diffMs = Math.abs(d1.getTime() - d2.getTime())
  return Math.floor(diffMs / (1000 * 60 * 60))
}

/**
 * Get difference in minutes
 */
export function diffInMinutes(date1: Date | string | number, date2: Date | string | number): number {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diffMs = Math.abs(d1.getTime() - d2.getTime())
  return Math.floor(diffMs / (1000 * 60))
}

/**
 * Get difference in seconds
 */
export function diffInSeconds(date1: Date | string | number, date2: Date | string | number): number {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diffMs = Math.abs(d1.getTime() - d2.getTime())
  return Math.floor(diffMs / 1000)
}

/**
 * Get difference in months
 */
export function diffInMonths(date1: Date | string | number, date2: Date | string | number): number {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  return Math.abs((d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth()))
}

/**
 * Get difference in years
 */
export function diffInYears(date1: Date | string | number, date2: Date | string | number): number {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  return Math.abs(d2.getFullYear() - d1.getFullYear())
}

// ========== DATE VALIDATION ==========

/**
 * Check if date is valid
 */
export function isValidDate(date: any): boolean {
  if (!date) return false
  const d = new Date(date)
  return !isNaN(d.getTime())
}

/**
 * Parse date string
 */
export function parseDate(dateStr: string): Date | null {
  const date = new Date(dateStr)
  return isValidDate(date) ? date : null
}

/**
 * Get age from birth date
 */
export function getAge(birthDate: Date | string | number): number {
  const today = new Date()
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  return age
}

// ========== DATE RANGES ==========

/**
 * Get range of dates between two dates
 */
export function getDateRange(start: Date | string | number, end: Date | string | number): Date[] {
  const dates: Date[] = []
  const current = new Date(start)
  const last = new Date(end)
  
  while (current <= last) {
    dates.push(new Date(current))
    current.setDate(current.getDate() + 1)
  }
  
  return dates
}

/**
 * Get week days between two dates
 */
export function getWeekdaysInRange(start: Date | string | number, end: Date | string | number): Date[] {
  return getDateRange(start, end).filter(date => {
    const day = date.getDay()
    return day !== 0 && day !== 6 // Exclude weekends
  })
}

/**
 * Get weekends between two dates
 */
export function getWeekendsInRange(start: Date | string | number, end: Date | string | number): Date[] {
  return getDateRange(start, end).filter(date => {
    const day = date.getDay()
    return day === 0 || day === 6 // Include weekends
  })
}

// ========== CALENDAR HELPERS ==========

/**
 * Get days in month
 */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

/**
 * Get month calendar data
 */
export function getMonthCalendar(year: number, month: number): Array<Array<Date | null>> {
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = getDaysInMonth(year, month)
  
  const weeks: Array<Array<Date | null>> = []
  let week: Array<Date | null> = []
  
  // Fill empty days at start
  for (let i = 0; i < firstDay; i++) {
    week.push(null)
  }
  
  // Fill days of month
  for (let day = 1; day <= daysInMonth; day++) {
    week.push(new Date(year, month, day))
    
    if (week.length === 7) {
      weeks.push(week)
      week = []
    }
  }
  
  // Fill empty days at end
  if (week.length > 0) {
    while (week.length < 7) {
      week.push(null)
    }
    weeks.push(week)
  }
  
  return weeks
}

/**
 * Check if date is weekend
 */
export function isWeekend(date: Date | string | number): boolean {
  const day = new Date(date).getDay()
  return day === 0 || day === 6
}

/**
 * Check if date is weekday
 */
export function isWeekday(date: Date | string | number): boolean {
  return !isWeekend(date)
}

// ========== BUSINESS DAYS ==========

/**
 * Add business days (excluding weekends)
 */
export function addBusinessDays(date: Date | string | number, days: number): Date {
  let result = new Date(date)
  let addedDays = 0
  
  while (addedDays < days) {
    result.setDate(result.getDate() + 1)
    if (!isWeekend(result)) {
      addedDays++
    }
  }
  
  return result
}

/**
 * Get next business day
 */
export function getNextBusinessDay(date: Date | string | number): Date {
  const result = new Date(date)
  result.setDate(result.getDate() + 1)
  
  while (isWeekend(result)) {
    result.setDate(result.getDate() + 1)
  }
  
  return result
}

// ========== TIME HELPERS ==========

/**
 * Convert seconds to time string
 */
export function secondsToTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  
  const parts = []
  if (hours > 0) parts.push(`${hours}h`)
  if (minutes > 0) parts.push(`${minutes}m`)
  if (secs > 0 || parts.length === 0) parts.push(`${secs}s`)
  
  return parts.join(' ')
}

/**
 * Convert minutes to time string
 */
export function minutesToTime(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ''}`
  }
  return `${mins}m`
}

/**
 * Convert hours to time string
 */
export function hoursToTime(hours: number): string {
  const h = Math.floor(hours)
  const mins = Math.round((hours - h) * 60)
  
  if (h > 0) {
    return `${h}h ${mins > 0 ? `${mins}m` : ''}`
  }
  return `${mins}m`
}

// ========== HELPER FUNCTIONS ==========

function padZero(num: number): string {
  return num.toString().padStart(2, '0')
}

// ========== DATE CONSTANTS ==========

export const DAYS_OF_WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
export const MONTHS_OF_YEAR = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// ========== DEFAULT EXPORT ==========

export default {
  formatDate,
  formatRelativeTime,
  formatTimeRange,
  isSameDay,
  isToday,
  isTomorrow,
  isYesterday,
  isPast,
  isFuture,
  isWithinRange,
  compareDates,
  addDays,
  addMonths,
  addYears,
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfYear,
  endOfYear,
  diffInDays,
  diffInHours,
  diffInMinutes,
  diffInSeconds,
  diffInMonths,
  diffInYears,
  isValidDate,
  parseDate,
  getAge,
  getDateRange,
  getWeekdaysInRange,
  getWeekendsInRange,
  getDaysInMonth,
  getMonthCalendar,
  isWeekend,
  isWeekday,
  addBusinessDays,
  getNextBusinessDay,
  secondsToTime,
  minutesToTime,
  hoursToTime,
  DAYS_OF_WEEK,
  MONTHS_OF_YEAR,
  SHORT_DAYS,
  SHORT_MONTHS
}