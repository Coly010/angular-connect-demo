import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataAccessConference } from './data-access-conference';

describe('DataAccessConference', () => {
  let component: DataAccessConference;
  let fixture: ComponentFixture<DataAccessConference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataAccessConference],
    }).compileComponents();

    fixture = TestBed.createComponent(DataAccessConference);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
