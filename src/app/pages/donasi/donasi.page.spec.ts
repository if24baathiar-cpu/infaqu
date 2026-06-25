import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DonasiPage } from './donasi.page';

describe('DonasiPage', () => {
  let component: DonasiPage;
  let fixture: ComponentFixture<DonasiPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DonasiPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
