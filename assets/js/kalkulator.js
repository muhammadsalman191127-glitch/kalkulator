function formatAngka(n){
    if(!isFinite(n)) return 0;
    return Number.isInteger(n) ? n : Number(n.toFixed(2));
}

/* =========================
   SUBSTITUSI DETAIL grafik 
========================= */
function langkahSubstitusi(x,a,b,c){

    let x2 = x*x;
    let ax2 = a*x2;
    let bx = b*x;
    let hasil = ax2 + bx + c;

    return `
    f(${formatAngka(x)})
    = ${a}(${formatAngka(x)})² ${b>=0?'+':''}${b}(${formatAngka(x)}) ${c>=0?'+':''}${c}
    <br>
    = ${a}(${formatAngka(x2)}) ${bx>=0?'+':''}${formatAngka(bx)} ${c>=0?'+':''}${c}
    <br>
    = ${formatAngka(ax2)} ${bx>=0?'+':''}${formatAngka(bx)} ${c>=0?'+':''}${c}
    <br>
    = <b>${formatAngka(hasil)}</b>
    `;
}
// =====================
// GLOBAL STATE (PAN)
// =====================
let offsetX = 0;
let offsetY = 0;
let isDrag = false;
let lastX = 0;
let lastY = 0;

let lastA = 1, lastB = 0, lastC = 0, lastXP = 0;

// =====================
// MAIN FUNCTION
// =====================
function gambarGrafik(a, b, c, xPuncak) {

    lastA = a;
    lastB = b;
    lastC = c;
    lastXP = xPuncak;

    document.getElementById("grafikCard").style.display = "block";

    let canvas = document.getElementById("grafik");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let scale = 25;

    let centerX = canvas.width / 2 + offsetX;
    let centerY = canvas.height / 2 + offsetY;

    // =====================
    // GRID
    // =====================
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1;

    for (let i = -50; i <= 50; i++) {

        let x = centerX + i * scale;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();

        let y = centerY + i * scale;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }

    // =====================
    // SUMBU X & Y
    // =====================
    ctx.strokeStyle = "#111";
    ctx.lineWidth = 2;

    // X AXIS
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.stroke();

    // Y AXIS
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.stroke();

    // =====================
    // LABEL SUMBU
    // =====================
    ctx.fillStyle = "black";
    ctx.font = "bold 14px Arial";

    ctx.fillText("X", canvas.width - 20, centerY - 10);
    ctx.fillText("Y", centerX + 10, 20);

    // =====================
    // ANGKA DI SUMBU X
    // =====================
    ctx.font = "12px Arial";

    for (let i = -10; i <= 10; i++) {

        let x = centerX + i * scale;

        ctx.beginPath();
        ctx.moveTo(x, centerY - 5);
        ctx.lineTo(x, centerY + 5);
        ctx.stroke();

        if (i !== 0) {
            ctx.fillText(i, x - 4, centerY + 18);
        }
    }

    // =====================
    // ANGKA DI SUMBU Y
    // =====================
    for (let i = -10; i <= 10; i++) {

        let y = centerY - i * scale;

        ctx.beginPath();
        ctx.moveTo(centerX - 5, y);
        ctx.lineTo(centerX + 5, y);
        ctx.stroke();

        if (i !== 0) {
            ctx.fillText(i, centerX + 8, y + 4);
        }
    }

    // =====================
    // PARABOLA
    // =====================
    ctx.beginPath();

    for (let i = -10; i <= 10; i += 0.05) {

        let x = i;
        let y = a * x * x + b * x + c;

        let px = centerX + x * scale;
        let py = centerY - y * scale;

        if (i === -10) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }

    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2;
    ctx.stroke();

    // =====================
    // TITIK PUNCAK
    // =====================
    let yp = a * xPuncak * xPuncak + b * xPuncak + c;

    let pX = centerX + xPuncak * scale;
    let pY = centerY - yp * scale;

    ctx.beginPath();
    ctx.arc(pX, pY, 6, 0, Math.PI * 2);
    ctx.fillStyle = "red";
    ctx.fill();

    ctx.fillStyle = "red";
    ctx.font = "bold 12px Arial";
    ctx.fillText(
        `(${xPuncak.toFixed(2)}, ${yp.toFixed(2)})`,
        pX + 10,
        pY - 10
    );
}

