import React from "react";
import { Card } from "../ui/card";
import {
  LineChart as RechartsLineChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

const DashboardLineChart = () => {
  const data = [
    { month: "Jan", orders: 40, revenue: 4000 },
    { month: "Feb", orders: 50, revenue: 4500 },
    { month: "Mar", orders: 60, revenue: 5000 },
    { month: "Apr", orders: 70, revenue: 6000 },
    { month: "May", orders: 65, revenue: 5500 },
    { month: "Jun", orders: 80, revenue: 7000 },
  ];

  return (
    <Card className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 hover:shadow-xl transition-all duration-300 w-full">
      <div className="mb-4">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center gap-2">
          📈 Monthly Performance
        </h2>
        <p className="text-xs sm:text-sm text-gray-500">
          Track monthly orders and total revenue overview
        </p>
      </div>

      <div className="w-full h-[250px] sm:h-[300px] md:h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fill: "#6b7280" }} />
            <YAxis tick={{ fill: "#6b7280" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="orders"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default DashboardLineChart;
