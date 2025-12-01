"use client";
import { supabase } from "@/lib/supabaseClient";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

export default function WritePage() {
  const [user, setUser] = useState<any>(null);
  console.log(user?.uuid);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getSession();
      const currentUser = data.session?.user ?? null;
      console.log("Current user:", currentUser); // langsung ada
      if (currentUser == null) {
        redirect("/homepage");
      }
      setUser(currentUser);
    };
    load();
  }, []);

  // IMAGE STATES
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [fileRef, setFileRef] = useState<File | null>(null); // ← FILE ASLI

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // PUBLISH FIELD
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [about, setAbout] = useState("");
  const [story, setStory] = useState("");
  //   const [userId, setUserId] = useState("");

  const isFormValid =
    name.trim() !== "" &&
    title.trim() !== "" &&
    about.trim() !== "" &&
    story.trim() !== "" &&
    fileRef !== null;

  // MODAL
  const [showModal, setShowModal] = useState(false);

  // LOAD USER SESSION
  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
    };
    load();
  }, []);

  // console.log(user);

  // if (user == null) {
  //   redirect("/homepage");
  // }

  // =========== HANDLE UPLOAD GAMBAR ===========
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("File harus berupa gambar!");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Ukuran maksimal 5MB!");
      return;
    }

    // simpan file asli
    setFileRef(file);

    // buat preview
    const url = URL.createObjectURL(file);
    setPreviewImage(url);
  };

  const removeImage = () => {
    setPreviewImage(null);
    setFileRef(null);
  };

  // =========== HANDLE PUBLISH ===========
  const handlePublish = async () => {
    setLoading(true); // mulai loading
    setMessage("");
    setShowResult(false);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("title", title);
    formData.append("about", about);
    formData.append("content", story);
    formData.append("user_id", user.id);

    if (fileRef) formData.append("image", fileRef);

    const res = await fetch("/api/publishStory", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setLoading(false); // stop loading
    setShowModal(false); // tutup confirm modal

    if (data.success) {
      setIsSuccess(true);
      setMessage("Story berhasil dipublish!");
    } else {
      setIsSuccess(false);
      setMessage(data.error || "Terjadi kesalahan");
    }

    setShowResult(true); // tampilkan result modal
  };

  return (
    <div className="max-w-3xl mx-auto px-2 mt-6 relative pt-20  pb-24">
      {/* ================= NAME ================= */}
      <div className="mb-6">
        <input
          type="text"
          className="w-full border-b border-gray-400 bg-transparent font-semibold outline-none py-2 text-lg"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* ================= TITLE ================= */}
      <div className="mb-6">
        <input
          type="text"
          className="w-full border-b border-gray-400 font-semibold bg-transparent outline-none py-2 text-lg"
          placeholder="Write your title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* ================= ABOUT STORY ================= */}
      <div className="mb-6">
        <input
          type="text"
          className="w-full border-b border-gray-400 font-semibold bg-transparent outline-none py-2"
          placeholder="Describe your story"
          value={about}
          onChange={(e) => setAbout(e.target.value)}
        />
      </div>

      {/* ================= UPLOAD IMAGE ================= */}
      <div className="mb-6 relative">
        <input
          id="upload-image"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />

        {!previewImage ? (
          <label
            htmlFor="upload-image"
            className="w-full h-64 bg-gray-300 flex items-center justify-center cursor-pointer"
          >
            <span className="text-5xl font-light">+</span>
          </label>
        ) : (
          <div className="w-full relative">
            <img
              src={previewImage}
              alt="Preview"
              className="w-full h-auto object-contain rounded"
            />
            <button
              onClick={removeImage}
              className="absolute top-2 right-2 bg-black/70 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* ================= MAIN STORY ================= */}
      <div className="mb-20">
        <p className="font-medium mb-2">Tell your story</p>
        <textarea
          className="w-full h-[400px] bg-transparent outline-none resize-none text-base"
          placeholder="Explain your story..."
          value={story}
          onChange={(e) => setStory(e.target.value)}
        ></textarea>
      </div>

      {/* ================= FLOATING PUBLISH BUTTON ================= */}
      <button
        onClick={() => setShowModal(true)}
        className="
        fixed bottom-6 right-6
        w-14 h-14
        bg-[#1A8917] text-white hover:bg-[#166b13]
        rounded-full
        flex items-center justify-center
        text-2xl
        shadow-lg
        hover:scale-110 active:scale-95
        transition-all
      "
      >
        ⬆
      </button>

      {/* ================= MODAL CONFIRM ================= */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm relative shadow-lg">
            {/* Close X */}

            <p className="text-center text-lg font-semibold mb-5">
              Apakah Anda yakin ingin mempublikasikan data ini?
            </p>

            <div className="flex gap-3 mt-4">
              {/* CANCEL BUTTON */}
              <button
                onClick={() => setShowModal(false)}
                className="w-1/2 bg-gray-300 text-black py-2 rounded-full font-medium hover:bg-gray-400"
                disabled={loading}
              >
                Cancel
              </button>

              {/* PUBLISH BUTTON */}
              <button
                onClick={handlePublish}
                disabled={!isFormValid || loading}
                className={`
            w-1/2 py-2 rounded-full font-medium
            ${
              !isFormValid || loading
                ? "bg-gray-400 text-white opacity-60 cursor-not-allowed"
                : "bg-[#1A8917] text-white hover:bg-[#166b13]"
            }
          `}
              >
                {loading ? "Publishing..." : "Publish"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showResult && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm relative shadow-lg">
            <button
              onClick={() => setShowResult(false)}
              className="absolute right-3 top-3 text-xl"
            >
              ✕
            </button>

            <p
              className={`text-center text-lg font-semibold mb-5 ${
                isSuccess ? "text-green-600" : "text-red-600"
              }`}
            >
              {message}
            </p>

            <button
              onClick={() => setShowResult(false)}
              className={`w-full py-2 rounded-full font-medium ${
                isSuccess
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-red-600 text-white hover:bg-red-700"
              }`}
            >
              Okay
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
