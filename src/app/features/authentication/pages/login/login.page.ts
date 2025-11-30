import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthenticationService } from "../../services";

@Component({
  selector: 'tma-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  private readonly _authenticationService: AuthenticationService = inject(AuthenticationService);
  private readonly _router: Router = inject(Router);
  private readonly _formBuilder: FormBuilder = inject(FormBuilder);

  // Voor-ingevulde demo credentials maken testen snel.
  readonly form = this._formBuilder.group({
    username: ['Test', Validators.required],
    password: ['Test', Validators.required],
  });

  // Simpele in-memory login, daarna door naar de takenlijst.
  onSubmit(): void {
    const { username, password } = this.form.value;
    if (this._authenticationService.login(username ?? '', password ?? '')) {
      this._router.navigate(['/taken']);
    } else {
      this.form.setErrors({ invalid: true });
    }
  }
}
