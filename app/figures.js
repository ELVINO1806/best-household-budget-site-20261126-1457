/* Dompet Keluarga — the figures behind the site.
   Every number here is either the example household's own arithmetic
   (labelled "contoh") or a published figure with its source and year. */

window.BUDGET_FIGURES = {
  household: {
    name: "Keluarga contoh: ayah, ibu, dan dua anak di Jakarta",
    members: 4,
    city: "Jakarta",
    month: "November 2026",
    income: 10000000,
    incomeParts: [
      { label: "Gaji ayah", amount: 6000000 },
      { label: "Gaji ibu", amount: 4000000 }
    ]
  },

  /* The 50/30/20 split of the example income. Amounts must add to income. */
  buckets: [
    { key: "needs", label: "Kebutuhan", percent: 50, amount: 5000000, color: "#1d7a4c", hint: "Makan, sewa, listrik, transport, sekolah" },
    { key: "wants", label: "Keinginan", percent: 30, amount: 3000000, color: "#d97706", hint: "Makan di luar, hiburan, rekreasi" },
    { key: "save", label: "Tabungan", percent: 20, amount: 2000000, color: "#2f6fb2", hint: "Dana darurat dan tabungan pendidikan" }
  ],

  /* Tracker seed rows. Expenses add to 8.000.000, savings to 2.000.000,
     income to 10.000.000 — the same numbers as the dashboard. */
  seedRows: [
    { desc: "Gaji ayah", kind: "income", amount: 6000000 },
    { desc: "Gaji ibu", kind: "income", amount: 4000000 },
    { desc: "Belanja bahan makanan", kind: "needs", amount: 1800000 },
    { desc: "Sewa kontrakan", kind: "needs", amount: 1500000 },
    { desc: "Listrik dan air", kind: "needs", amount: 450000 },
    { desc: "Transportasi (KRL dan bus)", kind: "needs", amount: 600000 },
    { desc: "Pulsa dan internet", kind: "needs", amount: 250000 },
    { desc: "Kesehatan", kind: "needs", amount: 200000 },
    { desc: "Sekolah anak", kind: "needs", amount: 200000 },
    { desc: "Makan di luar", kind: "wants", amount: 900000 },
    { desc: "Hiburan dan streaming", kind: "wants", amount: 350000 },
    { desc: "Jajan dan kopi", kind: "wants", amount: 450000 },
    { desc: "Pakaian", kind: "wants", amount: 500000 },
    { desc: "Rekreasi keluarga", kind: "wants", amount: 800000 },
    { desc: "Dana darurat", kind: "save", amount: 1200000 },
    { desc: "Tabungan pendidikan", kind: "save", amount: 800000 }
  ],

  emergencyFund: {
    targetMonths: 3,
    monthlyExpenses: 8000000,
    target: 24000000,
    saved: 12000000
  },

  /* Published reference figures, each with source and year. */
  references: [
    {
      label: "Upah Minimum Provinsi DKI Jakarta 2025",
      value: "Rp5.396.761 per bulan",
      source: "Keputusan Gubernur DKI Jakarta No. 829 Tahun 2024",
      year: "2025"
    },
    {
      label: "Pengeluaran rata-rata per kapita sebulan, Indonesia",
      value: "Rp1.500.556 (makanan Rp751.789, bukan makanan Rp748.767)",
      source: "BPS, Indikator Kesejahteraan Rakyat 2024 (Susenas Maret 2024)",
      year: "2024"
    },
    {
      label: "Pengeluaran rata-rata keluarga 4 orang (dihitung: 4 x Rp1.500.556)",
      value: "Rp6.002.224 per bulan",
      source: "BPS 2024, dihitung dari angka per kapita di atas",
      year: "2024"
    },
    {
      label: "BI-Rate (suku bunga acuan Bank Indonesia)",
      value: "4,75% per tahun",
      source: "Bank Indonesia, Rapat Dewan Gubernur 18-19 November 2025",
      year: "2025"
    },
    {
      label: "Aturan alokasi 50/30/20",
      value: "50% kebutuhan, 30% keinginan, 20% tabungan",
      source: "Warren & Tyagi, All Your Worth (2005)",
      year: "2005"
    }
  ],

  goalPresets: [
    { label: "Dana darurat (3 bulan belanja)", target: 24000000 },
    { label: "Liburan keluarga", target: 6000000 },
    { label: "Laptop untuk anak", target: 8000000 }
  ],

  incomePresets: [
    { label: "UMP Jakarta 2025", income: 5396761 },
    { label: "Keluarga contoh", income: 10000000 },
    { label: "Rp15.000.000", income: 15000000 }
  ]
};
