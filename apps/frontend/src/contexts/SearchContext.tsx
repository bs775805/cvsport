"use client";

import React, { createContext, useContext, useState } from 'react';

interface SearchContextType {
  isSearchOpen: boolean;
  searchCategory: string;
  openSearch: (category?: string) => void;
  closeSearch: () => void;
}

const SearchContext = createContext<SearchContextType>({} as SearchContextType);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchCategory, setSearchCategory] = useState("equipas, jogadores...");

  const openSearch = (category?: string) => {
    if (category) {
      setSearchCategory(category);
    } else {
      setSearchCategory("equipas, jogadores...");
    }
    setIsSearchOpen(true);
  };

  const closeSearch = () => setIsSearchOpen(false);

  return (
    <SearchContext.Provider value={{ isSearchOpen, searchCategory, openSearch, closeSearch }}>
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => useContext(SearchContext);