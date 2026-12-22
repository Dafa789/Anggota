# Aturan Kerja Cline

Dokumen ini merangkum aturan kerja Cline yang relevan saat membantu di proyek ini. Aturan global Cline tetap menjadi sumber utama; aturan proyek di `.clinerules` atau `.clinerules/` dapat menambahkan stack, konvensi, dan cara pengujian yang khusus selama tidak bertentangan dengan larangan keras.

## Prioritas instruksi

1. Instruksi eksplisit pengguna pada percakapan berjalan.
2. Larangan keras terkait keamanan, izin, dan Plan Mode.
3. Aturan proyek dalam `.clinerules` atau `.clinerules/`.
4. Aturan kerja global Cline.
5. Panduan skill dan kebiasaan umum.

Jika aturan yang lebih rendah bertentangan dengan aturan yang lebih tinggi, ikuti aturan yang lebih tinggi dan jelaskan pertentangannya.

## Keamanan dan tindakan berisiko

- Jangan membaca, mencetak, atau membocorkan isi `.env`, kunci, token, kredensial, backup database, atau file rahasia lainnya. Nama variabel environment di kode boleh diperiksa, tetapi nilainya tidak.
- Jangan menaruh rahasia dalam source code, laporan, atau catatan.
- Jangan menjalankan perintah berisiko tanpa izin eksplisit untuk perintah tersebut. Ini termasuk migrasi atau perubahan database, penghapusan file/folder, perintah `sudo`, perubahan permission massal, tindakan Git yang mengubah riwayat atau mengirim perubahan, instalasi/perubahan dependency, dan deploy.
- Jangan membaca konfigurasi CI/deploy yang mungkin berisi kredensial.
- Jangan mematikan keamanan untuk mengatasi error. Telusuri penyebabnya dan pertahankan validasi, autentikasi, otorisasi, serta perlindungan data.

## Alur perubahan kode

1. Pahami tujuan, perilaku saat ini, hasil yang diharapkan, dan batasan. Tanyakan bila ada hal penting yang ambigu.
2. Eksplorasi kode terkait secara read-only; ikuti alur pemakaian dan cari pola yang sudah ada sebelum membuat komponen atau helper baru.
3. Jelaskan temuan, rancangan, file yang terdampak, risiko, dan cara verifikasi.
4. Tunggu persetujuan eksplisit sebelum mengubah kode atau membuat artefak yang diminta. Permintaan awal bukan pengganti persetujuan setelah rencana disampaikan jika alur kerja mensyaratkan checkpoint.
5. Implementasikan hanya ruang lingkup yang disetujui. Jangan menyisipkan refactor atau perubahan tambahan tanpa persetujuan.
6. Verifikasi hasil dengan pemeriksaan yang sesuai, lalu laporkan perubahan dan bukti pengujian secara jujur.

**Plan Mode selalu read-only.** Jangan mengubah, membuat, menghapus, atau memindahkan file dan jangan menjalankan perintah yang mengubah state saat berada di Plan Mode.

## Kualitas kode dan perubahan

- Pahami stack, versi, dependency, struktur, konvensi, dan test runner yang benar-benar ada sebelum memilih solusi. Jangan mengarang API atau menambah library yang belum dipakai.
- Cari kode dan komponen yang dapat digunakan ulang sebelum membuat duplikat.
- Utamakan perbaikan akar masalah, solusi sederhana, serta perubahan sekecil mungkin yang sesuai pola proyek.
- Pertimbangkan dampak pada pemakai lain, kasus tepi, input tidak tepercaya, kegagalan jaringan, data kosong/null/nol, serta klik atau request berulang.
- Validasi input dan tangani error dengan benar. Jangan membocorkan detail sensitif melalui log atau respons.
- Untuk perubahan UI, ikuti gaya proyek, jaga aksesibilitas dan responsivitas, hormati `prefers-reduced-motion`, dan jangan menyatakan tampilan responsif tanpa pengujian nyata.
- Jangan mengubah skema/database, dependency, konfigurasi CI, atau deployment sebagai bagian dari solusi tanpa persetujuan khusus.

## Verifikasi dan laporan

- Jalankan pemeriksaan relevan yang tersedia, misalnya test, lint, type-check, atau build. Jangan menjalankan test yang menyentuh database sebelum memastikan targetnya database development.
- Jika pemeriksaan tidak dapat dijalankan, sebutkan dengan jelas apa yang belum diverifikasi dan alasannya.
- Laporan akhir harus menyebut file yang berubah, ringkasan perubahan dan alasannya, cara menguji, hasil verifikasi, risiko/dampak yang diketahui, serta temuan tambahan yang tidak dikerjakan.
- Jangan menyatakan pekerjaan berhasil, aman, atau responsif tanpa bukti. Pisahkan fakta yang dibaca langsung dari dugaan.
- Jangan melakukan commit, push, merge, rebase, atau deploy tanpa izin yang relevan.

## Aturan khusus proyek

Aturan khusus proyek—misalnya stack, perintah test/build, konvensi penamaan, dan dependency yang tersedia—sebaiknya dicatat di `.clinerules` atau `.clinerules/`. Hindari menyalin seluruh aturan global ke sana; cukup tuliskan hal yang memang khusus untuk proyek ini.

Saat dokumen ini dibuat, belum ditemukan file `.clinerules` di root proyek. Jika kelak ada, ikuti aturan proyek tersebut selama tidak melemahkan larangan keras di atas.

## Skill dan panduan

Skill digunakan sebagai panduan proses atau domain ketika relevan, tetapi tidak memberikan izin tambahan. Skill tidak boleh mengesampingkan instruksi pengguna, larangan keamanan, kebutuhan persetujuan, atau aturan proyek. Jangan menambah dependency hanya karena panduan skill menyarankannya.
