/* Kamalia Kurniasari -- 202432005 */
window.onload = function () {
    alert("Selamat datang di Kalkulator Nilai Semester!");
};

function hitungNilaiAkhir(tugas, uts, uas) {

    return (tugas * 0.3) +
           (uts * 0.3) +
           (uas * 0.4);
}

function tentukanGrade(nilai) {

    if (nilai >= 80) {
        return "A";
    }

    if (nilai >= 70) {
        return "B";
    }

    if (nilai >= 60) {
        return "C";
    }

    if (nilai >= 50) {
        return "D";
    }

    return "E";
}

function validasiInput(nilai, nama) {

    if (nilai === "") {
        return nama + " tidak boleh kosong";
    }

    if (isNaN(nilai)) {
        return nama + " harus berupa angka";
    }

    if (nilai < 0 || nilai > 100) {
        return nama + " harus berada pada rentang 0-100";
    }

    return null;
}

document
.getElementById("btnHitung")
.addEventListener("click", function () {

    let tugas = document.getElementById("tugas").value;
    let uts = document.getElementById("uts").value;
    let uas = document.getElementById("uas").value;

    console.log("Input Tugas :", tugas);
    console.log("Input UTS :", uts);
    console.log("Input UAS :", uas);

    let error =
        validasiInput(tugas, "Nilai Tugas") ||
        validasiInput(uts, "Nilai UTS") ||
        validasiInput(uas, "Nilai UAS");

    let errorBox = document.getElementById("error");

    if (error) {

        errorBox.style.display = "block";
        errorBox.innerText = error;

        document.getElementById("hasil").style.display = "none";

        return;
    }

    errorBox.style.display = "none";

    tugas = Number(tugas);
    uts = Number(uts);
    uas = Number(uas);

    let nilaiAkhir =
        hitungNilaiAkhir(tugas, uts, uas);

    let grade =
        tentukanGrade(nilaiAkhir);

    console.log("Nilai Akhir :", nilaiAkhir);
    console.log("Grade :", grade);

    document.getElementById("hasil").style.display = "block";

    document.getElementById("nilaiAkhir").innerText =
        nilaiAkhir.toFixed(2);

    let gradeElement =
        document.getElementById("grade");

    gradeElement.innerText = grade;

    gradeElement.className = "";

    gradeElement.classList.add(
        "grade-" + grade
    );
});