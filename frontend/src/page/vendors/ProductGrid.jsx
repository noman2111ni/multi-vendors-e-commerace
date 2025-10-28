import ProductSkeleton from "./ProductSkeleton";

const ProductGrid = ({ products = [], loading }) => {
  const skeletonCount = products.length > 0 ? products.length : 6;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
      {loading
        ? Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))
        : products.map((prod) => (
          <div key={prod._id} className="border rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow duration-300 relative bg-white">
            {/* Product card content here */}
          </div>
        ))}
    </div>
  )
}
export default ProductGrid