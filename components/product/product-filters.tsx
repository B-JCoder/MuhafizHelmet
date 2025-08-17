"use client"

import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown } from "lucide-react"
import type { FilterOptions, Product } from "@/lib/types"
import {
  getPriceRange,
  getAvailableBrands,
  getAvailableSizes,
  getAvailableCertifications,
  formatPrice,
} from "@/lib/utils/product-utils"

interface ProductFiltersProps {
  filters: Partial<FilterOptions>
  onFiltersChange: (filters: Partial<FilterOptions>) => void
  products: Product[]
}

export function ProductFilters({ filters, onFiltersChange, products }: ProductFiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>(filters.priceRange || getPriceRange(products))

  const availableBrands = getAvailableBrands(products)
  const availableSizes = getAvailableSizes(products)
  const availableCertifications = getAvailableCertifications()

  const handlePriceChange = (value: number[]) => {
    const newRange: [number, number] = [value[0], value[1]]
    setPriceRange(newRange)
    onFiltersChange({ ...filters, priceRange: newRange })
  }

  const handleBrandChange = (brand: string, checked: boolean) => {
    const currentBrands = filters.brands || []
    const newBrands = checked ? [...currentBrands, brand] : currentBrands.filter((b) => b !== brand)

    onFiltersChange({ ...filters, brands: newBrands })
  }

  const handleSizeChange = (size: string, checked: boolean) => {
    const currentSizes = filters.sizes || []
    const newSizes = checked ? [...currentSizes, size] : currentSizes.filter((s) => s !== size)

    onFiltersChange({ ...filters, sizes: newSizes })
  }

  const handleCertificationChange = (cert: string, checked: boolean) => {
    const currentCerts = filters.certifications || []
    const newCerts = checked ? [...currentCerts, cert] : currentCerts.filter((c) => c !== cert)

    onFiltersChange({ ...filters, certifications: newCerts })
  }

  const clearFilters = () => {
    setPriceRange(getPriceRange(products))
    onFiltersChange({})
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Filters</h3>
        <Button variant="ghost" size="sm" onClick={clearFilters} className="text-white/60 hover:text-white">
          Clear All
        </Button>
      </div>

      {/* Price Range */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full text-white hover:text-white/80">
          <span className="font-medium">Price Range</span>
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-4 pt-4">
          <Slider
            value={priceRange}
            onValueChange={handlePriceChange}
            max={getPriceRange(products)[1]}
            min={getPriceRange(products)[0]}
            step={500}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-white/60">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {/* Brands */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full text-white hover:text-white/80">
          <span className="font-medium">Brands</span>
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-4">
          {availableBrands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brands?.includes(brand) || false}
                onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
              />
              <label htmlFor={`brand-${brand}`} className="text-sm text-white/80 cursor-pointer">
                {brand}
              </label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Sizes */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full text-white hover:text-white/80">
          <span className="font-medium">Sizes</span>
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-4">
          {availableSizes.map((size) => (
            <div key={size} className="flex items-center space-x-2">
              <Checkbox
                id={`size-${size}`}
                checked={filters.sizes?.includes(size) || false}
                onCheckedChange={(checked) => handleSizeChange(size, checked as boolean)}
              />
              <label htmlFor={`size-${size}`} className="text-sm text-white/80 cursor-pointer">
                {size}
              </label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>

      {/* Certifications */}
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full text-white hover:text-white/80">
          <span className="font-medium">Certifications</span>
          <ChevronDown className="h-4 w-4" />
        </CollapsibleTrigger>
        <CollapsibleContent className="space-y-3 pt-4">
          {availableCertifications.map((cert) => (
            <div key={cert} className="flex items-center space-x-2">
              <Checkbox
                id={`cert-${cert}`}
                checked={filters.certifications?.includes(cert) || false}
                onCheckedChange={(checked) => handleCertificationChange(cert, checked as boolean)}
              />
              <label htmlFor={`cert-${cert}`} className="text-sm text-white/80 cursor-pointer">
                {cert}
              </label>
            </div>
          ))}
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
