import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-32 lg:px-8">
      <p className="t-mono text-faint">404</p>
      <h1 className="t-h1 mt-6">This page does not exist.</h1>
      <Link
        href="/"
        className="t-mono mt-10 inline-block text-accent transition-opacity duration-150 hover:opacity-70"
      >
        Back to home
      </Link>
    </div>
  );
}
