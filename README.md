# RobotKod - Arduino ve Robotik Öğrenme Sitesi

Bu proje, Bilgisayar Mühendisliği Web Teknolojileri dersi dönem ödevi (Seçenek A - Bireysel Web Sitesi Geliştirme) kapsamında hazırladığım statik bir web sitesidir.

## Proje Hakkında

Arduino ve temel robotik konularına yeni başlayanların dağınık kaynaklar arasında kaybolmadan ilk devrelerini kurabilmesi için sade bir rehber hazırlamak istedim. Sitede temel elektronik malzemelerden başlayarak LED, buton, potansiyometre, buzzer ve servo motor uygulamalarına, ardından da üç farklı robot projesine uzanan bir öğrenme akışı oluşturdum.

## Sayfalar ve İçerikler

### 1. Ana Sayfa (`index.html`)

- Siteye giriş bölümü ve çalışma ortamı görseli.
- Robotik ve kodlamanın temel mantığı (algıla, karar ver, hareket et) ve ilk LED yakıp söndürme kodu.
- Arduino Uno'nun dijital, PWM, analog ve güç pinlerini özetleyen tablo.
- Başlangıç için gereken yazılımlar (Arduino IDE, Tinkercad, mBlock, Thonny) ve malzeme listesi.
- Temel devrelerden robot projelerine doğru ilerleyen öğrenme akışı.

### 2. Uygulamalar (`uygulamalar.html`)

- Sayfa üstünde konulara hızlı geçiş sağlayan içindekiler bağlantıları.
- Kolaydan zora sıralanmış 5 temel Arduino uygulaması:
  - LED yakıp söndürme
  - Buton kontrolü
  - Potansiyometre ile PWM parlaklık ayarı
  - Pasif buzzer alarmı
  - SG90 servo motor kontrolü
- **Etkileşimli devre görselleri:** İlk uygulamadaki LED fotoğrafının ve beşinci uygulamadaki servo fotoğrafının üzerine fareyle gelindiğinde yalnızca CSS kullanılarak (position ve opacity geçişleriyle) LED yanar, servo kolu ise 0° konumundan 90° konumuna döner.
- **Sanal LED simülatörü:** `delay()` süresini kaydırıcıyla değiştirerek yanıp sönme hızının nasıl etkilendiğini gösteren küçük bir JavaScript uygulaması.
- **LED direnç hesaplayıcı:** Kaynak voltajı, LED rengi ve hedef akıma göre Ohm yasasıyla gerekli ön direnci ve en yakın standart direnç değerini hesaplayan form.

### 3. Robot Projeleri (`robotlar.html`)

- Üç robot projesini sensör, zorluk seviyesi ve tahmini süreye göre karşılaştıran özet tablo.
- Aynı iki motorlu şasi ve L298N motor sürücüsü üzerinden anlatılan üç proje:
  1. HC-SR04 ultrasonik sensörlü engelden kaçan robot.
  2. İki IR sensörlü çizgi izleyen robot.
  3. HC-05 modüllü Bluetooth kontrollü araç.
- Her projede çalışma akışı, malzeme etiketleri, bağlantı adımları, örnek Arduino kodu ve pratik ipuçları bulunur.

### 4. İletişim (`iletisim.html`)

- Soru sormadan önce incelenebilecek, HTML5 `<details>` ve `<summary>` etiketleriyle hazırlanmış "Sık Karşılaşılan Hatalar" bölümü.
- Ad-soyad, e-posta, konu seçimi ve mesaj alanlarından oluşan iletişim formu.
- Form gönderiminde mesaj uzunluğu kontrol edilir. Sunucu bağlantısı bulunmadığından form, gerçek bir mesaj gönderimi yerine statik bir demo bildirimi gösterir.

## Kullanılan Teknolojiler ve Özellikler

- **HTML5:** Semantik etiketler (`header`, `nav`, `main`, `section`, `article`, `figure`, `figcaption`, `footer`), tablolar, formlar, `details` ve `summary` etiketleri. Ayrıca her sayfaya özel `title` ve `meta description` etiketleri.
- **CSS3:** `:root` ile renk değişkenleri, Flexbox ve CSS Grid yerleşimleri, yapışkan üst menü (`position: sticky`), kısa sayfalarda alt bilginin yukarı kaymaması için dikey Flexbox yapısı ve 760 piksel altındaki ekranlar için `@media` responsive düzeni.
- **JavaScript:** Yalnızca ihtiyaç duyulan üç noktada kullanılmıştır: sanal LED zamanlayıcısı, LED direnç hesaplayıcısı ve iletişim formu kontrolü.

## Klasör Yapısı

```text
Web-Project-RobotKod/
├── index.html
├── uygulamalar.html
├── robotlar.html
├── iletisim.html
├── README.md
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
