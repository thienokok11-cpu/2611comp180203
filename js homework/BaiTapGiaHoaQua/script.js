function xemGia() {
    let ten = document.getElementById("ten_hoa_qua").value.trim().toLowerCase();
    let gia;

    switch (ten) {
        case "ổi":
        case "dưa hấu":
            gia = 20000;
            break;
        case "táo":
            gia = 30000;
            break;
        case "cam":
        case "chôm chôm":
            gia = 40000;
            break;
        case "măng cụt":
            gia = 50000;
            break;
        default:
            gia = -1;
    }

    if (gia == -1) {
        document.getElementById("ket_qua").innerText = "Tìm không thấy";
    } else {
        document.getElementById("ket_qua").innerText = gia + " VNĐ/kg";
    }
}
