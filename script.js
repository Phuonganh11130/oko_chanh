(function () {
  var days = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  var $ = function (id) { return document.getElementById(id); };
  var p2 = function (n) { return (n < 10 ? "0" : "") + n; };

  function tick() {
    var d = new Date(); // giờ/ngày/tháng lấy trực tiếp từ thiết bị
    var h = d.getHours(), m = d.getMinutes(), s = d.getSeconds();

    $("hh").textContent = p2(h);
    $("mm").textContent = p2(m);
    $("ss").textContent = p2(s);
    $("weekday").textContent = days[d.getDay()];
    $("date").textContent = p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + "/" + d.getFullYear();

    var ms = d.getMilliseconds();
    $("hSec").style.transform = "rotate(" + ((s + ms / 1000) * 6) + "deg)";
    $("hMin").style.transform = "rotate(" + ((m + s / 60) * 6) + "deg)";
    $("hHour").style.transform = "rotate(" + (((h % 12) + m / 60) * 30) + "deg)";

  }

  tick();
  (function loop() { tick(); requestAnimationFrame(loop); })();
})();
