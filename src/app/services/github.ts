import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';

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

  // ✅ simple cache (username -> observable)
  private userCache = new Map<string, Observable<GitHubUser>>();
  private repoCache = new Map<string, Observable<GitHubRepo[]>>();

  constructor(private http: HttpClient) {}

  getUser(username: string): Observable<GitHubUser> {
    const key = username.toLowerCase();

    const cached = this.userCache.get(key);
    if (cached) return cached;

    const req$ = this.http
      .get<GitHubUser>(`${this.base}/${key}`)
      .pipe(shareReplay(1));

    this.userCache.set(key, req$);
    return req$;
  }

  getRepos(username: string): Observable<GitHubRepo[]> {
    const key = username.toLowerCase();

    const cached = this.repoCache.get(key);
    if (cached) return cached;

    // ✅ smaller payload + faster UI (only 6 repos)
    const req$ = this.http
      .get<GitHubRepo[]>(`${this.base}/${key}/repos?sort=updated&per_page=6`)
      .pipe(shareReplay(1));

    this.repoCache.set(key, req$);
    return req$;
  }

  // optional: clear cache if needed
  clearCache() {
    this.userCache.clear();
    this.repoCache.clear();
  }
}