function showScreen(screenId) {
var screens = document.querySelectorAll('.screen');
for (var i = 0; i < screens.length; i++) {
screens[i].classList.add('hidden');
}
document.getElementById(screenId).classList.remove('hidden');
}

function checkAnswer(questionId, isCorrect) {
var block = document.getElementById(questionId);
var buttons = block.querySelectorAll('.quiz-btn');
for (var i = 0; i < buttons.length; i++) {
buttons[i].disabled = true;
}
if (isCorrect) {
block.style.borderColor = '#22c55e';
block.style.background = 'rgba(34,197,94,0.15)';
} else {
block.style.borderColor = '#ef4444';
block.style.background = 'rgba(239,68,68,0.15)';
}
}

function resetModal() {
document.getElementById('modal-grid-container').innerHTML = '';
document.getElementById('modal-advice-list').innerHTML = '';
document.getElementById('modal-advice').style.display = 'block';
document.getElementById('modal-title').textContent = '';
document.getElementById('modal-text').textContent = '';
}

// ===== КАРТОЧКИ ФАКТОВ =====
function openFact(key) {
resetModal();

var title = "";
var text = "";
var advice = [];

if (key == "emotion") {
    title = "Эмоциональный интеллект";
    text = "Дети учатся распознавать и выражать эмоции, глядя на родителей.";
    advice = ["Называйте эмоции вслух.", "Не запрещайте злиться.", "Помогайте называть чувства.", "Показывайте спокойствие."];
}
if (key == "selfesteem") {
    title = "Самооценка";
    text = "Поддержка и похвала формируют уверенность в себе на всю жизнь.";
    advice = ["Хвалите за усилия.", "Не сравнивайте с другими.", "Давайте посильные задачи.", "Говорите: Я люблю тебя любым."];
}
if (key == "study") {
    title = "Отношение к учёбе";
    text = "Если родители читают и интересуются, ребёнок тоже любит знания.";
    advice = ["Читайте вместе.", "Отвечайте на вопросы.", "Не превращайте учёбу в наказание.", "Хвалите за любопытство."];
}
if (key == "social") {
    title = "Социальные навыки";
    text = "Пример общения в семье становится моделью поведения.";
    advice = ["Показывайте уважение.", "Учите договариваться.", "Разбирайте конфликты спокойно.", "Поощряйте дружбу."];
}
if (key == "health") {
    title = "Физическое здоровье";
    text = "Привычки закладываются в семье.";
    advice = ["Гуляйте вместе.", "Готовьте здоровую еду.", "Соблюдайте режим сна.", "Меньше гаджетов."];
}
if (key == "values") {
    title = "Жизненные ценности";
    text = "Что родители считают важным, то и перенимает ребёнок.";
    advice = ["Будьте примером.", "Обсуждайте поступки.", "Поощряйте честность.", "Показывайте, что важно помогать."];
}

document.getElementById('modal-title').textContent = title;
document.getElementById('modal-text').textContent = text;

var list = document.getElementById('modal-advice-list');
for (var i = 0; i < advice.length; i++) {
    var li = document.createElement('li');
    li.textContent = advice[i];
    list.appendChild(li);
}

document.getElementById('fact-modal').classList.remove('hidden');
}

// ===== КАРТОЧКИ ВОЗРАСТОВ =====
function openAge(key) {
resetModal();

var title = "";
var text = "";
var advice = [];

if (key == "age0") {
    title = "0-3 года";
    text = "Закладывается базовое доверие к миру.";
    advice = ["Отвечайте на плач.", "Обнимайте.", "Соблюдайте режим.", "Ограждайте от ссор."];
}
if (key == "age3") {
    title = "3-7 лет";
    text = "Ребёнок копирует взрослых.";
    advice = ["Показывайте пример.", "Поощряйте самостоятельность.", "Читайте книги.", "Играйте вместе."];
}
if (key == "age7") {
    title = "7-12 лет";
    text = "Формируется самооценка и ответственность.";
    advice = ["Хвалите за старания.", "Не сравнивайте.", "Поручайте дела.", "Интересуйтесь друзьями."];
}
if (key == "ageTeen") {
    title = "Подростки";
    text = "Подросток ищет себя.";
    advice = ["Слушайте без осуждения.", "Давайте пространство.", "Не читайте переписки.", "Поддерживайте."];
}
if (key == "age18") {
    title = "18-25 лет";
    text = "Становление взрослой личности.";
    advice = ["Уважайте выбор.", "Помогайте советом.", "Признавайте взрослым.", "Сохраняйте контакт."];
}
if (key == "ageAdult") {
    title = "Взрослая жизнь";
    text = "Детский опыт влияет на свою семью.";
    advice = ["Осознавайте установки.", "Хвалите детей.", "Не повторяйте ошибки.", "Отпускайте обиды."];
}

document.getElementById('modal-title').textContent = title;
document.getElementById('modal-text').textContent = text;

var list = document.getElementById('modal-advice-list');
for (var i = 0; i < advice.length; i++) {
    var li = document.createElement('li');
    li.textContent = advice[i];
    list.appendChild(li);
}

document.getElementById('fact-modal').classList.remove('hidden');
}

