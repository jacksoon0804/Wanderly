import { create } from 'zustand';
import { FilterCategoryId, PlaceViewMode, SortDirection, SortField } from '../types/place';
import { track } from '../services/analytics/analytics';

function defaultDirectionFor(field: SortField): SortDirection {
  switch (field) {
    case 'rating':
      return 'desc';
    case 'distance':
    case 'duration':
      return 'asc';
    default:
      return 'asc';
  }
}

interface ExploreState {
  search: string;
  category: FilterCategoryId;
  selectedTags: string[];
  sortField: SortField;
  sortDirection: SortDirection;
  viewMode: PlaceViewMode;
  scrollOffset: number;
  setSearch: (search: string) => void;
  setCategory: (category: FilterCategoryId) => void;
  toggleTag: (tag: string) => void;
  clearTags: () => void;
  setSortField: (sortField: SortField) => void;
  setSortDirection: (sortDirection: SortDirection) => void;
  toggleSortDirection: () => void;
  setViewMode: (viewMode: PlaceViewMode) => void;
  toggleViewMode: () => void;
  setScrollOffset: (offset: number) => void;
}

export const useExploreStore = create<ExploreState>((set, get) => ({
  search: '',
  category: 'all',
  selectedTags: [],
  sortField: 'default',
  sortDirection: 'asc',
  viewMode: 'list',
  scrollOffset: 0,

  setSearch: (search) => set({ search }),

  setCategory: (category) => {
    set({ category, selectedTags: [] });
    track('filter_applied', { category });
  },

  toggleTag: (tag) => {
    const { selectedTags } = get();
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((value) => value !== tag)
      : [...selectedTags, tag];
    set({ selectedTags: next });
    track('filter_applied', { tag });
  },

  clearTags: () => {
    if (get().selectedTags.length === 0) return;
    set({ selectedTags: [] });
    track('filter_applied', { tagsCleared: true });
  },

  setSortField: (sortField) => {
    set({
      sortField,
      sortDirection: defaultDirectionFor(sortField),
    });
    track('filter_applied', { sortField });
  },

  setSortDirection: (sortDirection) => {
    set({ sortDirection });
    track('filter_applied', { sortDirection });
  },

  toggleSortDirection: () => {
    const { sortField, sortDirection } = get();
    if (sortField === 'default') return;

    const next = sortDirection === 'asc' ? 'desc' : 'asc';
    set({ sortDirection: next });
    track('filter_applied', { sortDirection: next });
  },

  setViewMode: (viewMode) => {
    set({ viewMode, scrollOffset: 0 });
    track('filter_applied', { viewMode });
  },

  toggleViewMode: () => {
    const next = get().viewMode === 'list' ? 'grid' : 'list';
    set({ viewMode: next, scrollOffset: 0 });
    track('filter_applied', { viewMode: next });
  },

  setScrollOffset: (scrollOffset) => set({ scrollOffset }),
}));
