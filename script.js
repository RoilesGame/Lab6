// ============ ЗАДАНИЕ 1: Возведение в степень ============
function pow(x, n) {
    if (n < 0) {
        return null;
    }
    if (n === 0) {
        return 1;
    }
    let result = 1;
    for (let i = 0; i < n; i++) {
        result *= x;
    }
    return result;
}

// ============ ЗАДАНИЕ 2: Нахождение НОД ============
function gcd(a, b) {
    // Алгоритм Евклида
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return Math.abs(a);
}

// ============ ЗАДАНИЕ 3: Наименьшая цифра ============
function minDigit(x) {
    let str = String(Math.abs(x));
    let digits = str.split('').map(Number);
    return Math.min(...digits);
}

// ============ ЗАДАНИЕ 4: Pluralization для русского языка ============
function pluralizeRecords(n) {
    // Русские правила для множественного числа
    let mod10 = n % 10;
    let mod100 = n % 100;

    let word;
    if (mod100 >= 11 && mod100 <= 19) {
        word = 'записей';
    } else if (mod10 === 1) {
        word = 'запись';
    } else if (mod10 >= 2 && mod10 <= 4) {
        word = 'записи';
    } else {
        word = 'записей';
    }

    return `В результате выполнения запроса было найдено ${n} ${word}`;
}

// ============ ЗАДАНИЕ 5: Числа Фибоначчи ============
function fibb(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;

    let prev = 0;
    let curr = 1;

    for (let i = 2; i <= n; i++) {
        let next = prev + curr;
        prev = curr;
        curr = next;
    }

    return curr;
}

// ============ Отображение результатов ============
function displayResults() {
    let html = '';

    // Задание 1: pow
    html += '<div class="task">';
    html += '<div class="task-title">1. Возведение в степень: pow(x, n)</div>';
    html += '<div class="example">pow(2, 3) = ' + pow(2, 3) + '</div>';
    html += '<div class="example">pow(5, 0) = ' + pow(5, 0) + '</div>';
    html += '<div class="example">pow(10, 2) = ' + pow(10, 2) + '</div>';
    html += '<div class="example">pow(3, 4) = ' + pow(3, 4) + '</div>';
    html += '</div>';

    // Задание 2: gcd
    html += '<div class="task">';
    html += '<div class="task-title">2. Нахождение НОД: gcd(a, b)</div>';
    html += '<div class="example">gcd(12, 8) = ' + gcd(12, 8) + '</div>';
    html += '<div class="example">gcd(48, 18) = ' + gcd(48, 18) + '</div>';
    html += '<div class="example">gcd(100, 50) = ' + gcd(100, 50) + '</div>';
    html += '<div class="example">gcd(17, 5) = ' + gcd(17, 5) + '</div>';
    html += '</div>';

    // Задание 3: minDigit
    html += '<div class="task">';
    html += '<div class="task-title">3. Наименьшая цифра: minDigit(x)</div>';
    html += '<div class="example">minDigit(52341) = ' + minDigit(52341) + '</div>';
    html += '<div class="example">minDigit(987654) = ' + minDigit(987654) + '</div>';
    html += '<div class="example">minDigit(543210) = ' + minDigit(543210) + '</div>';
    html += '<div class="example">minDigit(0) = ' + minDigit(0) + '</div>';
    html += '</div>';

    // Задание 4: pluralizeRecords
    html += '<div class="task">';
    html += '<div class="task-title">4. Pluralization: pluralizeRecords(n)</div>';
    html += '<div class="result">' + pluralizeRecords(0) + '</div>';
    html += '<div class="result">' + pluralizeRecords(1) + '</div>';
    html += '<div class="result">' + pluralizeRecords(2) + '</div>';
    html += '<div class="result">' + pluralizeRecords(5) + '</div>';
    html += '<div class="result">' + pluralizeRecords(11) + '</div>';
    html += '<div class="result">' + pluralizeRecords(21) + '</div>';
    html += '<div class="result">' + pluralizeRecords(25) + '</div>';
    html += '<div class="result">' + pluralizeRecords(101) + '</div>';
    html += '</div>';

    // Задание 5: Fibonacci
    html += '<div class="task">';
    html += '<div class="task-title">5. Числа Фибоначчи: fibb(n)</div>';
    html += '<div class="example">fibb(0) = ' + fibb(0) + '</div>';
    html += '<div class="example">fibb(1) = ' + fibb(1) + '</div>';
    html += '<div class="example">fibb(5) = ' + fibb(5) + '</div>';
    html += '<div class="example">fibb(10) = ' + fibb(10) + '</div>';
    html += '<div class="example">fibb(15) = ' + fibb(15) + '</div>';
    html += '<div class="example">fibb(20) = ' + fibb(20) + '</div>';
    html += '</div>';

    // Дополнительные примеры
    html += '<h2>Дополнительные примеры</h2>';

    html += '<div class="task">';
    html += '<div class="task-title">Таблица чисел Фибоначчи до 30-го члена</div>';
    let fibTable = '<div class="result">';
    for (let i = 0; i <= 30; i++) {
        fibTable += `F(${i}) = ${fibb(i)}${i < 30 ? ', ' : ''}`;
        if ((i + 1) % 5 === 0) {
            fibTable += '<br>';
        }
    }
    fibTable += '</div>';
    html += fibTable;
    html += '</div>';

    document.getElementById('results').innerHTML = html;
}