// ===== ПОДДЕРЖКА И РИСКИ =====
function openPlusMinus(key) {
resetModal();
document.getElementById('modal-advice').style.display = 'none';

var items = [];

if (key == "support") {
    document.getElementById('modal-title').textContent = "Поддержка: 6 основ";
    document.getElementById('modal-text').textContent = "Когда родители поддерживают ребёнка, он растёт уверенным.";
    items = [
        { title: "Безопасность", text: "Ребёнок знает: дома его примут.", color: "#7c3aed", icon: "🛡️" },
        { title: "Самооценка", text: "Похвала даёт уверенность.", color: "#ec4899", icon: "😊" },
        { title: "Спокойствие", text: "Ребёнок учится выражать чувства.", color: "#06b6d4", icon: "💚" },
        { title: "Отношения", text: "Он умеет дружить и договариваться.", color: "#10b981", icon: "🤝" },
        { title: "Мотивация", text: "Интерес родителей передаётся.", color: "#f59e0b", icon: "📚" },
        { title: "Смелость", text: "Ребёнок не боится ошибок.", color: "#8b5cf6", icon: "🚀" }
    ];
}
if (key == "risks") {
    document.getElementById('modal-title').textContent = "Риски: 6 ошибок";
    document.getElementById('modal-text').textContent = "Как исправить типичные ошибки родителей:";
    items = [
        { title: "Гиперопека", text: "Давайте поручения и выбор.", color: "#dc2626", icon: "🚧" },
        { title: "Критика", text: "Хвалите за усилия.", color: "#b91c1c", icon: "💔" },
        { title: "Ссоры", text: "Решайте конфликты спокойно.", color: "#991b1b", icon: "⚡" },
        { title: "Равнодушие", text: "Интересуйтесь делами.", color: "#78350f", icon: "❄️" },
        { title: "Требования", text: "Ставьте реальные цели.", color: "#c2410c", icon: "📉" },
        { title: "Чувства", text: "Признавайте эмоции.", color: "#6b21a8", icon: "🔇" }
    ];
}

var container = document.getElementById('modal-grid-container');
var grid = document.createElement('div');
grid.className = 'photo-grid';

for (var i = 0; i < items.length; i++) {
    var item = items[i];

    var box = document.createElement('div');
    box.className = 'photo-item';

    var iconBox = document.createElement('div');
    iconBox.style.background = item.color;
    iconBox.style.height = '110px';
    iconBox.style.display = 'flex';
    iconBox.style.alignItems = 'center';
    iconBox.style.justifyContent = 'center';
    iconBox.style.fontSize = '45px';
    iconBox.textContent = item.icon;

    var textBox = document.createElement('div');
    textBox.className = 'photo-item-text';

    var h4 = document.createElement('h4');
    h4.textContent = item.title;

    var p = document.createElement('p');
    p.textContent = item.text;

    textBox.appendChild(h4);
    textBox.appendChild(p);
    box.appendChild(iconBox);
    box.appendChild(textBox);
    grid.appendChild(box);
}

container.appendChild(grid);
document.getElementById('fact-modal').classList.remove('hidden');
}

function closeFact() {
resetModal();
document.getElementById('fact-modal').classList.add('hidden');
}

document.getElementById('fact-modal').addEventListener('click', function(e) {
if (e.target === this) {
closeFact();
}
});

