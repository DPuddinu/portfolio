---
title: 'Do you really need NgRx?'
slug: do-you-really-need-ngrx
subject: 'Angular'
description: When classic NgRx still earns its keep, and when signals (or SignalStore) are enough.
publishDate: 2026-12-13
tags:
  - angular
  - ngrx
  - signals
  - state
---

# **Do you really need NgRx?**

For a long time, if an Angular app outgrew component state, the default answer was NgRx Store: actions, reducers, effects, selectors, DevTools. That stack still works. In 2026 it is no longer the only answer, and for a lot of features it is more ceremony than the problem needs.

I ask a simpler question first: what kind of state is this?

<div class="data-table-wrap" tabindex="0" role="region" aria-labelledby="state-kinds-caption">
<table class="data-table">
<caption id="state-kinds-caption">Kind of state, examples, and what I reach for</caption>
<thead>
<tr>
<th scope="col">Kind of state</th>
<th scope="col">Examples</th>
<th scope="col">What I reach for</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row">Local UI</th>
<td><span class="data-table-value">Open panel, selected tab</span></td>
<td><span class="data-table-value">Component <code>signal</code> / <code>computed</code></span></td>
</tr>
<tr>
<th scope="row">Shared client</th>
<td><span class="data-table-value">Cart draft, wizard progress, permissions</span></td>
<td><span class="data-table-value">Injectable service with signals (<code>asReadonly()</code>)</span></td>
</tr>
<tr>
<th scope="row">Server data</th>
<td><span class="data-table-value">Lists, detail pages, loading/error</span></td>
<td><span class="data-table-value">A query cache (TanStack Query) or a thin data service</span></td>
</tr>
<tr>
<th scope="row">URL</th>
<td><span class="data-table-value">Filters, page, selected id</span></td>
<td><span class="data-table-value">The router</span></td>
</tr>
<tr>
<th scope="row">Form values</th>
<td><span class="data-table-value">Inputs, validation, dirty/touched</span></td>
<td><span class="data-table-value">Forms (Signal Forms when I can)</span></td>
</tr>
<tr>
<th scope="row">Event history</th>
<td><span class="data-table-value">Order placed, payment authorized</span></td>
<td><span class="data-table-value">Actions + a real store</span></td>
</tr>
</tbody>
</table>
</div>

Most screens live in the first three rows. Progressive guides like [Telerik's decision guide](https://www.telerik.com/blogs/decision-guide-angular-state-management-signals-services-signalstore-ngrx) and [this 2026 comparison](https://sekin.in/angular-state-management-how-to-choose-between-signals-rxjs-ngrx-and-more/) land in the same place: start with signals, add a service, escalate only when the shape of the problem asks for it.

## When signals (or a service) are enough

Feature-scoped state that two or three components share is usually a service:

```typescript
@Injectable()
export class CartStore {
  private readonly items = signal<CartItem[]>([]);

  readonly itemsReadonly = this.items.asReadonly();
  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.qty, 0)
  );

  add(item: CartItem) {
    this.items.update((list) => [...list, item]);
  }
}
```

No actions file, no reducer, no effect for a button click. [Modern Frontend Architecture's NgRx-in-2026 piece](https://modernfrontendarchitecture.com/articles/ngrx-to-be-or-not-to-be/) makes the same point: for fetch → show → submit flows, a signals service often replaces a whole feature module of NgRx boilerplate.

If the feature grows (loading flags, entities, commands) and I still want NgRx in the building, I use [SignalStore](https://ngrx.io/guide/signals/signal-store) before classic Store. It sits closer to Angular's signal model and keeps less ceremony. John Kavanagh's [NgRx vs SignalStore](https://johnkavanagh.co.uk/articles/state-management-in-angular-ngrx-vs-signalstore/) write-up is a clear split: SignalStore for feature state near the UI, classic Store when you truly want a global event log.

## When classic NgRx still earns it

I keep (or add) `@ngrx/store` when:

- State is genuinely cross-feature and several distant parts must react in order
- I need an audit trail / time-travel debugging with DevTools
- Effects coordinate messy async (cancel, retry, fan-out) across slices
- The team already has a large NgRx codebase and rewriting would cost more than it saves
- Normalized entity collections at scale, where `@ngrx/entity` already pays rent

If one action should update several slices, fire analytics, refresh a cache and change another feature's behaviour, the explicit event model is an asset. For a search panel that only one route owns, it is overhead.

## Server state is not client state

Stuffing every HTTP response into a global store was a common habit. Caching, deduping, background refetch and stale-while-revalidate are a different problem. That is why I prefer a dedicated server-state layer (TanStack Query, Apollo for GraphQL) instead of inventing half of that inside NgRx. Client stores stay for client concerns.

## Short answer

No, not by default. Most of my new Angular work starts with signals and services. SignalStore is the next step inside the NgRx family. Classic NgRx Store stays for event-heavy, app-wide workflows and for apps that already run on it successfully.

## Sources I trust

- [Angular Signals guide](https://angular.dev/guide/signals)
- [NgRx SignalStore](https://ngrx.io/guide/signals/signal-store)
- [Telerik — Decision guide: Signals, services, SignalStore or NgRx](https://www.telerik.com/blogs/decision-guide-angular-state-management-signals-services-signalstore-ngrx)
- [NgRx in 2026: when you still need it](https://modernfrontendarchitecture.com/articles/ngrx-to-be-or-not-to-be/)
- [John Kavanagh — NgRx vs SignalStore](https://johnkavanagh.co.uk/articles/state-management-in-angular-ngrx-vs-signalstore/)
- [Angular state management compared (2026)](https://sekin.in/angular-state-management-how-to-choose-between-signals-rxjs-ngrx-and-more/)
