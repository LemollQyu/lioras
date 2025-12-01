"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ArticleCard from "@/app/comp/ArticleCardRemove";
import { supabase } from "@/lib/supabaseClient";
import { redirect, useRouter } from "next/navigation";

type StoryData = {
  id: string;
  title: string;
  content: string;
  name: string;
  image_url: string;
  created_at: string;
};

export default function ProfilePage() {
  const [tab, setTab] = useState<"write" | "about">("write");
  const [user, setUser] = useState<any>(null);
  const [stories, setStories] = useState<StoryData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getSession();
      const currentUser = data.session?.user ?? null;
      console.log("Current user:", currentUser); // langsung ada
      if (currentUser == null) {
        redirect("/homepage");
      }
    };
    load();
  }, []);

  useEffect(() => {
    const loadUserAndStories = async () => {
      try {
        // Ambil session user
        const { data } = await supabase.auth.getSession();
        const currentUser = data.session?.user ?? null;
        console.log("Current user:", currentUser);
        setUser(currentUser);

        if (!currentUser) {
          setLoading(false);
          return;
        }

        // Fetch stories berdasarkan user_id
        const res = await fetch(`/api/getUserStory?user_id=${currentUser.id}`);
        const json = await res.json();

        if (json.success) {
          setStories(json.data);
        }
      } catch (err) {
        console.log(err);
      }

      setLoading(false);
    };

    loadUserAndStories();
  }, []);

  return (
    <div className="mt-6 px-2">
      {/* HEADER PROFILE */}
      <div className="flex items-center gap-3">
        <Image
          src="/photo/demo-profile.jpg"
          width={60}
          height={60}
          alt="profile"
          className="rounded-full"
        />
        <h1 className="text-xl font-semibold">
          {user?.email ?? "Unknown User"}
        </h1>
      </div>

      {/* TAB NAVIGATION */}
      <div className="flex gap-6 mt-6 border-b border-gray-400 pb-1">
        <button
          onClick={() => setTab("write")}
          className={`pb-2 ${
            tab === "write" ? "font-semibold" : "text-gray-500"
          }`}
        >
          Your write
        </button>

        <button
          onClick={() => setTab("about")}
          className={`pb-2 ${
            tab === "about" ? "font-semibold" : "text-gray-500"
          }`}
        >
          About
        </button>
      </div>

      {/* KONTEN TAB */}
      {tab === "write" && (
        <div className="mt-6 flex flex-col gap-6 pb-20">
          {/* LOADING */}
          {loading && (
            <div className="w-full h-[60vh] flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-black"></div>
            </div>
          )}

          {/* USER BELUM LOGIN */}
          {!loading && !user && (
            <div className="w-full h-[60vh] flex items-center justify-center">
              <p className="text-gray-500 text-lg">User belum login</p>
            </div>
          )}

          {/* BELUM ADA STORY */}
          {!loading && user && stories.length === 0 && (
            <div className="w-full h-[60vh] flex items-center justify-center">
              <p className="text-gray-500 text-lg">
                Belum ada story yang kamu tulis
              </p>
            </div>
          )}

          {/* RENDER STORIES */}
          {!loading &&
            user &&
            stories.length > 0 &&
            stories.map((story) => (
              <ArticleCard
                key={story.id}
                uuid={story.id}
                name={story.name}
                title={story.title}
                story={story.content}
                image={story.image_url}
                created_at={story.created_at}
                onDeleted={(id) =>
                  setStories((prev) => prev.filter((s) => s.id !== id))
                }
              />
            ))}
        </div>
      )}

      {tab === "about" && (
        <div className="mt-6 text-gray-700 leading-relaxed">
          Psychological research is clear: when people procrastinate, there's
          usually a good reason.
        </div>
      )}
    </div>
  );
}
