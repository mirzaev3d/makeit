(function(){
const X = {
ui_light:["Light","Светлая"],ui_dark:["Dark","Тёмная"],nx_primary:["Main colour","Основной цвет"],nx_neutral:["Greys","Оттенок серого"],nx_radius:["Corners","Скругление"],
nx_slate:["Slate","Сланец"],nx_gray:["Gray","Серый"],nx_zinc:["Zinc","Цинк"],nx_neutralC:["Neutral","Чистый"],nx_stone:["Stone","Камень"],
cmd_t:["Search commands","Поиск команд"],cmd_ph:["Search commands, pages and templates…","Поиск команд, страниц и шаблонов…"],cmd_none:["Nothing found for “{q}”","По запросу «{q}» ничего не найдено"],cmd_tpl:["Templates","Шаблоны"],
cmd_go:["Choose","Выбрать"],cmd_run:["Run","Выполнить"],cmd_close:["Close","Закрыть"],
cat_nuxt:["Nuxt style","Стиль Nuxt"],th_nuxt:["Nuxt style","Стиль Nuxt"],
tpl_nx_saas:["SaaS product","SaaS-продукт"],tpl_nx_land:["Launch landing","Лендинг запуска"],tpl_nx_dash:["Dashboard report","Отчёт-дашборд"],tpl_nx_docs:["Guide and docs","Руководство"],tpl_nx_folio:["Portfolio","Портфолио"],tpl_nx_change:["Changelog and roadmap","Обновления и план"],tpl_nx_chat:["AI assistant pitch","Презентация ИИ-ассистента"],
lay_nxHero:["Hero with preview","Первый экран с превью"],lay_nxFeatures:["Feature grid","Сетка возможностей"],lay_nxPlans:["Three plans","Три тарифа"],lay_nxFaq:["Questions and answers","Вопросы и ответы"],lay_nxKpi:["Key figures and chart","Показатели и график"],lay_nxLog:["Changelog","Список обновлений"],lay_nxBoard:["Now, next, later","Сейчас, далее, потом"],lay_nxChat:["Chat","Диалог"]
};
for (const k in X){ const [en, ru] = X[k]; window.MKL[k] = [en, ru, en]; }
})();
