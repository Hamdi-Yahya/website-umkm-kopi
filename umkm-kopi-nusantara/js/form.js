import { formatPesan } from "./utils.js";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formKontak");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let valid = true;

        const nama = document.getElementById("nama");
        const email = document.getElementById("email");
        const kategori = document.getElementById("kategori");
        const pesan = document.getElementById("pesan");

        const errorNama = document.getElementById("errorNama");
        const errorEmail = document.getElementById("errorEmail");
        const errorKategori = document.getElementById("errorKategori");
        const errorPesan = document.getElementById("errorPesan");

        if (nama.value.trim() === "") {
            errorNama.textContent = "Nama wajib diisi.";
            valid = false;
        } else {
            errorNama.textContent = "";
        }

        const emailPattern = /^[^ ]+@gmail\.com$/i;
        if (!emailPattern.test(email.value)) {
            errorEmail.textContent = "Email harus menggunakan format @gmail.com";
            valid = false;
        } else {
            errorEmail.textContent = "";
        }


        if (kategori.value === "") {
            errorKategori.textContent = "Pilih salah satu kategori.";
            valid = false;
        } else {
            errorKategori.textContent = "";
        }

        if (pesan.value.trim().length < 10) {
            errorPesan.textContent = "Pesan minimal 10 karakter.";
            valid = false;
        } else {
            errorPesan.textContent = "";
        }

        if (valid) {
            const hasil = formatPesan(
                nama.value,
                kategori.value,
                pesan.value
            );

            alert(hasil);
            form.reset();
        }
    });

    // VALIDASI REALTIME
    document.getElementById("nama").addEventListener("blur", function () {
        if (this.value.trim() === "") {
            errorNama.textContent = "Nama wajib diisi.";
        } else {
            errorNama.textContent = "";
        }
    });

    document.getElementById("pesan").addEventListener("input", function () {
        if (this.value.trim().length < 10) {
            errorPesan.textContent = "Pesan minimal 10 karakter.";
        } else {
            errorPesan.textContent = "";
        }
    });
});
