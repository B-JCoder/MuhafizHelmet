"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

// ✅ Zod schema
const checkoutSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .regex(/^03\d{9}$/, "Please enter a valid Pakistani phone number"),
  city: z.string().min(2, "City is required"),
  address: z.string().min(10, "Please enter a complete address"),
  notes: z.string().optional(),
})

// ✅ Infer type directly from schema
type CheckoutFormType = z.infer<typeof checkoutSchema>

interface CheckoutFormProps {
  onSubmit: (data: CheckoutFormType) => void
  isSubmitting: boolean
}

export function CheckoutForm({ onSubmit, isSubmitting }: CheckoutFormProps) {
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<CheckoutFormType>({
  resolver: zodResolver(checkoutSchema),
  mode: "onSubmit",
})

const testSubmit = (data: CheckoutFormType) => {
  console.log("Form Submitted ✅", data)
  onSubmit(data)
}


  return (
   <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">

      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="name" className="text-white">
          Full Name *
        </Label>
        <Input
          id="name"
          type="text"
          {...register("name")}
          placeholder="Enter your full name"
          className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
        />
        {errors.name && <p className="text-red-400 text-sm">{errors.name.message}</p>}
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <Label htmlFor="phone" className="text-white">
          Phone Number *
        </Label>
        <Input
          id="phone"
          type="tel"
          {...register("phone")}
          placeholder="03001234567"
          className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
        />
        {errors.phone && <p className="text-red-400 text-sm">{errors.phone.message}</p>}
      </div>

      {/* City */}
      <div className="space-y-2">
        <Label htmlFor="city" className="text-white">
          City *
        </Label>
        <Input
          id="city"
          type="text"
          {...register("city")}
          placeholder="Karachi, Lahore, Islamabad..."
          className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
        />
        {errors.city && <p className="text-red-400 text-sm">{errors.city.message}</p>}
      </div>

      {/* Address */}
      <div className="space-y-2">
        <Label htmlFor="address" className="text-white">
          Complete Address *
        </Label>
        <Textarea
          id="address"
          {...register("address")}
          placeholder="House/Flat number, Street, Area, Landmark..."
          rows={3}
          className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
        />
        {errors.address && <p className="text-red-400 text-sm">{errors.address.message}</p>}
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-white">
          Order Notes (Optional)
        </Label>
        <Textarea
          id="notes"
          {...register("notes")}
          placeholder="Special delivery instructions, preferred delivery time, etc."
          rows={2}
          className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-white text-black hover:bg-white/90 disabled:opacity-50"
      >
        {isSubmitting ? "Processing..." : "Place Order via WhatsApp"}
      </Button>

      <p className="text-white/60 text-sm text-center">
        By placing this order, you agree to our terms and conditions. Your order will be sent to WhatsApp for
        confirmation.
      </p>
    </form>
  )
}
