// components/SearchBar.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // We initialize the state from the URL's 'q' parameter.
  // This ensures that if you refresh the page, the search bar
  // still shows the current search term.
  const [term, setTerm] = useState(searchParams.get("q") || "");

  // The debounced function. It will only run 500ms after the user stops typing.
  const handleSearch = useDebouncedCallback((currentTerm: string) => {
    // Only perform a search if the term has at least 3 characters
    if (currentTerm.length >= 3) {
      router.push(`/search?q=${encodeURIComponent(currentTerm)}`);
    } else if (currentTerm.length === 0) {
      // If the search bar is cleared, navigate back to the homepage
      router.push("/");
    }
    // If less than 3 chars (but not 0), we do nothing. The URL stays the same.
  }, 500);

  // This useEffect ensures that if the user navigates using browser back/forward,
  // the input field updates to reflect the current URL search param.
  useEffect(() => {
    setTerm(searchParams.get("q") || "");
  }, [searchParams]);

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="relative">
        <input
          className="appearance-none bg-gray-700 border-2 border-gray-600 rounded-lg w-full text-gray-200 py-3 px-4 leading-tight focus:outline-none focus:bg-gray-600 focus:border-teal-500"
          type="text"
          placeholder="Search for awesome GIFs..."
          aria-label="Search GIFs"
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            handleSearch(e.target.value);
          }}
        />
        {/* Optional: Add a search icon inside the input */}
        <div className="absolute right-0 top-0 mt-3 mr-4 text-gray-400">
          <svg
            className="h-6 w-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
