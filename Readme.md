# RobotKod - Arduino ve Robotik Öğrenme Sitesi

Bu proje, Bilgisayar Mühendisliği Web Teknolojileri dersi dönem ödevi (Seçenek A - Bireysel Web Sitesi Geliştirme) kapsamında hazırladığım statik bir web sitesidir.

## Proje Hakkında

Arduino ve temel robotik konularına yeni başlayanların dağınık kaynaklar arasında kaybolmadan ilk devrelerini kurabilmesi için sade bir rehber hazırlamak istedim. Sitede temel elektronik malzemelerden başlayıp adım adım LED, buton, potansiyometre, buzzer ve servo motor uygulamalarına, oradan da üç farklı robot projesine geçen bir sıra izledim.

## Sayfalar ve İçerikler

### 1. Ana Sayfa (index.html)

- Siteye giriş bölümü ve çalışma ortamı görseli.
- Robotik ve kodlamanın temel mantığı (algıla, karar ver, hareket et) ile ilk LED yakıp söndürme kodu.
- Arduino Uno'nun dijital, PWM, analog ve güç pinlerini özetleyen tablo.
- Başlangıç için gereken yazılımlar (Arduino IDE, Tinkercad, mBlock, Thonny) ve malzeme listesi.
- Temel devrelerden robota doğru ilerleyen öğrenme akışı.

### 2. Uygulamalar (uygulamalar.html)

- Sayfa üstünde konulara hızlı geçiş sağlayan içindekiler bağlantıları.
- Kolaydan zora 5 temel Arduino uygulaması: LED yakıp söndürme, buton kontrolü, potansiyometre ile PWM parlaklık ayarı, pasif buzzer alarmı ve SG90 servo motor kontrolü.
- **Etkileşimli devre görselleri:** 1. uygulamadaki LED fotoğrafının ve 5. uygulamadaki servo fotoğrafının üzerine fare ile gelindiğinde sadece CSS kullanılarak (position ve opacity geçişi) LED yanıyor, servo kolu da 0° konumundan 90° konumuna dönüyor.
- **Sanal LED simülatörü:** delay() süresini kaydırıcıyla değiştirip yanıp sönme hızının nasıl etkilendiğini görmek için küçük bir JavaScript uygulaması.
- **LED direnç hesaplayıcı:** Kaynak voltajı, LED rengi ve hedef akıma göre Ohm yasasıyla gereken ön direnci ve en yakın standart direnç değerini hesaplayan form.

### 3. Robot Projeleri (robotlar.html)

- Üç robot projesini sensör, zorluk seviyesi ve tahmini süreye göre kıyaslayan özet tablo.
- Aynı iki motorlu şasi ve L298N motor sürücü üzerinden anlatılan 3 proje:
  1. HC-SR04 ultrasonik sensörlü engelden kaçan robot.
  2. İki IR sensörlü çizgi izleyen robot.
  3. HC-05 modüllü Bluetooth kontrollü araç.
- Her projede çalışma akışı, malzeme etiketleri, bağlantı adımları, örnek Arduino kodu ve pratik ipuçları yer alıyor.

### 4. İletişim (iletisim.html)

- Soru sormadan önce bakılabilecek, HTML5 `<details>` ve `<summary>` etiketleriyle yapılmış "Sık karşılaşılan hatalar" bölümü.
- Ad-soyad, e-posta, konu seçimi ve mesaj alanlarından oluşan iletişim formu. Gönderim sırasında mesaj uzunluğu kontrol edilir. Sunucu bağlantısı olmadığı için form statik demo bildirimi gösterir.

## Kullanılan Teknolojiler ve Özellikler

- **HTML5:** Semantik etiketler (header, nav, main, section, article, figure, figcaption, footer), tablolar, formlar, details/summary ve her sayfaya özel title ile meta description etiketleri.
- **CSS3:** :root ile renk değişkenleri, Flexbox ve CSS Grid yerleşimleri, yapışkan üst menü (position: sticky), kısa sayfalarda alt bilginin yukarı kaymaması için dikey flex yapı ve 760px altı ekranlar için @media responsive düzeni.
- **JavaScript:** Sadece ihtiyaç duyulan üç noktada kullanıldı (sanal LED zamanlayıcısı, LED direnç hesaplayıcı ve iletişim formu kontrolü).

## Klasör Yapısı

```text
Web-Project-RobotKod/
├── index.html
├── uygulamalar.html
├── robotlar.html
├── iletisim.html
├── Readme.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
    ├── arduino-calisma-masasi.jpeg
    ├── devre-led-sonuk.jpeg
    ├── devre-led-yanik.jpeg
    ├── devre-servo-0.jpeg
    ├── devre-servo-90.jpeg
    ├── favicon.jpeg
    ├── robot-bluetooth.jpeg
    ├── robot-cizgi.jpeg
    └── robot-engel.jpeg
```

**Hazırlayan:** Yusuf Furkan Karanlık
