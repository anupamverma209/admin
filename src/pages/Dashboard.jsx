// src/pages/Dashboard.jsx
import { useContext, useEffect, useState, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import Layout from "../components/Layout";
import {
  FaUsers, FaDollarSign, FaBoxOpen, FaShoppingCart,
  FaStarHalfAlt, FaThLarge, FaThList, FaDownload,
  FaChartPie, FaChartBar
} from "react-icons/fa";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Papa from "papaparse";
import axios from "axios";
import { auth } from "../data/allapi";

const Dashboard = () => {
  const { admin, admintoken } = useContext(AuthContext);
  const exportRef = useRef();
  const [timeframe, setTimeframe] = useState("Today");
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get(auth.ADMIN_DASHBOARD_STATS, {
          headers: { Authorization: `Bearer ${admintoken}` }
        });
        if (res.data.success) {
          setData(res.data.data);
        }
      } catch (err) {
        console.error("Fetch failed:", err);
      }
    };
    if (admintoken) fetchDashboard();
  }, [admintoken]);

  const filterByTime = (orders) => {
    const now = new Date();
    return orders.filter(o => {
      const d = new Date(o.createdAt);
      if (timeframe === "Today") return d.toDateString() === now.toDateString();
      if (timeframe === "Week") {
        const weekAgo = new Date(); weekAgo.setDate(now.getDate() - 7);
        return d >= weekAgo;
      }
      if (timeframe === "Month") {
        return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
      }
      if (timeframe === "Year") return d.getFullYear() === now.getFullYear();
      return true;
    });
  };

  if (!data) {
    return <div className="text-center mt-10">Loading dashboard...</div>;
  }

  const filteredOrders = filterByTime(data.orders);

  const stats = [
    {
      title: "Total Sales",
      value: `₹${filteredOrders.reduce((sum, o) => sum + o.totalAmount, 0)}`,
      icon: <FaDollarSign size={28} className="text-green-500" />,
    },
    {
      title: "Total Products",
      value: data.products.length,
      icon: <FaBoxOpen size={28} className="text-blue-600" />,
    },
    {
      title: "Total Orders",
      value: filteredOrders.length,
      icon: <FaShoppingCart size={28} className="text-green-600" />,
    },
   
    {
      title: "Active Customers",
      value: data.users.length,
      icon: <FaUsers size={28} className="text-purple-500" />,
    },
    {
      title: "Total Category",
      value: data.categories.length,
      icon: <FaThLarge size={28} className="text-purple-600" />,
    },
    {
      title: "Total Sub-Category",
      value: data.subCategories.length,
      icon: <FaThList size={28} className="text-purple-600" />,
    }
  ];

  const orderStatusData = Object.entries(data.orderStatusData).map(([status, arr]) => ({
    name: status,
    value: filterByTime(arr).length
  }));

  const COLORS = ["#6366F1","#10B981","#F59E0B","#EF4444","#3B82F6"];

  const exportToPDF = () => {
    html2canvas(exportRef.current).then(canvas => {
      const img = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const w = pdf.internal.pageSize.getWidth();
      const h = (canvas.height * w) / canvas.width;
      pdf.addImage(img, "PNG", 0, 0, w, h);
      pdf.save("dashboard.pdf");
    });
  };

  const exportToCSV = () => {
    const csv = Papa.unparse(filteredOrders.map(o => ({
      id: o._id,
      status: o.orderStatus,
      total: o.totalAmount
    })));
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "orders.csv"; a.click();
  };

  // ✅ Calculate top performing products by total quantity ordered
  const getTopProducts = () => {
    const productCount = {};

    filteredOrders.forEach(order => {
      if (Array.isArray(order.orderItems)) {
        order.orderItems.forEach(item => {
          const productId = item.product?._id;
          const productTitle = item.product?.title;

          if (productId) {
            if (!productCount[productId]) {
              productCount[productId] = { name: productTitle, sales: 0 };
            }
            productCount[productId].sales += item.quantity;
          }
        });
      }
    });

    const sorted = Object.values(productCount).sort((a, b) => b.sales - a.sales);
    return sorted.slice(0, 5); // Top 5 products
  };

  return (
    <Layout>
      <div ref={exportRef} className="px-4 py-6 space-y-10 bg-gray-50 min-h-screen">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Welcome, {admin.name}</h1>
          <div className="flex gap-2">
            {["Today","Week","Month","Year"].map(label => (
              <button
                key={label}
                onClick={() => setTimeframe(label)}
                className={`px-3 py-1 text-sm rounded-full border transition ${
                  timeframe===label ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
                }`}
              >{label}</button>
            ))}
            <button onClick={exportToPDF} className="ml-3 bg-red-500 text-white px-3 py-1 rounded flex items-center gap-1">
              <FaDownload /> PDF
            </button>
            <button onClick={exportToCSV} className="bg-green-600 text-white px-3 py-1 rounded flex items-center gap-1">
              <FaDownload /> CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((s,i) => (
            <div key={i} className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center">
              <div className="mb-3">{s.icon}</div>
              <h3 className="text-xl font-semibold">{s.value}</h3>
              <p className="text-sm text-gray-500">{s.title}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center mb-4">
              <FaChartPie className="text-blue-600 mr-2" />
              <h2>Order Status Distribution</h2>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie data={orderStatusData} dataKey="value" outerRadius={100} label={({name,percent}) => `${name} ${(percent*100).toFixed(0)}%`}>
                  {orderStatusData.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center mb-4">
              <FaChartBar className="text-indigo-500 mr-2" />
              <h2>Top Performing Products</h2>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={getTopProducts()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#6366F1" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
