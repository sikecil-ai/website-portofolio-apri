export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleAssessment {
  moduleId: number;
  learningGoal: string;
  competencies: string[];
  practiceTask: string;
  quiz: QuizQuestion[];
}

// Hanya Pos 1 (Gratis Preview) yang dimuat secara statis.
// Kuis & tugas Pos 2-7 dikirim dari server (/api/belajar-content) setelah verifikasi kode akses.
export const MODULE_ASSESSMENTS: Record<number, ModuleAssessment> = {
  1: {
    moduleId: 1,
    learningGoal:
      'Di pos ini kamu akan mengenal wujud akhir aplikasi "Si Paling Lapor" yang akan kita bangun bersama, lalu memahami arsitektur pemisahan Wajah (Web App HP) dari Gudang (Google Sheets Privat) beserta batas jujur Apps Script.',
    competencies: [
      'Memahami target proyek tunggal "Si Paling Lapor" (Form HP + Dashboard Live + PDF) dari Pos 1 sampai Pos 7.',
      'Mampu menjelaskan alasan memisahkan Web App HP dari file Google Sheets privat.',
      'Mengetahui batas jujur Apps Script (6 menit/eksekusi, 30 eksekusi simultan per user, dan 10 juta sel).',
    ],
    practiceTask:
      'Saya sudah memahami alur proyek "Si Paling Lapor", batas jujur Apps Script, dan siap menyiapkan Google Sheets pertama saya.',
    quiz: [
      {
        id: 'm1q1',
        question: 'Kenapa kita tidak boleh menyuruh puluhan hingga ratusan pengguna mengetik langsung di dalam file Google Sheets?',
        options: [
          'Karena Google Sheets berbayar per pengguna',
          'Karena rawan merusak rumus, menghapus baris orang lain, dan tidak nyaman di layar HP',
          'Karena Google Sheets tidak bisa dibuka di HP',
        ],
        correctIndex: 1,
        explanation:
          'Tepat! Google Sheets seharusnya menjadi gudang database privat, sedangkan pengguna cukup berinteraksi lewat Web App mobile-first.',
      },
      {
        id: 'm1q2',
        question: 'Selain batas 6 menit per eksekusi, batas resmi apa di Apps Script yang perlu diperhatikan saat memakai mode Execute as: Me?',
        options: [
          'Batas 30 eksekusi simultan per akun pemilik (user)',
          'Hanya bisa dipakai 1 hari sekali',
          'Tidak bisa menyimpan teks bahasa Indonesia',
        ],
        correctIndex: 0,
        explanation:
          'Benar! Karena semua request berjalan atas akun pemilik, batas 30 eksekusi simultan per user membuat Apps Script paling ideal untuk puluhan hingga ratusan user aktif harian (bukan ratusan klik di detik yang sama).',
      },
    ],
  },
};
