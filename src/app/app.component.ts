import { Component } from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import * as Ionicons from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor(private router: Router) {
    addIcons(Ionicons as any);

    
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        const activeElement = document.activeElement as HTMLElement | null;

        if (activeElement && typeof activeElement.blur === 'function') {
          activeElement.blur();
        }
      }
    });
  }
}