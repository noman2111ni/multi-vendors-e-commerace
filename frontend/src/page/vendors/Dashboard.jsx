import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/store/Slices/productSlice";
import { Card } from "@/components/ui/card";
import { CircleCheck, ClockArrowUp, Store } from "lucide-react";

const Dashboard = () => {
    const dispatch = useDispatch();
    const { products = [] } = useSelector((state) => state.product || {});
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);
    return (
        <div className="p-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Total Orders */}
                <Card className="bg-white shadow-lg rounded-2xl flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-4 flex items-center justify-center">
                        <Store size={28} />
                    </div>
                    <h2 className="text-md font-semibold text-gray-700">Total Orders</h2>
                    <p className="text-3xl font-bold text-gray-900">100</p>
                </Card>

                {/* Pending */}
                <Card className="bg-white shadow-lg rounded-2xl flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-4 flex items-center justify-center">
                        <ClockArrowUp size={28} />
                    </div>
                    <h2 className="text-md font-semibold text-gray-700">Pending</h2>
                    <p className="text-3xl font-bold text-gray-900">100</p>
                </Card>

                {/* Complete */}
                <Card className="bg-white shadow-lg rounded-2xl flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-4 flex items-center justify-center">
                        <CircleCheck size={28} />
                    </div>
                    <h2 className="text-md font-semibold text-gray-700">Complete</h2>
                    <p className="text-3xl font-bold text-gray-900">100</p>
                </Card>

                {/* Total Productss */}
                <Card className="bg-white shadow-lg rounded-2xl flex flex-col items-center justify-center hover:shadow-2xl transition duration-300">
                    <div className="bg-blue-100 text-blue-600 rounded-full p-4 flex items-center justify-center">
                        <CircleCheck size={28} />
                    </div>
                    <h2 className="text-md font-semibold text-gray-700">Total Products</h2>
                    <p className="text-3xl font-bold text-gray-900">{products.length}</p>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;
