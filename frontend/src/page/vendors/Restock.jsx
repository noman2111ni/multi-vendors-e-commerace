import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PackagePlus, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { restockProduct, fetchProductById } from "@/store/Slices/productSlice";

const Restock = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { currentProduct, loading } = useSelector((state) => state.product);
    const [quantity, setQuantity] = useState("");

    // ✅ Fetch product details
    useEffect(() => {
        if (id) {
            dispatch(fetchProductById(id));
        }
    }, [id, dispatch]);

    // ✅ If you want to show current stock
    useEffect(() => {
        if (currentProduct && currentProduct.stock) {
            setQuantity(currentProduct.stock);
        }
    }, [currentProduct]);

    const handleRestock = (e) => {
        e.preventDefault();
        if (!quantity || quantity <= 0) {
            alert("Please enter a valid quantity");
            return;
        }

        dispatch(restockProduct({ id, quantity }))
            .unwrap()
            .then(() => {
                alert("✅ Product restocked successfully!");
                setQuantity("");
            })
            .catch((err) => alert("❌ Failed: " + err));
    };
    //
    const handleCancel = () => {
        navigate("/vendor/products");
    }
    return (
        <div className="flex justify-center items-center h-[80vh] px-4">

            <Card className="w-full max-w-md shadow-lg border border-gray-200 rounded-2xl relative">
                <X onClick={handleCancel} className="absolute top-3 right-3 text-gray-500 cursor-pointer" />
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-2">
                        <PackagePlus className="w-10 h-10 text-blue-600" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-800">
                        Restock Product
                    </CardTitle>
                    <p className="text-gray-500 text-sm">
                        Add more quantity to your existing product stock
                    </p>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleRestock} className="space-y-4">
                        <div>
                            <Label
                                htmlFor="quantity"
                                className="text-sm font-medium text-gray-700"
                            >
                                Enter Quantity
                            </Label>
                            <Input
                                id="quantity"
                                type="number"
                                placeholder="e.g. 25"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                className="mt-1"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={!quantity || loading}
                            className="w-full transition-all"
                        >
                            {loading ? "Updating..." : "Restock Now"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default Restock;
