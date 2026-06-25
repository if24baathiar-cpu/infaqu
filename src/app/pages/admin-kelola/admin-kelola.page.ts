 import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonButton, IonInput, IonTextarea, IonIcon,
  IonImg, ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  searchOutline, closeCircleOutline, closeOutline, checkmarkOutline,
  checkmarkCircleOutline, checkmarkDoneCircleOutline, checkmarkDoneOutline,
  imageOutline, timeOutline, syncOutline, closeCircle,
  shieldOutline, locationOutline, chatbubbleOutline, saveOutline,
  chevronForwardOutline, checkboxOutline, refreshOutline,
} from 'ionicons/icons';
import { DonasiService, Donasi, StatusDonasi } from '../../services/donasi.service';

interface ActionDef {
  status: StatusDonasi;
  label: string;
  icon: string;
  fill: 'solid' | 'outline' | 'clear';
}

const ACTION_MAP: Record<StatusDonasi, ActionDef[]> = {
  pending: [
    { status: 'diproses', label: 'Proses', icon: 'sync-outline', fill: 'outline' },
    { status: 'ditolak', label: 'Tolak', icon: 'close-circle-outline', fill: 'outline' },
  ],
  diproses: [
    { status: 'disalurkan', label: 'Salurkan', icon: 'checkmark-done-outline', fill: 'solid' },
    { status: 'ditolak', label: 'Tolak', icon: 'close-circle-outline', fill: 'outline' },
  ],
  disalurkan: [],
  ditolak: [
    { status: 'pending', label: 'Reset', icon: 'refresh-outline', fill: 'outline' },
  ],
};

@Component({
  selector: 'app-admin-kelola',
  templateUrl: './admin-kelola.page.html',
  styleUrls: ['./admin-kelola.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonBackButton, IonButton,
    IonInput, IonTextarea, IonIcon, IonImg,
  ],
})
export class AdminKelolaPage implements OnInit, OnDestroy {
  allDonasi: Donasi[] = [];
  filtered: Donasi[] = [];
  actionsMap: Record<string, ActionDef[]> = {};

  activeFilter = 'all';
  searchQuery = '';

  filterTabs = [
    { key: 'all', label: 'Semua', count: 0 },
    { key: 'pending', label: 'Menunggu', count: 0 },
    { key: 'diproses', label: 'Diproses', count: 0 },
    { key: 'disalurkan', label: 'Tersalurkan', count: 0 },
    { key: 'ditolak', label: 'Ditolak', count: 0 },
  ];

  showModal = false;
  selectedDonasi: Donasi | null = null;
  newStatus: StatusDonasi = 'pending';
  inputCatatan = '';
  inputPenyaluran = '';

  selected: string[] = [];
  showBulkSheet = false;
  bulkCatatan = '';

  allStatuses: { key: StatusDonasi; label: string; icon: string; desc: string }[] = [
    { key: 'pending', label: 'Menunggu', icon: 'time-outline', desc: 'Belum diverifikasi admin' },
    { key: 'diproses', label: 'Diproses', icon: 'sync-outline', desc: 'Sedang diverifikasi & disiapkan' },
    { key: 'disalurkan', label: 'Tersalurkan', icon: 'checkmark-done-outline', desc: 'Dana telah sampai ke penerima' },
    { key: 'ditolak', label: 'Ditolak', icon: 'close-circle-outline', desc: 'Data tidak valid / dikembalikan' },
  ];

  private dataSub!: Subscription;
  private routeSub!: Subscription;

  constructor(
    public donasiSvc: DonasiService,
    private route: ActivatedRoute,
    private toastCtrl: ToastController,
  ) {
    addIcons({
      searchOutline, closeCircleOutline, closeOutline, checkmarkOutline,
      checkmarkCircleOutline, checkmarkDoneCircleOutline, checkmarkDoneOutline,
      imageOutline, timeOutline, syncOutline, closeCircle,
      shieldOutline, locationOutline, chatbubbleOutline, saveOutline,
      chevronForwardOutline, checkboxOutline, refreshOutline,
    });
  }

