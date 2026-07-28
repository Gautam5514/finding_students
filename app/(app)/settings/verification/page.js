import { redirect } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import VerificationRequest from "@/models/VerificationRequest";

import { VerificationForm } from "./verification-form";

export const metadata = { title: "Student verification" };

const STATUS_COPY = {
  pending: {
    tone: "bg-warning text-warning-foreground",
    label: "Under review",
    body: "A moderator is checking your details. This usually takes under a day.",
  },
  approved: {
    tone: "bg-success text-success-foreground",
    label: "Verified",
    body: "You're verified. You can post Collaboration Cards and apply to others.",
  },
  rejected: {
    tone: "bg-destructive/15 text-destructive",
    label: "Not approved",
    body: "We couldn't confirm your student status from what was submitted.",
  },
  "more-info-needed": {
    tone: "bg-warning text-warning-foreground",
    label: "More information needed",
    body: "A moderator has asked for something else before they can approve you.",
  },
};

export default async function VerificationPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  await connectDB();
  const request = await VerificationRequest.findOne({ userId: session.user.id })
    .sort({ createdAt: -1 })
    .select("status method collegeEmail rejectionReason createdAt")
    .lean();

  const status = request ? STATUS_COPY[request.status] : null;
  const canSubmit = !request || ["rejected"].includes(request.status);

  return (
    <div className="mx-auto w-full max-w-xl space-y-8">
      <PageHeader
        title="Student verification"
        description="Verification is what keeps this a room full of real students. Your details are only ever seen by moderators, and are deleted after review."
      />

      {status ? (
        <div className="rounded-2xl border border-border/70 bg-card p-6">
          <Badge className={status.tone}>{status.label}</Badge>
          <p className="mt-3 text-sm text-muted-foreground">{status.body}</p>
          {request.rejectionReason ? (
            <p className="mt-2 text-sm">{request.rejectionReason}</p>
          ) : null}
        </div>
      ) : null}

      {canSubmit ? <VerificationForm defaultEmail={session.user.email} /> : null}
    </div>
  );
}
