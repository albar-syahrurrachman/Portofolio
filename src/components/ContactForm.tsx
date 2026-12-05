"use client";

import { AlertCircle, CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import React from "react";
import { useTranslations } from "next-intl";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { cn } from "@/lib/utils";
import { useToast } from "./ui/use-toast";
import { Button } from "./ui/button";
import { z } from "zod";

type FieldErrors = Partial<
  Record<"fullName" | "email" | "purpose" | "message", string>
>;
type SubmitStatus = "idle" | "loading" | "success" | "error";

interface SendApiErrorResponse {
  code?: "RATE_LIMITED" | "VALIDATION_ERROR" | "SERVICE_UNAVAILABLE" | "SEND_FAILED";
  fieldErrors?: Partial<
    Record<"fullName" | "email" | "purpose" | "message", string>
  >;
}

const CONTACT_PURPOSES = ["freelance", "job", "other"] as const;

const ContactForm = () => {
  const t = useTranslations("contact");
  const tErr = useTranslations("errors");

  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [purpose, setPurpose] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [website, setWebsite] = React.useState(""); // Honeypot field
  const [status, setStatus] = React.useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = React.useState("");
  const [errors, setErrors] = React.useState<FieldErrors>({});

  const { toast } = useToast();

  const formSchema = React.useMemo(
    () =>
      z.object({
        fullName: z.string().trim().min(2, tErr("nameMin")),
        email: z.string().trim().email(tErr("emailInvalid")),
        purpose: z
          .union([z.literal(""), z.enum(CONTACT_PURPOSES)])
          .optional()
          .refine((val) => val === undefined || val === "" || CONTACT_PURPOSES.includes(val), {
            message: tErr("purposeInvalid"),
          }),
        message: z.string().trim().min(10, tErr("messageMin")),
      }),
    [tErr]
  );

  const loading = status === "loading";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setStatusMessage("");

    const result = formSchema.safeParse({ fullName, email, purpose, message });
    if (!result.success) {
      const fieldErrors: FieldErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FieldErrors;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, purpose, message, website }),
      });

      if (!res.ok) {
        const data = (await res.json()) as SendApiErrorResponse;
        if (data.code === "RATE_LIMITED") {
          throw new Error(tErr("rateLimited"));
        }
        if (data.code === "SERVICE_UNAVAILABLE") {
          throw new Error(tErr("serviceUnavailable"));
        }
        if (data.code === "VALIDATION_ERROR" && data.fieldErrors) {
          const mapped: FieldErrors = {};
          if (data.fieldErrors.fullName) mapped.fullName = tErr("nameMin");
          if (data.fieldErrors.email) mapped.email = tErr("emailInvalid");
          if (data.fieldErrors.purpose) mapped.purpose = tErr("purposeInvalid");
          if (data.fieldErrors.message) mapped.message = tErr("messageMin");
          setErrors(mapped);
          setStatus("idle");
          return;
        }
        throw new Error(tErr("sendFailed"));
      }

      setStatus("success");
      setStatusMessage(t("toastSuccessDesc"));
      toast({
        title: t("toastSuccessTitle"),
        description: t("toastSuccessDesc"),
        variant: "default",
      });

      setFullName("");
      setEmail("");
      setPurpose("");
      setMessage("");
      setWebsite("");
    } catch (err) {
      const errMsg =
        err instanceof Error && err.message ? err.message : t("toastErrorDesc");
      setStatus("error");
      setStatusMessage(errMsg);
      toast({
        title: t("toastErrorTitle"),
        description: errMsg,
        variant: "destructive",
      });
    }
  };

  return (
    <form className="w-full" onSubmit={handleSubmit} aria-busy={loading} noValidate>
      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <Label htmlFor="website">Website</Label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <LabelInputContainer>
          <Label htmlFor="fullname">{t("fullNameLabel")}</Label>
          <Input
            id="fullname"
            placeholder={t("fullNamePlaceholder")}
            type="text"
            value={fullName}
            disabled={loading}
            aria-invalid={Boolean(errors.fullName)}
            onChange={(e) => {
              setFullName(e.target.value);
              setErrors((p) => ({ ...p, fullName: undefined }));
              if (status !== "idle") setStatus("idle");
            }}
          />
          {errors.fullName && (
            <p className="text-xs text-destructive" role="alert">
              {errors.fullName}
            </p>
          )}
        </LabelInputContainer>

        <LabelInputContainer>
          <Label htmlFor="email">{t("emailLabel")}</Label>
          <Input
            id="email"
            placeholder={t("emailPlaceholder")}
            type="email"
            value={email}
            disabled={loading}
            aria-invalid={Boolean(errors.email)}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((p) => ({ ...p, email: undefined }));
              if (status !== "idle") setStatus("idle");
            }}
          />
          {errors.email && (
            <p className="text-xs text-destructive" role="alert">
              {errors.email}
            </p>
          )}
        </LabelInputContainer>
      </div>

      <div className="mb-4">
        <LabelInputContainer>
          <Label htmlFor="purpose">{t("purposeLabel")}</Label>
          <select
            id="purpose"
            name="purpose"
            value={purpose}
            disabled={loading}
            aria-invalid={Boolean(errors.purpose)}
            onChange={(e) => {
              setPurpose(e.target.value);
              setErrors((p) => ({ ...p, purpose: undefined }));
              if (status !== "idle") setStatus("idle");
            }}
            className={cn(
              "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
              purpose ? "text-foreground" : "text-muted-foreground"
            )}
          >
            <option value="">{t("purposePlaceholder")}</option>
            <option value="freelance" className="text-foreground bg-background">
              {t("purposeOptions.freelance")}
            </option>
            <option value="job" className="text-foreground bg-background">
              {t("purposeOptions.job")}
            </option>
            <option value="other" className="text-foreground bg-background">
              {t("purposeOptions.other")}
            </option>
          </select>
          {errors.purpose && (
            <p className="text-xs text-destructive" role="alert">
              {errors.purpose}
            </p>
          )}
        </LabelInputContainer>
      </div>

      <div className="grid w-full gap-1.5 mb-5">
        <Label htmlFor="content">{t("messageLabel")}</Label>
        <Textarea
          placeholder={t("messagePlaceholder")}
          id="content"
          value={message}
          disabled={loading}
          aria-invalid={Boolean(errors.message)}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((p) => ({ ...p, message: undefined }));
            if (status !== "idle") setStatus("idle");
          }}
        />
        {errors.message && (
          <p className="text-xs text-destructive" role="alert">
            {errors.message}
          </p>
        )}
        <p className="text-xs text-muted-foreground mt-1">
          {t("privacyNotice")}
        </p>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mb-4 flex items-start gap-2.5 rounded-lg border border-accent/40 bg-accent/10 p-3 text-sm text-foreground"
        >
          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">{t("toastSuccessTitle")}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {statusMessage}
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">{t("toastErrorTitle")}</p>
            <p className="text-xs mt-0.5">{statusMessage}</p>
          </div>
        </div>
      )}

      <Button
        disabled={loading}
        className="w-full h-10 font-medium bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
        type="submit"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t("submittingButton")}
          </span>
        ) : (
          <span className="flex items-center justify-center">
            {t("submitButton")} <ChevronRight className="w-4 h-4 ml-2" />
          </span>
        )}
      </Button>
    </form>
  );
};

export default ContactForm;

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};
