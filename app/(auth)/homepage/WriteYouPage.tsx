"use client";

import { useEffect, useState } from "react";
import ArticleCard from "@/app/comp/ArticleCard";
import { supabase } from "@/lib/supabaseClient";

type StoryData = {
  id: string;
  title: string;
  content: string;
  name: string;
  image_url: string;
  created_at: string;
};

export default function WriteYouPage() {
  const [stories, setStories] = useState<StoryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const loadUserAndStories = async () => {
      try {
        // Ambil session user
        const { data } = await supabase.auth.getSession();
        const currentUser = data.session?.user ?? null;
        setUser(currentUser);

        if (!currentUser) {
          setLoading(false); // user belum login, hentikan loading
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

  // USER BELUM LOGIN
  if (!user && !loading) {
    return (
      <div className="w-full h-[60vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">User belum login</p>
      </div>
    );
  }

  // LOADING STATE
  if (loading) {
    return (
      <div className="w-full h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-black"></div>
      </div>
    );
  }

  // JIKA TIDAK ADA STORY
  if (stories.length === 0) {
    return (
      <div className="w-full h-[60vh] flex items-center justify-center pt-20">
        <p className="text-gray-500 text-lg">Belum ada story yang kamu tulis</p>
      </div>
    );
  }

  // RENDER STORIES
  return (
    <div className="flex flex-col px-2 mt-5 gap-6 pb-20 pt-20">
      {stories.map((story) => (
        <ArticleCard
          key={story.id}
          uuid={story.id}
          name={story.name}
          title={story.title}
          story={story.content}
          created_at={story.created_at}
          image={story.image_url}
        />
      ))}
    </div>
  );
}
