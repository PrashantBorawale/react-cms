import React, { useState } from "react";
import { Pagination, Typography } from "@mui/material";

const Gallery = () => {
  // Sample images (replace with your own URLs)
  const images = Array.from({ length: 36 }, (_, i) => ({
    id: i + 1,
    src: `https://source.unsplash.com/random/300x300?sig=${i}`,
    alt: `Gallery Image ${i + 1}`,
  }));

  const imagesPerPage = 16; // 4 rows × 4 columns
  const [page, setPage] = useState(1);

  const startIndex = (page - 1) * imagesPerPage;
  const endIndex = startIndex + imagesPerPage;
  const paginatedImages = images.slice(startIndex, endIndex);

  return (
    <div className="min-h-fix bg-[#0F172A] text-white p-2 flex flex-col">
      {/* --- Header --- */}
      <Typography variant="h5" className="font-semibold mb-4">
        <div className="mb-4">Gallery</div>
      </Typography>

      {/* --- Scrollable Image Grid --- */}
      <div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 overflow-y-auto no-scrollbar flex-1"
        style={{ maxHeight: "70vh" }}
      >
        {paginatedImages.map((image) => (
          <div
            key={image.id}
            className="rounded-lg overflow-hidden bg-[#1E293B] hover:scale-105 transition-transform duration-300 shadow-md"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-48 object-cover"
            />
          </div>
        ))}
      </div>

      {/* --- Fixed Pagination --- */}
      <div className="sticky bottom-0 bg-[#0F172A] py-1 mt-4 flex justify-center">
        <Pagination
          count={Math.ceil(images.length / imagesPerPage)}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
          sx={{
            "& .MuiPaginationItem-root": {
              color: "#ffffff",
            },
          }}
        />
      </div>
    </div>
  );
};

export default Gallery;
