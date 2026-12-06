import { GetProductById } from "@/lib/data";
import { Suspense } from "react";

async function ProductComponent({params}: {params: Promise<{id: string}>}) {
    const {id} = await params;
    const foundProducts = GetProductById(id);
    return <div>
        <p>Product ID = {id}</p>
        <h1>ProductName = {foundProducts?.name}</h1>
        <h1 className="text-semibold font-italic">ProductPrice = {foundProducts?.category}</h1>
    </div>
}

export default function ProductDetailPage({params}: {params: Promise<{id: string}>}) {
    return (
        <main>
            <h1>Product Detail Page</h1>
            <Suspense fallback="Loading..">
                <ProductComponent params={params} />
            </Suspense>
        </main>
    )
}