import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Attendee } from './attendee';

describe('Attendee', () => {
  let component: Attendee;
  let fixture: ComponentFixture<Attendee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Attendee],
    }).compileComponents();

    fixture = TestBed.createComponent(Attendee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
