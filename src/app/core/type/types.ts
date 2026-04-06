export interface MenuItem {
  icon: string;
  label: string;
  route: string;
}

export interface PageChangeEvent {
  page: number;
  baseSiteUid: string;
}

export interface SearchTermEvent extends PageChangeEvent {
  searchTerm: string;
}