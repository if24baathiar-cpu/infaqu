import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  informationCircleOutline, eyeOutline, sparklesOutline,
  callOutline, shieldCheckmarkOutline,
  heartOutline, ribbonOutline, barChartOutline, documentTextOutline,
  logoWhatsapp, mailOutline, locationOutline, globeOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-tentang',
  templateUrl: './tentang.page.html',
  styleUrls: ['./tentang.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonBackButton, IonIcon,
  ],
})
export class TentangPage {

  fiturs = [
    { nama: 'Donasi Mudah',   icon: 'heart-outline',        bg: 'linear-gradient(135deg,#1a7a47,#2db85a)' },
    { nama: 'Program Aktif',  icon: 'ribbon-outline',       bg: 'linear-gradient(135deg,#c9a227,#f0d060)' },
    { nama: 'Laporan Real',   icon: 'bar-chart-outline',    bg: 'linear-gradient(135deg,#0d4f2e,#1a7a47)' },
    { nama: 'Bukti Transfer', icon: 'document-text-outline',bg: 'linear-gradient(135deg,#8a6500,#c9a227)' },
    { nama: 'Transparan',     icon: 'shield-checkmark-outline', bg: 'linear-gradient(135deg,#1a7a47,#22913a)' },
    { nama: 'Multi Kategori', icon: 'sparkles-outline',     bg: 'linear-gradient(135deg,#c9a227,#d4af37)' },
  ];

  kontaks = [
    { label: 'WhatsApp',  value: '+62 822-1484-7231',   icon: 'logo-whatsapp' },
    { label: 'Email',     value: 'bastiarrofil@gmail.com',       icon: 'mail-outline' },
    { label: 'Alamat',    value: 'Kab.Karawang, Jawa Barat', icon: 'location-outline' },
  ];

  constructor() {
    addIcons({
      informationCircleOutline, eyeOutline, sparklesOutline,
      callOutline, shieldCheckmarkOutline,
      heartOutline, ribbonOutline, barChartOutline, documentTextOutline,
      logoWhatsapp, mailOutline, locationOutline, globeOutline,
    });
  }
}