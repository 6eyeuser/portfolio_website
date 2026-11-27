import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { certificate, profile } from "@/content/profile";
import { getOriginal } from "@/lib/documents";

export const metadata: Metadata = {
  title: "Internship certificate",
  description:
    "IIT Bhubaneswar internship certificate for Kartik Kumar, research internship in computer vision, May to July 2026.",
  alternates: { canonical: "/certificate" },
};

const certificateOriginal = getOriginal("certificate");

const details = [
  { label: "Project", value: certificate.project },
  { label: "Period", value: certificate.period },
  { label: "Mode", value: certificate.mode },
  { label: "Issued", value: certificate.issued },
];

export default function CertificatePage() {
  return (
    <div className="page-container py-16 sm:py-24">
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <Link href="/#experience" className="font-mono text-xs text-muted hover:text-accent">
          ← Experience
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={certificateOriginal.download}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border border-ink bg-ink px-4 py-2 text-sm text-page transition-colors duration-200 hover:border-accent hover:bg-accent"
          >
            Download PDF
          </a>
          <PrintButton
            label="Print certificate"
            originalLabel="Print original certificate"
            file={certificateOriginal.view}
          />
        </div>
      </div>

      <article className="mx-auto mt-8 max-w-3xl border border-line bg-page p-8 sm:p-14">
        <div className="border-b border-line pb-6">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
            {certificate.department}
          </p>
          <h1 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
            {certificate.org}
          </h1>
        </div>

        <p className="mt-10 font-mono text-[0.625rem] uppercase tracking-[0.24em] text-accent">
          {certificate.title}
        </p>

        <p className="mt-6 text-sm leading-relaxed">
          This is to certify that <strong className="font-semibold">{certificate.awardee}</strong>{" "}
          (roll number {certificate.roll}), a student of {certificate.programme}, has
          successfully completed an offline internship during the period of{" "}
          {certificate.period} under supervision.
        </p>

        <dl className="mt-8 divide-y divide-line border-y border-line">
          {details.map((detail) => (
            <div key={detail.label} className="flex flex-wrap gap-x-6 gap-y-1 py-3">
              <dt className="w-20 shrink-0 font-mono text-[0.625rem] uppercase tracking-widest text-muted">
                {detail.label}
              </dt>
              <dd className="min-w-0 flex-1 text-sm">{detail.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 max-w-[62ch] text-sm text-muted">
          Contributions covered data collection and the implementation of vehicle analysis,
          including student activity analysis, object detection and object tracking. The
          dataset and implementation are noted as useful for training future models.{" "}
          {certificate.note}
        </p>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-8 border-t border-line pt-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Supervisor</p>
            <p className="mt-2 text-sm font-medium">{certificate.supervisor}</p>
            <p className="max-w-[34ch] text-xs text-muted">{certificate.supervisorRole}</p>
          </div>
          <p className="font-mono text-[0.625rem] uppercase tracking-widest text-muted">
            {profile.name}
            <br />
            {certificate.issued}
          </p>
        </div>
      </article>

      <p className="mx-auto mt-6 max-w-3xl font-mono text-[0.625rem] uppercase tracking-widest text-muted">
        Certificate text reproduced from the signed copy; printing opens the original document
      </p>
    </div>
  );
}
