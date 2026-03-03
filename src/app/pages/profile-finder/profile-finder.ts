import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GithubService, GitHubRepo, GitHubUser } from '../../services/github';

@Component({
  selector: 'app-profile-finder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-finder.html',
  styleUrls: ['./profile-finder.css'],
})
export class ProfileFinderComponent {
  username = '';

  // ✅ split loading to make UI feel faster
  loadingUser = false;
  loadingRepos = false;

  // ✅ keep compatibility with your existing template using `loading`
  get loading(): boolean {
    return this.loadingUser || this.loadingRepos;
  }

  user: GitHubUser | null = null;
  repos: GitHubRepo[] = [];

  error = '';

  constructor(private github: GithubService) {}

  search(): void {
    const name = this.username.trim();
    if (!name || this.loadingUser) return;

    this.error = '';
    this.user = null;
    this.repos = [];

    // ✅ load profile first
    this.loadingUser = true;
    this.loadingRepos = false;

    this.github.getUser(name).subscribe({
      next: (u) => {
        this.user = u;
        this.loadingUser = false;

        // ✅ then load repos
        this.loadingRepos = true;
        this.github.getRepos(name).subscribe({
          next: (r) => {
            this.repos = r;
            this.loadingRepos = false;
          },
          error: (err) => {
            this.loadingRepos = false;
            // repos failing should not block profile
          },
        });
      },
      error: (err) => {
        this.loadingUser = false;

        if (err?.status === 404) this.error = 'User not found.';
        else if (err?.status === 403) this.error = 'Rate limit hit. Try again later.';
        else this.error = 'Something went wrong.';
      },
    });
  }
}