// =====================
// REDRAW
// =====================
function redrawGrafik() {
    gambarGrafik(lastA, lastB, lastC, lastXP);
}

// =====================
// DRAG
// =====================
const canvas = document.getElementById("grafik");

canvas.addEventListener("mousedown", (e) => {
    isDrag = true;
    lastX = e.clientX;
    lastY = e.clientY;
});

canvas.addEventListener("mouseup", () => {
    isDrag = false;
});

canvas.addEventListener("mouseleave", () => {
    isDrag = false;
});

canvas.addEventListener("mousemove", (e) => {

    if (!isDrag) return;

    let dx = e.clientX - lastX;
    let dy = e.clientY - lastY;

    offsetX += dx;
    offsetY += dy;

    lastX = e.clientX;
    lastY = e.clientY;

    redrawGrafik();
});

// =====================
// RESET VIEW
// =====================
function resetGrafik() {
    offsetX = 0;
    offsetY = 0;
    redrawGrafik();
}
/* =========================
   MAIN FUNCTION
========================= */
function hitung(){
    

    let fungsi =
    document.getElementById("fungsi")
    .value
    .replace(/\s/g,'');

    let regex =
    /^([+-]?\d*)x(?:²|\^2)([+-]?\d*)x([+-]?\d+)$/;

    let cocok = fungsi.match(regex);

    if(!cocok){

        document.getElementById("hasil").innerHTML=`

        <div class="error">

        Format salah!<br><br>

        Contoh yang benar :

        <br><br>

        x²-4x+3

        <br>

        2x²+5x-7

        <br>

        -2x²+40x-100

        </div>
        `;

        return;
    }

    /* =========================
       PARSING
    ========================= */

    let a = cocok[1];
    let b = cocok[2];
    let c = cocok[3];

    if(a==="" || a==="+") a=1;
    if(a==="-") a=-1;

    if(b==="" || b==="+") b=1;
    if(b==="-") b=-1;

    a=parseFloat(a);
    b=parseFloat(b);
    c=parseFloat(c);

    /* =========================
       METODE TURUNAN
    ========================= */

    let turunanA = 2*a;

    let x = (-b)/(2*a);

    let y =
    a*x*x +
    b*x +
    c;

    let turunanKedua =
    2*a;

    let jenis;

    if(turunanKedua>0){

        jenis="MINIMUM";

    }else if(turunanKedua<0){

        jenis="MAKSIMUM";

    }else{

        jenis="TIDAK DAPAT DITENTUKAN";
    }

    /* =========================
       NON TURUNAN
    ========================= */

   let x1 = x - 1;
    let x2 = x;
    let x3 = x + 1;

    let y1 =
    a*x1*x1 +
    b*x1 +
    c;

    let y2 =
    a*x2*x2 +
    b*x2 +
    c;

    let y3 =
    a*x3*x3 +
    b*x3 +
    c;

    let optimumX;
    let optimumY;

    if(a<0){

        optimumY =
        Math.max(y1,y2,y3);

        if(optimumY===y1) optimumX=x1;
        if(optimumY===y2) optimumX=x2;
        if(optimumY===y3) optimumX=x3;

    }else{

        optimumY =
        Math.min(y1,y2,y3);

        if(optimumY===y1) optimumX=x1;
        if(optimumY===y2) optimumX=x2;
        if(optimumY===y3) optimumX=x3;
    }

    document.getElementById("hasil").innerHTML=`

    <div class="kesimpulan">
    
    <h2>HASIL PERHITUNGAN</h2>
    <div class="grid">

    <div class="card">
   <h2>METODE TURUNAN</h2>
    <h3> Menentukan Fungsi</h3>

    <div class="rumus">

    f(x)=${fungsi}

    </div>

    <h3>Turunan Pertama</h3>

    <div class="rumus">

   f(x) = ${a}x² ${b>=0?'+':''}${b}x ${c>=0?'+':''}${c}

   <br>

  f'(x) = (${a}x²)' + (${b}x)' + (${c})'

  <br>

   = ${2*a}x ${b>=0?'+':''}${b} + 0

  <br>

   = <b>${2*a}x ${b>=0?'+':''}${b}</b>

</div>
    <h3>Menentukan Nilai Stasioner</h3>

    <div class="rumus">

    f'(x)=0
    <br>
    ${turunanA}x
    ${b>=0?'+':''}${b}
    =0

    <br>
   ${turunanA}x
    =${-b}

    <br>

    x=
    ${-b}/${turunanA}

    <br>
    <b>x=
    ${formatAngka(x)}
    </b>

    </div>
    <h3>Turunan Kedua</h3>

    <div class="rumus">

    f''(x)
    =
    (${turunanA}x
    ${b>=0?'+':''}${b})'

    <br>

    f''(x)
    =
    ${turunanKedua}

    </div>
  <h3>Menentukan Jenis Titik Ekstrem</h3>

<div class="${turunanKedua>0?'hijau':'kuning'}">

Karena

<br><br>

f''(x)=${turunanKedua}

<br><br>

${turunanKedua}
${turunanKedua>0?'>':'<'}
0

<br><br>

maka titik tersebut adalah

<br><br>

<b>${jenis}</b>

</div>
    <h3>Substitusi ke Fungsi Awal</h3>

    <div class="rumus">

    ${langkahSubstitusi(x,a,b,c)}

    </div>

    </div>

    <!-- =========================
         NON TURUNAN
    ========================= -->

    <div class="card">
    <h2>METODE NON TURUNAN</H2>
    <h3>Penyelesaian Metode Non-Turunan</h3>

    <div class="rumus">

    x₁ = ${formatAngka(x1)}
    &nbsp;&nbsp;&nbsp;&nbsp;

    x₂ = ${formatAngka(x2)}
    &nbsp;&nbsp;&nbsp;&nbsp;

    x₃ = ${formatAngka(x3)}

    </div>

    <h3> Evaluasi Titik Uji</h3>

    <div class="rumus">

    <b>1) x = ${formatAngka(x1)}</b>

    <br>

    ${langkahSubstitusi(x1,a,b,c)}

    <hr>

    <b>2) x = ${formatAngka(x2)}</b>

    <br>

    ${langkahSubstitusi(x2,a,b,c)}

    <hr>

    <b>3) x = ${formatAngka(x3)}</b>

    <br>

    ${langkahSubstitusi(x3,a,b,c)}

    </div>

    <h3> Evaluasi Hasil</h3>

    <div class="kuning">

    f(${formatAngka(x1)})
    =
    <b>${formatAngka(y1)}</b>

    <br><br>

    f(${formatAngka(x2)})
    =
    <b>${formatAngka(y2)}</b>

    <br><br>

    f(${formatAngka(x3)})
    =
    <b>${formatAngka(y3)}</b>

    </div>

    <br>

    <div class="hijau">

    Nilai

    <b>

    ${a<0?'TERBESAR':'TERKECIL'}

    </b>

    diperoleh pada

    <br><br>

    x =
    <b>${formatAngka(optimumX)}</b>

    </div>

    </div>

    </div>

    <!-- =========================
         KESIMPULAN
    ========================= -->

    <div class="kesimpulan">

    <h2>10. Kesimpulan</h2>

    <table>

    <tr>

    <th>Metode Turunan</th>

    <th>Metode Non Turunan</th>

    </tr>

    <tr>

    <td>

   Titik optimum :

   <br>

    (${formatAngka(x)},${formatAngka(y)})

    <br><br>

    Jenis titik :

    <b>${jenis}</b>

    </td>

    <td>

   Titik optimum  :

<br>

(${formatAngka(optimumX)},${formatAngka(optimumY)})

    <br><br>

    Jenis titik :

    <b>${jenis}</b>

    </td>

    </tr>

    </table>

    <br>

    <div class="hijau">

    Kedua metode memberikan hasil yang sama.

    </div>

    </div>

    </div>
    

    `;

     gambarGrafik(a,b,c,x);
}