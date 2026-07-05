import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

import { RepositoryDetails } from './repository-details';
import { GithubService } from '../../services/github.service';

describe('RepositoryDetails', () => {
  let component: RepositoryDetails;
  let fixture: ComponentFixture<RepositoryDetails>;

  const githubServiceMock = {
    getRepoDetails: () =>
      of({
        id: 1,
        name: 'Hello-World',
        description: 'Test repository',
        html_url: 'https://github.com/octocat/Hello-World',
        stargazers_count: 10,
        forks_count: 2,
        open_issues_count: 1,
        language: 'TypeScript',
        created_at: '2024-01-01',
        updated_at: '2024-01-02',
        owner: {
          login: 'octocat',
        },
      }),
  };

  const activatedRouteMock = {
    params: of({
      owner: 'octocat',
      repo: 'Hello-World',
    }),
  };

  const routerMock = {
    navigate: () => {},
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepositoryDetails],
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

    fixture = TestBed.createComponent(RepositoryDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});