"""Streamlit entry point. Run: streamlit run app.py"""
import streamlit as st

import api

st.set_page_config(page_title="Прогнозирование отказов", page_icon="🛠️", layout="wide")

PAGES = [
    st.Page("views/overview.py", title="Обзор оборудования", icon="🏭", default=True),
    st.Page("views/predict.py", title="Прогноз", icon="🔮"),
    st.Page("views/history.py", title="История", icon="🕘"),
    st.Page("views/model.py", title="Модель", icon="📊"),
    st.Page("views/data.py", title="Данные", icon="📁"),
    st.Page("views/admin.py", title="Администрирование", icon="🔒"),
]

# Server status in the sidebar, so a stopped backend is noticed at once
try:
    health = api.get("/health")
    st.sidebar.success("Сервер работает" if health["model_loaded"] else "Сервер работает, модель не обучена")
except api.ApiError as error:
    st.sidebar.error(error.messages[0])

st.navigation(PAGES).run()
