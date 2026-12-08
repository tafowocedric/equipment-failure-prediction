import type { Texts } from '../../i18n/useI18n'

interface DataText {
  title: string
  subtitle: string
  rows: string
  failures: string
  failureShare: string
  type: string
  typeHint: { L: string; M: string; H: string }
  sensorsTitle: string
  sensorsSubtitle: string
  sensor: string
  min: string
  max: string
  mean: string
  std: string
  modesTitle: string
  modesSubtitle: string
  modes: Record<string, string>
  cases: string
  checkTitle: string
  checkSubtitle: string
  check: string
  passed: string
  failed: string
  types: string
}

export const text: Texts<DataText> = {
  ru: {
    title: 'Данные',
    subtitle: 'Набор данных AI4I 2020 (UCI). Это синтетические данные, смоделированные по реальному фрезерному станку.',
    rows: 'Записей',
    failures: 'Отказов',
    failureShare: 'Доля отказов',
    type: 'Тип',
    typeHint: { L: 'Низкое качество', M: 'Среднее качество', H: 'Высокое качество' },
    sensorsTitle: 'Показания датчиков',
    sensorsSubtitle: 'Статистика по всем записям обучающего набора',
    sensor: 'Датчик',
    min: 'Мин',
    max: 'Макс',
    mean: 'Среднее',
    std: 'Ст. откл.',
    modesTitle: 'Виды отказов',
    modesSubtitle: 'Одна запись может иметь несколько видов отказа',
    modes: { TWF: 'Износ инструмента', HDF: 'Отвод тепла', PWF: 'Мощность', OSF: 'Перегрузка', RNF: 'Случайный отказ' },
    cases: 'Случаев',
    checkTitle: 'Проверить файл',
    checkSubtitle: 'Загрузите CSV с показаниями датчиков: система проверит колонки, типы и допустимые значения',
    check: 'Проверить',
    passed: 'Файл прошёл проверку',
    failed: 'Файл не прошёл проверку',
    types: 'Типы',
  },
  en: {
    title: 'Data',
    subtitle: 'AI4I 2020 dataset (UCI): synthetic data modelled on a real milling machine.',
    rows: 'Rows',
    failures: 'Failures',
    failureShare: 'Failure share',
    type: 'Type',
    typeHint: { L: 'Low quality', M: 'Medium quality', H: 'High quality' },
    sensorsTitle: 'Sensor readings',
    sensorsSubtitle: 'Statistics over all rows of the training set',
    sensor: 'Sensor',
    min: 'Min',
    max: 'Max',
    mean: 'Mean',
    std: 'Std. dev.',
    modesTitle: 'Failure modes',
    modesSubtitle: 'One row can have several failure modes',
    modes: { TWF: 'Tool wear failure', HDF: 'Heat dissipation failure', PWF: 'Power failure', OSF: 'Overstrain failure', RNF: 'Random failure' },
    cases: 'Cases',
    checkTitle: 'Check a file',
    checkSubtitle: 'Upload a CSV with sensor readings: the system checks columns, types and allowed values',
    check: 'Check',
    passed: 'The file passed the check',
    failed: 'The file did not pass the check',
    types: 'Types',
  },
}
