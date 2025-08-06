
function kaydir1() {
    document.getElementById("ekleSoguk").scrollIntoView({ behavior: "smooth" });
}

function kaydir3() {
    document.getElementById("ekleTatli").scrollIntoView({ behavior: "smooth" });
}


// ////////////////resmi base64 e çevirme/////////////////////

let resim = "";
window.addEventListener("DOMContentLoaded", function () {
    document.getElementById("resimSec").addEventListener("change", function (event) {
        const dosya = event.target.files[0];

        if (dosya && dosya.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = function (e) {
                // Base64 veriyi al
                resim = e.target.result;

                // Önizleme
                const img = document.getElementById("urunResmi");
                img.src = resim;
                img.style.display = "block";
            };
            reader.readAsDataURL(dosya); // resmi base64'e çevir
        }
    });
});
// //////////////////////////////////////////////////////////////

// ////////ÜRÜNÜ KULLANICIDAN ALIP VERİTABANINA KAYDETME ///////////
function urunKaydet() {
    const ad = document.getElementById('ad').value;
    const fiyat = document.getElementById('fiyat').value;
    const kategori = document.getElementById('kategoriSec').value;


    const sonucDiv = document.getElementById('sonuc');


    const veri = {
        resim: resim,
        ad: ad,
        fiyat: fiyat,
        kategori: kategori
    };

    fetch("http://localhost/PolonyaPastanesi/urunKaydet.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(veri)
    })
        .then(res => res.json()) // JSON otomatik çözülür
        .then(kayitlar => {
            console.log("Sunucudan gelen ürünler:", kayitlar);
            // DOM'a basma işlemleri burada
        })
        .catch(error => {
            console.error("Fetch hatası:", error);
        });




}



/*
    fetch("http://localhost/PolonyaPastanesi/urunKaydet.php", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            resim: resim,
            ad: ad,
            fiyat: fiyat,
            kategori: kategori
        })
    })
 
 
        .then(response => response.json())
 
        .then(data => {
 
            if (data.success) {
                // Başarılı kayıt
                sonucDiv.textContent = 'Veriler başarıyla kaydedildi!';
                sonucDiv.className = 'soft-mor-kenarsiz';
                sonucDiv.style.display = 'block';
 
                // Inputları temizle
                document.getElementById('urunResmi').value = '';
                document.getElementById('ad').value = '';
                document.getElementById('fiyat').value = '';
 
                // Kayıtları yenile
                urunGetir();
            } else {
                // Hata durumu
                sonucDiv.textContent = 'Hata: ' + data.message;
                sonucDiv.className = 'result error';
                sonucDiv.style.display = 'block';
            }
        })
        .catch(error => {
            console.error("HATA:", error);
        });
 
 
}*/
// /////////////////////////////////////////////////////////////////


