import { useState, type SubmitEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/button';
import { FieldError, Input, Label, TextArea, TextField } from '@/components/ui/text-field';

export interface ContactFormCopy {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  requiredError: string;
  emailError: string;
  submittedNotice: string;
  resetLabel: string;
}

export interface ContactFormProps {
  recipientEmail: string;
  copy: ContactFormCopy;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ recipientEmail, copy }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const isNameInvalid = attemptedSubmit && name.trim().length === 0;
  const isEmailInvalid = attemptedSubmit && !EMAIL_PATTERN.test(email.trim());
  const isMessageInvalid = attemptedSubmit && message.trim().length === 0;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttemptedSubmit(true);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (
      trimmedName.length === 0 ||
      !EMAIL_PATTERN.test(trimmedEmail) ||
      trimmedMessage.length === 0
    ) {
      return;
    }

    const subject = encodeURIComponent(`Website Inquiry — ${trimmedName}`);
    const body = encodeURIComponent(
      `From: ${trimmedName} <${trimmedEmail}>\n\n${trimmedMessage}`,
    );
    setSubmittedMailto(`mailto:${recipientEmail}?subject=${subject}&body=${body}`);
  }

  function handleReset() {
    setName('');
    setEmail('');
    setMessage('');
    setAttemptedSubmit(false);
    setSubmittedMailto(null);
  }

  if (submittedMailto !== null) {
    return (
      <div className="space-y-6 py-2" role="status">
        <p className="text-sm leading-relaxed text-foreground">{copy.submittedNotice}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink variant="primary" size="md" href={submittedMailto}>
            <span>{recipientEmail}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
          <Button variant="outline" size="md" onPress={handleReset}>
            {copy.resetLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <TextField
          name="name"
          value={name}
          onChange={setName}
          isRequired
          isInvalid={isNameInvalid}
        >
          <Label>{copy.nameLabel}</Label>
          <Input placeholder={copy.namePlaceholder} autoComplete="name" />
          <FieldError>{copy.requiredError}</FieldError>
        </TextField>

        <TextField
          name="email"
          type="email"
          value={email}
          onChange={setEmail}
          isRequired
          isInvalid={isEmailInvalid}
        >
          <Label>{copy.emailLabel}</Label>
          <Input placeholder={copy.emailPlaceholder} autoComplete="email" />
          <FieldError>
            {email.trim().length === 0 ? copy.requiredError : copy.emailError}
          </FieldError>
        </TextField>
      </div>

      <TextField
        name="message"
        value={message}
        onChange={setMessage}
        isRequired
        isInvalid={isMessageInvalid}
      >
        <Label>{copy.messageLabel}</Label>
        <TextArea placeholder={copy.messagePlaceholder} rows={4} />
        <FieldError>{copy.requiredError}</FieldError>
      </TextField>

      <div>
        <Button type="submit" variant="primary" size="md">
          <span>{copy.submitLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
