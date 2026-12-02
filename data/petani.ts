export interface BatchBaglog {
  kode: string;
  sumberKedai: string;
  jumlahBaglog: number;
  phAwal: string;
  phStabil: string;
  fase: "Sterilisasi" | "Inkubasi Miselium" | "Panen Aktif" | "Pengomposan SMS";
  siklusPanen: string;
  estimasiKomposKg: number;
}

export const batchBaglog: BatchBaglog[] = [
  {
    kode: "BLG-2611-A",
    sumberKedai: "Rumah Sangrai Harmoni",
    jumlahBaglog: 420,
    phAwal: "5,4",
    phStabil: "6,5",
    fase: "Panen Aktif",
    siklusPanen: "Panen ke-2 / 4",
    estimasiKomposKg: 294,
  },
  {
    kode: "BLG-2611-B",
    sumberKedai: "Kopi Sudut Alun",
    jumlahBaglog: 360,
    phAwal: "5,3",
    phStabil: "6,4",
    fase: "Inkubasi Miselium",
    siklusPanen: "Hari ke-18 (85% kolonisasi)",
    estimasiKomposKg: 252,
  },
  {
    kode: "BLG-2611-C",
    sumberKedai: "Kedai Lereng",
    jumlahBaglog: 310,
    phAwal: "5,6",
    phStabil: "6,6",
    fase: "Pengomposan SMS",
    siklusPanen: "Selesai 4 panen",
    estimasiKomposKg: 217,
  },
  {
    kode: "BLG-2611-D",
    sumberKedai: "Warung Seduh Pagi",
    jumlahBaglog: 280,
    phAwal: "5,5",
    phStabil: "6,5",
    fase: "Sterilisasi",
    siklusPanen: "Autoclave 121 °C",
    estimasiKomposKg: 196,
  },
];

export const jadwalJemputKedai = [
  {
    kode: "JPT-01",
    tanggal: "2026-11-30",
    jam: "08:30 WIB",
    petugas: "Rafi (Kurir Pagi)",
    wadah: "2× Wadah Kedap 20 L",
    estimasiKg: 38.5,
    status: "Terjadwal",
  },
  {
    kode: "JPT-02",
    tanggal: "2026-11-28",
    jam: "09:15 WIB",
    petugas: "Rafi (Kurir Pagi)",
    wadah: "2× Wadah Kedap 20 L",
    estimasiKg: 41.0,
    status: "Terverifikasi",
  },
  {
    kode: "JPT-03",
    tanggal: "2026-11-25",
    jam: "08:45 WIB",
    petugas: "Nadia (Kurir Pagi)",
    wadah: "2× Wadah Kedap 20 L",
    estimasiKg: 35.2,
    status: "Terverifikasi",
  },
];
