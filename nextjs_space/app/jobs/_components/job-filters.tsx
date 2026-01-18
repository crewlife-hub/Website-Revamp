"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface JobFiltersProps {
  departments: readonly { id: string; name: string; icon: string }[];
  cruiseLines: string[];
  experienceLevels: readonly { id: string; name: string }[];
  initialFilters: {
    department?: string;
    cruiseLine?: string;
    experience?: string;
    search?: string;
  };
}

export function JobFilters({
  departments,
  cruiseLines,
  experienceLevels,
  initialFilters,
}: JobFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(initialFilters?.search ?? "");
  const [filters, setFilters] = useState({
    department: initialFilters?.department ?? "",
    cruiseLine: initialFilters?.cruiseLine ?? "",
    experience: initialFilters?.experience ?? "",
  });

  const updateFilters = (newFilters: typeof filters, newSearch?: string) => {
    const params = new URLSearchParams();
    if (newFilters?.department) params.set("department", newFilters.department);
    if (newFilters?.cruiseLine) params.set("cruiseLine", newFilters.cruiseLine);
    if (newFilters?.experience) params.set("experience", newFilters.experience);
    if (newSearch) params.set("search", newSearch);
    router.push(`/jobs?${params.toString()}`);
  };

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    updateFilters(newFilters, search);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters(filters, search);
  };

  const clearFilters = () => {
    setFilters({ department: "", cruiseLine: "", experience: "" });
    setSearch("");
    router.push("/jobs");
  };

  const hasActiveFilters = filters?.department || filters?.cruiseLine || filters?.experience || search;

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search positions..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
          />
        </div>
      </form>

      {/* Filter Dropdowns */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Department
          </label>
          <select
            value={filters?.department ?? ""}
            onChange={(e) => handleFilterChange("department", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all bg-white"
          >
            <option value="">All Departments</option>
            {departments?.map?.((dept) => (
              <option key={dept?.id ?? ''} value={dept?.id ?? ''}>
                {dept?.name ?? ''}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Cruise Line
          </label>
          <select
            value={filters?.cruiseLine ?? ""}
            onChange={(e) => handleFilterChange("cruiseLine", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all bg-white"
          >
            <option value="">All Cruise Lines</option>
            {cruiseLines?.map?.((line) => (
              <option key={line ?? ''} value={line ?? ''}>
                {line ?? ''}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Experience Level
          </label>
          <select
            value={filters?.experience ?? ""}
            onChange={(e) => handleFilterChange("experience", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all bg-white"
          >
            <option value="">All Levels</option>
            {experienceLevels?.map?.((level) => (
              <option key={level?.id ?? ''} value={level?.id ?? ''}>
                {level?.name ?? ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <div className="mt-4 flex justify-end">
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-sm text-slate-600 hover:text-teal-600 transition-colors"
          >
            <X className="w-4 h-4" />
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
