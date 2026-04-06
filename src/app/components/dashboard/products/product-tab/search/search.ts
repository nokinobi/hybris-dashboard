import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseSiteListWsDTO, BaseSiteWsDTO } from '../../../../../core/generated/types';
import { ProductTabState } from '../../state/product-tab-state';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-search',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {

  state: ProductTabState;

  constructor(state: ProductTabState) {
    this.state = state;
  }
}