// Kandilli Rasathanesi Canlı Sismik Veri Kaynağı
const API_URL = "https://api.orhanaydogdu.com.tr/deprem/kandilli/live";

async function depremleriGetir() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    
    if (data.status && data.result) {
      depremleriEkranaBas(data.result);
    }
  } catch (error) {
    console.error("Kandilli verisi çekilirken hata oluştu:", error);
  }
}

function depremleriEkranaBas(depremler) {
  const tableBody = document.getElementById("earthquake-table-body");
  const sonDeprem = depremler[0];
  
  // 1. Son Deprem Kartını Güncelle (Kandilli)
  document.getElementById("last-mag").innerText = sonDeprem.mag.toFixed(1);
  document.getElementById("last-place").innerText = sonDeprem.title;
  document.getElementById("last-depth").innerText = sonDeprem.depth.toFixed(1) + " km";

  // 2. Tabloyu Temizle ve İlk 20 Depremi Listele
  tableBody.innerHTML = "";
  
  depremler.slice(0, 20).forEach(deprem => {
    const row = document.createElement("tr");
    
    let magClass = "";
    if (deprem.mag >= 4.5) {
      magClass = "bg-danger";
    } else if (deprem.mag >= 3.5) {
      magClass = "bg-warning";
    }

    // Tarihten sadece saat kısmını alıyoruz
    const saat = deprem.date.split(" ")[1] || deprem.date;

    row.innerHTML = `
      <td>${saat}</td>
      <td class="${magClass}">${deprem.mag.toFixed(1)}</td>
      <td>${deprem.title}</td>
      <td>${deprem.depth.toFixed(1)}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Sayfa açılınca çalıştır
depremleriGetir();

// Her 20 saniyede bir Kandilli'den yeni veri çek
setInterval(depremleriGetir, 20000);