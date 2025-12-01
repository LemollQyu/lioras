"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type ArticleCardProps = {
  uuid: string;
  name: string;
  title: string;
  story: string;
  image: string;
  created_at: string;
  onDeleted?: (id: string) => void; // callback kalau story berhasil dihapus
};

export default function ArticleCardRemove({
  uuid,
  name,
  title,
  story,
  image,
  created_at,
  onDeleted,
}: ArticleCardProps) {
  const pathname = usePathname();
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const shortStory =
    story.length > 100 ? story.substring(0, 100) + "..." : story;

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/deleteStory?id=${uuid}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        if (onDeleted) onDeleted(uuid); // update state di parent
        setShowConfirm(false);
      } else {
        alert("Gagal hapus story: " + data.error);
      }
    } catch (err) {
      console.log(err);
      alert("Terjadi kesalahan saat hapus story");
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-between mt-4 relative">
      {/* LEFT */}
      <Link href={`/story/${uuid}`} className="max-w-[70%]">
        <p className="text-sm font-medium">{name}</p>
        <h2 className="text-lg font-bold line-clamp-2">{title}</h2>
        <p className="text-sm text-gray-500">{shortStory}</p>
        <p className="text-xs text-gray-400 mt-1">
          {new Date(created_at).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
      </Link>

      {/* RIGHT IMAGE */}
      <div className="relative">
        <Link href={`/story/${uuid}`}>
          <img
            src={image}
            className="w-20 h-20 object-cover rounded-md"
            alt={title}
          />
        </Link>

        {/* Tombol hapus hanya di /profile */}
        {pathname === "/profile" && (
          <button
            onClick={() => setShowConfirm(true)}
            className="absolute top-1 right-1 bg-red-600 text-white w-6 h-6 flex items-center justify-center text-xs rounded-full z-10"
            title="Hapus Story"
          >
            ×
          </button>
        )}
      </div>

      {/* Modal konfirmasi hapus */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm relative shadow-lg">
            <p className="text-center text-lg font-semibold mb-5">
              Yakin hapus story ini?
            </p>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="w-1/2 bg-gray-300 text-black py-2 rounded-full font-medium hover:bg-gray-400"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className={`w-1/2 py-2 rounded-full font-medium ${
                  loading
                    ? "bg-gray-400 text-white opacity-60 cursor-not-allowed"
                    : "bg-red-600 text-white hover:bg-red-700"
                }`}
                disabled={loading}
              >
                {loading ? "Menghapus..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
