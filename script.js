const input = document.getElementById("memoInput");
const list = document.getElementById("memoList");

const colors = [
  "#FFF9A8", // yellow
  "#FFD6E8", // pink
  "#D6F5FF", // blue
  "#E8FFD6", // green
  "#FBE7FF"  // purple
];

function load() {
  const memos = JSON.parse(localStorage.getItem("memos")) || [];
  list.innerHTML = "";

  memos.forEach((text, index) => {
    const memo = document.createElement("div");
    memo.className = "memo";

    memo.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
    memo.style.setProperty("--rotate", (Math.random() * 6 - 3).toFixed(1));

    memo.textContent = text;

    memo.onclick = () => enterEditMode(memo, index, text);

     // 🔽 削除ボタンを追加
    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "×";

    // 削除ボタンを押した時だけ削除（編集モードに入らないように stopPropagation）
    del.onclick = (e) => {
      e.stopPropagation();
      deleteMemo(index);
    };

    memo.appendChild(del);
    list.appendChild(memo);
  });

}

function addMemo() {
  if (!input.value.trim()) return;

  const memos = JSON.parse(localStorage.getItem("memos")) || [];
  memos.push(input.value);
  localStorage.setItem("memos", JSON.stringify(memos));

  input.value = "";
  load();
}

function enterEditMode(memo, index, oldText) {
  const textarea = document.createElement("textarea");
  textarea.className = "edit-area";
  textarea.value = oldText;

  memo.replaceWith(textarea);
  textarea.focus();

  textarea.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit(textarea, index);
    }
  });

  textarea.addEventListener("blur", () => saveEdit(textarea, index));
}

function saveEdit(textarea, index) {
  const memos = JSON.parse(localStorage.getItem("memos")) || [];
  memos[index] = textarea.value;
  localStorage.setItem("memos", JSON.stringify(memos));
  load();
}

function deleteMemo(index) {
  const memos = JSON.parse(localStorage.getItem("memos")) || [];
  memos.splice(index, 1);
  localStorage.setItem("memos", JSON.stringify(memos));
  load();
}

document.getElementById("addBtn").onclick = addMemo;

load();
