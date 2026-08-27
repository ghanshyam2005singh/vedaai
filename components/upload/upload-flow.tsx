"use client";
import { useState } from "react";
import { UploadZone } from "./upload-zone";
import { Icon } from "@/components/icons";

export function UploadFlow({ onComplete }: { onComplete: () => void }) {
  const [paper, setPaper] = useState<File>(); const [answer, setAnswer] = useState<File>(); const [loading, setLoading] = useState(false);
  const start = () => { if (!paper || !answer) return; setLoading(true); setTimeout(onComplete, 1700); };
  return <main className="upload-main"><section className="hero"><p className="eyebrow"><Icon name="spark" size={16}/> AI-powered assessment</p><h1>Turn answer sheets into<br/><span>meaningful insights.</span></h1><p className="subhead">Upload a question paper and student&apos;s answer sheet. We&apos;ll extract, match and help you review every response.</p></section>
    <section className="upload-card"><div className="card-heading"><span className="step-number">01</span><div><h2>Create an assessment</h2><p>Start by adding the papers you&apos;d like to review.</p></div></div><div className="upload-grid"><UploadZone title="Question paper" description="PDF, JPG or PNG · up to 20 MB" file={paper} onChange={setPaper}/><UploadZone title="Student answer sheet" description="PDF, JPG or PNG · up to 20 MB" file={answer} onChange={setAnswer}/></div><div className="upload-footer"><span><Icon name="alert" size={16}/> Your files are encrypted and securely processed.</span><button className="primary-button" disabled={!paper || !answer || loading} onClick={start}>{loading ? <><i className="spinner"/> Analysing papers...</> : <>Start review <Icon name="arrow" size={18}/></>}</button></div></section>
    <div className="feature-row"><span><b>01</b> Extract questions</span><span><b>02</b> Match responses</span><span><b>03</b> Review & grade</span></div>
  </main>;
}
