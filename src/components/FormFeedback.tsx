import { isSafeWhatsAppUrl } from "@/lib/client-forms";

export interface Feedback {
  ok: boolean;
  message: string;
  whatsappUrl?: string;
}

export function FormFeedback({ feedback }: { feedback: Feedback | null }) {
  if (!feedback) return <div className="form-feedback-box" role="status" aria-live="polite" />;
  return (
    <div
      className={`form-feedback-box ${feedback.ok ? "is-success" : "is-error"}`}
      role="status"
      aria-live="polite"
    >
      <p style={{ margin: 0 }}>{feedback.message}</p>
      {feedback.ok && isSafeWhatsAppUrl(feedback.whatsappUrl) && (
        <a
          href={feedback.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa-outline"
          style={{ marginTop: 10, display: "inline-flex" }}
        >
          Continue on WhatsApp →
        </a>
      )}
    </div>
  );
}
