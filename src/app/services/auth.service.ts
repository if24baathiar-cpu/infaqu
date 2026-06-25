import { Injectable } from '@angular/core';

export interface UserSession {
  nama: string;
  isAdmin: boolean;
  loginTime: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly USER_KEY  = 'infaqu_user';
  private readonly ADMIN_KEY = 'infaqu_admin';

  loginUser(nama: string): void {
    const session: UserSession = {
      nama: nama.trim(),
      isAdmin: false,
      loginTime: new Date().toISOString(),
    };
    localStorage.setItem(this.USER_KEY, JSON.stringify(session));
  }

  getUser(): UserSession | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getUser();
  }

  loginAdmin(username: string, password: string): boolean {
    if (username === 'admin' && password === 'infaqu1323') {
      const session: UserSession = {
        nama: 'Administrator',
        isAdmin: true,
        loginTime: new Date().toISOString(),
      };
      localStorage.setItem(this.USER_KEY, JSON.stringify(session));
      localStorage.setItem(this.ADMIN_KEY, 'true');
      return true;
    }
    return false;
  }

  isAdmin(): boolean {
    return localStorage.getItem(this.ADMIN_KEY) === 'true';
  }

  logout(): void {
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.ADMIN_KEY);
  }
}