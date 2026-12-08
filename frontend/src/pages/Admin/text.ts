import type { Texts } from '../../i18n/useI18n'

interface AdminText {
  title: string
  subtitle: string
  loginTitle: string
  loginCaption: string
  password: string
  enterPassword: string
  login: string
  logout: string
  currentModel: string
  trained: string
  model: string
  precision: string
  recall: string
  noModel: string
  retrainTitle: string
  retrainText: string
  fileHint: string
  retrain: string
  training: string
  retrainFailed: string
  updated: (name: string) => string
  result: (precision: string, recall: string, auc: string, trained: string) => string
}

export const text: Texts<AdminText> = {
  ru: {
    title: 'Администрирование',
    subtitle: 'Загрузка новых данных и переобучение модели',
    loginTitle: 'Вход администратора',
    loginCaption: 'Переобучение модели доступно только администратору',
    password: 'Пароль',
    enterPassword: 'Введите пароль.',
    login: 'Войти',
    logout: 'Выйти',
    currentModel: 'Текущая модель',
    trained: 'Обучена',
    model: 'Модель',
    precision: 'Точность',
    recall: 'Полнота',
    noModel: 'Запустите переобучение, чтобы создать модель.',
    retrainTitle: 'Переобучение модели',
    retrainText: 'Система заново обучит три модели (логистическая регрессия, случайный лес, LightGBM), сравнит их на тестовой выборке и сохранит лучшую. Можно загрузить новый файл с данными или переобучить на текущих.',
    fileHint: 'CSV с колонкой Machine failure. Без файла модель обучается на текущих данных',
    retrain: 'Переобучить модель',
    training: 'Идёт обучение… это займёт около 15 секунд',
    retrainFailed: 'Переобучение не выполнено',
    updated: (name) => `Модель обновлена: ${name}`,
    result: (p, r, auc, trained) => `Точность ${p}, полнота ${r}, ROC-AUC ${auc}. Обучена: ${trained}.`,
  },
  en: {
    title: 'Administration',
    subtitle: 'Upload new data and retrain the model',
    loginTitle: 'Administrator sign-in',
    loginCaption: 'Only the administrator can retrain the model',
    password: 'Password',
    enterPassword: 'Enter the password.',
    login: 'Sign in',
    logout: 'Sign out',
    currentModel: 'Current model',
    trained: 'Trained',
    model: 'Model',
    precision: 'Precision',
    recall: 'Recall',
    noModel: 'Run retraining to create a model.',
    retrainTitle: 'Retrain the model',
    retrainText: 'The system trains three models again (logistic regression, random forest, LightGBM), compares them on the test set and saves the best one. You can upload a new data file or retrain on the current data.',
    fileHint: 'CSV with a Machine failure column. Without a file, the current data is used',
    retrain: 'Retrain model',
    training: 'Training… this takes about 15 seconds',
    retrainFailed: 'Retraining failed',
    updated: (name) => `Model updated: ${name}`,
    result: (p, r, auc, trained) => `Precision ${p}, recall ${r}, ROC-AUC ${auc}. Trained: ${trained}.`,
  },
}
