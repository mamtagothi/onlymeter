import { useMemo, useState } from "react";
import {
  PencilIcon,
  TrashIcon,
  PlusIcon,
  XMarkIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";

function Header({ onAdd }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Banner</h1>
          <div className="text-sm text-gray-500">
            Dashboard <span className="text-orange-500">/ Banner</span>
          </div>
        </div>
        <button
          onClick={onAdd}
          className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-3 py-2 rounded-md"
        >
          <PlusIcon className="h-5 w-5" />
          Add Banner
        </button>
      </div>
    </div>
  );
}

function UploadBox({ value, onChange }) {
  const preview = useMemo(() => {
    if (typeof value === "string") return value; // url already
    if (value instanceof File) return URL.createObjectURL(value);
    return "";
  }, [value]);

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 grid place-items-center bg-gray-50">
      <label className="flex flex-col items-center gap-2 cursor-pointer">
        {preview ? (
          <img src={preview} alt="preview" className="h-28 w-full object-cover rounded-md" />
        ) : (
          <>
            <PhotoIcon className="h-8 w-8 text-gray-400" />
            <span className="text-gray-500 text-sm">upload image</span>
          </>
        )}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => onChange(e.target.files?.[0] || null)}
        />
      </label>
    </div>
  );
}

function Modal({ title = "Banner", open, onClose, onSave, initial }) {
  const [image, setImage] = useState(initial?.image || "");
  const [name, setName] = useState(initial?.name || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [offer, setOffer] = useState(initial?.offer || "");
  const [active, setActive] = useState(initial?.active ?? true);
  const [isOfferBanner, setIsOfferBanner] = useState(initial?.isOfferBanner ?? false);

  useMemo(() => {
    setImage(initial?.image || "");
    setName(initial?.name || "");
    setDescription(initial?.description || "");
    setOffer(initial?.offer || "");
    setActive(initial?.active ?? true);
    setIsOfferBanner(initial?.isOfferBanner ?? false);
  }, [initial]);

  if (!open) return null;

  function handleSave() {
    if (!name?.trim()) return;
    onSave({ image, name: name.trim(), description, offer, active, isOfferBanner });
  }

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative max-w-2xl mx-auto mt-16 bg-white rounded-xl shadow-xl">
        <div className="flex items-center justify-between p-4">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button className="p-2 hover:bg-gray-100 rounded-md" onClick={onClose}>
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <UploadBox value={image} onChange={setImage} />

          <div>
            <label className="block text-sm text-gray-700 mb-1">Title</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Title"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter Description"
              rows={3}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 p-4">
          <button onClick={onClose} className="px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200">Close</button>
          <button onClick={handleSave} className="px-4 py-2 rounded-md bg-orange-500 text-white hover:bg-orange-600">Save</button>
        </div>
      </div>
    </div>
  );
}

export default function Banner() {
  const [rows, setRows] = useState([
    {
      id: 1,
      image: "https://picsum.photos/seed/banner1/240/80",
      name: "Weekend Special",
      description: "Enjoy 20% off all rides this weekend",
      offer: "Make your weekend travels even better!",
      active: true,
      isOfferBanner: true,
    },
    {
      id: 2,
      image: "https://picsum.photos/seed/banner2/240/80",
      name: "Beat the traffic and save!",
      description: "Enjoy 25% off your ride fare during our Happy Hours from 3 PM to 6 PM.",
      offer: "Valid on weekdays only",
      active: true,
      isOfferBanner: false,
    },
  ]);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null); // row or null

  function openAdd() {
    setEditing(null);
    setOpen(true);
  }
  function openEdit(row) {
    setEditing(row);
    setOpen(true);
  }
  function handleSave(data) {
    if (editing) {
      setRows((prev) => prev.map((r) => (r.id === editing.id ? { ...r, ...coerceImage(data) } : r)));
    } else {
      setRows((prev) => [
        ...prev,
        { id: prev.length ? Math.max(...prev.map((p) => p.id)) + 1 : 1, ...coerceImage(data) },
      ]);
    }
    setOpen(false);
  }

  function coerceImage(data) {
    // If image is a File, create an object URL for preview. In a real app, upload and store URL.
    let image = data.image;
    if (image instanceof File) {
      image = URL.createObjectURL(image);
    }
    return { ...data, image };
  }

  function remove(id) {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }

  function toggleActive(id) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
  }

  return (
    <div className="space-y-4">
      <Header onAdd={openAdd} />

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-gray-700">
              <tr className="text-left">
                <th className="px-4 py-3 font-medium">Id</th>
                <th className="px-4 py-3 font-medium">Banner Image</th>
                <th className="px-4 py-3 font-medium">Banner Name</th>
                <th className="px-4 py-3 font-medium">Banner Description</th>
                <th className="px-4 py-3 font-medium">Banner Offer</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-gray-100">
                  <td className="px-4 py-3 text-gray-700">{r.id}</td>
                  <td className="px-4 py-3">
                    <div className="h-12 w-28 rounded-md overflow-hidden border">
                      <img src={r.image} alt={r.name} className="h-full w-full object-cover" />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-900 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-gray-700">{r.description}</td>
                  <td className="px-4 py-3 text-gray-700">{r.offer}</td>
                  <td className="px-4 py-3">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={r.active}
                        onChange={() => toggleActive(r.id)}
                      />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-orange-500 transition-colors"></div>
                      <div className="absolute left-0.5 top-0.5 h-5 w-5 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                    </label>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-2 rounded-md hover:bg-gray-100"
                        onClick={() => openEdit(r)}
                        aria-label="Edit"
                      >
                        <PencilIcon className="h-5 w-5 text-gray-700" />
                      </button>
                      <button
                        className="p-2 rounded-md hover:bg-gray-100 text-red-600"
                        onClick={() => remove(r.id)}
                        aria-label="Delete"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                    No banners yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        title="Banner"
        open={open}
        onClose={() => setOpen(false)}
        onSave={handleSave}
        initial={editing}
      />
    </div>
  );
}