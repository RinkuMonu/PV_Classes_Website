"use client";

import { useState } from "react";
import axiosInstance from "../axios/axiosInstance";
import Swal from "sweetalert2";
import Image from "next/image";

export default function StudentResultForm() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    rollNo: "",
    rank: "",
    subjectPost: "",
    courseJoined: "",
    remark: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axiosInstance.post("/results", {
        ...formData,
      });

      if (res.data.success) {
        Swal.fire({
          icon: "success",
          title: "Submitted Successfully 🎉",
          text: "Your result has been saved",
        });

        setFormData({
          name: "",
          mobile: "",
          rollNo: "",
          rank: "",
          subjectPost: "",
          courseJoined: "",
          remark: "",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-8">

      <div className="w-full max-w-6xl bg-white shadow-xl rounded-2xl overflow-hidden grid md:grid-cols-2">

        {/* 🔵 Left Side Image */}
        <div className="relative hidden md:block">
          <Image
            src="/Image/study.jpeg"
            alt="Study"
            fill
            className="object-cover"
          />

        </div>

        {/* 🟢 Right Side Form */}
        <div className="p-8">
          <h2 className="text-2xl text-[#00316B] mb-6 text-center">
            Result
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* 1. Name* */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                1. Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#00316B] outline-none"
              />
            </div>

            {/* 2. Mobile No.* */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                2. Mobile No. <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="mobile"
                placeholder="Enter your mobile number"
                value={formData.mobile}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#00316B] outline-none"
              />
            </div>

            {/* 3. Main Exam Roll No.* */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                3. Main Exam Roll No. <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="rollNo"
                placeholder="Enter your main exam roll no."
                value={formData.rollNo}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#00316B] outline-none"
              />
            </div>

            {/* 4. Rank* */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                4. Rank <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="rank"
                placeholder="Enter your rank"
                value={formData.rank}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#00316B] outline-none"
              />
            </div>

            {/* 5. Choose Subject / Post* */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                5. Choose Subject / Post <span className="text-red-500">*</span>
              </label>
              <select
                name="subjectPost"
                value={formData.subjectPost}
                onChange={handleChange}
                required
                className={`w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#00316B] outline-none ${
                  formData.subjectPost ? "text-gray-900" : "text-gray-400"
                }`}
              >
                <option value="">Select Subject / Post</option>
                <option value="PRT SPECIAL EDUCATOR">PRT SPECIAL EDUCATOR</option>
                <option value="TGT SPECIAL EDUCATOR">TGT SPECIAL EDUCATOR</option>
              </select>
            </div>

            {/* 6. Course Joined at PV CLASSES* */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                6. Course Joined at PV CLASSES <span className="text-red-500">*</span>
              </label>
              <select
                name="courseJoined"
                value={formData.courseJoined}
                onChange={handleChange}
                required
                className={`w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#00316B] outline-none ${
                  formData.courseJoined ? "text-gray-900" : "text-gray-400"
                }`}
              >
                <option value="">Select Course Joined</option>
                <option value="OFFLINE INTERVIEW PROGRAM">OFFLINE INTERVIEW PROGRAM</option>
                <option value="Online interview program">Online interview program</option>
                <option value="ONLINE COURSE">ONLINE COURSE</option>
                <option value="ONLINE TEST SERIES">ONLINE TEST SERIES</option>
                <option value="YOUTUBE">YOUTUBE</option>
                <option value="offline course">offline course</option>
              </select>
            </div>

            {/* 7. Remark (Optional) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                7. Remark <span className="text-gray-400 text-xs">(Optional)</span>
              </label>
              <textarea
                name="remark"
                rows={3}
                placeholder="Enter any remark (optional)"
                value={formData.remark}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-[#00316B] outline-none resize-none"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#00316B] text-white py-3 rounded-lg font-semibold hover:bg-blue-900 transition"
            >
              {loading ? "Submitting..." : "Submit Result"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}