(function(){
const X = {
rt_links:["Links","Связи"],lk_panel:["Links panel","Панель «Связи»"],lk_link:["PDF link","Связь с PDF"],
lk_placeH:["Place PDF in frame","Поместить PDF во фрейм"],lk_placeB:["Place","Поместить"],lk_asPages:["Add as new pages…","Добавить новыми страницами…"],lk_frames:["{n} frames selected","Выбрано фреймов: {n}"],
lk_fit:["Fitting","Подгонка"],lk_fKeep:["Keep as in the frame","Как сейчас во фрейме"],lk_fIn:["Show the whole page","Показать страницу целиком"],lk_fFill:["Fill the frame","Заполнить фрейм"],lk_fFrame:["Fit frame to the page","Фрейм по странице"],lk_next:["Next pages go to the next frames","Следующие страницы — в следующие фреймы"],
lk_inFrame:["Place PDF in frame","Поместить PDF во фрейм"],lk_inFrames:["Place PDF in frames","Поместить PDF во фреймы"],
lk_done:["{f} is placed and linked","{f} помещён и связан"],lk_doneCopy:["{f} is placed. This browser can’t watch the file.","{f} помещён. Этот браузер не может следить за файлом."],
lk_ok:["Linked","Связан"],lk_mod:["File changed","Файл изменён"],lk_gone:["File not found","Файл не найден"],lk_nopg:["Page is not in the file","Страницы нет в файле"],lk_ask:["Needs access","Нужен доступ"],lk_copy:["Saved copy","Сохранённая копия"],
lk_update:["Update","Обновить"],lk_updAll:["Update all ({n})","Обновить все ({n})"],lk_allow:["Allow access","Разрешить доступ"],lk_relink:["Relink","Найти файл"],lk_relinkAll:["Relink all frames ({n})","Найти файл для всех фреймов ({n})"],lk_newVer:["Choose new version","Выбрать новую версию"],lk_embed:["Embed (remove link)","Встроить (убрать связь)"],
lk_upd:["Updating PDF…","Обновление PDF…"],lk_updN:["Updated frames: {n}","Обновлено фреймов: {n}"],lk_fail:["Could not read the file. Relink it.","Не удалось прочитать файл. Укажите его заново."],lk_noPage:["{f} has no page {p}. The old picture stays.","В {f} нет страницы {p}. Осталась прежняя картинка."],lk_unl:["Link removed, the picture stays","Связь убрана, картинка осталась"],
lk_barMod:["{f} has changed","{f} изменён"],lk_barModN:["{n} linked PDFs have changed","Изменено связанных PDF: {n}"],lk_barAsk:["Linked PDFs waiting for access: {n}","Связанные PDF ждут доступа: {n}"],
lk_auto:["Update automatically when the file changes","Обновлять автоматически при изменении файла"],lk_empty:["Select a frame and place a PDF in it. The link to the file will appear here.","Выделите фрейм и поместите в него PDF. Связь с файлом появится здесь."],lk_on:["Page {n}","Страница {n}"],lk_master:["Master page","Мастер-страница"],
lk_copyHint:["“Saved copy” means the browser did not give access to the original file. After editing the PDF, choose its new version here. Live links work in Chrome and Edge when MakeIt.html is opened from your computer.","«Сохранённая копия» значит, что браузер не дал доступ к исходному файлу. После правки PDF выберите здесь новую версию. Живые связи работают в Chrome и Edge, если открыть MakeIt.html с компьютера."]
};
for (const k in X){ const [en, ru] = X[k]; window.MKL[k] = [en, ru, en]; }
})();
