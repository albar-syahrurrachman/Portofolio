import * as React from "react";

interface EmailTemplateProps {
  fullName: string;
  email: string;
  purpose?: string;
  message: string;
}

export const EmailTemplate: React.FC<Readonly<EmailTemplateProps>> = ({
  fullName,
  email,
  purpose,
  message,
}) => (
  <div>
    <h1>from: {fullName}!</h1>
    <div className="text-red-500">{email} sent you a message</div>
    {purpose && (
      <p>
        <strong>Keperluan:</strong> {purpose}
      </p>
    )}
    <blockquote>{message}</blockquote>
  </div>
);
