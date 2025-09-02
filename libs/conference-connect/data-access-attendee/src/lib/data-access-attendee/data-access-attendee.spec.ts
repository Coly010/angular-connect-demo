import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataAccessAttendee } from './data-access-attendee';

describe('DataAccessAttendee', () => {
  let component: DataAccessAttendee;
  let fixture: ComponentFixture<DataAccessAttendee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataAccessAttendee],
    }).compileComponents();

    fixture = TestBed.createComponent(DataAccessAttendee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
