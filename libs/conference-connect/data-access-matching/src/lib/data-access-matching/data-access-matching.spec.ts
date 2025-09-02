import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataAccessMatching } from './data-access-matching';

describe('DataAccessMatching', () => {
  let component: DataAccessMatching;
  let fixture: ComponentFixture<DataAccessMatching>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataAccessMatching],
    }).compileComponents();

    fixture = TestBed.createComponent(DataAccessMatching);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
