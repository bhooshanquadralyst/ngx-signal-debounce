# ngx-signal-debounce

A lightweight, zero-dependency Angular utility to **debounce** and **throttle** Angular Signals cleanly. Fully compatible with **Zoneless Angular** (v17, v18, v19+).

## Installation
```bash
npm install ngx-signal-debounce
```

## Usage
```typescript
import { Component, signal, effect } from '@angular/core';
import { debouncedSignal } from 'ngx-signal-debounce';

@Component({
  selector: 'app-search',
  template: `<input [value]="searchQuery()" (input)="searchQuery.set($any($event.target).value)" />`
})
export class SearchComponent {
  searchQuery = signal('');
  debouncedQuery = debouncedSignal(this.searchQuery, 400);

  constructor() {
    effect(() => console.log('API Call:', this.debouncedQuery()));
  }
}
```

## Author
Built by **[Bhooshan Pandre](https://bhooshan-pandre.web.app/)** · [GitHub](https://github.com/bhooshanquadralyst) · [LinkedIn](https://www.linkedin.com/in/bhooshan-pandre-10793b237/)
