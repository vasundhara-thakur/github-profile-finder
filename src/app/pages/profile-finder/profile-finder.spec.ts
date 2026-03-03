import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileFinder } from './profile-finder';

describe('ProfileFinder', () => {
  let component: ProfileFinder;
  let fixture: ComponentFixture<ProfileFinder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileFinder],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileFinder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
