import { Component } from '@angular/core';
import { ProductWsDTO } from '../../../../../core/generated/types';
import { ThumbnailPipe } from '../../../../../pipes/product/thumbnail-pipe';
import { ProductTabState } from '../../state/product-tab-state';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-list',
  imports: [ThumbnailPipe, AsyncPipe],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {

  products$: Observable<ProductWsDTO[] | null>;
  state: ProductTabState;

  constructor(state: ProductTabState) {
    this.state = state
    this.products$ = this.state.products$
  }

}