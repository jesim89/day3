import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Accodian } from './accodian';

describe('Accodian', () => {
  let component: Accodian;
  let fixture: ComponentFixture<Accodian>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Accodian],
    }).compileComponents();

    fixture = TestBed.createComponent(Accodian);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
