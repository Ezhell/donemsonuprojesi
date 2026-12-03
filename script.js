/* ==========================================================================
    1. Mobil açılır menü (tüm sayfalarda)
   2. Kategoriye göre mekan filtreleme + favori sayacı (gezilecek-yerler.html)
   3. Günlük gezi maliyeti hesaplama (gezi-plani.html)
   4. Gezi planı ve iletişim formu doğrulama (gezi-plani.html)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
 
  const menuDugmesi = document.getElementById("menu-dugmesi");
  const anaMenu = document.getElementById("ana-menu");

  if (menuDugmesi && anaMenu) {
    menuDugmesi.addEventListener("click", function () {
      const acikMi = anaMenu.classList.toggle("acik");
      menuDugmesi.setAttribute("aria-expanded", acikMi ? "true" : "false");
      menuDugmesi.textContent = acikMi ? "Menüyü Kapat" : "Menü";
    });
  }

  
  const filtreButonlari = document.querySelectorAll(".filtre-buton");
  const mekanKartlari = document.querySelectorAll(".mekan-karti");
  const filtreSayac = document.getElementById("filtre-sayac");
  const favoriSayac = document.getElementById("favori-sayac");
  const favoriButonlari = document.querySelectorAll(".favori-buton");

  if (filtreButonlari.length > 0 && mekanKartlari.length > 0) {
    filtreButonlari.forEach(function (buton) {
      buton.addEventListener("click", function () {
        const secilenKategori = buton.getAttribute("data-kategori");

        
        filtreButonlari.forEach(function (b) {
          b.classList.remove("secili");
        });
        buton.classList.add("secili");

        
        let gorunenSayisi = 0;
        mekanKartlari.forEach(function (kart) {
          const kartKategori = kart.getAttribute("data-kategori");
          if (secilenKategori === "tumu" || kartKategori === secilenKategori) {
            kart.classList.remove("gizli-kart");
            gorunenSayisi += 1;
          } else {
            kart.classList.add("gizli-kart");
          }
        });

        if (filtreSayac) {
          filtreSayac.textContent = "Gösterilen mekan sayısı: " + gorunenSayisi;
        }
      });
    });
  }

  if (favoriButonlari.length > 0 && favoriSayac) {
    let toplamFavori = 0;

    favoriButonlari.forEach(function (buton) {
      buton.addEventListener("click", function () {
        const favorideMi = buton.classList.toggle("secili");
        if (favorideMi) {
          toplamFavori += 1;
          buton.textContent = "Favorilerden Çıkar";
        } else {
          toplamFavori -= 1;
          buton.textContent = "Favoriye Ekle";
        }
        favoriSayac.textContent = "Favori mekan sayısı: " + toplamFavori;
      });
    });
  }

  
  const maliyetFormu = document.getElementById("maliyet-formu");
  const hesapSonucu = document.getElementById("hesap-sonucu");

  if (maliyetFormu && hesapSonucu) {
    maliyetFormu.addEventListener("submit", function (olay) {
      olay.preventDefault();

      const gunSayisi = Number(document.getElementById("gun-sayisi").value);
      const kisiSayisi = Number(document.getElementById("kisi-sayisi").value);
      const gunlukTaban = Number(document.getElementById("butce-seviyesi").value);
      const vapurSecili = document.getElementById("vapur-turu").checked;
      const muzeSecili = document.getElementById("muze-kart").checked;

      if (gunSayisi < 1 || gunSayisi > 14 || kisiSayisi < 1 || kisiSayisi > 10) {
        hesapSonucu.className = "sonuc-kutusu hata";
        hesapSonucu.textContent = "Lütfen gün sayısını 1–14, kişi sayısını 1–10 aralığında giriniz.";
        return;
      }

      const temelToplam = gunSayisi * kisiSayisi * gunlukTaban;
      const vapurEk = vapurSecili ? kisiSayisi * 350 : 0;
      const muzeEk = muzeSecili ? kisiSayisi * 600 : 0;
      const genelToplam = temelToplam + vapurEk + muzeEk;
      const gunlukOrtalama = Math.round(genelToplam / gunSayisi);

      hesapSonucu.className = "sonuc-kutusu";
      hesapSonucu.innerHTML =
        "<strong>Tahmini Bütçe Özeti:</strong><br>" +
        "Konaklama ve yemek gideri (" + gunSayisi + " gün, " + kisiSayisi + " kişi): " +
        temelToplam.toLocaleString("tr-TR") + " TL<br>" +
        "Ek etkinlikler (Boğaz turu ve müze): " +
        (vapurEk + muzeEk).toLocaleString("tr-TR") + " TL<br>" +
        "<strong>Toplam Tahmini Maliyet: " + genelToplam.toLocaleString("tr-TR") + " TL</strong> " +
        "(Günlük ortalama: " + gunlukOrtalama.toLocaleString("tr-TR") + " TL)";
    });
  }

  
  const geziFormu = document.getElementById("gezi-formu");
  const formBildirim = document.getElementById("form-bildirim");

  if (geziFormu && formBildirim) {
    geziFormu.addEventListener("submit", function (olay) {
      olay.preventDefault();

      const adInput = document.getElementById("ad-soyad");
      const epostaInput = document.getElementById("eposta");
      const tarihInput = document.getElementById("tarih");
      const bolgeInput = document.getElementById("bolge");
      const mesajInput = document.getElementById("mesaj");
      const onayInput = document.getElementById("kvkk-onay");

      const alanlar = [adInput, epostaInput, tarihInput, bolgeInput, mesajInput];
      alanlar.forEach(function (alan) {
        alan.classList.remove("hatali-alan");
      });

      const hatalar = [];
      const adDeger = adInput.value.trim();
      const epostaDeger = epostaInput.value.trim();
      const tarihDeger = tarihInput.value;
      const bolgeDeger = bolgeInput.value;
      const mesajDeger = mesajInput.value.trim();

      if (adDeger.length < 3) {
        hatalar.push("Ad Soyad en az 3 karakter olmalıdır.");
        adInput.classList.add("hatali-alan");
      }

      if (!epostaDeger.includes("@") || !epostaDeger.includes(".")) {
        hatalar.push("Geçerli bir e-posta adresi giriniz.");
        epostaInput.classList.add("hatali-alan");
      }

      if (!tarihDeger) {
        hatalar.push("Lütfen planlanan gezi tarihini seçiniz.");
        tarihInput.classList.add("hatali-alan");
      }

      if (!bolgeDeger) {
        hatalar.push("Lütfen öncelikli gezi bölgesini seçiniz.");
        bolgeInput.classList.add("hatali-alan");
      }

      if (mesajDeger.length < 10) {
        hatalar.push("Gezi notunuz en az 10 karakter olmalıdır.");
        mesajInput.classList.add("hatali-alan");
      }

      if (!onayInput.checked) {
        hatalar.push("Bilgilerin ders projesi kapsamında kullanılmasını onaylayınız.");
      }

      if (hatalar.length > 0) {
        formBildirim.className = "sonuc-kutusu hata";
        formBildirim.innerHTML =
          "<strong>Lütfen aşağıdaki alanları düzeltiniz:</strong><ul><li>" +
          hatalar.join("</li><li>") +
          "</li></ul>";
        return;
      }

      formBildirim.className = "sonuc-kutusu";
      formBildirim.textContent = "";

      const baslik = document.createElement("strong");
      baslik.textContent = "Gezi talebiniz başarıyla kaydedildi!";
      formBildirim.appendChild(baslik);
      formBildirim.appendChild(document.createElement("br"));

      const aciklama = document.createElement("span");
      aciklama.textContent =
        "Teşekkürler " + adDeger + ". " + tarihDeger + " tarihi için " +
        bolgeDeger + " bölgesi planınız oluşturuldu. Özet bilgileri " +
        epostaDeger + " adresinize iletilecek şekilde kaydedildi.";
      formBildirim.appendChild(aciklama);

      geziFormu.reset();
    });
  }
});
