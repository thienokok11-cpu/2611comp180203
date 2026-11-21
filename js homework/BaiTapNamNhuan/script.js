function kiemTra() {
    let year = Number(prompt("Nhập vào năm cần kiểm tra:"));

    if (!Number.isInteger(year) || year <= 0) {
        alert("Vui lòng nhập năm là số nguyên dương!");
        return;
    }

    let isLeapYear = false;

    if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) {
        isLeapYear = true;
    }

    if (isLeapYear) {
        alert(year + ": năm nhuận");
    } else {
        alert(year + ": năm không nhuận");
    }

    let month = Number(prompt("Nhập tháng cần kiểm tra (1 - 12):"));

    if (!Number.isInteger(month) || month < 1 || month > 12) {
        alert("Tháng không hợp lệ!");
        return;
    }

    let days;

    if (month == 2) {
        if (isLeapYear) {
            days = 29;
        } else {
            days = 28;
        }
    } else if (month == 4 || month == 6 || month == 9 || month == 11) {
        days = 30;
    } else {
        days = 31;
    }

    alert("Tháng " + month + " năm " + year + " có " + days + " ngày.");
}
