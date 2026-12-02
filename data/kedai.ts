export interface KedaiItem {
  id: string;
  nama: string;
  area: string;
  volumeBulanIni: number;
  status: "Terverifikasi" | "Menunggu";
}

export const kedai: KedaiItem[] = [
  { id: "K01", nama: "Kopi Sudut Alun", area: "Purwokerto Timur", volumeBulanIni: 612, status: "Terverifikasi" },
  { id: "K02", nama: "Warung Seduh Pagi", area: "Purwokerto Selatan", volumeBulanIni: 498, status: "Terverifikasi" },
  { id: "K03", nama: "Rumah Sangrai Harmoni", area: "Purwokerto Barat", volumeBulanIni: 745, status: "Terverifikasi" },
  { id: "K04", nama: "Teras Arabika", area: "Purwokerto Utara", volumeBulanIni: 356, status: "Menunggu" },
  { id: "K05", nama: "Kedai Lereng", area: "Baturraden", volumeBulanIni: 521, status: "Terverifikasi" },
  { id: "K06", nama: "Senja Espresso Bar", area: "Purwokerto Timur", volumeBulanIni: 284, status: "Terverifikasi" },
  { id: "K07", nama: "Biji & Bumi", area: "Purwokerto Selatan", volumeBulanIni: 433, status: "Menunggu" },
  { id: "K08", nama: "Ruang Tengah Coffee", area: "Purwokerto Barat", volumeBulanIni: 392, status: "Terverifikasi" },
];
// co2eDicegahKg dihitung di UI: volumeBulanIni * 1.2
