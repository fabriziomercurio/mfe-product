import AddProductPage from "./features/products/pages/AddProductPage";
import ProductsPage from "./features/products/pages/ProductsPage";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-start justify-start bg-zinc-50 font-sans dark:bg-black p-4"> 
      <AddProductPage />
      <ProductsPage />
    </div>
  );
}
