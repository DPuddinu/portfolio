---
title: 'TanStack Angular is stable'
slug: tanstack-angular-stable
subject: 'Angular'
description: '@tanstack/angular-query left experimental — what shipped and how I wire it up.'
publishDate: 2026-12-13
tags:
  - angular
  - tanstack
  - query
  - server-state
---

# **TanStack Angular is stable**

I have used TanStack Query on React for a while (caching, invalidation after mutations, stale-while-revalidate). On Angular it lived under `@tanstack/angular-query-experimental` for a long stretch. That waiting period is over.

On 17 November 2026 TanStack shipped the stable adapter as [`@tanstack/angular-query`](https://www.npmjs.com/package/@tanstack/angular-query) 5.0.0 ([PR #12534](https://github.com/TanStack/query/pull/12534)). It needs **Angular 20.1+**, works with zoneless change detection, and sits on the same `@tanstack/query-core` version line as the other frameworks.

What I care about in the stable release:

- SSR with automatic hydration into `TransferState`
- Stable `injectQueries`
- Persistence via `@tanstack/angular-query-persist-client`
- Better pending-task handling so `ApplicationRef.whenStable()` / `fixture.whenStable()` wait for queries
- Experimental `toResource` bridge for Angular's Resource API
- A schematic if you still import the experimental package

## Why it matters for Angular apps

Server state is not the same as client state. Lists from an API go stale, get fetched twice, need refetch on focus, and should not live forever in a Redux-style slice. TanStack Query is built for that job: cache keys, deduping, background refresh, garbage collection.

That pairs well with the "do you really need NgRx?" question. Keep NgRx / SignalStore for client workflows; let Angular Query own the remote cache.

## Setup

```bash
npm install @tanstack/angular-query
```

```typescript
import { provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideTanStackQuery, QueryClient } from '@tanstack/angular-query';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideTanStackQuery(() => new QueryClient())
  ]
});
```

Pass a factory to `provideTanStackQuery`, not a pre-built client. The stable API runs the factory in an injection context.

## Query in a component

```typescript
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { injectQuery } from '@tanstack/angular-query';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'repo-stats',
  template: `
    @if (repoQuery.isPending()) {
      Loading...
    } @else if (repoQuery.isError()) {
      {{ repoQuery.error().message }}
    } @else if (repoQuery.isSuccess()) {
      @let data = repoQuery.data();
      <h1>{{ data.name }}</h1>
      <p>{{ data.description }}</p>
    }
  `
})
export class RepoStatsComponent {
  private readonly http = inject(HttpClient);

  readonly repoQuery = injectQuery(() => ({
    queryKey: ['repo', 'TanStack/query'],
    queryFn: () =>
      lastValueFrom(this.http.get<Repo>('https://api.github.com/repos/TanStack/query'))
  }));
}

interface Repo {
  name: string;
  description: string;
}
```

`injectQuery` returns signals (`isPending()`, `data()`, …), so it fits the signal-first Angular style without Zone tricks.

Coming from experimental? Install the stable package and run:

```bash
ng generate @tanstack/angular-query:migrate-from-experimental
```

The [migration guide](https://tanstack.com/query/latest/docs/framework/angular/guides/migrating-from-experimental) lists the breaking bits: `provideQueryClient` → `provideTanStackQuery`, inject `QueryClient` directly (no `injectQueryClient`), helpers must run in an injection context, SSR hydration is on by default.

## Sources I trust

- [TanStack Query — Angular overview](https://tanstack.com/query/latest/docs/framework/angular/overview)
- [TanStack Query — Angular quick start](https://tanstack.com/query/latest/docs/framework/angular/quick-start)
- [Migrating from experimental](https://tanstack.com/query/latest/docs/framework/angular/guides/migrating-from-experimental)
- [npm — @tanstack/angular-query](https://www.npmjs.com/package/@tanstack/angular-query)
- [GitHub — stable Angular adapter PR](https://github.com/TanStack/query/pull/12534)
