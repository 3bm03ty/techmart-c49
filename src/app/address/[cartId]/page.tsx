import AddressForm from "../AddressForm";

type AddressProps = {
  params: Promise<{
    cartId: string;
  }>;
};

export default async function Address({ params }: AddressProps) {
  const { cartId } = await params;


  console.log(cartId);
  
  return (
    <div className="container mx-auto px-4 py-10">
      <AddressForm cartId={cartId} />
    </div>
  );
}
