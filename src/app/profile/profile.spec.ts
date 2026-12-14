import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Profile } from './profile';
import { UserService } from '../services/user';

describe('Profile', () => {
  let component: Profile;
  let fixture: ComponentFixture<Profile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Profile],
    }).compileComponents();

    fixture = TestBed.createComponent(Profile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the current user data from the service', () => {
    fixture.debugElement.injector
      .get(UserService)
      .login('Anwar', 'anwar@example.com');

    expect(component.user.name).toBe('Anwar');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Name: Anwar');
    expect(fixture.nativeElement.textContent).toContain('Email: anwar@example.com');
    expect(fixture.nativeElement.textContent).toContain('Status: Logged in');
  });
});
