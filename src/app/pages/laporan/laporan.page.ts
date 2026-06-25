import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  trendingUpOutline, peopleOutline, pieChartOutline,
  documentTextOutline, schoolOutline, businessOutline,
  restaurantOutline, medkitOutline,
} from 'ionicons/icons';
import { DonasiService, Program, Donasi, StatusDonasi } from '../../services/donasi.service';

interface KategoriStat {
  nama: string;
  total: number;
  pct: number;
}

@Component({
  selector: 'app-laporan',
  templateUrl: './laporan.page.html',
  styleUrls: ['./laporan.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonBackButton, IonIcon,
  ],
})
export class LaporanPage implements OnInit {

  totalTerkumpul  = 0;
  jumlahDonatur   = 0;
  perKategori:    KategoriStat[] = [];
  programs:       Program[] = [];
  semuaDonasi:    Donasi[] = [];

  activeTab = 'kategori';
  tabs = [
    { key: 'kategori', label: 'Per Kategori' },
    { key: 'program',  label: 'Per Program' },
    { key: 'riwayat',  label: 'Riwayat' },
  ];

  constructor(private donasiSvc: DonasiService) {
    addIcons({
      trendingUpOutline, peopleOutline, pieChartOutline,
      documentTextOutline, schoolOutline, businessOutline,
      restaurantOutline, medkitOutline,
    });
  }

  ngOnInit() { this.loadData(); }
  ionViewWillEnter() { this.loadData(); }

  loadData() {
    this.donasiSvc.getDonasi().subscribe(list => {
      this.semuaDonasi = [...list].reverse();
      this.jumlahDonatur = list.length;
    });

    this.donasiSvc.getTotalDonasi().subscribe(total => {
      this.totalTerkumpul = total;
    });

    this.donasiSvc.getTotalDonasiByKategori().subscribe(byKat => {
      const baseTotal = this.totalTerkumpul || 1;
      this.perKategori = Object.entries(byKat).map(([nama, t]) => ({
        nama,
        total: t as number,
        pct: Math.round(((t as number) / baseTotal) * 100),
      })).sort((a, b) => b.total - a.total);
    });

    this.donasiSvc.getPrograms().subscribe(progs => {
      this.programs = progs;
    });
  }

  getPercentage(p: Program): number {
    return Math.min(Math.round((p.terkumpul / p.target) * 100), 100);
  }

  getStatusLabel(s: StatusDonasi): string {
    return DonasiService.statusLabel(s);
  }
}