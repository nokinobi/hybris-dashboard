import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FieldSet, HttpMethod, OccClient } from 'hybris-occ-adapter';
import { ProductSearchPageWsDTO } from '../generated/types';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private static productSearchUrl = "https://localhost:9002/occ/v2/{baseSiteUid}/products/search";

  constructor(private occClient: OccClient<ProductSearchPageWsDTO>) {
  }

  executeRequest(baseSiteUid: string, body?: unknown): Promise<ProductSearchPageWsDTO> {
    return this.occClient
      .url(ProductService.productSearchUrl.replace("{baseSiteUid}", baseSiteUid))
      .method(HttpMethod.GET)
      .body(body)
      .fieldSet(FieldSet.FULL)
      .execute();
  }
}
