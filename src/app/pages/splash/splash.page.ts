import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { FormsModule }       from '@angular/forms';
import { Router }            from '@angular/router';
import {
  IonContent, IonButton, IonInput, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline, arrowForwardCircleOutline,
  shieldOutline, homeOutline, diamondOutline,
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonButton, IonInput, IonIcon],
})
export class SplashPage implements OnInit {

  namaInput    = '';
  namaUser     = '';
  namaInisial  = '';
  showWelcome  = false;

  constructor(private auth: AuthService, private router: Router) {
    addIcons({ personOutline, arrowForwardCircleOutline, shieldOutline, homeOutline, diamondOutline });
  }

  ngOnInit() {
    if (this.auth.isLoggedIn()) {
      // Admin → dashboard admin, user biasa → home
      const target = this.auth.isAdmin() ? '/admin-dashboard' : '/home';
      this.router.navigateByUrl(target, { replaceUrl: true });
    }
  }

  loginUser() {
    if (!this.namaInput.trim()) return;
    this.namaUser    = this.namaInput.trim();
    this.namaInisial = this.namaUser.charAt(0).toUpperCase();
    this.auth.loginUser(this.namaUser);
    this.showWelcome = true;
  }

  goHome() {
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }

  goAdminLogin() {
    this.router.navigateByUrl('/admin-login');
  }
}