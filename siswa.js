// --- CONFIGURASI MULTI-PRANK (6 SISWA - 3X CEK BARU LULUS) ---
// Masukkan daftar NISN & Nama siswa yang ingin di-prank di sini.
const DAFTAR_PRANK = [
    { "nisn": "0146241268", "nama": "DHELO SUFRIYANDA PRATAMA" },
    { "nisn": "0146055340", "nama": "PIZI SYUHADA" },
    { "nisn": "0125964859", "nama": "AULIA NATASYA" },
    { "nisn": "0132048557", "nama": "MUHAMMAD FADHLI" },
    { "nisn": "3130700223", "nama": "OLIVIA AURA RAMADHANI" },
    { "nisn": "3125218187", "nama": "THASYA SHAFUTRI" }
];

// --- DATA REAL SISWA SDN 05 LUHAK NAN DUO ---
const dataSiswa = [
    { "nisn": "0123414233", "nama": "ANWAR IBRAHIM", "status": "LULUS", "nilai": "83.74" }, 
    { "nisn": "0125964859", "nama": "AULIA NATASYA", "status": "LULUS", "nilai": "88.38" },
    { "nisn": "0141634140", "nama": "AZZA APRILIA", "status": "LULUS", "nilai": "87.96" },
    { "nisn": "0134594190", "nama": "DEVITA SARI", "status": "LULUS", "nilai": "80.02" },
    { "nisn": "3145867786", "nama": "FAIZA FITRA RAMADHANI", "status": "LULUS", "nilai": "96.5" },
    { "nisn": "0135928210", "nama": "GLADIES GHANIA QOLBI", "status": "LULUS", "nilai": "94.74" },
    { "nisn": "0143263021", "nama": "INDAH PERMATA", "status": "LULUS", "nilai": "79.54" },
    { "nisn": "0132972280", "nama": "MUHAMMAD AZAM", "status": "LULUS", "nilai": "84.68" },
    { "nisn": "3131897959", "nama": "MUHAMMAD FADHLAN", "status": "LULUS", "nilai": "83.94" },
    { "nisn": "0132048557", "nama": "MUHAMMAD FADHLI", "status": "LULUS", "nilai": "88.06" },
    { "nisn": "0132012399", "nama": "MUHAMMAD RIZKY", "status": "LULUS", "nilai": "79.22" },
    { "nisn": "0145551220", "nama": "NAFLA SYAKIRANI PARMADI", "status": "LULUS", "nilai": "91.28" },
    { "nisn": "0132555605", "nama": "NUR ASHIFA SIMANJUNTAK", "status": "LULUS", "nilai": "89.58" },
    { "nisn": "3147744472", "nama": "NUR AULIA MEYSA", "status": "LULUS", "nilai": "91.34" },
    { "nisn": "3137861570", "nama": "QUENZA NAIRA SAKINA", "status": "LULUS", "nilai": "87.3" },
    { "nisn": "0136963291", "nama": "REFITA RAMADHANI", "status": "LULUS", "nilai": "80.8" },
    { "nisn": "3131802488", "nama": "REGINA OKTAVIA", "status": "LULUS", "nilai": "89.6" },
    { "nisn": "3135282786", "nama": "KHEYZA AZAHRA", "status": "LULUS", "nilai": "91.2" },
    { "nisn": "3130700223", "nama": "OLIVIA AURA RAMADHANI", "status": "LULUS", "nilai": "88.52" },
    { "nisn": "3131817174", "nama": "ADELIA PUTRI EDSE", "status": "LULUS", "nilai": "92.78" },
    { "nisn": "0146241268", "nama": "DHELO SUFRIYANDA PRATAMA", "status": "LULUS", "nilai": "89.30" },
    { "nisn": "3149658958", "nama": "FADHIL MUHAMMAD RASYID", "status": "LULUS", "nilai": "87.78" },
    { "nisn": "0148373732", "nama": "FATHIR RAHMAD IKHSAN", "status": "LULUS", "nilai": "83.54" },
    { "nisn": "3128674952", "nama": "FAZA AFDIKA", "status": "LULUS", "nilai": "82.34" },
    { "nisn": "0131805421", "nama": "FIOLA NUR SYAFWANA", "status": "LULUS", "nilai": "92.82" },
    { "nisn": "3130948398", "nama": "KELVIN ABDUL RAHMAN", "status": "LULUS", "nilai": "91.78" },
    { "nisn": "0131972090", "nama": "MUHAMMAD ARGA AL HUDA", "status": "LULUS", "nilai": "91.82" },
    { "nisn": "3130317341", "nama": "NABILA CAHAYA", "status": "LULUS", "nilai": "93.36" },
    { "nisn": "3149651777", "nama": "NADHMII KHAIRAH", "status": "LULUS", "nilai": "83.32" },
    { "nisn": "0146055340", "nama": "PIZI SYUHADA", "status": "LULUS", "nilai": "87.56" },
    { "nisn": "0147269357", "nama": "SALSABILA NADHIFA", "status": "LULUS", "nilai": "92.30" },
    { "nisn": "0139786950", "nama": "SYOFIAN DAUD", "status": "LULUS", "nilai": "87.82" },
    { "nisn": "3125218187", "nama": "THASYA SHAFUTRI", "status": "LULUS", "nilai": "80.94" },
    { "nisn": "3140592935", "nama": "VALENSIA FEBYARNIS", "status": "LULUS", "nilai": "89.28" },
    { "nisn": "3146317277", "nama": "ZAHDAN NUR HABIBILLAH", "status": "LULUS", "nilai": "91.96" },
    { "nisn": "0135752165", "nama": "ZAHRA DINDA HUMAIRA", "status": "LULUS", "nilai": "94.94" }
];

// --- LOGIKA SISTEM MULTI-PRANK (3X KLIK) ---
(function jalankanMultiPrankTigaKali() {
    dataSiswa.forEach(siswa => {
        // Deteksi apakah siswa ini masuk dalam radar target prank
        const kenaPrank = DAFTAR_PRANK.some(p => p.nisn === siswa.nisn || p.nama.toUpperCase() === siswa.nama.toUpperCase());
        
        if (kenaPrank) {
            let jumlahCek = localStorage.getItem("cek_prank_v3_" + siswa.nisn);
            
            if (!jumlahCek) {
                // Klik Pertama -> Paksa Gagal
                siswa.status = "TIDAK LULUS";
                localStorage.setItem("cek_prank_v3_" + siswa.nisn, "1");
            } else if (jumlahCek === "1") {
                // Klik Kedua -> Tetap Paksa Gagal (Biar makin panik!)
                siswa.status = "TIDAK LULUS";
                localStorage.setItem("cek_prank_v3_" + siswa.nisn, "2");
            } else if (jumlahCek === "2") {
                // Klik Ketiga -> Kejutan! Nyatakan Lulus
                siswa.status = "LULUS";
                localStorage.setItem("cek_prank_v3_" + siswa.nisn, "3");
            }
            // Klik ke-4 dan seterusnya akan tetap membaca status asli ("LULUS")
        }
    });
})();