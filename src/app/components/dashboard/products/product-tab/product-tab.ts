import { Component } from '@angular/core';
import { Header } from './header/header';
import { List } from './list/list';
import { Search } from './search/search';
import { BaseSiteWsDTO, ProductWsDTO } from '../../../../core/generated/types';
import { ProductTabState } from '../state/product-tab-state';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-product-tab',
  imports: [Header, List, Search, AsyncPipe],
  templateUrl: './product-tab.html',
  styleUrl: './product-tab.css',
})
export class ProductTab {

  products$: Observable<ProductWsDTO[] | null>;
  selectedSite$: Observable<BaseSiteWsDTO | null>;

  private pageSize: number = 10;

  constructor(private state: ProductTabState) {
    this.products$ = this.state.products$;
    this.selectedSite$ = this.state.selectedSite$;
  }
}