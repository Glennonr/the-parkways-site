"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { images } from "@/common/data/galleryPhotos";

const photos = images.map((src, index) => ({ src, category: src.split("/")[2], number: index + 1 }));
const categories = ["All", ...Array.from(new Set(photos.map(photo => photo.category))).sort()];

export default function GalleryGrid() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<(typeof photos)[number] | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const filtered = category === "All" ? photos : photos.filter(photo => photo.category === category);

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {categories.map(name => (
          <button
            type="button"
            key={name}
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
            className="poster-button poster-filter"
          >
            {name}
          </button>
        ))}
      </div>
      <p className="poster-copy" role="status">{filtered.length} {filtered.length === 1 ? "photo" : "photos"}</p>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map(photo => (
          <li key={photo.src}>
            <button
              type="button"
              aria-label={`Open photo ${photo.number}${photo.category === "Other" ? "" : ` from ${photo.category}`}`}
              className="relative block aspect-square w-full overflow-hidden border border-[#263829]/35"
              onClick={event => {
                trigger.current = event.currentTarget;
                setSelected(photo);
                dialog.current?.showModal();
                closeButton.current?.focus();
              }}
            >
              <Image src={photo.src} alt="" fill sizes="(max-width: 767px) 45vw, (max-width: 1023px) 30vw, 24vw" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-labelledby="photo-caption"
        className="poster-dialog fixed inset-0 m-auto h-fit max-h-[94vh] w-[min(94vw,58rem)] overflow-auto border p-4 backdrop:bg-black/65"
        onKeyDown={event => {
          if (event.key === "Escape") {
            event.preventDefault();
            event.currentTarget.close();
          }
        }}
        onClose={() => {
          setSelected(null);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 id="photo-caption" className="text-2xl">{selected?.category === "Other" ? "The Parkways" : selected?.category ?? "Photo"}</h2>
          <button ref={closeButton} type="button" className="poster-button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        {selected && (
          <div className="relative h-[min(66vh,37rem)]">
            <Image src={selected.src} alt={selected.category === "Other" ? "The Parkways band photo" : `The Parkways photo from ${selected.category}`} fill sizes="(max-width: 767px) 90vw, 850px" className="object-contain" />
          </div>
        )}
      </dialog>
    </>
  );
}
