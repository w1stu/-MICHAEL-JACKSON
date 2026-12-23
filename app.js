const TRACKS=[{"title": "Wanna Be Startin' Somethin'", "subtitle": "Билет в стадион", "scene": "Золотые лучи, стадионные огни и силуэт в центре подиума.", "turn": "После окончания Wanna Be Startin' Somethin' и короткой паузы.", "audio": "02-wanna-be-startin-somethin.mp3"}, {"title": "This Place Hotel", "subtitle": "Отель теней", "scene": "Красно-чёрная гостиничная декорация, неоновые окна и длинные тени.", "turn": "После завершения This Place Hotel.", "audio": "03-this-place-hotel.mp3"}, {"title": "Another Part of Me", "subtitle": "Звёздный взлёт", "scene": "Серебристые панели, синие и белые лучи, звёздные точки.", "turn": "После завершения Another Part of Me.", "audio": "04-another-part-of-me.mp3"}, {"title": "I Just Can't Stop Loving You", "subtitle": "Золотой дуэт", "scene": "Мягкий золотой свет, звёздное небо и две световые дорожки.", "turn": "После завершения I Just Can't Stop Loving You.", "audio": "05-i-just-cant-stop-loving-you.mp3"}, {"title": "She's Out of My Life", "subtitle": "Одинокий свет", "scene": "Пустая сцена, один тёплый прожектор и дымка.", "turn": "После завершения She's Out of My Life.", "audio": "06-shes-out-of-my-life.mp3"}, {"title": "I Want You Back / The Love You Save / I'll Be There", "subtitle": "Motown memories", "scene": "Ретро-сцена Motown с цветными геометрическими панелями и винтажными лампами.", "turn": "После завершения всего попурри, не между его частями.", "audio": "07-jackson-5-medley.mp3"}, {"title": "Rock with You", "subtitle": "Зеркальный шар", "scene": "Фиолетовые и розовые огни, зеркальный шар.", "turn": "После завершения Rock with You.", "audio": "08-rock-with-you.mp3"}, {"title": "Human Nature", "subtitle": "Ночной город", "scene": "Ночное синее небо, огни небоскрёбов и серебряные звёзды.", "turn": "После завершения Human Nature.", "audio": "09-human-nature.mp3"}, {"title": "Smooth Criminal", "subtitle": "Нуарный клуб", "scene": "Нуарный клуб, белые вертикальные полосы, шляпа и белый сценический силуэт.", "turn": "После завершения Smooth Criminal.", "audio": "10-smooth-criminal.mp3"}, {"title": "Dirty Diana", "subtitle": "Красная арена", "scene": "Красные прожекторы, дым и электрические графические импульсы.", "turn": "После завершения Dirty Diana.", "audio": "11-dirty-diana.mp3"}, {"title": "Thriller", "subtitle": "Ночь Thriller", "scene": "Луна, готические ворота, оранжевые фонари, туман и танцующие тени.", "turn": "После завершения Thriller.", "audio": "12-thriller.mp3"}, {"title": "Bad Groove — instrumental band jam", "subtitle": "Музыкальная пауза", "scene": "Световые панели и пульсирующие линии; акцент на музыкантах.", "turn": "После завершения инструментального номера.", "audio": "13-bad-groove.mp3"}, {"title": "Working Day and Night", "subtitle": "Ритм города", "scene": "Индустриальная сцена, графические шестерёнки и янтарные лампы.", "turn": "После завершения Working Day and Night.", "audio": "14-working-day-and-night.mp3"}, {"title": "Beat It", "subtitle": "Улица Beat It", "scene": "Красно-синяя улица и две группы абстрактных танцевальных силуэтов.", "turn": "После завершения Beat It.", "audio": "15-beat-it.mp3"}, {"title": "Billie Jean", "subtitle": "Лунная дорожка", "scene": "Чёрная сцена, лунная дорожка из светящихся плиток и серебряный прожектор.", "turn": "После завершения Billie Jean.", "audio": "16-billie-jean.mp3"}, {"title": "Bad", "subtitle": "Король сцены", "scene": "Чёрно-серебряная сцена, красные боковые лучи и крупная типографика BAD.", "turn": "После завершения Bad.", "audio": "17-bad.mp3"}, {"title": "Man in the Mirror", "subtitle": "До новых встреч", "scene": "Золотой рассвет, зеркальные панели и мягкие огни зрителей.", "turn": "После Man in the Mirror и финального затемнения.", "audio": "18-man-in-the-mirror.mp3"}];const FACTS=["Справка: композиция открывает концертную программу Wembley 16 июля 1988 года.", "Эта песня известна также как Heartbreak Hotel; в программе Wembley она следует за открывающим номером.", "Композиция Another Part of Me вошла в альбом Bad и стала частью концертной программы тура.", "Баллада из альбома Bad. В концертной версии 16 июля 1988 года Майкл исполнял её вместе с Шерил Кроу.", "Одна из эмоциональных баллад раннего сольного периода Майкла. На сцене оставим только один прожектор.", "Попурри объединяет ранние хиты Jackson 5: I Want You Back, The Love You Save и I'll Be There.", "Композиция из альбома Off the Wall — мягкий диско-грув среди стадионного шоу.", "Human Nature — лирическая композиция из альбома Thriller.", "Номер из альбома Bad с характерной нуарной эстетикой.", "Рок-композиция из альбома Bad. Красный свет и дым подчёркивают динамику номера.", "Знаменитая заглавная композиция из Thriller. Готическая сцена — художественная отсылка к эстетике клипа.", "Инструментальный фрагмент Bad Groove / Band Jam — музыкальная передышка, а не отдельная песня.", "Working Day and Night впервые вышла на альбоме Off the Wall.", "Beat It — рок-хит с альбома Thriller. Сцена — абстрактная улица и танцевальное противостояние.", "Billie Jean — один из самых узнаваемых номеров Майкла. Сцена строится вокруг лунной дорожки.", "Заглавная песня альбома Bad приближает концерт к кульминации.", "Man in the Mirror завершает концерт Wembley 16 июля 1988 года как бис."];
const $=id=>document.getElementById(id),audio=$("audio");let n=0,finished=false;
const LOOKS = [
  "look-gold", "look-hotel", "look-silver", "look-ballad", "look-ballad",
  "look-motown", "look-disco", "look-blue", "look-smooth", "look-rock",
  "look-thriller", "look-band", "look-work", "look-beatit", "look-billie",
  "look-bad", "look-mirror"
];

