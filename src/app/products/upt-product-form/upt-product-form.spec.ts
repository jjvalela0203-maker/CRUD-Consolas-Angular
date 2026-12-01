import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UptProductForm } from './upt-product-form';

describe('UptProductForm', () => {
  let component: UptProductForm;
  let fixture: ComponentFixture<UptProductForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UptProductForm],
    }).compileComponents();

    fixture = TestBed.createComponent(UptProductForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
