import { useSelector } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import ProductSkeleton from '@/page/vendors/ProductSkeleton';
import Products from '@/components/Products';

const ProductVendor = () => {
  const { products = [] ,loading } = useSelector((state) => state.product);
  return (
    <div className="p-6">
      <div className='flex justify-between items-center mb-8'>
        <h2 className="text-3xl font-bold  text-gray-800">My Products</h2>
        <Link to="../add-products" replace>
          <Button>Add Product</Button>
        </Link>
      </div>
      {loading.length === 0 ? (
        <div className="text-gray-500 text-center text-lg flex-wrap flex  gap-6">
          {
            Array.from({ length: 6 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))
          }
        </div>
      ) : (
        <Products />
      )}
    </div>
  );
};

export default ProductVendor;
