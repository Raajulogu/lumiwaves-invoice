"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { Search, X, Check, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ZENITH_PRODUCTS,
  ZENITH_CATEGORIES,
  ZENITH_CATEGORY_NOTES,
  type ZenithProduct,
} from "@/lib/zenith-products";

interface ZenithProductPickerProps {
  open: boolean;
  onClose: () => void;
  onSelect: (product: ZenithProduct) => void;
  mode?: "select" | "add";
  title?: string;
}

function formatINR(price: number | null, priceNote?: string): string {
  if (price === null) {
    return priceNote || "Contact for Price";
  }
  const formatted = `₹${price.toLocaleString("en-IN")}`;
  return priceNote ? `${formatted} (${priceNote})` : formatted;
}

export function ZenithProductPicker({
  open,
  onClose,
  onSelect,
  mode = "select",
  title,
}: ZenithProductPickerProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [addedIds, setAddedIds] = useState<Record<string, number>>({});
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    setAddedIds({});
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => searchRef.current?.focus(), 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ZENITH_PRODUCTS.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.modelNo.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        String(p.srNo) === q
      );
    });
  }, [search, selectedCategory]);

  if (!open) return null;

  const activeCategoryNote =
    selectedCategory !== "All" ? ZENITH_CATEGORY_NOTES[selectedCategory] : undefined;

  const handlePick = (product: ZenithProduct) => {
    onSelect(product);
    if (mode === "add") {
      setAddedIds((prev) => ({
        ...prev,
        [product.id]: (prev[product.id] || 0) + 1,
      }));
    } else {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4 print:hidden"
      onClick={onClose}
      data-html2canvas-ignore="true"
    >
      <div
        className="bg-white rounded-xl shadow-2xl border border-gray-200 w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Zenith Product Catalog"}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
              <Package className="w-4 h-4 text-amber-200" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                {title || (mode === "add" ? "Add Products from Zenith Catalog" : "Select Zenith Product")}
              </h2>
              <p className="text-xs text-gray-500">
                Prices are GST extra • {filteredProducts.length} of {ZENITH_PRODUCTS.length} items shown
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Search & Category Filter */}
        <div className="px-5 py-3 border-b border-gray-200 space-y-2.5 bg-white">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                ref={searchRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by product name, model no., category, or Sr. no..."
                className="pl-9 pr-8 h-9 text-sm bg-white text-black"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="h-9 rounded-md border border-input bg-white px-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-ring sm:w-72"
            >
              <option value="All">All Categories ({ZENITH_PRODUCTS.length})</option>
              {ZENITH_CATEGORIES.map((cat) => {
                const count = ZENITH_PRODUCTS.filter((p) => p.category === cat).length;
                return (
                  <option key={cat} value={cat}>
                    {cat} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          {activeCategoryNote && (
            <div className="text-[11px] bg-amber-50 text-amber-900 border border-amber-200 rounded-md px-3 py-1.5">
              {activeCategoryNote}
            </div>
          )}
        </div>

        {/* Product List */}
        <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
          {filteredProducts.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-500">
              No products matched your search. Try a different keyword or category.
            </div>
          ) : (
            filteredProducts.map((product) => {
              const addedCount = addedIds[product.id] || 0;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => handlePick(product)}
                  className="w-full text-left px-5 py-3 hover:bg-amber-50/60 transition-colors flex items-start justify-between gap-4 group"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <span className="text-[11px] font-medium text-gray-400">
                        #{product.srNo}
                      </span>
                      <span className="text-[11px] font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                        {product.category}
                      </span>
                      {product.modelNo && (
                        <span className="text-[11px] font-mono text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">
                          {product.modelNo}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-gray-900 leading-snug group-hover:text-black">
                      {product.name}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-right flex flex-col items-end gap-1">
                    <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">
                      {formatINR(product.price, product.priceNote)}
                    </span>
                    {mode === "add" && addedCount > 0 ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">
                        <Check className="w-3 h-3" /> Added ({addedCount})
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-gray-400 group-hover:text-amber-700">
                        {mode === "add" ? "+ Add to invoice" : "Select"}
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            {mode === "add"
              ? "Click products to add them to the quotation. You can edit descriptions, quantities, or prices after adding."
              : "Click a product to fill this row with its description and price."}
          </p>
          <Button onClick={onClose} size="sm" variant={mode === "add" ? "default" : "outline"}>
            {mode === "add" ? "Done" : "Close"}
          </Button>
        </div>
      </div>
    </div>
  );
}
