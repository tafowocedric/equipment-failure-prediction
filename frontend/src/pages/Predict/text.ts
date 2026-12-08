import type { Texts } from '../../i18n/useI18n'

export const text: Texts<{
  title: string
  subtitle: string
  modes: { single: string; batch: string; label: string }
  form: { title: string; subtitle: string; machine: string; optional: string; machineHint: string; type: string; submit: string; normal: string; worn: string; invalid: string }
  result: { title: string; empty: string; saved: string; probability: string; warningTitle: string; warning: string }
  unusual: { title: string; reading: (value: string, mean: string, direction: string) => string; caption: string }
  batch: { fileTitle: string; fileSubtitle: string; run: string; failed: string; rows: string; share: string; topTitle: string; topSubtitle: (n: string) => string; download: string; machine: string; type: string; probability: string; risk: string; row: string; rowName: (n: number) => string; fileName: string }
}> = {
  ru: {
    title: 'Прогноз',
    subtitle: 'Модель оценивает вероятность отказа станка. Риск: низкий — меньше 30%, средний — от 30 до 70%, высокий — больше 70% (ожидается отказ).',
    modes: { single: 'Один станок', batch: 'Файл CSV', label: 'Режим прогноза' },
    form: {
      title: 'Показания станка',
      subtitle: 'Введите значения датчиков или выберите пример.',
      machine: 'Станок',
      optional: '(необязательно)',
      machineHint: 'Например, Станок-01',
      type: 'Тип продукции',
      submit: 'Рассчитать риск',
      normal: 'Нормальный режим',
      worn: 'Изношенный станок',
      invalid: 'Проверьте введённые данные',
    },
    result: {
      title: 'Результат',
      empty: 'Введите показания и нажмите «Рассчитать риск».',
      saved: 'Прогноз сохранён в истории.',
      probability: 'вероятность отказа',
      warningTitle: 'Внимание',
      warning: 'Высокий риск отказа. Остановите станок и проверьте его, в первую очередь — необычные показания ниже.',
    },
    unusual: {
      title: 'Необычные показания',
      reading: (value, mean, direction) => `${value} при норме ${mean} — ${direction}`,
      caption: 'Отклонение от нормальной работы станков (z-оценка).',
    },
    batch: {
      fileTitle: 'Файл с показаниями',
      fileSubtitle: 'Нужны столбцы: Type, Air temperature [K], Process temperature [K], Rotational speed [rpm], Torque [Nm], Tool wear [min].',
      run: 'Рассчитать для файла',
      failed: 'Файл не обработан',
      rows: 'Строк',
      share: 'Доля высокого риска',
      topTitle: 'Станки с наибольшим риском',
      topSubtitle: (n) => `Показаны ${n} строк с самой высокой вероятностью отказа. Результаты сохранены в истории.`,
      download: 'Скачать CSV',
      machine: 'Станок',
      type: 'Тип',
      probability: 'Вероятность',
      risk: 'Риск',
      row: 'Строка',
      rowName: (n) => `Строка ${n}`,
      fileName: 'prognoz_rezultaty.csv',
    },
  },
  en: {
    title: 'Prediction',
    subtitle: 'The model estimates the probability that a machine fails. Risk: low — under 30%, medium — 30 to 70%, high — over 70% (failure expected).',
    modes: { single: 'One machine', batch: 'CSV file', label: 'Prediction mode' },
    form: {
      title: 'Machine readings',
      subtitle: 'Enter sensor values or pick an example.',
      machine: 'Machine',
      optional: '(optional)',
      machineHint: 'e.g. Machine-01',
      type: 'Product type',
      submit: 'Calculate risk',
      normal: 'Normal operation',
      worn: 'Worn machine',
      invalid: 'Check the entered values',
    },
    result: {
      title: 'Result',
      empty: 'Enter readings and press «Calculate risk».',
      saved: 'The prediction is saved in the history.',
      probability: 'failure probability',
      warningTitle: 'Warning',
      warning: 'High failure risk. Stop the machine and inspect it, starting with the unusual readings below.',
    },
    unusual: {
      title: 'Unusual readings',
      reading: (value, mean, direction) => `${value} vs normal ${mean} — ${direction}`,
      caption: 'Deviation from normal machine operation (z-score).',
    },
    batch: {
      fileTitle: 'File with readings',
      fileSubtitle: 'Required columns: Type, Air temperature [K], Process temperature [K], Rotational speed [rpm], Torque [Nm], Tool wear [min].',
      run: 'Calculate for file',
      failed: 'The file was not processed',
      rows: 'Rows',
      share: 'High-risk share',
      topTitle: 'Machines with the highest risk',
      topSubtitle: (n) => `Showing ${n} rows with the highest failure probability. Results are saved in the history.`,
      download: 'Download CSV',
      machine: 'Machine',
      type: 'Type',
      probability: 'Probability',
      risk: 'Risk',
      row: 'Row',
      rowName: (n) => `Row ${n}`,
      fileName: 'prediction_results.csv',
    },
  },
}
