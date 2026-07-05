import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

import { Results } from './results';
import { GithubService } from '../../services/github.service';

describe('Results', () => {
  let component: Results;
  let fixture: ComponentFixture<Results>;

  const githubServiceMock = {
    getUser: () => of({
      login: 'octocat',
      name: 'The Octocat',
      bio: 'GitHub mascot',
      followers: 10,
      following: 5,
      location: 'GitHub',
      avatar_url: 'https://example.com/avatar.png',
    }),

    getRepos: () => of([]),
  };

  const activatedRouteMock = {
    params: of({
      username: 'octocat',
    }),
  };

  const routerMock = {
    navigate: () => {},
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Results],
      providers: [
        {
          provide: GithubService,
          useValue: githubServiceMock,
        },
        {
          provide: ActivatedRoute,
          useValue: activatedRouteMock,
        },
        {
          provide: Router,
          useValue: routerMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Results);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});