// Отображаем результаты при загрузке страницы
displayResults();

// ============ Интерфейс ввода переменных и запуск ============
function createControls() {
    const controls = document.getElementById('controls');

    let html = '';
    html += '<div class="control-block">';
    html += '<h2>Ввод переменных и запуск функций</h2>';

    // Inputs for pow
    html += '<div class="control">';
    html += '<label>pow: x = <input id="pow-x" type="number" value="2"></label> ';
    html += '<label>n = <input id="pow-n" type="number" value="3"></label>';
    html += '</div>';

    // Inputs for gcd
    html += '<div class="control">';
    html += '<label>gcd: a = <input id="gcd-a" type="number" value="12"></label> ';
    html += '<label>b = <input id="gcd-b" type="number" value="8"></label>';
    html += '</div>';

    // Input for minDigit
    html += '<div class="control">';
    html += '<label>minDigit: x = <input id="min-x" type="number" value="52341"></label>';
    html += '</div>';

    // Input for pluralizeRecords
    html += '<div class="control">';
    html += '<label>pluralizeRecords: n = <input id="plural-n" type="number" value="5"></label>';
    html += '</div>';

    // Input for fibb
    html += '<div class="control">';
    html += '<label>fibb: n = <input id="fibb-n" type="number" value="10"></label>';
    html += '</div>';

    html += '<div class="control">';
    html += '<button id="run-btn">Запустить с введёнными параметрами</button>';
    html += '</div>';

    html += '</div>';

    controls.innerHTML = html;

    document.getElementById('run-btn').addEventListener('click', runFromInputs);
}

function runFromInputs() {
    const results = [];

    // pow
    const powX = Number(document.getElementById('pow-x').value);
    const powN = Number(document.getElementById('pow-n').value);
    const powRes = pow(powX, powN);
    results.push(`<div class="example">pow(${powX}, ${powN}) = ${powRes}</div>`);

    // gcd
    const gcdA = Number(document.getElementById('gcd-a').value);
    const gcdB = Number(document.getElementById('gcd-b').value);
    const gcdRes = gcd(gcdA, gcdB);
    results.push(`<div class="example">gcd(${gcdA}, ${gcdB}) = ${gcdRes}</div>`);

    // minDigit
    const minX = Number(document.getElementById('min-x').value);
    const minRes = minDigit(minX);
    results.push(`<div class="example">minDigit(${minX}) = ${minRes}</div>`);

    // pluralizeRecords
    const pluralN = Number(document.getElementById('plural-n').value);
    const pluralRes = pluralizeRecords(pluralN);
    results.push(`<div class="example">pluralizeRecords(${pluralN}) = ${pluralRes}</div>`);

    // fibb
    const fibN = Number(document.getElementById('fibb-n').value);
    const fibRes = fibb(fibN);
    results.push(`<div class="example">fibb(${fibN}) = ${fibRes}</div>`);

    // Добавим результаты в начало существующей страницы
    let container = document.getElementById('results');
    let saved = container.innerHTML;
    container.innerHTML = '<div class="task"><div class="task-title">Результаты из введённых переменных</div>' + results.join('') + '</div>' + saved;
}

// Создаём контролы при загрузке
createControls();
