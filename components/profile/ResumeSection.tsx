"use client";

import { UploadCloud, FileText, ExternalLink, RefreshCw, Sparkles, Loader2 } from "lucide-react";
import { useRef, useState, useTransition } from "react";
import { uploadResume, extractFromResume } from "@/actions/profile";
import { ProfileFormData } from "@/types/profile";

type UploadStatus = "idle" | "uploading" | "done" | "generated" | "error";

type Props = {
  initialResumeUrl?: string | null;
  onExtracted?: (data: Partial<ProfileFormData>) => void;
  onGenerate?: () => Promise<string>;
  canGenerate?: boolean;
};

export function ResumeSection({ initialResumeUrl, onExtracted, onGenerate, canGenerate = true }: Props) {
  const [resumeUrl, setResumeUrl] = useState<string | null>(initialResumeUrl ?? null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleExtract() {
    setIsExtracting(true);
    setExtractError(null);
    startTransition(async () => {
      const result = await extractFromResume();
      setIsExtracting(false);
      if (result.success && result.data) {
        onExtracted?.(result.data);
      } else {
        setExtractError(result.error ?? "Extraction failed");
      }
    });
  }

  function handleFile(file: File) {
    if (inputRef.current) inputRef.current.value = "";
    if (file.type !== "application/pdf") return;
    setUploadStatus("uploading");
    setErrorMessage(null);

    const fd = new FormData();
    fd.append("resume", file);

    startTransition(async () => {
      const result = await uploadResume(fd);
      if (result.success && result.url) {
        setResumeUrl(result.url);
        setUploadStatus("done");
      } else {
        setUploadStatus("error");
        setErrorMessage(result.error ?? "Upload failed");
      }
    });
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  const hasResume = !!resumeUrl;

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
      <h2 className="text-base font-semibold text-text-primary">Resume</h2>
      <p className="mt-1 text-sm text-text-secondary">
        Upload an existing resume to auto-fill the profile, or generate a new tailored one from
        your details below.
      </p>

      {hasResume ? (
        <>
        <div className="mt-4 border border-border rounded-xl p-4 flex items-center gap-4">
          <div className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text-primary truncate">resume.pdf</p>
            <p className="text-xs text-text-muted mt-0.5">
              {uploadStatus === "uploading" ? "Replacing..." : uploadStatus === "done" ? "Just uploaded" : uploadStatus === "generated" ? "Just generated" : "Previously uploaded"}
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2">
            <a
              href="/api/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-md text-xs font-medium text-text-primary hover:bg-surface-secondary transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View
            </a>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-md text-xs font-medium text-text-primary hover:bg-surface-secondary transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Replace
            </button>
            <button
              type="button"
              onClick={handleExtract}
              disabled={isExtracting}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-accent text-accent-foreground rounded-md text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isExtracting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              {isExtracting ? "Extracting..." : "Extract"}
            </button>
          </div>
        </div>
        {uploadStatus === "error" && errorMessage && (
          <p className="mt-2 text-xs text-red-500">{errorMessage}</p>
        )}
        {extractError && (
          <p className="mt-2 text-xs text-red-500">{extractError}</p>
        )}
        </>
      ) : (
        <>
          <div
            role="button"
            tabIndex={0}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
            className={`mt-4 border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${
              isDragging ? "border-accent bg-accent-muted" : "border-border hover:border-accent/50"
            }`}
          >
            <UploadCloud className="w-10 h-10 text-text-muted" />
            <p className="text-sm font-medium text-text-primary">Click to upload or drag and drop</p>
            <p className="text-xs text-text-muted">PDF formatting only. Maximum file size 5MB.</p>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.click();
              }}
              className="mt-3 px-4 py-2 bg-surface border border-border text-text-primary text-sm font-medium rounded-md hover:bg-surface-secondary transition-colors"
            >
              Select Resume
            </button>
          </div>

          {uploadStatus === "uploading" && (
            <p className="mt-2 text-xs text-text-muted">Uploading resume...</p>
          )}
          {uploadStatus === "error" && (
            <p className="mt-2 text-xs text-red-500">{errorMessage}</p>
          )}
        </>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={handleFileChange}
      />

      {!hasResume && <div className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">
            Need a fresh document based on the fields below?
          </p>
          <button
            type="button"
            disabled={isGenerating || !canGenerate}
            title={!canGenerate ? "Add your name and at least one skill or work experience first" : undefined}
            onClick={async () => {
              setIsGenerating(true);
              setGenerateError(null);
              try {
                const url = await onGenerate?.();
                if (url) {
                  setResumeUrl(url);
                  setUploadStatus("generated");
                }
              } catch {
                setGenerateError("Failed to generate resume. Please try again.");
              } finally {
                setIsGenerating(false);
              }
            }}
            className="shrink-0 flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground text-sm font-medium rounded-md hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span>✦</span>
            )}
            {isGenerating ? "Generating..." : "Generate Resume from Profile"}
          </button>
        </div>
        {generateError && (
          <p className="text-xs text-red-500 text-right">{generateError}</p>
        )}
      </div>}
    </div>
  );
}
