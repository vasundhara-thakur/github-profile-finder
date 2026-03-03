import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  GithubService,
  GitHubRepo,
  GitHubUser,
} from '../../services/github';

@Component({
  selector: 'app-profile-finder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile-finder.html',
  styleUrls: ['./profile-finder.css'],
})
export class ProfileFinderComponent {
  username = '';

  loadingUser = false;
  loadingRepos = false;

  // ✅ if your HTML uses `loading`, keep this for compatibility
  get loading(): boolean {
    return this.loadingUser || this.loadingRepos;
  }

  user: GitHubUser | null = null;
  repos: GitHubRepo[] = [];
  error = '';

  // ✅ for gradual repo rendering
  private repoIntervalId: number | null = null;

  constructor(private github: GithubService) {}

  private clearRepoInterval() {
    if (this.repoIntervalId !== null) {
      window.clearInterval(this.repoIntervalId);
      this.repoIntervalId = null;
    }
  }

  search(): void {
    const name = this.username.trim();
    if (!name || this.loadingUser) return;

    // stop any previous gradual loading
    this.clearRepoInterval();

    this.error = '';
    this.user = null;
    this.repos = [];

    // ✅ Load profile first
    this.loadingUser = true;
    this.loadingRepos = false;

    this.github.getUser(name).subscribe({
      next: (u) => {
        this.user = u;
        this.loadingUser = false;

        // ✅ Clear input after successful profile load (optional)
        this.username = '';

        // ✅ Now load repos
        this.loadingRepos = true;
        this.repos = []; // start empty for progressive display

        this.github.getRepos(name).subscribe({
          next: (allRepos) => {
            this.loadingRepos = false;

            // ✅ WAY 2: show repos gradually (2 at a time)
            let i = 0;
            const chunkSize = 2;   // 2-2 repos at once
            const delayMs = 120;   // speed (increase for slower)

            this.repoIntervalId = window.setInterval(() => {
              this.repos.push(...allRepos.slice(i, i + chunkSize));
              i += chunkSize;

              if (i >= allRepos.length) {
                this.clearRepoInterval();
              }
            }, delayMs);
          },
          error: () => {
            this.loadingRepos = false;
          },
        });
      },
      error: (err) => {
        this.loadingUser = false;

        if (err?.status === 404) this.error = 'User not found.';
        else if (err?.status === 403)
          this.error = 'Rate limit hit. Try again later.';
        else this.error = 'Something went wrong.';
      },
    });
  }
}