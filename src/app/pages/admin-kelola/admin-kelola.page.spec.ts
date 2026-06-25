import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminKelolaPage } from './admin-kelola.page';
import { DonasiService } from '../../services/donasi.service';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

describe('AdminKelolaPage', () => {
  let component: AdminKelolaPage;
  let fixture: ComponentFixture<AdminKelolaPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AdminKelolaPage,
        // Tambahkan provider dummy agar testing engine tidak error
      ],
      providers: [
        { 
          provide: ActivatedRoute, 
          useValue: { queryParamMap: of({ get: () => null }) } 
        },
        // Inisialisasi Firebase dummy untuk testing
        provideFirebaseApp(() => initializeApp({ apiKey: "xxx", projectId: "xxx" })),
        provideFirestore(() => getFirestore()),
        DonasiService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminKelolaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});