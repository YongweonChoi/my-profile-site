import { Copy, GitBranch, Send } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { useEffect, useRef, useState, type ChangeEvent, type SubmitEvent } from 'react';
import { profile } from '../../data/mockPortfolioData';
import { portfolioStore } from '../../stores/PortfolioStore';

const MOCK_SEND_DELAY_MS = 800;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELDS = ['name', 'email', 'message'] as const;

type Field = (typeof FIELDS)[number];
type FormValues = Record<Field, string>;
type FormError = 'required' | 'invalidEmail';
type FormErrors = Partial<Record<Field, FormError>>;

const EMPTY_FORM: FormValues = { name: '', email: '', message: '' };
const MAX_LENGTH: Record<Field, number> = { name: 80, email: 254, message: 2000 };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const field of FIELDS) {
    if (!values[field].trim()) errors[field] = 'required';
  }
  if (!errors.email && !EMAIL_PATTERN.test(values.email.trim())) errors.email = 'invalidEmail';
  return errors;
}

async function copyEmail(): Promise<void> {
  try {
    await navigator.clipboard.writeText(profile.email);
    portfolioStore.showToast('emailCopied');
  } catch (error) {
    console.error('Failed to copy email', error);
    portfolioStore.showToast('copyFailed', 'error');
  }
}

const ContactForm = observer(function ContactForm() {
  const { text } = portfolioStore;
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);
  const sendTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(sendTimer.current), []);

  const handleChange = (field: Field) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const element = event.currentTarget.elements.namedItem(firstInvalid);
      if (element instanceof HTMLElement) element.focus();
      return;
    }

    // Mock 전송: 네트워크 요청 없이 지연만 흉내 낸다.
    setSending(true);
    sendTimer.current = window.setTimeout(() => {
      setSending(false);
      setValues(EMPTY_FORM);
      portfolioStore.showToast('messageSimulated');
    }, MOCK_SEND_DELAY_MS);
  };

  const fieldProps = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    maxLength: MAX_LENGTH[field],
    onChange: handleChange(field),
    readOnly: sending,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
    className: 'field',
  });

  const errorText = (field: Field) => {
    const error = errors[field];
    return (
      error && (
        <p id={`contact-${field}-error`} className="mt-1 text-sm text-danger">
          {text.contact[error]}
        </p>
      )
    );
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-xl border border-line bg-surface p-5 sm:p-6">
      <div>
        <label htmlFor="contact-name" className="text-sm font-medium">
          {text.contact.name}
        </label>
        <input type="text" autoComplete="name" {...fieldProps('name')} />
        {errorText('name')}
      </div>
      <div className="mt-4">
        <label htmlFor="contact-email" className="text-sm font-medium">
          {text.contact.email}
        </label>
        <input type="email" autoComplete="email" {...fieldProps('email')} />
        {errorText('email')}
      </div>
      <div className="mt-4">
        <label htmlFor="contact-message" className="text-sm font-medium">
          {text.contact.message}
        </label>
        <textarea rows={5} {...fieldProps('message')} />
        {errorText('message')}
      </div>
      <p className="mt-4 text-sm text-muted">{text.contact.demoNotice}</p>
      <button type="submit" disabled={sending} className="btn-primary mt-4">
        <Send aria-hidden className="size-4" />
        {sending ? text.actions.sending : text.actions.sendMessage}
      </button>
    </form>
  );
});

const Contact = observer(function Contact() {
  const { text } = portfolioStore;

  return (
    <section id="contact" className="shell grid gap-10 py-16 sm:py-20 lg:grid-cols-2">
      <div>
        <h2 className="section-title">{text.contact.title}</h2>
        <p className="mt-4 text-muted">{text.contact.description}</p>
        <p className="mt-8 text-lg font-semibold">{profile.email}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" onClick={() => void copyEmail()} className="btn-secondary">
            <Copy aria-hidden className="size-4" />
            {text.actions.copyEmail}
          </button>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
            <GitBranch aria-hidden className="size-4" />
            {text.contact.github}
          </a>
        </div>
      </div>
      <ContactForm />
    </section>
  );
});

export default Contact;
