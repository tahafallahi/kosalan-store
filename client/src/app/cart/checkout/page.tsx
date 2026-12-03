"use client";

import { CustomerInformation } from "@/components/customer/information/customer-information";
import DoubleContentPadding from "@/components/layout/double-content-padding/double-content-padding-thick";
import CheckoutDetails from "@/components/layout/mobile-nav/components/checkout-details";
import TextSection from "@/components/layout/text-section/text-section";
import ProductList from "@/components/product/list/product-list";
import { Card } from "@/components/ui/card";
import useCartContext from "@/hooks/contexts";
import { useRetriveCustomer } from "@/hooks/data-hooks";
import { formatNumber } from "@/lib/utils/format-number";
import { GetCartItemsCount } from "@/lib/utils/get-cart-items-count";

export default function Checkout() {
  const [optimisticCart] = useCartContext();
  const customer = useRetriveCustomer();

  const items =
    optimisticCart?.items?.toSorted(
      (a, b) =>
        new Date(a.created_at ?? 0).getTime() -
        new Date(b.created_at ?? 0).getTime(),
    ) ?? [];

  return (
    <DoubleContentPadding>
      {optimisticCart?.items ? (
        <>
          <ProductList cartItems={items} />
          {customer && <CustomerInformation customer={customer} />}
          <TextSection title="فاکتور">
            <div className="flex flex-col gap-1">
              <div className="flex justify-between">
                <p>قیمت کالاها {`\(${GetCartItemsCount(optimisticCart)}\)`}:</p>
                <p>{formatNumber(Number(optimisticCart?.total ?? 0))} تومان</p>
              </div>
              <div className="flex justify-between">
                <p>هزینه ارسال:</p>
                <p>۱۵۰۰۰۰ تومان</p>
              </div>
              <div className="flex justify-between">
                <p>جمع کل:</p>
                <p>{formatNumber(Number(optimisticCart?.total ?? 0))} تومان</p>
              </div>
            </div>
          </TextSection>
          <Card className="px-4 opacity-0 md:opacity-100">
            <CheckoutDetails />
          </Card>
        </>
      ) : (
        <p>کالایی در سبد خرید شما نیست.</p>
      )}
    </DoubleContentPadding>
  );
}
