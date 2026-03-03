
export class Github {}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  followers: number;
  following: number;
  public_repos: number;
  location: string | null;
  company: string | null;
}

export interface GitHubRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

@Injectable({ providedIn: 'root' })
export class GithubService {
  private base = 'https://api.github.com/users';

  constructor(private http: HttpClient) {}

  getUser(username: string): Observable<GitHubUser> {
    return this.http.get<GitHubUser>(`${this.base}/${username}`);
  }

  getRepos(username: string): Observable<GitHubRepo[]> {
    return this.http.get<GitHubRepo[]>(
      `${this.base}/${username}/repos?sort=updated&per_page=12`
    );
  }
}