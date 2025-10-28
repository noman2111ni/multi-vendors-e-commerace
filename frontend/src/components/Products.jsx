import { deleteProduct, fetchProducts } from '@/store/Slices/productSlice';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from './ui/dropdown-menu';
import { EllipsisVertical, Pencil, PlusCircle, Trash2, View } from 'lucide-react';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import { addToCart } from '@/store/Slices/cartSlice';

const Products = ({ limit, selectedFilter }) => {
    const dispatch = useDispatch();
    const [data, setData] = useState([]);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(fetchProducts()).then(res => {
            if (res.payload) {
                let products = res.payload;

                // ✅ Apply category filter if selected
                if (selectedFilter && selectedFilter !== "All") {
                    products = products.filter(
                        (p) => p.category?.toLowerCase() === selectedFilter.toLowerCase()
                    );
                }

                // ✅ Apply limit if provided
                setData(limit ? products.slice(0, limit) : products);
            }
        });
    }, [dispatch, limit, selectedFilter]);

    const handleDelete = (id) => {
        dispatch(deleteProduct(id))
            .unwrap()
            .then(() => {
                dispatch(fetchProducts()).then(res => {
                    if (res.payload) {
                        let products = res.payload;

                        if (selectedFilter && selectedFilter !== "All") {
                            products = products.filter(
                                (p) => p.category?.toLowerCase() === selectedFilter.toLowerCase()
                            );
                        }

                        setData(limit ? products.slice(0, limit) : products);
                    }
                });
            });
    };

    const handleAddToCart = (product) => {
        dispatch(addToCart({
            userId: user?._id,
            productId: product._id,
            quantity: 1
        }));
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {data.map((prod) => (
                <div key={prod._id} className="border rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow duration-300 relative">
                    {prod.stock < 5 && (
                        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">Low Stock</span>
                    )}
                    <span className={`absolute top-3 right-3 px-2 py-1 rounded text-xs font-semibold ${prod.status === 'Active' ? 'bg-green-500 text-white' : 'bg-gray-400 text-white'}`}>
                        {prod.status}
                    </span>

                    <div className="h-40 flex items-center justify-center mb-4">
                        <img src={prod.mainImage} alt={prod.name} className="max-h-full object-contain" />
                    </div>

                    <div className="flex justify-between items-end">
                        <div>
                            <h2 className="text-lg font-semibold mb-1">{prod.name}</h2>
                            <p className="text-gray-600 mb-1">Price: ${prod.price}</p>
                            <p className="text-gray-500 mb-1">Stock: {prod.stock}</p>
                            {user?.role === "customer" && (
                                <Button
                                    onClick={() => handleAddToCart(prod)}
                                    className="mt-3">
                                    Add to Cart
                                </Button>
                            )}
                        </div>

                        <DropdownMenu>
                            <DropdownMenuTrigger className="p-1 rounded hover:bg-gray-200 transition">
                                <EllipsisVertical size={20} />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-40">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <Link to={`../update/${prod._id}`}>
                                    <DropdownMenuItem className="flex items-center gap-2">
                                        <Pencil size={16} /> Edit
                                    </DropdownMenuItem>
                                </Link>
                                <Link to={`../restock/${prod._id}`}>
                                    <DropdownMenuItem className="flex items-center gap-2">
                                        <PlusCircle size={16} /> Restock
                                    </DropdownMenuItem>
                                </Link>
                                <DropdownMenuItem onClick={() => handleDelete(prod._id)} className="flex items-center gap-2 text-red-600">
                                    <Trash2 size={16} /> Delete
                                </DropdownMenuItem>
                                <Link to={`../product/${prod._id}`}>
                                    <DropdownMenuItem className="flex items-center gap-2 text-blue-600">
                                        <View size={16} /> View
                                    </DropdownMenuItem>
                                </Link>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Products;
