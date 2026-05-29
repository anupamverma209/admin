import { useParams, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import Layout from "../../components/Layout";
import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../data/allapi";

const Invoice = () => {
  const { id } = useParams();
  const { admintoken } = useContext(AuthContext);
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const today = new Date().toLocaleDateString();

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`${auth.GET_INVOICE_ORDER}/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${admintoken}`,
          },
        });
        const data = await res.json();
        if (data.success) {
          const o = data.order;
          const products = o.orderItems.map((item) => ({
            title: item.product.title,
            quantity: item.quantity,
            price: item.price,
          }));

          const subtotal = products.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
          );
          const shippingCost = o.totalAmount - subtotal;

          setOrder({
            id: o._id,
            user: o.user.name,
            email: o.user.email,
            paymentStatus: o.paymentStatus || (o.isPaid ? "Paid" : "Unpaid"),
            status: o.orderStatus,
            total: o.totalAmount,
            products,
            shippingCost,
            shippingAddress: o.shippingAddress || {},
          });
        } else {
          console.error("Order fetch failed:", data.message);
        }
      } catch (err) {
        console.error("Error fetching order:", err);
      }
    };

    if (admintoken) fetchOrder();
  }, [id, admintoken]);

  useEffect(() => {
    if (window.location.search.includes("print=1")) {
      setTimeout(() => window.print(), 500);
    }
  }, []);

  if (!order) {
    return (
      <div className="p-10 text-center text-red-600 font-bold">
        Invoice not found.{" "}
        <button className="underline" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  const {
    firstName,
    lastName,
    phone,
    addressLine,
    streetAddress,
    apartment,
    city,
    state,
    postalCode,
    type,
    landmark,
  } = order.shippingAddress || {};

  const paymentMethod =
    order.paymentStatus === "Paid" ? "Credit Card" : "Cash on Delivery";

  const handleDownload = () => {
    const pdf = new jsPDF();
    pdf.setFontSize(18);
    pdf.text("INVOICE", 14, 18);
    pdf.setFontSize(12);
    pdf.text(`Invoice #: ${order.id}`, 14, 28);
    pdf.text(`Date: ${today}`, 14, 36);
    pdf.text(`Status: ${order.status}`, 14, 44);
    pdf.text(`Invoice To: ${order.user}`, 14, 52);
    autoTable(pdf, {
      startY: 60,
      head: [["Sr", "Product Title", "Quantity", "Price", "Amount"]],
      body: order.products.map((item, idx) => [
        idx + 1,
        item.title,
        item.quantity,
        `₹${item.price.toFixed(2)}`,
        `₹${(item.quantity * item.price).toFixed(2)}`,
      ]),
    });
    const y = pdf.lastAutoTable.finalY + 10;
    pdf.text(`Payment Method: ${paymentMethod}`, 14, y);
    pdf.text(`Shipping Cost: ₹${order.shippingCost.toFixed(2)}`, 14, y + 8);
    pdf.text(`Discount: ₹0`, 14, y + 16);
    pdf.setFontSize(14);
    pdf.text(`Total Amount: ₹${order.total.toFixed(2)}`, 14, y + 28);
    pdf.save(`invoice_${order.id}.pdf`);
  };

  const handlePrint = () => window.print();

  return (
    <>
      <style>{`
        @media print {
          body * { visibility: hidden !important }
          #invoice-print-section, #invoice-print-section * { visibility: visible !important }
          #invoice-print-section { position: absolute !important; left: 0; top: 0; width: 100vw; background: white !important; }
        }
      `}</style>
      <Layout>
        <div
          className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8 my-10 print:p-2 print:shadow-none print:my-0"
          id="invoice-print-section"
        >
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">INVOICE</h1>
            <span
              className={`px-4 py-1 rounded text-white ${
                order.status === "Delivered"
                  ? "bg-green-600"
                  : order.status === "Shipped"
                  ? "bg-blue-600"
                  : order.status === "Cancelled"
                  ? "bg-red-600"
                  : "bg-gray-400"
              }`}
            >
              {order.status}
            </span>
          </div>
          <div className="mb-4 flex justify-between">
            <div>
              <div className="font-semibold">Invoice #: {order.id}</div>
              <div>Date: {today}</div>
            </div>
            <div>
              <div className="font-semibold">Invoice To:</div>
              <div>{order.user}</div>
              {phone && <div>📞 {phone}</div>}
              {order.email && <div>📧 {order.email}</div>}
              {firstName && lastName && (
                <div>
                  👤 {firstName} {lastName}
                </div>
              )}
              {addressLine && <div>🏠 {addressLine}</div>}
              {streetAddress && <div>🛣️ {streetAddress}</div>}
              {apartment && <div>🏢 Apt: {apartment}</div>}
              {landmark && <div>📍 Landmark: {landmark}</div>}
              {city && state && (
                <div>
                  🌆 {city}, {state}
                </div>
              )}
              {postalCode && <div>📮 {postalCode}</div>}
              {type && <div>🏷️ Address Type: {type}</div>}
            </div>
          </div>
          <table className="w-full border mb-6">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Sr</th>
                <th className="p-2 border">Product Title</th>
                <th className="p-2 border">Quantity</th>
                <th className="p-2 border">Price</th>
                <th className="p-2 border">Amount</th>
              </tr>
            </thead>
            <tbody>
              {order.products.map((item, idx) => (
                <tr key={idx}>
                  <td className="p-2 border text-center">{idx + 1}</td>
                  <td className="p-2 border">{item.title}</td>
                  <td className="p-2 border text-center">{item.quantity}</td>
                  <td className="p-2 border text-right">₹{item.price.toFixed(2)}</td>
                  <td className="p-2 border text-right">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-col gap-2 mb-4">
            <div>
              Payment Method:{" "}
              <span className="font-semibold">{paymentMethod}</span>
            </div>
            <div>
              Shipping Cost:{" "}
              <span className="font-semibold">₹{order.shippingCost.toFixed(2)}</span>
            </div>
            <div>
              Discount: <span className="font-semibold">₹0</span>
            </div>
            <div className="text-lg font-bold">
              Total Amount: ₹{order.total.toFixed(2)}
            </div>
          </div>
          <div className="flex gap-4 mt-6 print:hidden">
            <button
              onClick={handleDownload}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Download Invoice
            </button>
            <button
              onClick={handlePrint}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Print Invoice
            </button>
            <button
              onClick={() => navigate(-1)}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Back
            </button>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Invoice;
