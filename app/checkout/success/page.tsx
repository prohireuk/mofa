import { redirect } from "next/navigation";

interface PageProps {
  searchParams: Promise<{ ref?: string; status?: string }>;
}

export default async function CheckoutSuccessPage({ searchParams }: PageProps) {
  const { ref, status } = await searchParams;

  // Flutterwave sends status=successful on completion
  if (ref && status === "successful") {
    redirect(`/track?ref=${ref}&success=true`);
  }

  // If cancelled or failed, redirect back to checkout
  if (ref) {
    redirect(`/checkout?ref=${ref}&payment=failed`);
  }

  redirect("/");
}
