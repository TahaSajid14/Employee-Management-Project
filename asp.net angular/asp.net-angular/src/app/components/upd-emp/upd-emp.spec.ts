import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdEmp } from './upd-emp';

describe('UpdEmp', () => {
  let component: UpdEmp;
  let fixture: ComponentFixture<UpdEmp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdEmp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdEmp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
