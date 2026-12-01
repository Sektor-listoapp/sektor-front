import React, { useEffect, useRef } from "react";
import type Quill from "quill";
import {
  DeltaOp,
  registerAppFormats,
  newsDescriptionToText,
  parseNewsDescription,
  serializeNewsDescription,
} from "@/utils/news-description";

interface NewsDescriptionEditorProps {
  /** Stored description (Delta JSON or legacy plain text). Read once on mount. */
  initialValue?: string | null;
  /** Receives the description serialized like the app, and its plain text. */
  onChange: (description: string, text: string) => void;
}

// Same formatting the app's editor offers: bold, italic, text color, highlight.
const TOOLBAR = [["bold", "italic"], [{ color: [] }, { background: [] }]];

const NewsDescriptionEditor = ({
  initialValue,
  onChange,
}: NewsDescriptionEditorProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let quill: Quill | null = null;
    let cancelled = false;

    // Quill touches `document`, so it is loaded only in the browser.
    import("quill").then(({ default: QuillClass }) => {
      if (cancelled) return;
      registerAppFormats(QuillClass);
      const editorEl = document.createElement("div");
      container.appendChild(editorEl);
      quill = new QuillClass(editorEl, {
        theme: "snow",
        modules: { toolbar: TOOLBAR },
      });
      const initialOps = parseNewsDescription(initialValue);
      quill.setContents(initialOps as never, "silent");

      const emit = () => {
        const ops = quill!.getContents().ops as DeltaOp[];
        onChangeRef.current(
          serializeNewsDescription(ops),
          newsDescriptionToText(ops).trim()
        );
      };
      quill.on("text-change", emit);
      emit();
    });

    return () => {
      cancelled = true;
      quill?.off("text-change");
      container.innerHTML = "";
    };
    // initialValue is only read on mount; remount with a `key` to reload it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      className="news-description-editor w-full max-w-[700px] bg-gray-100 rounded-lg text-gray-700 text-sm"
    />
  );
};

export default NewsDescriptionEditor;
