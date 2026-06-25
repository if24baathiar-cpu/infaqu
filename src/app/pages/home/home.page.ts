import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  heartOutline, ribbonOutline, barChartOutline,
  informationCircleOutline, logOutOutline, leafOutline,
  schoolOutline, businessOutline, restaurantOutline, medkitOutline,
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';
import { DonasiService, Program, Donasi } from '../../services/donasi.service';

interface HomeCache {
  totalDonasi: number;
  jumlahDonatur: number;
  programs: Program[];
  recentDonasi: Donasi[];
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonButton, IonIcon,
  ],
})
export class HomePage implements OnInit {

  private readonly HOME_CACHE_KEY = 'infaqu_home_cache';
  private sudahSubscribe = false;

  namaUser      = '';
  inisial       = '';
  totalDonasi   = 0;
  jumlahDonatur = 0;
  programs: Program[] = [];
  recentDonasi: Donasi[] = [];

  constructor(
    private auth:   AuthService,
    private donasi: DonasiService,
    private router: Router,
  ) {
    addIcons({
      heartOutline,
      ribbonOutline,
      barChartOutline,
      informationCircleOutline,
      logOutOutline,
      leafOutline,
      schoolOutline,
      businessOutline,
      restaurantOutline,
      medkitOutline,
    });
  }

  ngOnInit() {
    const user = this.auth.getUser();

    if (user) {
      this.namaUser = user.nama;
      this.inisial  = user.nama.charAt(0).toUpperCase();
    }

    this.loadCache();

    this.loadData();
  }

  ionViewWillEnter() {
    this.loadCache();

    this.loadData();
  }

  private loadCache() {
    try {
      const cacheText = localStorage.getItem(this.HOME_CACHE_KEY);

      if (!cacheText) return;

      const cache: HomeCache = JSON.parse(cacheText);

      this.totalDonasi   = Number(cache.totalDonasi) || 0;
      this.jumlahDonatur = Number(cache.jumlahDonatur) || 0;
      this.programs      = cache.programs || [];
      this.recentDonasi  = cache.recentDonasi || [];

    } catch (error) {
      console.warn('Cache home tidak bisa dibaca:', error);
    }
  }

  private saveCache() {
    try {
      const cache: HomeCache = {
        totalDonasi: this.totalDonasi,
        jumlahDonatur: this.jumlahDonatur,
        programs: this.programs,
        recentDonasi: this.recentDonasi,
      };

      localStorage.setItem(this.HOME_CACHE_KEY, JSON.stringify(cache));

    } catch (error) {
      console.warn('Cache home gagal disimpan:', error);
    }
  }

  loadData() {
    if (this.sudahSubscribe) return;
    this.sudahSubscribe = true;

    this.donasi.getPrograms().subscribe(data => {
      this.programs = (data || []).slice(0, 4);
      this.saveCache();
    });

    this.donasi.getDonasi().subscribe(list => {
      const dataDonasi = list || [];

      this.totalDonasi = dataDonasi.reduce(
        (sum, d) => sum + (Number(d.nominal) || 0),
        0
      );

      this.jumlahDonatur = dataDonasi.length;
      this.recentDonasi  = [...dataDonasi].slice(-3).reverse();

      this.saveCache();
    });
  }

  getPercentage(p: Program): number {
    if (!p.target || Number(p.target) <= 0) return 0;

    return Math.min(
      Math.round((Number(p.terkumpul || 0) / Number(p.target)) * 100),
      100
    );
  }

  goTo(page: string) {
    this.router.navigateByUrl('/' + page);
  }

  showLogoutAlert() {
    if (confirm('Yakin ingin keluar dari akun Anda?')) {
      this.auth.logout();
      this.router.navigateByUrl('/splash', { replaceUrl: true });
    }
  }
}