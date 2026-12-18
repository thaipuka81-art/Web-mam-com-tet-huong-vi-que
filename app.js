(function () {
  var S = window.SITE, MON = window.MON, MAM = window.MAM, LICH = window.LICH, SP = window.PRODUCTS || [];
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function boDau(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  function homNay() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function ngay(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function conMay(s) { return Math.round((ngay(s) - homNay()) / 864e5); }
  function thoiGian(p) { return p < 60 ? p + " phút" : Math.floor(p / 60) + " giờ" + (p % 60 ? " " + (p % 60) : ""); }

  // Thông tin trang
  document.title = S.tenTrang;
  $("tenTrang").textContent = $("tenTrang2").textContent = S.tenTrang;
  $("khauHieu").textContent = S.khauHieu;
  $("tenChuBep").textContent = S.tenChuBep || "Bếp nhà mình";
  if (S.zalo) { var z = $("nutZalo"); z.hidden = false; z.href = "https://zalo.me/" + S.zalo; z.textContent = "Nhắn Zalo " + S.zalo; }

  // Đếm ngược
  var n = conMay(S.ngayTet);
  $("soNgay").textContent = n > 0 ? n : "🎉";
  $("nhanNgay").textContent = n > 0 ? "ngày nữa là Tết" : (n === 0 ? "Hôm nay mùng Một Tết!" : "Chúc mừng năm mới!");

  // Hộp chi tiết
  var hop = $("hop");
  $("dongHop").onclick = function () { hop.close(); };
  hop.addEventListener("click", function (e) { if (e.target === hop) hop.close(); });
  function moHop(nodes) { var c = $("noiDungHop"); c.replaceChildren.apply(c, nodes); hop.showModal(); }
  function danhSach(items) { var ul = el("ul"); items.forEach(function (t) { ul.appendChild(el("li", null, t)); }); return ul; }

  function moMon(m) {
    moHop([el("h3", null, m.e + " " + m.ten), el("p", null, m.mo),
      el("h4", null, "Nguyên liệu chính"), danhSach(m.nl.split(", ")),
      el("p", "note", m.nhom + " · " + thoiGian(m.phut) + " · Miền " + m.mien)]);
  }

  // Món ăn
  var nhomChon = "Tất cả", tuKhoa = "";
  function veMon() {
    var k = boDau(tuKhoa.trim());
    var ds = MON.filter(function (m) {
      return (nhomChon === "Tất cả" || m.nhom === nhomChon) && (!k || boDau(m.ten + " " + m.nhom + " " + m.nl + " " + m.mien).indexOf(k) >= 0);
    });
    var g = $("luoiMon"); g.replaceChildren();
    ds.forEach(function (m) {
      var c = el("button", "card"); c.type = "button";
      c.appendChild(el("span", "ico", m.e));
      c.appendChild(el("h3", null, m.ten));
      c.appendChild(el("p", null, m.mo));
      var meta = el("div", "meta");
      meta.appendChild(el("span", "tag", "⏱ " + thoiGian(m.phut)));
      meta.appendChild(el("span", "tag plain", m.nhom));
      meta.appendChild(el("span", "tag plain", "Miền " + m.mien));
      c.appendChild(meta);
      c.onclick = function () { moMon(m); };
      g.appendChild(c);
    });
    $("khongCoMon").hidden = ds.length > 0;
    $("demMon").textContent = ds.length + " / " + MON.length + " món";
  }
  function veChips(box, ds, chon, khiChon) {
    box.replaceChildren();
    ds.forEach(function (t) {
      var b = el("button", "chip", t); b.type = "button"; b.setAttribute("aria-pressed", t === chon);
      b.onclick = function () { khiChon(t); };
      box.appendChild(b);
    });
  }
  function chipsMon() { veChips($("chips"), ["Tất cả"].concat(window.NHOM), nhomChon, function (t) { nhomChon = t; chipsMon(); veMon(); }); }
  chipsMon(); veMon();
  $("oTim").addEventListener("input", function (e) { tuKhoa = e.target.value; veMon(); });
  $("formTim").addEventListener("submit", function (e) { e.preventDefault(); $("mon").scrollIntoView(); });

  // Mâm cỗ
  MAM.forEach(function (m) {
    var b = el("button", "mam"); b.type = "button";
    b.appendChild(el("h3", null, m.ten));
    b.appendChild(el("p", null, m.mo));
    var meta = el("div", "meta");
    ["🍽 " + m.mon.length + " món", "👪 " + m.nguoi, "⏱ " + m.gio, m.dip].forEach(function (t, i) { meta.appendChild(el("span", i < 3 ? "tag plain" : "tag", t)); });
    b.appendChild(meta);
    b.onclick = function () {
      var nl = {};
      m.mon.forEach(function (ten) { var x = MON.filter(function (y) { return y.ten === ten; })[0]; if (x) x.nl.split(", ").forEach(function (i) { nl[i] = 1; }); });
      moHop([el("h3", null, m.ten), el("p", null, m.mo), el("h4", null, "Các món trong mâm"), danhSach(m.mon),
        el("h4", null, "Gom nguyên liệu đi chợ"), el("p", null, Object.keys(nl).join(", "))]);
    };
    $("dsMam").appendChild(b);
  });

  // Lịch cúng
  var thu = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  LICH.forEach(function (l) {
    var d = ngay(l.ngay), c = conMay(l.ngay), li = el("li", c < 0 ? "qua" : "");
    var o = el("div", "d"); o.appendChild(el("b", null, d.getDate())); o.appendChild(el("small", null, "Th " + (d.getMonth() + 1)));
    var t = el("div"); t.appendChild(el("strong", null, l.ten));
    t.appendChild(el("span", null, thu[d.getDay()] + ", " + d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear() + " · " + (c > 0 ? "còn " + c + " ngày" : c === 0 ? "hôm nay" : "đã qua")));
    li.appendChild(o); li.appendChild(t); $("dsLich").appendChild(li);
  });

  // Gian hàng Shopee
  var nhomHang = "Tất cả", hien = 24;
  function linkOk(u) { return /^https:\/\/([a-z0-9-]+\.)*(shopee\.vn|shope\.ee)\//i.test(u || ""); }
  function anhOk(u) { return /^https:\/\//i.test(u || ""); }
  SP = SP.filter(function (p) { return p && p.ten && linkOk(p.link) && (p.sao == null || p.sao >= 4); });
  function veHang() {
    var ds = SP.filter(function (p) { return nhomHang === "Tất cả" || p.nhom === nhomHang; });
    var box = $("dsHang"); box.replaceChildren();
    ds.slice(0, hien).forEach(function (p) {
      var a = el("a", "sp"); a.href = p.link; a.target = "_blank"; a.rel = "sponsored nofollow noopener";
      var im = el("img"); im.loading = "lazy"; im.alt = p.ten; if (anhOk(p.anh)) im.src = p.anh; im.referrerPolicy = "no-referrer";
      a.appendChild(im);
      var d = el("div", "in");
      d.appendChild(el("span", "n", p.ten));
      if (p.gia) d.appendChild(el("span", "g", Number(p.gia).toLocaleString("vi-VN") + "đ"));
      var s = []; if (p.sao) s.push("⭐ " + Number(p.sao).toFixed(1)); if (p.daBan) s.push("Đã bán " + p.daBan);
      if (s.length) d.appendChild(el("span", "s", s.join(" · ")));
      d.appendChild(el("span", "mua", "Mua trên Shopee"));
      a.appendChild(d); box.appendChild(a);
    });
    $("xemThem").hidden = ds.length <= hien;
    $("hangTrong").hidden = SP.length > 0;
  }
  function chipsHang() {
    var nh = []; SP.forEach(function (p) { if (p.nhom && nh.indexOf(p.nhom) < 0) nh.push(p.nhom); });
    if (nh.length > 1) veChips($("chipsHang"), ["Tất cả"].concat(nh), nhomHang, function (t) { nhomHang = t; hien = 24; chipsHang(); veHang(); });
  }
  $("xemThem").onclick = function () { hien += 24; veHang(); };
  chipsHang(); veHang();
})();
