let v = ["A","B","C","D","E","F","G","H"];
let m = v.concat(v);
function s(a) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
}
s(m);
let p = null;
let b = 0;
let t = 0;
function c() {
  const g = document.getElementById("gioco");
  g.innerHTML = "";
  let tbl = document.createElement("table");
  let k = 0;
  for (let r = 0; r < 4; r++) {
    let tr = document.createElement("tr");
    for (let c = 0; c < 4; c++) {
      let td = document.createElement("td");
      td.textContent = "?";
      td.dataset.i = k;
      td.addEventListener("click", f);
      tr.appendChild(td);
      k++;
    }
    tbl.appendChild(tr);
  }
  g.appendChild(tbl);
}
function f(e) {
  if (b == 1) return;
  let x = e.target;
  let i = x.dataset.i;
  if (x.textContent != "?") return;
  x.textContent = m[i];
  if (p == null) {
    p = x;
  } else {
    if (p.textContent == x.textContent) {
      t += 2;
      p = null;
      if (t == m.length) {
        alert("Hai vinto!");
      }
    } else {
      b = 1;
      setTimeout(() => {
        x.textContent = "?";
        p.textContent = "?";
        p = null;
        b = 0;
      }, 1000);
    }
  }
}
c();
