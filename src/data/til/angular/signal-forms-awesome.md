---
title: 'The new signal form is awesome'
slug: signal-forms-awesome
subject: 'Angular'
description: Signal Forms went stable in Angular v22 — why I like them and a minimal login example.
publishDate: 2026-12-13
tags:
  - angular
  - forms
  - signals
---

# **The new signal form is awesome**

I have shipped a lot of Reactive Forms. They work. They also mean a `FormGroup`, a pile of `FormControl`s, `valueChanges` subscriptions, and template bindings that never quite feel like the rest of a signal-based component.

Signal Forms fix that mismatch. They graduated to a stable production API in Angular v22 (3 June 2026), after shipping as experimental/developer preview in v21. The Angular blog's [v22 announcement](https://archive.ph/4UxQH) and the [v22 release notes](https://angular.dev/events/v22) list them next to Angular Aria and the asynchronous reactivity APIs as the big "ready for production" items.

They live in `@angular/forms` and you import from `@angular/forms/signals`. Official guides: [overview](https://angular.dev/guide/forms/signals/overview) and [essentials](https://angular.dev/essentials/signal-forms).

## Why it clicked for me

- One model signal is the source of truth
- `[formField]` two-way binds inputs without `formControlName` ceremony
- Validation sits in a schema next to the form, not scattered across validators arrays and template `*ngIf`s
- Field state is signals: `value()`, validity, touched, errors — same mental model as the rest of the app
- Strong typing from the model into the field tree

The docs say it best: automatic sync, type-safe field access, centralized validation. For new signal-first apps this is the forms API I want. Existing Reactive Forms apps can stay on Reactive Forms; nothing forces a rewrite.

## Minimal login form

```typescript
import { Component, signal } from '@angular/core';
import { form, FormField, required, email } from '@angular/forms/signals';

interface LoginData {
  email: string;
  password: string;
}

@Component({
  selector: 'login-form',
  imports: [FormField],
  template: `
    <input type="email" [formField]="loginForm.email" />
    @if (loginForm.email().touched() && loginForm.email().invalid()) {
      @for (error of loginForm.email().errors(); track error) {
        <p>{{ error.message }}</p>
      }
    }

    <input type="password" [formField]="loginForm.password" />

    <button type="button" [disabled]="loginForm().invalid()" (click)="submit()">
      Sign in
    </button>
  `
})
export class LoginFormComponent {
  private readonly loginModel = signal<LoginData>({
    email: '',
    password: ''
  });

  readonly loginForm = form(this.loginModel, (p) => {
    required(p.email, { message: 'Email is required' });
    email(p.email, { message: 'Enter a valid email' });
    required(p.password, { message: 'Password is required' });
  });

  submit() {
    if (this.loginForm().invalid()) return;
    console.log(this.loginModel());
  }
}
```

`form(model)` builds a field tree that mirrors the model (`loginForm.email`, …). Calling a node returns its state. `value.set(...)` updates both the field and the underlying model signal.

Common schema helpers: `required`, `email`, `min` / `max`, `minLength` / `maxLength`, `pattern`, plus async helpers (`validateAsync`, `validateHttp`, `debounce`) that landed around the v22 stabilization.
