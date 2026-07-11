import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly KEY = 'crm_dark_mode';

  init(): void {
    if (this.isDark()) {
      document.body.classList.add('dark-theme');
    }
  }

  isDark(): boolean {
    return localStorage.getItem(this.KEY) === 'true';
  }

  toggle(): void {
    const dark = !this.isDark();
    localStorage.setItem(this.KEY, String(dark));
    document.body.classList.toggle('dark-theme', dark);
  }
}
