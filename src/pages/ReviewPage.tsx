"use client";

/* =========================
   🔵 FRONTEND IMPORTS
========================= */
import React, { useEffect, useState, useRef } from "react";

/* =========================
   🟣 BACKEND (SUPABASE CLIENT)
========================= */
import { supabase } from "@/lib/supabase";

/* =========================
   🟣 BACKEND DATA MODEL
========================= */
type Review = {
  id: string;
  name: string;
  email: string;
  rating: number;
  review: string;
  image?: string;
  designation?: string;
};

/* =========================
   🔵 FRONTEND COMPONENT
========================= */
const ReviewPage = () => {

  /* =========================
     🔵 STATE
  ========================= */
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    rating: 0,
    review: "",
    designation: "",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  /* =========================
     🔵 FETCH DATA
  ========================= */
  useEffect(() => {
    fetchReviews();
  }, []);

  /* =========================
     🟣 BACKEND FETCH
  ========================= */
  const fetchReviews = async () => {
    const { data } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    setReviews(data || []);
  };

  /* =========================
     🔵 EMAIL VALIDATION
  ========================= */
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  /* =========================
     🟣 BACKEND IMAGE UPLOAD
  ========================= */
  const uploadImage = async () => {
    if (!imageFile) return "";

    const fileName = `${Date.now()}-${imageFile.name}`;

    const { error } = await supabase.storage
      .from("reviews")
      .upload(fileName, imageFile);

    if (error) return "";

    const { data } = supabase.storage
      .from("reviews")
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  /* =========================
     🟣 BACKEND INSERT
  ========================= */
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.review || form.rating === 0) {
      alert("Fill all required fields");
      return;
    }

    if (!isValidEmail(form.email)) {
      alert("Invalid email");
      return;
    }

    setLoading(true);

    const imageUrl = await uploadImage();

    await supabase.from("reviews").insert([
      {
        ...form,
        image: imageUrl,
      },
    ]);

    setForm({
      name: "",
      email: "",
      rating: 0,
      review: "",
      designation: "",
    });

    setPreview("");
    setImageFile(null);

    fetchReviews();
    setLoading(false);
  };

  /* =========================
     🔵 FRONTEND ANALYTICS
  ========================= */
  const avgRating =
    reviews.reduce((acc, r) => acc + r.rating, 0) /
    (reviews.length || 1);

  const ratingCount = (star: number) =>
    reviews.filter((r) => r.rating === star).length;

  /* =========================
     🔵 UI
  ========================= */
  return (
    <div className="min-h-screen bg-gray-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">

        {/* =========================
            ⭐ TOP SUMMARY
        ========================= */}
        <div className="bg-white p-6 rounded-xl shadow mb-10 grid md:grid-cols-2 gap-6">
          
          {/* Average */}
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold">
              {avgRating.toFixed(1)}
            </h2>
            <div className="text-yellow-500 text-lg">
              {"★".repeat(Math.round(avgRating))}
            </div>
            <p className="text-sm text-gray-500">
              {reviews.length} Reviews
            </p>
          </div>

          {/* Bars */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((star) => {
              const count = ratingCount(star);
              const percent =
                (count / (reviews.length || 1)) * 100;

              return (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-sm w-6">{star}★</span>
                  <div className="flex-1 h-2 bg-gray-200 rounded">
                    <div
                      className="h-2 bg-yellow-500 rounded"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="text-xs">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================
            MAIN GRID
        ========================= */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* =========================
              🧊 REVIEW CARDS (GRID)
          ========================= */}
          <div className="grid sm:grid-cols-2 gap-6">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={r.image || "/images/profile.jpg"}
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-semibold text-sm">
                      {r.name}
                    </h3>
                    <p className="text-xs text-gray-400">
                      {r.designation}
                    </p>
                  </div>
                </div>

                <div className="text-yellow-500 text-sm mb-2">
                  {"★".repeat(r.rating)}
                </div>

                <p className="text-sm text-gray-600">
                  {r.review}
                </p>
              </div>
            ))}
          </div>

          {/* =========================
              🧾 FORM
          ========================= */}
          <div className="bg-white p-6 rounded-xl shadow">

            {/* Image Upload */}
            <div className="flex justify-center mb-4">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer overflow-hidden border-2 border-dashed"
              >
                {preview ? (
                  <img src={preview} className="w-full h-full object-cover" />
                ) : (
                  <span>+</span>
                )}
              </div>

              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setImageFile(file);
                    setPreview(URL.createObjectURL(file));
                  }
                }}
              />
            </div>

            {/* Rating */}
            <div className="flex justify-center gap-2 mb-4 text-xl">
              {[1, 2, 3, 4, 5].map((s) => (
                <span
                  key={s}
                  onClick={() => setForm({ ...form, rating: s })}
                  className={`cursor-pointer ${
                    s <= form.rating
                      ? "text-yellow-500"
                      : "text-gray-300"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>

            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <input
              placeholder="Company / Role"
              value={form.designation}
              onChange={(e) =>
                setForm({ ...form, designation: e.target.value })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <textarea
              placeholder="Write review..."
              value={form.review}
              onChange={(e) =>
                setForm({ ...form, review: e.target.value })
              }
              className="w-full border p-2 rounded mb-3"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-yellow-500 text-white py-2 rounded"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;