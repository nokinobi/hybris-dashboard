import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, combineLatest, debounceTime, filter, from, map, Observable, of, switchMap, tap } from 'rxjs';
import { BaseSiteListWsDTO, BaseSiteWsDTO, ProductWsDTO } from '../../../../core/generated/types';
import { ProductService } from '../../../../core/service/product-service';
import { BaseSiteService } from '../../../../core/service/base-site-service';

/**
 * Reactive state container for the Products tab.
 *
 * Manages all data and user interaction state in one place using RxJS.
 * Components read from observables and write via setters/methods — they
 * never call services directly.
 *
 * Data flow:
 *   User action → state setter/method → BehaviorSubject emits
 *     → combineLatest triggers → API call via switchMap
 *     → products$ emits → components re-render via async pipe
 *
 * Key behaviours:
 *   - Search term is debounced 300ms to avoid excessive API calls
 *   - Changing site or page immediately triggers a new request
 *   - Failed requests are caught — the stream stays alive and emits []
 *   - totalPages is updated via tap before products are mapped out
 */
@Injectable({
  providedIn: 'root',
})
export class ProductTabState {

  private static PAGE_SIZE = 7;

  private _baseSites$ = new BehaviorSubject<BaseSiteListWsDTO | null>(null);
  private _selectedSite$ = new BehaviorSubject<BaseSiteWsDTO | null>(null);
  private _searchTerm$ = new BehaviorSubject<string | null>(null);
  private _pageNumber$ = new BehaviorSubject<number>(0);
  private _totalPages$ = new BehaviorSubject<number>(0);
  private _products$: Observable<ProductWsDTO[] | null>;

  constructor(
    private _productService: ProductService,
    private _baseSiterService: BaseSiteService
  ) {
    this._baseSiterService.allBaseSites().then(sites => {
      this._baseSites$.next(sites);
      this._selectedSite$.next(sites.baseSites[0]);
    });

    this._products$ = combineLatest([
      this._selectedSite$,
      this._searchTerm$.pipe(debounceTime(300)),
      this._pageNumber$
    ]).pipe(
      filter(([site]) => site !== null),
      switchMap(([site, term, page]) =>
        from(this._searchProducts(site, term, page)).pipe(
          catchError((err: unknown) => {
            console.error('Product search failed:', err);
            return of({ products: [], pagination: { totalPages: 0 } });
          })
        )
      ),
      tap(response => this._totalPages$.next(response.pagination?.totalPages ?? 0)),
      map(response => response.products ?? [])
    );
  }

  get products$() { return this._products$; }
  get searchTerm() { return this._searchTerm$.value ?? ''; }
  get pageNumber() { return this._pageNumber$.value ?? 0; }
  get totalPages() { return this._totalPages$.value ?? 0; }
  get baseSites$() { return this._baseSites$.asObservable(); }
  get selectedSite$(): Observable<BaseSiteWsDTO | null> { return this._selectedSite$.asObservable(); }

  set searchTerm(v: string) { this._searchTerm$.next(v); }
  set pageNumber(v: number) { this._pageNumber$.next(v); }

  selectSite(site: BaseSiteWsDTO) { this._selectedSite$.next(site); }

  private _searchProducts(site: BaseSiteWsDTO | null, term: string | null, page: number | null) {
    if (!site) throw new Error("Site can't be null");
    const body: { query?: string; currentPage?: number; pageSize: number } = {
      pageSize: ProductTabState.PAGE_SIZE
    };
    if (term !== null) body.query = term;
    if (page !== null) body.currentPage = page;
    return this._productService.executeRequest(site.uid, body);
  }
}