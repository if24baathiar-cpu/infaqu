import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule }  from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonButton, IonInput, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  shieldCheckmarkOutline, personOutline, lockClosedOutline,
  logInOutline, alertCircleOutline, eyeOutline, eyeOffOutline,
  informationCircleOutline, arrowBackOutline,
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.page.html',
  styleUrls: ['./admin-login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonBackButton, IonButton, IonInput, IonIcon,
  ],
})
export class AdminLoginPage {

  username  = '';
  password  = '';
  showPass  = false;
  showError = false;

  constructor(private auth: AuthService, private router: Router) {
    addIcons({
      shieldCheckmarkOutline, personOutline, lockClosedOutline,
      logInOutline, alertCircleOutline, eyeOutline, eyeOffOutline,
      informationCircleOutline, arrowBackOutline,
    });
  }

  login() {
    this.showError = false;
    if (this.auth.loginAdmin(this.username, this.password)) {
      this.router.navigateByUrl('/admin-dashboard', { replaceUrl: true });
    } else {
      this.showError = true;
      this.password  = '';
    }
  }
}