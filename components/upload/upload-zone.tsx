"use client";
import { useRef, useState } from "react";
import { Icon } from "@/components/icons";

export function UploadZone({ title, description, file, onChange }: { title: string; description: string; file?: File; onChange: (file: File) => void }) {
  const input = useRef<HTMLInputElement>(null); const [dragging, setDragging] = useState(false);
  const pick = (files: FileList | null) => { const selected = files?.[0]; if (selected) onChange(selected); };
  if (file) return <div className="uploaded-file"><span className="file-icon"><Icon name="file" size={18}/></span><span><strong>{file.name}</strong><small>{(file.size / 1024 / 1024).toFixed(1)} MB · Ready to process</small></span><span className="success"><Icon name="check" size={15}/></span></div>;
  return <button className={`upload-zone ${dragging ? "dragging" : ""}`} onClick={() => input.current?.click()} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); pick(e.dataTransfer.files); }}>
    <input ref={input} type="file" accept="application/pdf,image/*" onChange={(e) => pick(e.target.files)} />
    <span className="upload-icon"><Icon name="upload" size={21}/></span><span><strong>{title}</strong><small>{description}</small><em>Browse files</em></span>
  </button>;
}
