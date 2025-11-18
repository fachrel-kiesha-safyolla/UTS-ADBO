class Karyawan {
  constructor(nama) {
    this.nama = nama;
    this.kuota = {
      tahunan: 12,
      sakit: 2,
      melahirkan: 90
    };
  }
}
class PengajuanCuti {
  constructor(karyawan, hari) {
    this.karyawan = karyawan;
    this.hari = hari;
    }
    submit() {
      if (this.cekKuota()) {
        this.kurangiKuota();
        console.log(`\n<<<Selamat ${this.karyawan.nama} Berhasil ambil cuti ${this.hari} hari.>>>`)
      } else {
        console.log(`\n<<<Maaf Tidak Bisa Mengambil Cuti Karena Kuota anda Tidak Mencukupi.>>>`)
      }
    }
  }
  
  class CutiTahunan extends PengajuanCuti {
    cekKuota()     { return this.karyawan.kuota.tahunan >= this.hari; }
    kurangiKuota() {this.karyawan.kuota.tahunan -= this.hari; }
  }

  class CutiSakit extends PengajuanCuti {
    cekKuota()     { return this.karyawan.kuota.sakit >= this.hari; }
    kurangiKuota() {this.karyawan.kuota.sakit -= this.hari; }
  }

  class CutiMelahirkan extends PengajuanCuti {
    cekKuota()     { return this.karyawan.kuota.melahirkan >= this.hari; }
    kurangiKuota() {this.karyawan.kuota.melahirkan -= this.hari; }
  }

  const user = new Karyawan("USER");

  new CutiTahunan(user, 5).submit();

  new CutiSakit(user, 3).submit();

  new CutiMelahirkan(user, 89).submit();

  console.log("\n<<<Sisa Kuota USER:", user.kuota);
