import type { Texts } from '../../i18n/useI18n'

export const text: Texts<{
  title: string
  subtitle: string
  download: string
  machine: string
  machineHint: string
  source: string
  shown: (n: number, formatted: string) => string
  columns: { date: string; machine: string; source: string; type: string; probability: string; risk: string }
  empty: { title: string; filtered: string; hint: string; hintFiltered: string; link: string; after: string }
}> = {
  ru: {
    title: 'История',
    subtitle: 'Все сохранённые прогнозы: дата, показания датчиков, вероятность отказа и уровень риска.',
    download: 'Скачать CSV',
    machine: 'Станок',
    machineHint: 'Например, Станок-01',
    source: 'Источник',
    // 1 запись, 2 записи, 5 записей
    shown: (n, f) => `Показано ${f} ${n % 10 === 1 && n % 100 !== 11 ? 'запись' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'записи' : 'записей'}`,
    columns: { date: 'Дата и время', machine: 'Станок', source: 'Источник', type: 'Тип', probability: 'Вероятность', risk: 'Риск' },
    empty: {
      title: 'История пока пуста',
      filtered: 'Записей с такими условиями нет',
      hint: 'Сделайте прогноз на странице ',
      hintFiltered: 'Измените фильтры или сделайте прогноз на странице ',
      link: '«Прогноз»',
      after: ', и он появится здесь.',
    },
  },
  en: {
    title: 'History',
    subtitle: 'All saved predictions: date, sensor readings, failure probability and risk level.',
    download: 'Download CSV',
    machine: 'Machine',
    machineHint: 'e.g. Machine-01',
    source: 'Source',
    shown: (n, f) => `Showing ${f} ${n === 1 ? 'record' : 'records'}`,
    columns: { date: 'Date and time', machine: 'Machine', source: 'Source', type: 'Type', probability: 'Probability', risk: 'Risk' },
    empty: {
      title: 'No history yet',
      filtered: 'No records match these filters',
      hint: 'Make a prediction on the ',
      hintFiltered: 'Change the filters or make a prediction on the ',
      link: 'Prediction',
      after: ' page and it will appear here.',
    },
  },
}
