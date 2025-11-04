// 1. Nama Produk
const inputNamaProduk = document.querySelector('#product-name');
const namaPratinjau = document.querySelector('#preview-name');

inputNamaProduk.addEventListener('input', function() {
    const teksInputan = inputNamaProduk.value;

    if (teksInputan === "") {
        namaPratinjau.textContent = "Nama Produk Akan Muncul Di Sini";
    } else {
        namaPratinjau.textContent = teksInputan;
    }
});
// Harga
const inputHarga = document.querySelector('#product-price');
const hargaPratinjau = document.querySelector('#preview-price');

inputHarga.addEventListener('input', function() {
    const hargaInputan = inputHarga.value;

    if (hargaInputan === "" || hargaInputan === "0") {
        hargaPratinjau.textContent = "Rp 0";
    } else {
        hargaPratinjau.textContent = "Rp " + hargaInputan;
    }
});

// Deskripsi
const inputDeskripsi = document.querySelector('#product-description');
const deskripsiPratinjau = document.querySelector('#preview-description');

inputDeskripsi.addEventListener('input', function() {
    const deskripsiInputan = inputDeskripsi.value;

    if (deskripsiInputan === "") {
        deskripsiPratinjau.textContent = "Deskripsi produk akan muncul di sini...";
    } else {
        deskripsiPratinjau.textContent = deskripsiInputan;
    }
});

const inputGambar = document.querySelector('#product-image');
const previewGambar = document.querySelector('#preview-image');

// Saat user memilih file (gambar)
inputGambar.addEventListener('change', function() {
    const file = inputGambar.files[0]; 

    if (file) {
        const reader = new FileReader(); // Buat pembaca file
        reader.onload = function(e) {
            previewGambar.src = e.target.result; // Tampilkan hasilnya di <img>
        };
        reader.readAsDataURL(file); // Baca file jadi URL base64
    } else {
        // Kalau user hapus gambar / batal pilih
        previewGambar.src = 'makanan.jpeg'; // Balik ke gambar default
    }
});