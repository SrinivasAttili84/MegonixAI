import { useNewsletter } from '@/hooks/index.js';
import { Button } from '@/components/ui/index.js';

/** Newsletter signup card. All state and submit logic lives in useNewsletter. */
export default function NewsletterForm() {
  const { email, setEmail, status, message, submit, isSubmitting } = useNewsletter();

  return (
    <form
      className="newsletter"
      onSubmit={submit}
      noValidate
      aria-describedby="newsletter-feedback"
    >
      <h4>Stay Updated</h4>
      <p className="newsletter__hint">Subscribe to our newsletter</p>

      <div className="newsletter__row">
        <label className="visually-hidden" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isSubmitting}
        />
        <Button type="submit" size="sm" aria-label="Subscribe" disabled={isSubmitting}>
          {isSubmitting ? '…' : '→'}
        </Button>
      </div>

      <p
        id="newsletter-feedback"
        className={`newsletter__feedback is-${status}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
