"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ShippingAddress } from "@/interfaces/ShippingAddress";
import { addressSchema } from "./addressSchema";
import { ordersService } from "@/services/ordersService";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { createOrderAction } from "@/actions/createOrderAction";

export default function AddressForm({ cartId }: { cartId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<ShippingAddress>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      details: "Test Test Test Test",
      phone: "01010101010",
      city: "Test",
    },
    mode: "onTouched",
  });

  async function createOrder(shippingAddress: ShippingAddress) {
    console.log("Hi");
    
    const response = await createOrderAction(cartId, shippingAddress)

    location.href = response.session.url;
    // open(response.session.url);
  }

  async function onSubmit(values: ShippingAddress) {
    setIsLoading(true);
    await createOrder(values);
    setIsLoading(false);
  }

  return (
    <Card className="mx-auto w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          Shipping Address {cartId}
        </CardTitle>
        <CardDescription>Where should we deliver your order?</CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id="address-form"
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
        >
          <FieldGroup>
            <Controller
              name="details"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="address-details">
                    Address details
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="address-details"
                    placeholder="Building, street, floor, apartment..."
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="address-phone">Phone</FieldLabel>
                  <Input
                    {...field}
                    id="address-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="01012345678"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="city"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="address-city">City</FieldLabel>
                  <Input
                    {...field}
                    id="address-city"
                    autoComplete="address-level2"
                    placeholder="Cairo"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex gap-3">
        <Button type="button" variant="outline" onClick={() => form.reset()}>
          Reset
        </Button>
        <Button
          disabled={isLoading}
          type="submit"
          form="address-form"
          className="flex-1"
        >
          {isLoading && <Loader2 className="size-4 animate-spin" />}
          Continue to payment
        </Button>
      </CardFooter>
    </Card>
  );
}
