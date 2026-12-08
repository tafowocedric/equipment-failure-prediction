import type { Texts } from '../../i18n/useI18n'

export const text: Texts<{
  title: string
  subtitle: string
  highRisk: (names: string) => string
  checkAdvice: string
  simulated: string
  total: string
  highShare: string
  hintLow: string
  hintMedium: string
  hintHigh: string
  riskFilter: string
  riskFilterAria: string
  typeFilter: string
  typeFilterAria: string
  emptyTitle: string
  emptyHint: string
  probability: string
  wear: string
  torque: string
  speed: string
  cardMeta: (type: string, time: string) => string
  openCharts: (name: string, risk: string) => string
  sheetMeta: (type: string, dateTime: string) => string
  failureProbability: string
  timeLabel: (time: string) => string
  sheetCaption: string
}> = {
  ru: {
    title: 'Обзор оборудования',
    subtitle: 'Текущее состояние станков и риск отказа по последним показаниям',
    highRisk: (names) => `Высокий риск отказа: ${names}.`,
    checkAdvice: 'Рекомендуется проверить оборудование.',
    simulated: 'Станки смоделированы для демонстрации. 10 000 показаний из набора данных AI4I 2020 разделены по порядку на 20 станков, по 500 показаний на каждый, одно показание каждые 10 минут. Последнее показание станка считается его текущим состоянием.',
    total: 'Всего станков',
    highShare: 'Доля высокого риска',
    hintLow: 'вероятность < 30%',
    hintMedium: '30–70%',
    hintHigh: 'вероятность > 70%',
    riskFilter: 'Риск',
    riskFilterAria: 'Фильтр по уровню риска',
    typeFilter: 'Тип продукции',
    typeFilterAria: 'Фильтр по типу продукции',
    emptyTitle: 'Нет станков с выбранными параметрами',
    emptyHint: 'Измените фильтр по риску или типу продукции.',
    probability: 'вероятность отказа',
    wear: 'Износ',
    torque: 'Момент',
    speed: 'Скорость',
    cardMeta: (type, time) => `Тип ${type} · обновлено в ${time}`,
    openCharts: (name, risk) => `${name}: ${risk}, открыть графики датчиков`,
    sheetMeta: (type, dateTime) => `вероятность отказа · тип ${type} · ${dateTime}`,
    failureProbability: 'Вероятность отказа',
    timeLabel: (time) => `Время: ${time}`,
    sheetCaption: 'Показания смоделированы на основе набора данных AI4I 2020 (последние 24 часа).',
  },
  en: {
    title: 'Equipment overview',
    subtitle: 'Current machine state and failure risk from the latest readings',
    highRisk: (names) => `High failure risk: ${names}.`,
    checkAdvice: 'Please inspect the equipment.',
    simulated: 'The machines are simulated for this demo. The 10 000 readings of the AI4I 2020 dataset are split in order into 20 machines of 500 readings each, one reading every 10 minutes. The newest reading of each machine is its current state.',
    total: 'Machines',
    highShare: 'High-risk share',
    hintLow: 'probability < 30%',
    hintMedium: '30–70%',
    hintHigh: 'probability > 70%',
    riskFilter: 'Risk',
    riskFilterAria: 'Filter by risk level',
    typeFilter: 'Product type',
    typeFilterAria: 'Filter by product type',
    emptyTitle: 'No machines match these filters',
    emptyHint: 'Change the risk or product type filter.',
    probability: 'failure probability',
    wear: 'Wear',
    torque: 'Torque',
    speed: 'Speed',
    cardMeta: (type, time) => `Type ${type} · updated at ${time}`,
    openCharts: (name, risk) => `${name}: ${risk}, open sensor charts`,
    sheetMeta: (type, dateTime) => `failure probability · type ${type} · ${dateTime}`,
    failureProbability: 'Failure probability',
    timeLabel: (time) => `Time: ${time}`,
    sheetCaption: 'Readings are simulated from the AI4I 2020 dataset (last 24 hours).',
  },
}
