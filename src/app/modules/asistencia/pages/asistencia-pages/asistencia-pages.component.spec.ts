import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsistenciaPagesComponent } from './asistencia-pages.component';

describe('AsistenciaPagesComponent', () => {
  let component: AsistenciaPagesComponent;
  let fixture: ComponentFixture<AsistenciaPagesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AsistenciaPagesComponent]
    });
    fixture = TestBed.createComponent(AsistenciaPagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
