import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../redux/slice/slice";

function AddCard() {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.products);
    const [specs, setSpecs] = useState([{ key: "", value: "" }]);
    const [success, setSuccess] = useState("");

    const addSpecField = () => {
        setSpecs([...specs, { key: "", value: "" }]);
    };

    const handleSpecChange = (index, field, value) => {
        const updated = [...specs];
        updated[index][field] = value;
        setSpecs(updated);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess("");
        const form = e.target;
        const formData = new FormData(form);

        const specObj = {};
        specs.forEach((s) => {
            if (s.key && s.value) {
                specObj[s.key] = s.value;
            }
        });
        formData.append("specifications", JSON.stringify(specObj));

        dispatch(addProduct(formData))
            .unwrap()
            .then(() => {

                alert("Product added successfully!");
                form.reset();
                setSpecs([{ key: "", value: "" }]);
            })
            .catch(() => { });
    };

    return (
        <section className="p-6 bg-slate-400 dark:text-gray-900">
            <h1 className="md:text-5xl text-white capitalize text-center pb-8 underline shadow-md shadow-white">
                Add Product
            </h1>
            <form
                className="container flex flex-col mx-auto space-y-12 shadow-md shadow-white p-6"
                onSubmit={handleSubmit}
            >
                <fieldset className="grid grid-cols-4 gap-6 rounded-md shadow-sm dark:bg-gray-50 p-6">
                    <div className="grid grid-cols-6 gap-4 col-span-full lg:col-span-3">
                        <div className="col-span-full sm:col-span-3">
                            <label className="text-sm">Title</label>
                            <input
                                name="title"
                                type="text"
                                placeholder="Enter title"
                                required
                                className="w-full rounded-md border p-2 text-white"
                            />
                        </div>

                        <div className="col-span-full sm:col-span-3">
                            <label className="text-sm">Description</label>
                            <input
                                name="description"
                                type="text"
                                placeholder="Enter description"
                                className="w-full rounded-md border p-2 text-white"
                            />
                        </div>

                        <div className="col-span-full sm:col-span-3">
                            <label className="text-sm">SKU</label>
                            <input
                                name="sku"
                                type="text"
                                placeholder="Enter SKU"
                                className="w-full rounded-md border p-2 text-white"
                            />
                        </div>

                        <div className="col-span-full sm:col-span-3">
                            <label className="text-sm">Price</label>
                            <input
                                name="price"
                                type="number"
                                placeholder="Enter price"
                                required
                                className="w-full rounded-md border p-2 text-white"
                            />
                        </div>

                        <div className="col-span-full">
                            <label className="text-sm font-bold">Specifications</label>
                            {specs.map((spec, index) => (
                                <div key={index} className="flex gap-2 mt-2">
                                    <input
                                        type="text"
                                        placeholder="like color"
                                        value={spec.key}
                                        onChange={(e) =>
                                            handleSpecChange(index, "key", e.target.value)
                                        }
                                        className="w-1/2 rounded-md border p-2 text-white"
                                    />
                                    <input
                                        type="text"
                                        placeholder="like red"
                                        value={spec.value}
                                        onChange={(e) =>
                                            handleSpecChange(index, "value", e.target.value)
                                        }
                                        className="w-1/2 rounded-md border p-2 text-white"
                                    />
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={addSpecField}
                                className="mt-2 px-3 py-1 bg-blue-600 text-white rounded-md"
                            >
                                Add More
                            </button>
                        </div>

                        <div className="col-span-full sm:col-span-3">
                            <label className="text-sm font-bold">Upload Images</label>
                            <input
                                name="images"
                                type="file"
                                multiple
                                accept=".jpeg,.jpg,.png"
                                required
                                className="w-full rounded-md border p-2"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Upload at least 2 images
                            </p>
                        </div>
                    </div>
                </fieldset>

                <div className="text-center pb-6">
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                        {loading ? "Saving..." : "Add Product"}
                    </button>
                    {success && <p className="text-green-500 mt-2">{success}</p>}
                    {error && <p className="text-red-500 mt-2">{error}</p>}
                </div>
            </form>
        </section>
    );
}

export default AddCard;
