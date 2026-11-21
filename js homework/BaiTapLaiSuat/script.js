function tinhLai() {
    var tienVay = Number(document.getElementById("tienVay").value);
    var laiSuat = Number(document.getElementById("laiSuat").value);
    var soNam = Number(document.getElementById("soNam").value);
    var ketQua = document.getElementById("ketQua");

    if (tienVay < 0 || laiSuat < 0 || soNam < 0 ||
        document.getElementById("tienVay").value === "" ||
        document.getElementById("laiSuat").value === "" ||
        document.getElementById("soNam").value === "") {
        ketQua.textContent = "Vui lòng nhập các số không âm.";
        return;
    }

    var tienLai = tienVay * laiSuat / 100 * soNam;
    var tongTien = tienVay + tienLai;

    ketQua.textContent = "Tiền lãi: " + tienLai.toFixed(2) +
        " triệu đồng. Tổng tiền sau " + soNam +
        " năm: " + tongTien.toFixed(2) + " triệu đồng.";
}
