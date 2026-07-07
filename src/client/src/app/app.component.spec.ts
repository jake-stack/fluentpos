import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayContainer } from '@angular/cdk/overlay';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { AuthService } from './core/services/auth.service';
import { MultilingualService } from './core/services/multilingual.service';
import { ThemeService } from './core/services/theme.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        AppComponent
      ],
      providers: [
        { provide: AuthService, useValue: { loadCurrentUser: () => of(null) } },
        { provide: MultilingualService, useValue: { loadDefaultLanguage: () => {} } },
        { provide: ThemeService, useValue: { setThemeFromLocalStorage: () => {} } },
        { provide: OverlayContainer, useValue: { getContainerElement: () => document.createElement('div') } }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});
