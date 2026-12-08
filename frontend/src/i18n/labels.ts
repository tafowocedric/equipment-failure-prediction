import type { Risk } from '../api/types'

export type Lang = 'ru' | 'en'

// Shared words used on many pages; page-specific text lives next to each page in text.ts
export const LABELS = {
  ru: {
    risk: { low: 'Низкий риск', medium: 'Средний риск', high: 'Высокий риск' } as Record<Risk, string>,
    riskShort: { low: 'Низкий', medium: 'Средний', high: 'Высокий' } as Record<Risk, string>,
    sensors: {
      air_temp_k: 'Температура воздуха',
      process_temp_k: 'Температура процесса',
      rpm: 'Скорость вращения',
      torque_nm: 'Крутящий момент',
      tool_wear_min: 'Износ инструмента',
    },
    units: { air_temp_k: 'K', process_temp_k: 'K', rpm: 'об/мин', torque_nm: 'Н·м', tool_wear_min: 'мин' },
    features: {
      temp_diff_k: 'Разница температур',
      power_w: 'Мощность',
      wear_x_torque: 'Износ × момент',
      type_L: 'Тип L',
      type_M: 'Тип M',
      type_H: 'Тип H',
    },
    types: { L: 'L — низкое', M: 'M — среднее', H: 'H — высокое' },
    sources: { manual: 'Ручной ввод', batch: 'Файл CSV' },
    models: {} as Record<string, string>,
    direction: { above: 'выше нормы', below: 'ниже нормы' },
    machine: (id: string) => id,
    all: 'Все',
    nav: ['Обзор оборудования', 'Прогноз', 'История', 'Модель', 'Данные', 'Администрирование'],
    brand: 'Прогноз отказов',
    status: { checking: 'Проверка сервера…', ok: 'Сервер работает', noModel: 'Модель не обучена', down: 'Сервер недоступен' },
    theme: { label: 'Тема', light: 'Светлая тема', dark: 'Тёмная тема' },
    close: 'Закрыть',
    refresh: 'Обновить',
    fileDrop: { empty: 'Перетащите файл сюда или нажмите, чтобы выбрать', hint: 'CSV до 50 МБ', kb: 'КБ' },
    serverDown: 'Сервер недоступен. Запустите backend и обновите страницу.',
    unexpected: 'Непредвиденная ошибка.',
  },
  en: {
    risk: { low: 'Low risk', medium: 'Medium risk', high: 'High risk' } as Record<Risk, string>,
    riskShort: { low: 'Low', medium: 'Medium', high: 'High' } as Record<Risk, string>,
    sensors: {
      air_temp_k: 'Air temperature',
      process_temp_k: 'Process temperature',
      rpm: 'Rotational speed',
      torque_nm: 'Torque',
      tool_wear_min: 'Tool wear',
    },
    units: { air_temp_k: 'K', process_temp_k: 'K', rpm: 'rpm', torque_nm: 'N·m', tool_wear_min: 'min' },
    features: {
      temp_diff_k: 'Temperature difference',
      power_w: 'Power',
      wear_x_torque: 'Wear × torque',
      type_L: 'Type L',
      type_M: 'Type M',
      type_H: 'Type H',
    },
    types: { L: 'L — low', M: 'M — medium', H: 'H — high' },
    sources: { manual: 'Manual input', batch: 'CSV file' },
    // Model names come from the backend in Russian
    models: {
      'Логистическая регрессия': 'Logistic regression',
      'Случайный лес': 'Random forest',
      LightGBM: 'LightGBM',
    } as Record<string, string>,
    direction: { above: 'above normal', below: 'below normal' },
    // Machine names come from the backend as «Станок-01»
    machine: (id: string) => id.replace(/^Станок/, 'Machine'),
    all: 'All',
    nav: ['Equipment overview', 'Prediction', 'History', 'Model', 'Data', 'Administration'],
    brand: 'Failure prediction',
    status: { checking: 'Checking server…', ok: 'Server is running', noModel: 'Model not trained', down: 'Server unavailable' },
    theme: { label: 'Theme', light: 'Light theme', dark: 'Dark theme' },
    close: 'Close',
    refresh: 'Refresh',
    fileDrop: { empty: 'Drop a file here or click to choose one', hint: 'CSV up to 50 MB', kb: 'KB' },
    serverDown: 'Server unavailable. Start the backend and reload the page.',
    unexpected: 'Unexpected error.',
  },
}

export type Labels = (typeof LABELS)['ru']
