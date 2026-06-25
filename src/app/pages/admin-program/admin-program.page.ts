import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController, ToastController, NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  addOutline,
  createOutline,
  pencilOutline,
  trashOutline,
  imageOutline,
  closeOutline,
  heartOutline,
  schoolOutline,
  medicalOutline,
  homeOutline
} from 'ionicons/icons';
import { DonasiService, Program } from '../../services/donasi.service';

@Component({
  selector: 'app-admin-program',
  templateUrl: './admin-program.page.html',
  styleUrls: ['./admin-program.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class AdminProgramPage implements OnInit {
  programs: Program[] = [];

  showForm = false;
  showHapus = false;
  isEdit = false;
  editId = '';
  hapusTarget: any = null;
  formError = '';

  kategoris = ['Pendidikan', 'Kesehatan', 'Kemanusiaan', 'Bencana'];

  iconOptions = [
    { name: 'school-outline', label: 'Pendidikan' },
    { name: 'medical-outline', label: 'Kesehatan' },
    { name: 'heart-outline', label: 'Kemanusiaan' },
    { name: 'home-outline', label: 'Infrastruktur' }
  ];

  form: any = {
    judul: '',
    deskripsi: '',
    kategori: '',
    icon: 'heart-outline',
    target: 0,
    terkumpul: 0,
    tanggalMulai: '',
    tanggalSelesai: '',
    gambar: 'assets/imgs/default-prog.jpg'
  };

  constructor(
    private donasiSvc: DonasiService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    private navCtrl: NavController
  ) {
    addIcons({
      addOutline,
      createOutline,
      pencilOutline,
      trashOutline,
      imageOutline,
      closeOutline,
      heartOutline,
      schoolOutline,
      medicalOutline,
      homeOutline
    });
  }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.donasiSvc.getPrograms().subscribe((res: Program[]) => {
      this.programs = res;
    });
  }

  getPct(p: any): number {
    if (!p.target || p.target <= 0) return 0;

    const pct = (p.terkumpul / p.target) * 100;
    return Math.round(pct);
  }

  openTambah() {
    this.resetForm();
    this.showForm = true;
  }

  openEdit(p: any) {
    this.isEdit = true;
    this.editId = p.id;
    this.form = { ...p };
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.resetForm();
  }

  lihatDonasi(p: any) {
    this.navCtrl.navigateForward(['/admin-kelola'], {
      queryParams: { programId: p.id }
    });
  }

  konfirmasiHapus(p: any) {
    this.hapusTarget = p;
    this.showHapus = true;
  }

  hapusProgram() {
    if (this.hapusTarget) {
      this.programs = this.programs.filter(p => p.id !== this.hapusTarget.id);
      this.showHapus = false;
      this.showToast('Program berhasil dihapus');
    }
  }

  simpanProgram() {
    if (!this.form.judul || !this.form.target) {
      this.formError = 'Judul dan Target harus diisi!';
      return;
    }

    if (this.isEdit) {
      const idx = this.programs.findIndex(p => p.id === this.editId);

      if (idx !== -1) {
        this.programs[idx] = { ...this.form };
      }

      this.showToast('Program berhasil diupdate');
    } else {
      const newId = 'PROG' + Date.now();

      this.programs.push({
        ...this.form,
        id: newId
      });

      this.showToast('Program baru ditambahkan');
    }

    this.closeForm();
  }

  resetForm() {
    this.form = {
      judul: '',
      deskripsi: '',
      kategori: '',
      icon: 'heart-outline',
      target: 0,
      terkumpul: 0,
      tanggalMulai: '',
      tanggalSelesai: '',
      gambar: 'assets/imgs/default-prog.jpg'
    };

    this.formError = '';
    this.isEdit = false;
    this.editId = '';
  }

  private async showToast(msg: string) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: 2000
    });

    await toast.present();
  }
}