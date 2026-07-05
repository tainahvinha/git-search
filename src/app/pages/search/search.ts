import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GithubService } from '../../services/github.service';
import Swal from 'sweetalert2';
import {Router} from '@angular/router';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  username = '';

  constructor(private githubService: GithubService, private router: Router) {}

  search() {    
    this.githubService.getUser(this.username).subscribe({
      next: () => {
        this.router.navigate(['/results', this.username]);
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
  }
}
