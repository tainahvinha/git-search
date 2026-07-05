import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GithubService } from '../../services/github.service';
import { ActivatedRoute } from '@angular/router';
import { GithubUser } from '../../models/github-user';
import { Router } from '@angular/router';
import { Repository } from '../../models/repository';
import { FormsModule } from '@angular/forms';
import {RouterLink} from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-results',
  imports: [FormsModule, RouterLink],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results implements OnInit {
  constructor(
    private githubService: GithubService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  user?: GithubUser;
  repos: Repository[] = [];
  filteredRepos: Repository[] = [];
  filterText = '';
  sortOption = 'name-asc';
  currentPage = 1;
  itemsPerPage = 6;

  goBack(): void {
    this.router.navigate(['/']);
  }

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const username = params['username'];
      this.githubService.getUser(username).subscribe({
        next: (user) => {
          this.user = user;
          this.githubService.getRepos(username).subscribe({
            next: (repos) => {
              this.repos = repos;
              this.filteredRepos = repos;              
              this.cdr.detectChanges();
            },
            error: (error) => {
               if (error.status === 404) {
            Swal.fire({
              icon: 'error',
              title: 'Usuário não encontrado',
              text: 'Verifique o nome informado e tente novamente.',
              confirmButtonText: 'OK',
              confirmButtonColor: '#000',
            });
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Ops!',
              text: 'Ocorreu um erro inesperado.',          
            });
          }
            },
          });
          this.cdr.detectChanges();
        },
        error: (error) => {
          if (error.status === 404) {
            Swal.fire({
              icon: 'error',
              title: 'Usuário não encontrado',
              text: 'Verifique o nome informado e tente novamente.',
              confirmButtonText: 'OK',
              confirmButtonColor: '#000',
            });           
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Ops!',
              text: 'Ocorreu um erro inesperado.',          
            });            
          }
          this.router.navigate(['/']);
        },
      });
    });
  }

  filterRepos(): void {
  const filter = this.filterText.toLowerCase().trim();

  this.filteredRepos = this.repos.filter((repo) =>
    repo.name.toLowerCase().includes(filter)
  );
}

sortRepos(): void {
  const [sortBy, direction] = this.sortOption.split('-');

  this.filteredRepos.sort((a, b) => {
    let comparison = 0;

    if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    }

    if (sortBy === 'stargazers_count') {
      comparison = a.stargazers_count - b.stargazers_count;
    }

    return direction === 'asc' ? comparison : -comparison;
  });
}

get totalPages(): number {
  return Math.ceil(this.filteredRepos.length / this.itemsPerPage);
}

get paginatedRepos() {
  const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  const endIndex = startIndex + this.itemsPerPage;

  return this.filteredRepos.slice(startIndex, endIndex);
}

goToPage(page: number): void {
  this.currentPage = page;
}

nextPage(): void {
  if (this.currentPage < this.totalPages) {
    this.currentPage++;
  }
}

previousPage(): void {
  if (this.currentPage > 1) {
    this.currentPage--;
  }
}

}