function render(){
  finished=false;
  const t=TRACKS[n];
  $("counter").textContent=`ACT ${String(n+1).padStart(2,"0")} / ${TRACKS.length}`;
  $("act").textContent=`CONCERT ACT ${String(n+1).padStart(2,"0")}`;
  $("title").textContent=t.title;
  $("subtitle").textContent=t.subtitle;
  $("fact").textContent=FACTS[n];
  $("turn").textContent=t.subtitle+". "+t.turn;

  // A new costume is applied automatically on every song change.
  document.querySelector(".performer").className="performer "+LOOKS[n];

  $("status").textContent="Файл: audio/"+t.audio;
  $("next").disabled=true;
  $("progress").style.width="0%";
  audio.pause();
  audio.currentTime=0;
  audio.src="audio/"+t.audio;
  audio.load();
}
$("start").onclick=()=>{$("welcome").classList.add("hidden");$("show").classList.remove("hidden");render()};
$("play").onclick=async()=>{try{await audio.play();$("status").textContent="Воспроизведение"}catch(e){$("status").textContent="Добавьте легальный MP3 в папку audio с указанным именем."}};
$("pause").onclick=()=>audio.pause();$("volume").oninput=e=>audio.volume=+e.target.value;audio.volume=.8;
audio.ontimeupdate=()=>{if(audio.duration)$("progress").style.width=(audio.currentTime/audio.duration*100)+"%"};
audio.onended=()=>{finished=true;$("next").disabled=false;$("status").textContent="Выступление завершено — можно перевернуть страницу."};
audio.onerror=()=>{$("status").textContent="Файл не найден. Добавьте MP3 с указанным именем в audio/."};
$("next").onclick=()=>{if(!finished)return;if(n<TRACKS.length-1){n++;render()}else{$("show").classList.add("hidden");$("end").classList.remove("hidden")}};
$("restart").onclick=()=>{n=0;$("end").classList.add("hidden");$("welcome").classList.remove("hidden");audio.pause()};
render();
