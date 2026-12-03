/**
 * Section — reusable layout wrapper for all portfolio sections.
 * Provides consistent vertical padding, max-width centering, and anchor id.
 *
 * Props:
 *   id        {string}    *required — the anchor id used by nav links
 *   title     {string}    optional  — section heading (omit for Hero)
 *   children  {ReactNode} *required
 *   className {string}    optional  — extra classes on the outer section element
 */
export default function Section({ id, title, children, className = '' }) {
  return (
    <section
      id={id}
      className={`py-20 px-6 sm:px-10 lg:px-16 ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {title && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-text-primary tracking-tight">
              {title}
            </h2>
            {/* Accent underline */}
            <div className="mt-3 h-0.5 w-12 bg-accent rounded-full" />
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
