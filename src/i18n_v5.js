(function(){
const X = {
ui_dark:["Dark","Тёмный"],ui_mdark:["Medium dark","Средне-тёмный"],ui_mlight:["Medium light","Средне-светлый"],ui_light:["Light","Светлый"],uiThemeTip:["Interface colour","Цвет интерфейса"],uiTheme:["Interface colour","Цвет интерфейса"],
stripPos:["Strip position","Положение ленты"],stripSize:["Thumbnail size","Размер миниатюр"],pagesOverview:["Pages overview","Обзор страниц"],hideStrip:["Hide strip","Скрыть ленту"],stripBottom:["Under the canvas","Под холстом"],stripRight:["Right of the canvas","Справа от холста"],stripOff:["Hidden","Скрыта"],
stripHint:["Show the page strip again from View → Page strip","Вернуть ленту: Вид → Лента страниц"],pageStrip:["Page strip","Лента страниц"],nextPage:["Next page","Следующая страница"],prevPage:["Previous page","Предыдущая страница"],
imgStyles:["Image styles","Стили изображения"],is_original:["Original","Оригинал"],is_bw:["B&W","Ч/Б"],is_warm:["Warm","Тёплый"],is_cool:["Cool","Холодный"],is_vintage:["Vintage","Винтаж"],is_fade:["Faded","Выцветший"],is_dramatic:["Dramatic","Драматичный"],is_duotone:["Duotone","Дуотон"],is_noir:["Noir","Нуар"],is_vivid:["Vivid","Яркий"],is_soft:["Soft","Мягкий"],is_invert:["Invert","Инверсия"],
all:["All","Все"],emphasis:["Emphasis","Акцент"],preview:["Preview","Просмотр"],selected:["selected","выбрано"],navigation:["Navigation","Навигация"],
autoAdvance:["Auto-advance","Автопереход"],autoThisPage:["This page","Эта страница"],loopEnd:["Loop at the end","Зациклить в конце"],clickAdvance:["Click to advance","Переход по щелчку"],wheelNav:["Mouse wheel","Колесо мыши"],
progressStyle:["Progress","Прогресс"],pr_all:["Bar, dots and number","Полоса, точки и номер"],pr_bar:["Bar and number","Полоса и номер"],pr_dots:["Dots","Точки"],pr_number:["Number","Номер"],pr_none:["Hidden","Скрыт"],
controlsStyle:["Controls","Кнопки"],ctl_auto:["Standard","Стандартные"],ctl_minimal:["Minimal (corner)","Минимальные (в углу)"],ctl_hidden:["Hidden","Скрыты"],
direction:["Direction","Направление"],distance:["Distance","Дистанция"],presetEase:["Preset default","Как в пресете"],setDefault:["Set as default","По умолчанию"],
pageMotionTpl:["Page motion templates","Шаблоны анимации страницы"],order:["Order","Порядок"],ord_reading:["Reading order","Порядок чтения"],ord_left:["Left to right","Слева направо"],ord_center:["From the centre","От центра"],ord_size:["Largest first","Сначала крупные"],ord_random:["Random","Случайно"],
stagger:["Stagger","Шаг"],startDelay:["Start delay","Начальная задержка"],ptApplied:["Animated {n} elements","Анимировано элементов: {n}"],
textSplit:["Split text","Разбить текст"],words:["Words","Слова"],chars:["Letters","Буквы"],intensity:["Intensity","Сила"],repeat:["Repeat","Повтор"],
emphHint:["Starts after the entrance animation ends and keeps playing in Preview, Present and HTML.","Запускается после анимации появления и повторяется в просмотре, показе и HTML."],
timeline:["Timeline","Таймлайн"],timelineHint:["Click a name to select. Drag a bar to change when it starts.","Щёлкните имя, чтобы выбрать. Перетащите полосу, чтобы изменить время старта."],
'cat_m_fade':["Fade","Появление"],'cat_m_slide':["Slide","Выезд"],'cat_m_zoom':["Zoom","Масштаб"],'cat_m_rotate':["Rotate & 3D","Поворот и 3D"],'cat_m_bounce':["Bounce & spring","Пружина"],'cat_m_reveal':["Reveal","Раскрытие"],'cat_m_blur':["Blur & light","Размытие"],'cat_m_text':["Text","Текст"],
tr_dissolve:["Dissolve","Растворение"],tr_push:["Push","Сдвиг"],tr_uncover:["Uncover","Открытие"],tr_zoomOut:["Zoom out","Отдаление"],tr_scale:["Scale","Масштаб"],tr_morph:["Morph","Морф"],tr_door:["Door","Дверь"],tr_swap:["Swap","Смена"],tr_circle:["Circle","Круг"],tr_split:["Split","Разделение"],tr_diagonal:["Diagonal","Диагональ"]
};
for (const k in X){ const [en, ru] = X[k]; window.MKL[k] = [en, ru, en]; }
})();
