import type { Texts } from '../../i18n/useI18n'

interface ModelText {
  title: string
  trained: string
  testCaption: (rows: string, threshold: string) => string
  precision: string
  recall: string
  f1: string
  precisionHint: string
  recallHint: string
  f1Hint: string
  aucHint: string
  highRiskNote: string
  compareTitle: string
  compareSubtitle: (threshold: string) => string
  model: string
  trainTime: string
  chosen: string
  tunedNote: (parts: string) => string
  tunedPart: (model: string, threshold: string, recall: string) => string
  confusionTitle: string
  confusionSubtitle: (model: string) => string
  predicted: { normal: string; failure: string }
  actual: { normal: string; failure: string }
  cells: { tn: string; fp: string; fn: string; tp: string }
  confusionCaption: (tp: number, total: number, fp: number, fn: number) => string
  importanceTitle: string
  importanceSubtitle: string
  importanceShare: string
  missingModel: [string, string, string]
}

// Russian plural: 1 срабатывание, 3 срабатывания, 5 срабатываний
function plural(n: number, one: string, few: string, many: string) {
  const d10 = n % 10, d100 = n % 100
  if (d10 === 1 && d100 !== 11) return one
  return d10 >= 2 && d10 <= 4 && (d100 < 12 || d100 > 14) ? few : many
}

export const text: Texts<ModelText> = {
  ru: {
    title: 'Модель',
    trained: 'Обучена',
    testCaption: (rows, threshold) => `Показатели измерены только на отложенной тестовой выборке (${rows} записей), которую модель не видела при обучении. Порог решения — ${threshold}.`,
    precision: 'Точность',
    recall: 'Полнота',
    f1: 'F1',
    precisionHint: 'Доля верных тревог',
    recallHint: 'Цель ≥ 0,80',
    f1Hint: 'Баланс точности и полноты',
    aucHint: 'Цель ≥ 0,90',
    highRiskNote: 'Высокий риск (> 70%) означает, что модель ожидает отказ.',
    compareTitle: 'Сравнение моделей',
    compareSubtitle: (t) => `Все модели на тестовой выборке при пороге ${t}`,
    model: 'Модель',
    trainTime: 'Время обучения, с',
    chosen: 'Выбрана',
    tunedNote: (parts) => `Для справки, порог, подобранный на обучающих данных: ${parts}.`,
    tunedPart: (m, t, r) => `${m}: порог ${t}, полнота ${r}`,
    confusionTitle: 'Матрица ошибок',
    confusionSubtitle: (m) => `Модель ${m}, тестовая выборка`,
    predicted: { normal: 'Прогноз: Норма', failure: 'Прогноз: Отказ' },
    actual: { normal: 'Факт: Норма', failure: 'Факт: Отказ' },
    cells: { tn: 'Верно: норма', fp: 'Ложная тревога', fn: 'Пропущен отказ', tp: 'Верно: отказ' },
    confusionCaption: (tp, total, fp, fn) => `Найдено ${tp} из ${total} отказов, ${fp} ${plural(fp, 'ложное срабатывание', 'ложных срабатывания', 'ложных срабатываний')}. Пропущено отказов: ${fn}.`,
    importanceTitle: 'Важность признаков',
    importanceSubtitle: 'Какие показания сильнее всего влияют на прогноз',
    importanceShare: 'Доля важности',
    missingModel: ['Если модель не обучена, откройте раздел ', '«Администрирование»', ' и запустите переобучение.'],
  },
  en: {
    title: 'Model',
    trained: 'Trained',
    testCaption: (rows, threshold) => `Metrics are measured only on the held-out test set (${rows} rows) that the model did not see in training. Decision threshold: ${threshold}.`,
    precision: 'Precision',
    recall: 'Recall',
    f1: 'F1',
    precisionHint: 'Share of correct alarms',
    recallHint: 'Target ≥ 0.80',
    f1Hint: 'Balance of precision and recall',
    aucHint: 'Target ≥ 0.90',
    highRiskNote: 'High risk (> 70%) means the model expects a failure.',
    compareTitle: 'Model comparison',
    compareSubtitle: (t) => `All models on the test set at threshold ${t}`,
    model: 'Model',
    trainTime: 'Training time, s',
    chosen: 'Chosen',
    tunedNote: (parts) => `For reference, threshold tuned on training data: ${parts}.`,
    tunedPart: (m, t, r) => `${m}: threshold ${t}, recall ${r}`,
    confusionTitle: 'Confusion matrix',
    confusionSubtitle: (m) => `${m} model, test set`,
    predicted: { normal: 'Predicted: Normal', failure: 'Predicted: Failure' },
    actual: { normal: 'Actual: Normal', failure: 'Actual: Failure' },
    cells: { tn: 'Correct: normal', fp: 'False alarm', fn: 'Missed failure', tp: 'Correct: failure' },
    confusionCaption: (tp, total, fp, fn) => `Found ${tp} of ${total} failures, ${fp} false ${fp === 1 ? 'alarm' : 'alarms'}. Missed failures: ${fn}.`,
    importanceTitle: 'Feature importance',
    importanceSubtitle: 'Which readings influence the prediction most',
    importanceShare: 'Importance share',
    missingModel: ['If the model is not trained, open ', 'Administration', ' and retrain it.'],
  },
}