// /////////////////////ÜRÜN KAYITLARINI GETİRME ///////////////////
/*async function urunGetir() {
    try {
        const response = await fetch('http://localhost/PolonyaPastanesi/urunGetir.php');
        const kayitlar = await response.json();

        const kayitlarDiv = document.getElementById('kayitlar');
        kayitlarDiv.innerHTML = '';


        if (kayitlar.length === 0) {
            kayitlarDiv.innerHTML = '<p>KAYIT YOK !</p>';
            return;
        }

        for (let i = 0; i < kayitlar.length; i++) { //ürün sayısı kadar for
            let category = kayitlar[i].kategori; //kategorileri çek
            let urunDiv;
            let urunRow;

            switch (category) {
                case "soguk":
                    urunDiv = document.createElement("div");
                    urunDiv.className = "col-6";
                    urunDiv.innerHTML = `  
                <div class="p-2 soft-mor-kenarsiz" style="cursor:pointer">
                    <div class="row ">
                    <div class="col-4">
                    <div class="col-auto"><img onerror="this.onerror=null;this.src='https://user-images.githubusercontent.com/47315479/81145216-7fbd8700-8f7e-11ea-9d49-bd5fb4a888f1.png';" 
                    src="${kayitlar[i].urunGorsel}" style='width:50px; height:50px;'></div>
                    </div>
                    <div class="col-8">
                    <div class="col-4">${kayitlar[i].urunAd}</div>
                    <div class="col-4">${kayitlar[i].urunFiyat}</div>
                  
                    </div> 
                    </div> 
                    </div> 
                   ` ;
                    if (i % 2 === 0) {
                        urunRow = document.createElement("div");
                        urunRow.className = "row"; // yeni satır
                        ekleSoguk.appendChild(urunRow);
                    }

                    document.getElementById("ekleSoguk").appendChild(urunDiv);
                    ;
                    break;

                case "tatli":
                    urunDiv = document.createElement("div");
                    urunDiv.className = "col-6";
                    urunDiv.innerHTML = `  
                <div class="p-2 soft-mor-kenarsiz" style="cursor:pointer">
                    <div class="row ">
                    <div class="col-4">
                    <div class="col-auto"><img onerror="this.onerror=null;this.src='https://user-images.githubusercontent.com/47315479/81145216-7fbd8700-8f7e-11ea-9d49-bd5fb4a888f1.png';" 
                    src="${kayitlar[i].urunGorsel}" style='width:50px; height:50px;'></div>
                    </div>
                    <div class="col-8">
                    <div class="col-4">${kayitlar[i].urunAd}</div>
                    <div class="col-4">${kayitlar[i].urunFiyat}</div>
                  
                    </div> 
                    </div> 
                    </div> 
                   ` ;
                    if (i % 2 === 0) {
                        urunRow = document.createElement("div");
                        urunRow.className = "row"; // yeni satır
                        ekleSoguk.appendChild(urunRow);
                    }

                    if (window.location.href.includes("index")) {
                        urunDiv.style.cursor = "pointer";
                        urunDiv.addEventListener("click", function () {
                            window.location.href = "duzenle.html?urunkodu=" + kayitlar[i].id;
                        });
                    }
                    document.getElementById("ekleTatli").appendChild(urunDiv);
                    ;
                    break;


            }

        }
    } catch (error) {
        console.error('Kayıtlar getirilirken hata:', error);
    }
}*/

// Ürünleri veritabanından alıp ekrana yazdırır
// /////////////////////ÜRÜN KAYITLARINI GETİRME ///////////////////
async function urunGetir() {
    try {
        // Veritabanından kayıtları çek
        const response = await fetch('http://localhost/PolonyaPastanesi/urunGetir.php');
        const kayitlar = await response.json();

        // DOM'dan kategori divlerini al
        const ekleSoguk = document.getElementById("ekleSoguk");
        const ekleTatli = document.getElementById("ekleTatli");

        // Önceki içerikleri temizle
        ekleSoguk.innerHTML = "<p>İçecekler</p>";
        ekleTatli.innerHTML = "<p>Tatlılar</p>";

        // Hiç kayıt yoksa mesaj göster
        if (kayitlar.length === 0) {
            ekleSoguk.innerHTML += "<p>Kayıt yok!</p>";
            ekleTatli.innerHTML += "<p>Kayıt yok!</p>";
            return;
        }

        // Ürünleri döngüyle işle
        for (let i = 0; i < kayitlar.length; i++) {
            const urun = kayitlar[i];
            const kategori = urun.urunKategori;
            const hedefDiv = kategori === "soguk" ? ekleSoguk : kategori === "tatli" ? ekleTatli : null;

            // Geçersiz kategori kontrolü
            if (!hedefDiv) continue;

            const urunDiv = document.createElement("div");
            urunDiv.className = "col-6";
            urunDiv.innerHTML = `
                <div class="p-2 soft-mor-kenarsiz" style="cursor:pointer">
                    <div class="row">
                        <div class="col-4">
                            <img 
                                onerror="this.onerror=null;this.src='https://user-images.githubusercontent.com/47315479/81145216-7fbd8700-8f7e-11ea-9d49-bd5fb4a888f1.png';" 
                                src="${urun.urunGorsel}" 
                                style='width:50px; height:50px;'>
                        </div>
                        <div class="col-8">
                            <div class="col-4">${urun.urunAd}</div>
                            <div class="col-4">${urun.urunFiyat} ₺</div>
                        </div> 
                    </div> 
                </div>
            `;

            // Eğer sayfa index ise tıklanabilirlik ekle
            if (window.location.href.includes("index")) {
                urunDiv.addEventListener("click", function () {
                    window.location.href = "duzenle.html?urunkodu=" + urun.id;
                });
            }

            // Doğru kategori div'ine ekle
            hedefDiv.appendChild(urunDiv);
        }

    } catch (error) {
        console.error('Kayıtlar getirilirken hata:', error);
    }
}


