"use client";

import { use } from "react";
import JobDetailSection from "@/components/pages/the-arcep/careers/JobDetailSection";

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    return (
        <main>
            <JobDetailSection jobId={id} />
        </main>
    );
}
