"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";

type StoryData = {
  id: string;
  title: string;
  about: string;
  content: string;
  image_url: string;
  name: string;
  created_at: string;
};

export default function PageStory() {
  const pathname = usePathname(); // contoh: "/story/abc-123"
  const segments = pathname.split("/");
  const uuid = segments[2]; // ambil "abc-123"

  const [story, setStory] = useState<StoryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uuid) return;

    const loadStory = async () => {
      const res = await fetch(`/api/getStory?uuid=${uuid}`);
      const json = await res.json();

      if (json.success) {
        setStory(json.data);
      }

      setLoading(false);
    };

    loadStory();
  }, [uuid]);

  // LOADING SPINNER
  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-14 w-14 border-4 border-gray-300 border-t-black"></div>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-10 px-2 pt-20">
        <p className="text-center text-red-500">Story tidak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto pb-20 px-2 pt-20">
      {/* TITLE */}
      <h1 className="text-3xl font-bold mt-6">{story.title}</h1>
      <p className="text-gray-600 mt-1">{story.about}</p>

      {/* AUTHOR */}
      <div className="flex items-center justify-between mt-5">
        <div className="flex items-center gap-3">
          <Image
            src="/photo/demo-profile.jpg"
            alt="Author"
            width={40}
            height={40}
            className="rounded-full"
          />
          <p className="font-medium">{story.name}</p>
        </div>

        <p className="text-gray-500 text-sm">
          {new Date(story.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>

      {/* FEATURED IMAGE */}
      <div className="mt-6">
        <Image
          src={story.image_url}
          alt="Story Image"
          width={1000}
          height={600}
          className="w-full h-auto rounded-lg"
        />
      </div>

      {/* CONTENT */}
      <div className="mt-8 space-y-6 text-[17px] leading-8 text-gray-800 text-justify whitespace-pre-line">
        {story.content}
      </div>

      {/* FOOTER AUTHOR */}
      <div className="flex items-center gap-3 mt-16">
        <Image
          src="/photo/demo-profile.jpg"
          alt="Author"
          width={40}
          height={40}
          className="rounded-full"
        />
        <p className="text-lg font-medium">Written By {story.name}</p>
      </div>
    </div>
  );
}
