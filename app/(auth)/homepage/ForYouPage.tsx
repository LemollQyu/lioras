"use client";

import { useEffect, useState } from "react";
import ArticleCard from "@/app/comp/ArticleCard";

type StoryData = {
  id: string;
  title: string;
  content: string;
  name: string;
  image_url: string;
  created_at: string;
};

export default function ForYouPage() {
  const [stories, setStories] = useState<StoryData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStories = async () => {
      try {
        const res = await fetch("/api/getAllStory");
        const json = await res.json();

        if (json.success) {
          setStories(json.data);
        }
      } catch (err) {
        console.log(err);
      }

      setLoading(false);
    };

    loadStories();
  }, []);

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
      <div className="w-full h-[60vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">Tidak ada story</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col px-2 gap-6 pt-20 pb-20">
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
