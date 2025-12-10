//PRODUK.HTML

alert('Selamat Datang di Website  Profil UMKM Anda');

const namaUMKM = 'Kopi Nusantara';
console.log('Nama UMKM:', namaUMKM);

let produk = 3;
console.log('jumlah produk saat ini :', produk);
produk += 2;
console.log('Setelah Penambahan:', produk);

let hargaProduk = 45000;
let totalPendapatan = produk * hargaProduk;
console.log('Total Pendapatan Sementara: Rp', totalPendapatan);

alert(`UMKM ${namaUMKM} saat ini memiliki ${produk} produk siap jual!`);

document.addEventListener("DOMContentLoaded", function () {
    const produkInput = document.getElementById("produkInput")
    const tambahBtn = document.getElementById("tambahBtn")
    const daftarProduk = document.getElementById("daftarProduk")
    const previewProduk = document.getElementById("previewProduk")
    const temaSelect = document.getElementById("temaSelect")

    tambahBtn.addEventListener("click", function (e) {
        e.preventDefault();

        const namaProduk = produkInput.value.trim();
        if (namaProduk !== "") {
            const li = document.createElement("li");
            li.textContent = namaProduk;

            li.addEventListener("mouseover", () =>
                li.style.backgroundColor = "#ebe8e8ff");
            li.addEventListener("mouseout", () => li.style.backgroundColor = "");

            li.addEventListener("dblclick", () => {
                if (confirm("Yakin ingin menghapus produk ini?")) {
                    li.remove();
                }
            });

            daftarProduk.appendChild(li);
            produkInput.value = "";
            previewProduk.textContent = "";
        }
    });

    produkInput.addEventListener("keyup", function () {
        previewProduk.textContent = produkInput.value;
    });

    temaSelect.addEventListener("change", function () {
        document.body.style.backgroundColor = temaSelect.value;
    });
});

// // KONTAK.HTML

// document.addEventListener("DOMContentLoaded", function () {
//     const form = document.getElementById("formKontak");
//     const nama = document.getElementById("nama");
//     const email = document.getElementById("email");
//     const pesan = document.getElementById("pesan");
//     const errorMsg = document.getElementById("errorMsg");

//     form.addEventListener("submit", function (e) {
//         e.preventDefault();
//         if (nama.value === "" || email.value === "" || pesan.value === "") {
//             errorMsg.textContent = "Semua field harus diisi.";
//         } else {
//             errorMsg.textContent = "";
//             alert("Pesan berhasil dikirim!");
//             form.reset();
//         }
//     });

// });

// // VALIDASI SUBMIT

// const form = document.getElementById("formKontak")

// form.addEventListener("submit", function (event) {
//     let valid = true;

//     const nama = document.getElementById("nama");
//     const errorNama = document.getElementById("errorNama");
//     if (nama.value.trim() === "") {
//         errorNama.textContent = "Nama wajib diisi.";
//         valid = false;
//     } else {
//         errorNama.textContent = "";
//     }

//     const email = document.getElementById("email");
//     const errorEmail = document.getElementById("errorEmail");
//     const emailPattern = /^[^ ]+@gmail\.com$/i;
//     if (!emailPattern.test(email.value)) {
//         errorEmail.textContent = "Email harus menggunakan format @gmail.com";
//         valid = false;
//     } else {
//         errorEmail.textContent = "";
//     }

//     const kategori = document.getElementById("kategori");
//     const errorKategori = document.getElementById("errorKategori");
//     if (kategori.value === "") {
//         errorKategori.textContent = "Pilih salah satu kategori.";
//         valid = false;
//     } else {
//         errorKategori.textContent = "";
//     }

//     const pesan = document.getElementById("pesan");
//     const errorPesan = document.getElementById("errorPesan");
//     if (pesan.value.trim().length < 10) {
//         errorPesan.textContent = "Pesan minimal 10 karakter.";
//         valid = false;
//     } else {
//         errorPesan.textContent = "";
//     }
//     if (!valid) {
//         event.preventDefault();
//     } else {
//         alert("Pesan berhasil dikirim!");
//         form.reset();
//     }

// });

// // VALIDASI REALTIME dan CHECKBOX

// document.getElementById("nama").addEventListener("blur", function () {
//     const errorNama = document.getElementById("errorNama");
//     if (this.value.trim() === "") {
//         errorNama.textContent = "Nama wajib diisi.";
//     } else {
//         errorNama.textContent = "";
//     }
// });

// document.getElementById("pesan").addEventListener("input", function () {
//     const errorPesan = document.getElementById("errorPesan");
//     if (this.value.trim().length < 10) {
//         errorPesan.textContent = "Pesan minimal 10 karakter.";
//     } else {
//         errorPesan.textContent = "";
//     }
// });

// document.getElementById("langganan").addEventListener("change", function () {
//     if (this.checked) {
//         alert("Terima kasih sudah berlangganan newsletter!");
//     }
// });