import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureMatches } from './feature-matches';

describe('FeatureMatches', () => {
  let component: FeatureMatches;
  let fixture: ComponentFixture<FeatureMatches>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureMatches],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureMatches);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
