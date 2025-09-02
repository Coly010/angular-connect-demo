import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureSwipe } from './feature-swipe';

describe('FeatureSwipe', () => {
  let component: FeatureSwipe;
  let fixture: ComponentFixture<FeatureSwipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureSwipe],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureSwipe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
