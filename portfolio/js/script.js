
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  const mainVisual = document.querySelector(".main_visual");

  // メインビジュアルの高さを取得
  const visualHeight = mainVisual.offsetHeight;

  if (window.scrollY > visualHeight) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ーーーーーーーーーーーーー
// 最新の西暦年を表示する
// ーーーーーーーーーーーーー

// 要素を取得する
const thisYear = document.querySelector("#thisYear");

// パソコンから最新の日時情報を表示する
const date = new Date();

// 最新の西暦年を取り出す
const now = date.getFullYear();

// 要素に西暦年を反映させる
thisYear.textContent = now;
