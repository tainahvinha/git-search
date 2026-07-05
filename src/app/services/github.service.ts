import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { GithubUser } from '../models/github-user';
import { Repository } from '../models/repository';

@Injectable({
  providedIn: 'root'
})
export class GithubService {

  private readonly apiUrl = 'https://api.github.com';

  constructor(private http: HttpClient) {}

  getUser(username: string): Observable<GithubUser> {
    return this.http.get<GithubUser>(
      `${this.apiUrl}/users/${username}`
    );
  }

  getRepos(username: string): Observable<Repository[]> {
    return this.http.get<Repository[]>(
      `${this.apiUrl}/users/${username}/repos`
    );
  }

  getRepoDetails(owner: string, repo: string): Observable<Repository> {
    return this.http.get<Repository>(
      `${this.apiUrl}/repos/${owner}/${repo}`
    );
  }
}