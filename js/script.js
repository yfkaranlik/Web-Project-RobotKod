// Sanal LED simülatörü
const sanalLed = document.getElementById("sanal-led");

if (sanalLed) {
  const hizKaydirici = document.getElementById("hiz-ayari");
  const hizDegeri = document.getElementById("hiz-degeri");
  let zamanlayici;

  function ledDegistir() {
    sanalLed.classList.toggle("acik");
  }

  function hiziAyarla() {
    clearInterval(zamanlayici);
    hizDegeri.textContent = hizKaydirici.value;
    zamanlayici = setInterval(ledDegistir, hizKaydirici.value);
  }

  hizKaydirici.addEventListener("input", hiziAyarla);
  hiziAyarla();
}

// LED Direnç Hesaplayıcı
const direncFormu = document.getElementById("direnc-formu");

if (direncFormu) {
  const standartDirencler = [100, 150, 220, 330, 470, 560, 680, 1000, 1500, 2200];

  direncFormu.addEventListener("submit", function (e) {
    e.preventDefault();
    const kaynakV = parseFloat(document.getElementById("kaynak-volt").value);
    const ledV = parseFloat(document.getElementById("led-volt").value);
    const akimMa = parseFloat(document.getElementById("led-akim").value);
    const sonuc = document.getElementById("direnc-sonuc");

    if (kaynakV <= ledV) {
      sonuc.textContent = "Kaynak voltajı, LED geriliminden büyük olmalıdır.";
      return;
    }

    const hesaplanan = Math.round((kaynakV - ledV) / (akimMa / 1000));
    const onerilen = standartDirencler.find(function (d) {
      return d >= hesaplanan;
    });

    if (onerilen) {
      sonuc.textContent = "Gereken direnç: " + hesaplanan + " Ω (Önerilen standart değer: " + onerilen + " Ω).";
    } else {
      sonuc.textContent = "Gereken direnç: " + hesaplanan + " Ω.";
    }
  });
}

// İletişim formu
const iletisimFormu = document.getElementById("iletisim-formu");

if (iletisimFormu) {
  iletisimFormu.addEventListener("submit", function (e) {
    e.preventDefault();
    const ad = document.getElementById("ad-soyad").value.trim();
    const mesaj = document.getElementById("mesaj").value.trim();
    const formBilgi = document.getElementById("form-bilgi");

    if (mesaj.length < 10) {
      formBilgi.textContent = "Lütfen mesajını en az 10 karakter olacak şekilde yaz.";
      formBilgi.hidden = false;
      return;
    }

    formBilgi.textContent = "Teşekkürler " + ad + ", mesajın kaydedildi (statik demo formu).";
    formBilgi.hidden = false;
    iletisimFormu.reset();
  });
}