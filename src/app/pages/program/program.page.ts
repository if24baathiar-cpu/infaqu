import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { Router }            from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  heartOutline, schoolOutline, businessOutline,
  restaurantOutline, medkitOutline,
} from 'ionicons/icons';
import { DonasiService, Program } from '../../services/donasi.service';

@Component({
  selector: 'app-program',
  templateUrl: './program.page.html',
  styleUrls: ['./program.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonBackButton, IonButton, IonIcon,
  ],
})
export class ProgramPage implements OnInit {

  programs: Program[] = [];

  constructor(private donasiSvc: DonasiService, private router: Router) {
    addIcons({ heartOutline, schoolOutline, businessOutline, restaurantOutline, medkitOutline });
  }

  ngOnInit() {
  this.donasiSvc.getPrograms().subscribe((res: Program[]) => {
    this.programs = res; 
  });
}

  getPercentage(p: Program): number {
    return Math.min(Math.round((p.terkumpul / p.target) * 100), 100);
  }

  donasiKe(p: Program) {
    this.router.navigateByUrl('/donasi');
  }
}