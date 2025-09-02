import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UtilMockData } from './util-mock-data';

describe('UtilMockData', () => {
  let component: UtilMockData;
  let fixture: ComponentFixture<UtilMockData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UtilMockData],
    }).compileComponents();

    fixture = TestBed.createComponent(UtilMockData);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
