"""All user-facing texts in Russian and English. Used through app.i18n.tr()."""

MESSAGES = {
    # Errors (НФТ-8, НФТ-10, НФТ-14)
    "model_not_ready": {
        "ru": "Модель не найдена или повреждена. Переобучите модель в разделе «Администрирование».",
        "en": "The model is missing or damaged. Retrain it on the Admin page.",
    },
    "wrong_password": {
        "ru": "Неверный пароль администратора.",
        "en": "Wrong admin password.",
    },
    "machine_not_found": {
        "ru": "Станок «{machine_id}» не найден.",
        "en": "Machine \"{machine_id}\" not found.",
    },
    "data_file_not_found": {
        "ru": "Файл с данными для обучения не найден.",
        "en": "Training data file not found.",
    },
    # Uploaded CSV files (ФТ-2, НФТ-15)
    "csv_only": {
        "ru": "Нужен файл в формате CSV.",
        "en": "Please upload a CSV file.",
    },
    "file_too_big": {
        "ru": "Файл больше {mb} МБ.",
        "en": "The file is larger than {mb} MB.",
    },
    "cannot_read": {
        "ru": "Не удалось прочитать файл. Проверьте, что это CSV с запятыми.",
        "en": "Could not read the file. Check that it is a comma-separated CSV.",
    },
    "empty_file": {
        "ru": "Файл не содержит данных.",
        "en": "The file has no data.",
    },
    "row_error": {
        "ru": "Строка {number}: {message}",
        "en": "Row {number}: {message}",
    },
    "too_many_errors": {
        "ru": "Показаны первые ошибки, исправьте их и загрузите файл снова.",
        "en": "Only the first errors are shown. Fix them and upload the file again.",
    },
    "missing_columns": {
        "ru": "Нет обязательных столбцов: {columns}.",
        "en": "Missing required columns: {columns}.",
    },
    "need_target": {
        "ru": "Для обучения нужен столбец «Machine failure» (0 или 1).",
        "en": "Training needs the \"Machine failure\" column (0 or 1).",
    },
    "target_values": {
        "ru": "Столбец «Machine failure» должен содержать только 0 и 1.",
        "en": "The \"Machine failure\" column must contain only 0 and 1.",
    },
    "too_few_failures": {
        "ru": "Слишком мало отказов для обучения, нужно не меньше {count}.",
        "en": "Too few failures for training, at least {count} are needed.",
    },
    # One wrong value in a form or a CSV row (Т-10)
    "value_missing": {
        "ru": "{field}: значение не указано.",
        "en": "{field}: value is missing.",
    },
    "value_allowed": {
        "ru": "{field}: допустимые значения {allowed}.",
        "en": "{field}: allowed values are {allowed}.",
    },
    "value_gt": {
        "ru": "{field}: значение должно быть больше {bound}.",
        "en": "{field}: must be greater than {bound}.",
    },
    "value_ge": {
        "ru": "{field}: значение должно быть не меньше {bound}.",
        "en": "{field}: must be at least {bound}.",
    },
    "value_lt": {
        "ru": "{field}: значение должно быть меньше {bound}.",
        "en": "{field}: must be less than {bound}.",
    },
    "value_le": {
        "ru": "{field}: значение должно быть не больше {bound}.",
        "en": "{field}: must be at most {bound}.",
    },
    "value_number": {
        "ru": "{field}: нужно ввести число.",
        "en": "{field}: must be a number.",
    },
    "value_wrong": {
        "ru": "{field}: неверное значение.",
        "en": "{field}: invalid value.",
    },
    "or": {
        "ru": "или",
        "en": "or",
    },
    # Field names in error messages
    "field.machine_id": {
        "ru": "Станок",
        "en": "Machine",
    },
    "field.type": {
        "ru": "Тип продукции",
        "en": "Product type",
    },
    "field.air_temp_k": {
        "ru": "Температура воздуха",
        "en": "Air temperature",
    },
    "field.process_temp_k": {
        "ru": "Температура процесса",
        "en": "Process temperature",
    },
    "field.rpm": {
        "ru": "Скорость вращения",
        "en": "Rotational speed",
    },
    "field.torque_nm": {
        "ru": "Крутящий момент",
        "en": "Torque",
    },
    "field.tool_wear_min": {
        "ru": "Износ инструмента",
        "en": "Tool wear",
    },
    "field.risk": {
        "ru": "Уровень риска",
        "en": "Risk level",
    },
    # Prediction (ФТ-19, ФТ-20)
    "high_risk_warning": {
        "ru": "Внимание! Высокий риск отказа. Рекомендуется проверить оборудование.",
        "en": "Warning! High risk of failure. Please check the equipment.",
    },
    "above_normal": {
        "ru": "выше нормы",
        "en": "above normal",
    },
    "below_normal": {
        "ru": "ниже нормы",
        "en": "below normal",
    },
    # History export (ФТ-23)
    "column.created_at": {
        "ru": "Дата и время",
        "en": "Date and time",
    },
    "column.machine_id": {
        "ru": "Станок",
        "en": "Machine",
    },
    "column.type": {
        "ru": "Тип",
        "en": "Type",
    },
    "column.air_temp_k": {
        "ru": "Температура воздуха, K",
        "en": "Air temperature, K",
    },
    "column.process_temp_k": {
        "ru": "Температура процесса, K",
        "en": "Process temperature, K",
    },
    "column.rpm": {
        "ru": "Скорость вращения, об/мин",
        "en": "Rotational speed, rpm",
    },
    "column.torque_nm": {
        "ru": "Крутящий момент, Н·м",
        "en": "Torque, Nm",
    },
    "column.tool_wear_min": {
        "ru": "Износ инструмента, мин",
        "en": "Tool wear, min",
    },
    "column.probability": {
        "ru": "Вероятность отказа",
        "en": "Failure probability",
    },
    "column.risk": {
        "ru": "Уровень риска",
        "en": "Risk level",
    },
    "column.source": {
        "ru": "Источник",
        "en": "Source",
    },
    "risk.low": {
        "ru": "Низкий риск",
        "en": "Low risk",
    },
    "risk.medium": {
        "ru": "Средний риск",
        "en": "Medium risk",
    },
    "risk.high": {
        "ru": "Высокий риск",
        "en": "High risk",
    },
    "source.manual": {
        "ru": "Ручной ввод",
        "en": "Manual input",
    },
    "source.batch": {
        "ru": "Файл CSV",
        "en": "CSV file",
    },
}
