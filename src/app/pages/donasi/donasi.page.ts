import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, ToastController } from '@ionic/angular';
import { DonasiService } from '../../services/donasi.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-donasi',
  templateUrl: './donasi.page.html',
  styleUrls: ['./donasi.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class DonasiPage {
  @ViewChild('fileInput') fileInput!: ElementRef;

  namaInput: string = '';
  nominalInput: number | null = null;
  selectedProgram: any = 'umum';
  selectedKategori: string = 'Umum';
  previewUrl: string | null = null;
  submitted: boolean = false;

  programs = [
    { id: 1, judul: 'Pembangunan Masjid', icon: 'business-outline' },
    { id: 2, judul: 'Santunan Yatim', icon: 'people-outline' },
    { id: 3, judul: 'Pendidikan Al-Quran', icon: 'book-outline' }
  ];

  nominalPresets = [10000, 50000, 100000, 500000];

  constructor(
    private donasiService: DonasiService,
    private authService: AuthService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {
    const dataMentah = localStorage.getItem('infaqu_user');
    if (dataMentah) {
      try {
        const user = JSON.parse(dataMentah);
        this.namaInput = user.nama;
      } catch (e) {
        this.namaInput = dataMentah;
      }
    } else {
      this.namaInput = '';
    }
  }

  selectProgram(id: any) {
    this.selectedProgram = id;
  }

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  async submitDonasi() {
    if (!this.nominalInput || this.nominalInput <= 0) {
      const t = await this.toastCtrl.create({
        message: 'Masukkan nominal donasi!',
        duration: 2000,
        color: 'warning'
      });
      t.present();
      return;
    }

    let kategori = 'Umum';
    if (this.selectedProgram !== 'umum') {
      const program = this.programs.find(p => p.id === this.selectedProgram);
      if (program) kategori = program.judul;
    }

    this.donasiService.tambahDonasi({
      nama: this.namaInput || 'Hamba Allah',
      nominal: this.nominalInput,
      kategori: kategori,
      programId: this.selectedProgram === 'umum' ? undefined : String(this.selectedProgram),
      buktiFoto: this.previewUrl || undefined
    });

    this.submitted = true;
  }

  resetForm() {
    this.submitted = false;
    this.nominalInput = null;
    this.previewUrl = null;
    this.navCtrl.navigateRoot('/home');
  }
}