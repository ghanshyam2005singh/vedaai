"use client";
import { useState } from "react";
import { UploadFlow } from "@/components/upload/upload-flow";
import { ReviewWorkspace } from "@/components/assessment/review-workspace";
import { Icon } from "@/components/icons";

export default function Page() { const [complete, setComplete] = useState(false); return <><header className="topbar"><a className="brand" href="#"><span><Icon name="spark" size={18}/></span>veda<span>ai</span></a><nav><a href="#how">How it works</a><a href="#support">Support</a></nav><button className="avatar">TS</button></header>{complete ? <ReviewWorkspace/> : <UploadFlow onComplete={() => setComplete(true)}/>}</>; }
