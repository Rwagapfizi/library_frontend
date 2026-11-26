import { useEffect, useMemo, useState } from "react";
import axios from "axios"; 

function Offices() {
    const [offices, setOffices] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const fetchOffices = async () => {
        try {
            setLoading(true);
            setError("");
            const res = await axios.get("http://localhost:8080/api/offices");
            setOffices(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            setError("Could not load offices. Check that the backend is running.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOffices();
    }, []);

    const filteredOffices = useMemo(() => {
        const term = search.trim().toLowerCase();
        if (!term) return offices;
        return offices.filter(
            (o) =>
                String(o.roomNumber ?? "").toLowerCase().includes(term) ||
                String(o.name ?? o.officeName ?? "").toLowerCase().includes(term)
        );
    }, [offices, search]);

    const handleDelete = async (office) => {
        const label = office.name ?? office.officeName ?? `room ${office.roomNumber}`;
        if (!window.confirm(`Delete office "${label}"? This cannot be undone.`)) return;

        try {
            setDeletingId(office.id);
            await axios.delete(`${OFFICES_URL}/${office.id}`);
            setOffices((prev) => prev.filter((o) => o.id !== office.id));
        } catch (err) {
            setError("Could not delete the office. Please try again.");
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="mx-auto max-w-4xl p-6">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h1 className="text-2xl font-semibold text-gray-900">Offices</h1>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by office name or number"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 sm:w-80"
                />
            </div>

            {error && (
                <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-gray-50 text-left font-medium text-gray-600">
                        <tr>
                            <th className="px-4 py-3">#</th>
                            <th className="px-4 py-3">Room number</th>
                            <th className="px-4 py-3">Floor</th>
                            <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {loading ? (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                                    Loading offices...
                                </td>
                            </tr>
                        ) : filteredOffices.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                                    {search ? "No offices match your search." : "No offices available."}
                                </td>
                            </tr>
                        ) : (
                            filteredOffices.map((office, index) => (
                                <tr key={office.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 text-gray-500">{index + 1}</td>
                                    <td className="px-4 py-3 font-medium text-gray-900">
                                        {office.roomNumber}
                                    </td>
                                    <td className="px-4 py-3 text-gray-700">{office.floor}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                className="rounded-md border border-blue-200 px-3 py-1 text-blue-700 hover:bg-blue-50"
                                            >
                                                Update
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(office)}
                                                disabled={deletingId === office.id}
                                                className="rounded-md border border-red-200 px-3 py-1 text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {deletingId === office.id ? "Deleting..." : "Delete"}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Offices;