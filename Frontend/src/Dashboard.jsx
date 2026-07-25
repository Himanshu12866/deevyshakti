/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Api";
import { toast } from "react-toastify";
const Dashboard = () => {
    const navigate = useNavigate();
    const [product, setProduct] = useState("Product A");
    const [quantity, setQuantity] = useState(10);
    const [bookings, setBookings] = useState([]);
    const [history, setHistory] = useState([]);
    const getBookings = async () => {
        try {
            const res = await api.get("/bookings");
            setBookings(res.data.filter((item) => item.status !== "Completed"));
        } catch (err) {
            console.log(err);
        }
    };

    const getHistory = async () => {
        try {
            const res = await api.get("/history");
            setHistory(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const loadData = () => {
        getBookings();
        getHistory();
    };

    useEffect(() => {
        loadData();
    }, []);

    const bookProduct = async () => {
        if (!quantity || quantity < 10) {
            alert("Enter Minimum 10 quantity");
            return;
        }
        try {
            await api.post("/bookings", {
                product,
                quantity,
            });

            setQuantity(10);
            loadData();
        } catch (err) {
            console.log(err);
        }
    };
    const manufacture = async (id) => {
        await api.put(`/bookings/${id}/manufacture`);
        toast.success("Status Updated Successfully")
        loadData();
    };

    const complete = async (id) => {
        await api.put(`/bookings/${id}/complete`);
        toast.success("Status Updated Successfully")
        loadData();
    };
    const logout = () => {
        localStorage.removeItem("login");
        toast.success("Logged out Successfully")
        navigate("/");
    };
    const inStock = 10
    return (
        <div className="min-h-screen bg-slate-100">
            <div className="bg-blue-600 text-white flex justify-between items-center lg:px-8 px-2 py-4">

                <h1 className="md:text-2xl text-lg font-bold">
                    Booking Management
                </h1>
                <button
                    onClick={logout}
                    className="bg-red-500 px-4 py-2 rounded"
                >
                    Logout
                </button>
            </div>
            <div className="max-w-5xl mx-auto lg:p-8 md:p-4 p-1">
                <div className="bg-white rounded-lg shadow p-6 mb-8">
                    <h2 className="text-xl font-bold mb-5">
                        Book Product
                    </h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        <select
                            value={product}
                            onChange={(e) => setProduct(e.target.value)}
                            className="border rounded p-3"
                        >
                            <option>Product A</option>
                            <option>Product B</option>
                        </select>
                        <input
                            type="number"
                            min='10'
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            className="border rounded p-3"
                        />
                        <button
                            onClick={bookProduct}
                            className="bg-blue-600 text-white rounded p-3"
                        >
                            Book Product
                        </button>
                    </div>
                </div>
                <div className="bg-white rounded-lg overflow-x-auto shadow lg:p-6 p-2 mb-8">
                    <h2 className="text-xl font-bold mb-5">
                        Stock Inventory
                    </h2>
                    <table className=" border  w-full ">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border md:p-3 p-1 md:text-base text-sm">Product</th>
                                <th className="border md:p-3 p-1 md:text-base text-sm">Quantity</th>
                                <th className="border md:p-3 p-1 md:text-base text-sm">In Stock</th>
                                <th className="border md:p-3 p-1 md:text-base text-sm">Remaining</th>
                                <th className="border md:p-3 p-1 md:text-base text-sm">Status</th>
                                <th className="border md:p-3 p-1 md:text-base text-sm">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="text-center p-5"
                                    >
                                        No Bookings
                                    </td>
                                </tr>
                            )}
                            {bookings.map((item) => (
                                <tr key={item._id}>
                                    <td className="border md:p-3 p-1.5 text-center">
                                        {item.product}
                                    </td>
                                    <td className="border md:p-3 p-1.5 text-center">
                                        {item.quantity}
                                    </td>
                                    <td className="border md:p-3 p-1.5 text-center">
                                        {
                                            item.status === "Manufactured" ? item.quantity : inStock
                                        }
                                    </td>
                                    <td className="border md:p-3 p-1.5 text-center">
                                        {
                                            item.status === "Manufactured" ? 0 : item.quantity - inStock
                                        }
                                    </td>
                                    <td className="border md:p-3 p-1.5 text-center">
                                        {item.status}
                                    </td>
                                    {
                                        item.quantity === inStock ?
                                            <td className="border md:p-3 p-1.5 text-center">
                                                <button
                                                    onClick={() => complete(item._id)}
                                                    className="bg-green-600 text-center text-white md:px-3 md:py-2 p-1.5 md:text-lg text-sm rounded"
                                                >
                                                    Complete
                                                </button>
                                            </td> :
                                             <td className="border md:p-3 p-1.5 text-center">
                                                {item.status === "Booked" && (
                                                    <button
                                                        onClick={() => manufacture(item._id)}
                                                        className="bg-yellow-500 text-white md:px-3 md:py-2 p-1.5 md:text-lg text-sm  rounded"
                                                    >
                                                        Manufacture
                                                    </button>
                                                )}
                                                {item.status === "Manufactured" && (
                                                    <button
                                                        onClick={() => complete(item._id)}
                                                        className="bg-green-600 text-center text-white md:px-3 md:py-2 p-1.5 md:text-lg text-sm rounded"
                                                    >
                                                        Complete
                                                    </button>
                                                )}
                                            </td>
                                    }

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="bg-white rounded-lg shadow lg:p-6 p-2">
                    <h2 className="text-xl font-bold mb-5 ">
                        Completed History
                    </h2>
                    <table className="w-full border">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border md:p-3 p-1 md:text-base text-sm">Product</th>
                                <th className="border md:p-3 p-1 md:text-base text-sm">Quantity</th>
                                <th className="border md:p-3 p-1 md:text-base text-sm">Completed</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="3"
                                        className="text-center p-5"
                                    >
                                        No Completed Orders
                                    </td>
                                </tr>
                            )}
                            {history.map((item) => (
                                <tr key={item._id}>
                                    <td className="border md:p-3 p-1.5 text-center">
                                        {item.product}
                                    </td>
                                    <td className="border md:p-3 p-1.5 text-center">
                                        {item.quantity}
                                    </td>
                                    <td className="border md:p-3 p-1.5 text-center text-green-600 font-semibold">
                                        Completed
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;