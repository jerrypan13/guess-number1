/* ===== 数字猜猜看 · 游戏规则 =====
   这里放的是"游戏怎么运行"的代码。
   有 3 个 ★ 改造点，等你学会提交（commit）以后，可以一个个改着玩。
*/

// ★ 改造点 1：游戏的数字范围。想让游戏简单一点，就把 MAX 改成 50。
const MIN = 1.5;
const MAX = 1.9;

// ★ 改造点 2：一共可以猜几次。改大一点就更容易赢。
const MAX_TRIES =10.5;

// 下面这些是"游戏状态"，不用改
let secret = 0;   // 电脑心里想的那个数字
let left = 0;     // 还剩几次机会
let over = false; // 游戏是不是结束了

// 找到页面上的几个元素，方便后面操作它们
const inputEl = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const restartBtn = document.getElementById('restartBtn');
const hintEl = document.getElementById('hint');
const leftEl = document.getElementById('left');
const triesEl = document.getElementById('tries');
const historyEl = document.getElementById('history');

// 开始（或重新开始）一局游戏
function startGame() {
  secret = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN; // 随机抽一个数字
  left = MAX_TRIES;
  over = false;
  triesEl.textContent = MAX_TRIES;
  leftEl.textContent = left;
  historyEl.innerHTML = '';
  hintEl.textContent = '按下按钮或按回车键开始吧。';
  hintEl.className = 'hint';
  inputEl.value = '';
  inputEl.focus();
}

// 猜一次
function makeGuess() {
  if (over) return; // 结束了就不再判断

  const value = Number(inputEl.value);
  // 先检查输入是不是一个符合范围的数字
  if (!inputEl.value || Number.isNaN(value) || !Number.isInteger(value) || value < MIN || value > MAX) {
    hintEl.textContent = `请输入 ${MIN} 到 ${MAX} 之间的整数哦。`;
    hintEl.className = 'hint bad';
    return;
  }

  left = left - 1;
  leftEl.textContent = left;

  let kind = '';
  if (value > secret) {
    hintEl.textContent = `${value} 太大了，往小一点猜。`;
    hintEl.className = 'hint';
    kind = 'high';
  } else if (value < secret) {
    hintEl.textContent = `${value} 太小了，往大一点猜。`;
    hintEl.className = 'hint';
    kind = 'low';
  } else {
    hintEl.textContent = `猜对啦！答案就是 ${secret}，你用了 ${MAX_TRIES - left} 次。`;
    hintEl.className = 'hint ok';
    over = true;
  }

  // 把这次猜的数字记到下面的小标签里
  const li = document.createElement('li');
  li.textContent = value;
  if (kind) li.className = kind;
  historyEl.appendChild(li);

  inputEl.value = '';
  inputEl.focus();

  // 机会用完了还没猜对
  if (!over && left === 0) {
    hintEl.textContent = `机会用完啦，答案是 ${secret}。再来一局吧！`;
    hintEl.className = 'hint bad';
    over = true;
  }
}

// ★ 改造点 4（进阶）：猜对的时候放一段音效或者撒花，就在上面"猜对啦"那一段后面加代码。

guessBtn.addEventListener('click', makeGuess);
restartBtn.addEventListener('click', startGame);
inputEl.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') makeGuess(); // 按回车也能猜
});

startGame(); // 页面一打开就先开一局