console.log("OK");
// ===== КАРТОЧКИ "КАК УЛУЧШИТЬ ОТНОШЕНИЯ" =====
function openImprove(key) {
resetModal();

var title = "";
var text = "";
var advice = [];

if (key == "time") {
    title = "15 минут в день";
    text = "Короткое, но качественное время с ребёнком важнее долгих часов с телефоном в руках. В эти минуты он чувствует, что важен.";
    advice = ["Уберите телефон.", "Смотрите в глаза.", "Спрашивайте о его дне.", "Делайте то, что нравится ему."];
}
if (key == "listen") {
    title = "Активное слушание";
    text = "Ребёнку важно быть услышанным. Активное слушание — это когда вы не перебиваете и показываете, что понимаете.";
    advice = ["Не перебивайте.", "Кивайте и повторяйте суть.", "Не спешите с советами.", "Спрашивайте: А что дальше?"];
}
if (key == "rules") {
    title = "Чёткие правила";
    text = "Дети чувствуют себя спокойнее, когда знают границы. Правила должны быть понятными и одинаковыми для всех.";
    advice = ["Формулируйте правила просто.", "Объясняйте причину.", "Будьте последовательны.", "Наказывайте без крика."];
}
if (key == "hugs") {
    title = "Объятия";
    text = "Тактильный контакт снижает уровень стресса и помогает ребёнку чувствовать себя любимым и защищённым.";
    advice = ["Обнимайте каждый день.", "Не стесняйтесь ласки.", "Обнимайте перед сном.", "Говорите тёплые слова."];
}
if (key == "hobby") {
    title = "Поддержка увлечений";
    text = "Когда родители интересуются хобби ребёнка, он чувствует поддержку и учится доводить начатое до конца.";
    advice = ["Спрашивайте о хобби.", "Смотрите его работы.", "Помогайте развивать навык.", "Не обесценивайте интерес."];
}
if (key == "example") {
    title = "Личный пример";
    text = "Дети копируют наше поведение. Если вы спокойны и добры, ребёнок перенимает это.";
    advice = ["Следите за своими словами.", "Будьте вежливы.", "Не кричите.", "Делайте то, что говорите."];
}

document.getElementById('modal-title').textContent = title;
document.getElementById('modal-text').textContent = text;

var list = document.getElementById('modal-advice-list');
for (var i = 0; i < advice.length; i++) {
    var li = document.createElement('li');
    li.textContent = advice[i];
    list.appendChild(li);
}

document.getElementById('fact-modal').classList.remove('hidden');
}
// ===== ПСИХОЛОГИ =====
function openPsycho(key) {
resetModal();

var title = "";
var text = "";
var advice = [];

if (key == "anna") {
    title = "Анна Смирнова";
    text = "Детский психолог с 12-летним опытом. Помогает родителям и детям находить общий язык, работает с тревожностью и самооценкой.";
    advice = ["Опыт: 12 лет", "Специализация: детско-родительские отношения", "Образование: МГУ, психология", "Контакты: +992 900 11 22 33, anna.psy@mail.ru"];
}
if (key == "dmitry") {
    title = "Дмитрий Ковалев";
    text = "Подростковый психолог. Помогает справляться с кризисами переходного возраста и выстраивать доверие с родителями.";
    advice = ["Опыт: 8 лет", "Специализация: подростковая психология", "Образование: СПбГУ, клиническая психология", "Контакты: +992 900 22 33 44, kovalev.psy@mail.ru"];
}
if (key == "elena") {
    title = "Елена Мюллер";
    text = "Семейный терапевт с 15-летним стажем. Работает с конфликтами в семье и помогает восстановить доверие.";
    advice = ["Опыт: 15 лет", "Специализация: семейная терапия", "Образование: РГГУ, семейный психолог", "Контакты: +992 900 33 44 55, muller.psy@mail.ru"];
}
if (key == "igor") {
    title = "Игорь Петров";
    text = "Психотерапевт, работает с поведением, агрессией и эмоциональной регуляцией у детей и подростков.";
    advice = ["Опыт: 10 лет", "Специализация: поведенческая терапия", "Образование: КФУ, психотерапевт", "Контакты: +992 900 44 55 66, petrov.psy@mail.ru"];
}
if (key == "maria") {
    title = "Мария Иванова";
    text = "Специалист по раннему развитию. Помогает с детскими кризисами, адаптацией и первыми правилами.";
    advice = ["Опыт: 7 лет", "Специализация: раннее развитие", "Образование: МПГУ, дошкольная психология", "Контакты: +992 900 55 66 77, ivanova.psy@mail.ru"];
}

document.getElementById('modal-title').textContent = title;
document.getElementById('modal-text').textContent = text;

var list = document.getElementById('modal-advice-list');
for (var i = 0; i < advice.length; i++) {
    var li = document.createElement('li');
    li.textContent = advice[i];
    list.appendChild(li);
}

document.getElementById('fact-modal').classList.remove('hidden');
}