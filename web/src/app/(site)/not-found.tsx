import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="label-caps text-muted">Error 404</p>
      <h1 className="mt-4 max-w-[18ch] font-display text-(length:--text-title) leading-[1.15] text-ink">
        You've wandered off the path.
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Happens on the hill all the time. The good views are back this way.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/" className="btn btn-solid">
          Back home
        </Link>
        <Link href="/rooms" className="btn btn-ghost">
          See the rooms
        </Link>
      </div>
    </div>
  );
}