  ngOnInit() {
    // Subscribe Real-time dari Firebase
    this.dataSub = this.donasiSvc.getDonasi().subscribe(data => {
      this.allDonasi = data;
      this.actionsMap = {};
      this.allDonasi.forEach(d => {
        this.actionsMap[d.id] = ACTION_MAP[d.status] ?? [];
      });
      this.updateCounts();
      this.applyFilter();
    });

    this.routeSub = this.route.queryParamMap.subscribe(params => {
      const filter = params.get('filter');
      if (filter) this.activeFilter = filter;
    });
  }

  ngOnDestroy() {
    this.dataSub?.unsubscribe();
    this.routeSub?.unsubscribe();
  }

  updateCounts() {
    this.filterTabs[0].count = this.allDonasi.length;
    this.filterTabs[1].count = this.allDonasi.filter(d => d.status === 'pending').length;
    this.filterTabs[2].count = this.allDonasi.filter(d => d.status === 'diproses').length;
    this.filterTabs[3].count = this.allDonasi.filter(d => d.status === 'disalurkan').length;
    this.filterTabs[4].count = this.allDonasi.filter(d => d.status === 'ditolak').length;
  }

  setFilter(key: string) {
    this.activeFilter = key;
    this.applyFilter();
  }

  applyFilter() {
    let list = [...this.allDonasi];
    if (this.activeFilter !== 'all') {
      list = list.filter(d => d.status === this.activeFilter);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(d =>
        d.nama.toLowerCase().includes(q) ||
        d.kategori.toLowerCase().includes(q)
      );
    }
    this.filtered = list;
  }

  clearSearch() {
    this.searchQuery = '';
    this.applyFilter();
  }

  openDetail(d: Donasi) {
    this.selectedDonasi = d;
    this.newStatus = d.status;
    this.inputCatatan = d.catatanAdmin || '';
    this.inputPenyaluran = d.penyaluranKe || '';
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedDonasi = null;
  }

  async saveUpdate() {
    if (!this.selectedDonasi) return;
    await this.donasiSvc.updateStatusDonasi(this.selectedDonasi.id, this.newStatus, {
      catatan: this.inputCatatan || undefined,
      penyaluranKe: this.newStatus === 'disalurkan' ? this.inputPenyaluran || undefined : undefined,
    });
    this.closeModal();
    await this.showToast(`Status ${this.selectedDonasi.nama} berhasil diperbarui ✅`);
  }

  async quickUpdate(d: Donasi, status: StatusDonasi) {
    await this.donasiSvc.updateStatusDonasi(d.id, status);
    await this.showToast(`${d.nama} -> ${DonasiService.statusLabel(status)} ✅`);
  }

  toggleSelect(id: string) {
    const idx = this.selected.indexOf(id);
    if (idx > -1) this.selected.splice(idx, 1);
    else this.selected.push(id);
  }

  isSelected(id: string): boolean { return this.selected.includes(id); }
  clearSelection() { this.selected = []; }
  showBulkMenu() { this.showBulkSheet = true; }

  async bulkAction(status: StatusDonasi) {
    await this.donasiSvc.bulkUpdateStatus(this.selected, status, this.bulkCatatan || undefined);
    const n = this.selected.length;
    this.selected = [];
    this.bulkCatatan = '';
    this.showBulkSheet = false;
    await this.showToast(`${n} donasi berhasil diperbarui ✅`);
  }

  trackById(index: number, d: Donasi): string { return d.id; }
  getStatusLabel(s: StatusDonasi): string { return DonasiService.statusLabel(s); }

  async showToast(msg: string) {
    const t = await this.toastCtrl.create({
      message: msg, duration: 2000, position: 'top', color: 'dark',
    });
    await t.present();
  }
}