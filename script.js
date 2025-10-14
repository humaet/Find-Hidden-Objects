/* game.js */
const CORRECT_SOUND = 'CorrectAnswer.mp3'; // <-- جایگزین کن: مسیر فایل صدای درست
const WRONG_SOUND = 'WrongAnswer.mp3';     // <-- جایگزین کن: مسیر فایل صدای غلط

// عناصر صفحه
const hotspots = Array.from(document.querySelectorAll('.hotspot'));
const itemList = document.getElementById('item-list');
const foundCountEl = document.getElementById('found-count');
const messageEl = document.getElementById('message');

let foundCount = 0;
const TOTAL = hotspots.length;
const foundItems = new Set();

// preload sounds
const correctAudio = new Audio(CORRECT_SOUND);
const wrongAudio = new Audio(WRONG_SOUND);
correctAudio.preload = 'auto';
wrongAudio.preload = 'auto';

// تابع کمکی برای علامت زدن در لیست کناری
function markItemFound(itemKey){
  const li = itemList.querySelector(`li[data-item="${itemKey}"]`);
  if(li && !li.classList.contains('found')){
    li.classList.add('found');
    const box = li.querySelector('.box');
    if(box) box.textContent = '✅';
  }
}

// وقتی روی hotspot کلیک شد
hotspots.forEach(h => {
  h.addEventListener('click', (ev) => {
    ev.stopPropagation(); // جلوی شناور شدن به سطح بالاتر
    const key = h.dataset.item;
    if(foundItems.has(key)){
      messageEl.textContent = 'این مورد قبلاً پیدا شده است.';
      return;
    }
    // مشخص کن درست یا غلط — در این نمونه همه hotspotها صحیح هستند
    // (اگر خواستی بعضی را نادرست قرار بدی، از data-correct استفاده کن)
    const isCorrect = true;

    if(isCorrect){
      h.classList.add('found');
      foundItems.add(key);
      foundCount++;
      foundCountEl.textContent = foundCount;
      markItemFound(key);
      messageEl.textContent = 'آفرین! مورد پیدا شد.';
      // صدا
      playAudioSafe(correctAudio);

      // اگر همه پیدا شد پیغام نهایی
      if(foundCount === TOTAL){
        setTimeout(()=> messageEl.textContent = 'تبریک! همه آیتم‌ها پیدا شد 🎉', 300);
      }
    } else {
      messageEl.textContent = 'اشتباه — آنجا چیزی نیست.';
      playAudioSafe(wrongAudio);
    }
  });
});

// کلیک روی فضای خالی (غلط)
document.getElementById('game-area').addEventListener('click', (e) => {
  // اگر روی یک hotspot کلیک نشده بود
  if(!e.target.classList.contains('hotspot')){
    messageEl.textContent = 'اینجا چیزی نبود 😅';
    playAudioSafe(wrongAudio);
  }
});

// تابع ایمن پخش صدا (برای جلوگیری از خطا زمانی که مرورگر پخش خودکار را بلاک می‌کند)
function playAudioSafe(audio){
  if(!audio) return;
  const p = audio.play();
  if(p !== undefined){
    p.catch(() => {
      // بعضی مرورگرها اجازه autoplay نمیدن؛ در این حالت صدا پخش نشه ولی بازی کار می‌کنه
      // (می‌تونیم در آینده با کلیک اول کاربر، صداها را از قبل resume کنیم)
    });
  }
}

/* اختیاری: فعال‌سازی آدرس‌دهی سریع با صفحه‌کلید (مثلاً برای تست) */
document.addEventListener('keydown', (e) => {
  if(e.key === 'r'){ // ریست ساده
    resetGame();
  }
});

function resetGame(){
  hotspots.forEach(h => h.classList.remove('found'));
  const lis = itemList.querySelectorAll('li');
  lis.forEach(li => {
    li.classList.remove('found');
    const box = li.querySelector('.box');
    if(box) box.textContent = '☐';
  });
  foundItems.clear();
  foundCount = 0;
  foundCountEl.textContent = foundCount;
  messageEl.textContent = 'بازی ریست شد.';
}
