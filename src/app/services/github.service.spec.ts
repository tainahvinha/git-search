import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { GithubService } from './github.service';

describe('GithubService', () => {
  let service: GithubService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(GithubService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch user data', () => {
    service.getUser('octocat').subscribe((user) => {
      expect(user.login).toBe('octocat');
    });

    const req = httpMock.expectOne('https://api.github.com/users/octocat');
    expect(req.request.method).toBe('GET');

    req.flush({ login: 'octocat' });
  });

  it('should fetch repositories', () => {
    service.getRepos('octocat').subscribe((repos) => {
      expect(repos.length).toBe(1);
    });

    const req = httpMock.expectOne(
      'https://api.github.com/users/octocat/repos'
    );
    expect(req.request.method).toBe('GET');

    req.flush([{ id: 1, name: 'Hello-World' }]);
  });

  it('should fetch repository details', () => {
    service.getRepoDetails('octocat', 'Hello-World').subscribe((repo) => {
      expect(repo.name).toBe('Hello-World');
    });

    const req = httpMock.expectOne(
      'https://api.github.com/repos/octocat/Hello-World'
    );
    expect(req.request.method).toBe('GET');

    req.flush({ id: 1, name: 'Hello-World' });
  });
});