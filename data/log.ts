export interface LogSetoran {
  tanggal: string;
  kedai: string;
  kg: number;
  petugas: string;
  status: "Terverifikasi" | "Menunggu";
}

export const log: LogSetoran[] = [
  { tanggal: "2026-11-28", kedai: "Rumah Sangrai Harmoni", kg: 48.5, petugas: "Rafi", status: "Terverifikasi" },
  { tanggal: "2026-11-28", kedai: "Kopi Sudut Alun", kg: 41.0, petugas: "Rafi", status: "Terverifikasi" },
  { tanggal: "2026-11-27", kedai: "Teras Arabika", kg: 22.3, petugas: "Nadia", status: "Menunggu" },
  { tanggal: "2026-11-27", kedai: "Kedai Lereng", kg: 37.8, petugas: "Nadia", status: "Terverifikasi" },
  { tanggal: "2026-11-26", kedai: "Warung Seduh Pagi", kg: 33.2, petugas: "Rafi", status: "Terverifikasi" },
  { tanggal: "2026-11-26", kedai: "Biji & Bumi", kg: 29.6, petugas: "Nadia", status: "Menunggu" },
];
