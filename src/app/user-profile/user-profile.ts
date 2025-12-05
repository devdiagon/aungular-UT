import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  title = 'Perfil de usuario';
  isLoggedIn = false;
  username = '';
  roles = ['Admin', 'Editor', 'Invitado'];

  login() {
    this.isLoggedIn = true;
  }

  onNameChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.username = input.value;
  }
}
