import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UtilAnimations } from './util-animations';

describe('UtilAnimations', () => {
  let component: UtilAnimations;
  let fixture: ComponentFixture<UtilAnimations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UtilAnimations],
    }).compileComponents();

    fixture = TestBed.createComponent(UtilAnimations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
