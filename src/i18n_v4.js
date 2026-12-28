(function(){
const X = {
'an_tw-fade':["Fade","Появление"],'an_tw-up':["Fade up","Снизу"],'an_tw-down':["Fade down","Сверху"],'an_tw-left':["Fade left","Справа"],'an_tw-right':["Fade right","Слева"],
'an_tw-scale95':["Scale 95","Масштаб 95"],'an_tw-scale50':["Scale 50","Масштаб 50"],'an_tw-modal':["Modal","Модальное"],'an_tw-slideover':["Slide-over","Выезд"],
'an_tw-spin':["spin","spin"],'an_tw-ping':["ping","ping"],'an_tw-pulse':["pulse","pulse"],'an_tw-bounce':["bounce","bounce"],
'tw_tw-fade':["opacity-0 → opacity-100","opacity-0 → opacity-100"],'tw_tw-up':["translate-y-4 opacity-0 → 0","translate-y-4 opacity-0 → 0"],'tw_tw-down':["-translate-y-4 opacity-0 → 0","-translate-y-4 opacity-0 → 0"],
'tw_tw-left':["translate-x-4 opacity-0 → 0","translate-x-4 opacity-0 → 0"],'tw_tw-right':["-translate-x-4 opacity-0 → 0","-translate-x-4 opacity-0 → 0"],'tw_tw-scale95':["scale-95 opacity-0 → scale-100","scale-95 opacity-0 → scale-100"],
'tw_tw-scale50':["scale-50 opacity-0 → scale-100","scale-50 opacity-0 → scale-100"],'tw_tw-modal':["Dialog panel: translate-y-4 scale-95 → 0","Панель диалога: translate-y-4 scale-95 → 0"],'tw_tw-slideover':["translate-x-full → translate-x-0","translate-x-full → translate-x-0"],
'tw_tw-spin':["animate-spin","animate-spin"],'tw_tw-ping':["animate-ping","animate-ping"],'tw_tw-pulse':["animate-pulse","animate-pulse"],'tw_tw-bounce':["animate-bounce","animate-bounce"],
twLoops:["Tailwind loops (animate-*)","Циклы Tailwind (animate-*)"],twDuration:["Tailwind duration-* (ms)","Tailwind duration-* (мс)"],twDelay:["Tailwind delay-* (ms)","Tailwind delay-* (мс)"],
ln_video:["Open video","Открыть видео"],thisVideo:["Plays this video full screen","Откроет это видео на весь экран"],noVideoYet:["Choose which video opens","Выберите, какое видео откроется"],videoFile:["Video file","Видеофайл"],
mediaUrlAsk:["Image or video link (https://…)","Ссылка на изображение или видео (https://…)"],linkedNotEmbedded:["Linked from the web: needs internet to show","Подключено по ссылке: для показа нужен интернет"],
galleries:["Galleries","Галереи"],gallery:["Gallery","Галерея"],el_gallery:["Gallery","Галерея"],gal_grid:["Grid","Сетка"],gal_masonry:["Masonry","Мозаика"],gal_thumbs:["Thumbnails","С миниатюрами"],gal_coverflow:["Cover flow","Cover flow"],gal_strip:["Filmstrip","Лента"],gal_stack:["Card stack","Стопка карточек"],
fromLink:["From link","По ссылке"],imageUrl:["Image link","Ссылка на изображение"],add:["Add","Добавить"],gap:["Gap","Отступ"],itemRadius:["Item corners","Скругление"],itemWidth:["Item width %","Ширина элемента %"],thumbSize:["Thumbnails %","Миниатюры %"],
lightboxOpt:["Open full screen","Открывать на весь экран"],galleryHint:["Images and videos (files or links). In the presentation: click to open full screen; cover flow, thumbnails and stack can be browsed with arrows.","Изображения и видео (файлы или ссылки). В презентации щелчок открывает на весь экран; cover flow, миниатюры и стопку можно листать стрелками."],
galLibHint:["Click images in the library to add them to the gallery","Щёлкайте изображения в библиотеке, чтобы добавить их в галерею"],ctxAddMedia:["Add images or videos","Добавить изображения или видео"]
};
for (const k in X){ const [en, ru] = X[k]; window.MKL[k] = [en, ru, en]; }
})();
