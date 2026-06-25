import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  walletOutline,
  checkmarkCircle,
  checkmarkCircleOutline,
  addCircleOutline,
  logOutOutline,
  timeOutline,
  syncOutline,
  checkmarkDoneOutline,
  listOutline,
  alertCircleOutline,
  chevronForwardOutline,
  leafOutline,
  ribbonOutline,
} from 'ionicons/icons';

import { AuthService } from '../../services/auth.service';
import { DonasiService, Donasi, StatusDonasi } from '../../services/donasi.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
  ],
})
export class AdminDashboardPage implements OnInit {
  namaAdmin = 'Administrator';
  donasiTerbaru: Donasi[] = [];

  stat = {
    total: 0,
    pending: 0,
    diproses: 0,
    disalurkan: 0,
    ditolak: 0,
    totalNominal: 0,
    totalDisalurkan: 0,
    nominalDisalurkan: 0,
  };

  constructor(
    private auth: AuthService,
    private donasiSvc: DonasiService,
    private router: Router,
  ) {
    addIcons({
      walletOutline,
      checkmarkCircle,
      checkmarkCircleOutline,
      addCircleOutline,
      logOutOutline,
      timeOutline,
      syncOutline,
      checkmarkDoneOutline,
      listOutline,
      alertCircleOutline,
      chevronForwardOutline,
      leafOutline,
      ribbonOutline,
    });
  }

  ngOnInit() {
    this.loadData();
  }

  ionViewWillEnter() {
    this.loadData();
  }

  loadData() {
    const user = this.auth.getUser();
    this.namaAdmin = user?.nama ?? 'Administrator';

    this.donasiSvc.getDonasi().subscribe(list => {
      const disalurkanList = list.filter(d => d.status === 'disalurkan');
      const nominalDisalurkan = disalurkanList.reduce(
        (s, d) => s + (Number(d.nominal) || 0),
        0
      );

      this.stat = {
        total: list.length,
        pending: list.filter(d => d.status === 'pending').length,
        diproses: list.filter(d => d.status === 'diproses').length,
        disalurkan: disalurkanList.length,
        ditolak: list.filter(d => d.status === 'ditolak').length,
        totalNominal: list.reduce((s, d) => s + (Number(d.nominal) || 0), 0),
        totalDisalurkan: nominalDisalurkan,
        nominalDisalurkan: nominalDisalurkan,
      };

      this.donasiTerbaru = [...list].slice(0, 5);
    });
  }

  goKelola(filter: string) {
    this.router.navigateByUrl('/admin-kelola?filter=' + filter);
  }

  goProgram() {
    this.router.navigateByUrl('/admin-program');
  }

  goDetail(id: string) {
    this.router.navigateByUrl('/admin-kelola?id=' + id);
  }

  getStatusLabel(s: StatusDonasi): string {
    return DonasiService.statusLabel(s);
  }

  logout() {
    if (confirm('Yakin ingin keluar dari panel admin?')) {
      this.auth.logout();
      this.router.navigateByUrl('/splash', { replaceUrl: true });
    }
  }
}