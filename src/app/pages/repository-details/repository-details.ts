import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GithubService } from '../../services/github.service';
import { Repository } from '../../models/repository';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-repository-details',
  imports: [],
  templateUrl: './repository-details.html',
  styleUrl: './repository-details.css',
})
export class RepositoryDetails implements OnInit {
  repo?: Repository;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private githubService: GithubService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const owner = params['owner'];
      const repo = params['repo'];

      this.githubService.getRepoDetails(owner, repo).subscribe({
        next: (repo) => {
          this.repo = repo;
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
        }
      });
    });
  }

  goBack(): void {
    this.router.navigate(['/results', this.repo?.owner?.login]);
  }
}