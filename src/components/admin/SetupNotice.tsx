export function SetupNotice() {
  return (
    <div className="card p-6 text-sm text-muted">
      <p className="font-medium text-ink">Supabase is not connected yet</p>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5">
        <li>
          Create a project at <code>supabase.com</code>.
        </li>
        <li>
          Create a public Storage bucket named <code>Images</code> for product photos.
        </li>
        <li>
          Run <code>supabase/schema.sql</code> then <code>supabase/seed.sql</code> in the SQL editor.
        </li>
        <li>
          Put the project URL and publishable (anon) key in <code>.env.local</code>.
        </li>
        <li>Add a staff user under Authentication → Users, then sign in here.</li>
      </ol>
      <p className="mt-3">
        Until then the storefront runs on the bundled demo catalog and orders are not saved.
      </p>
    </div>
  );
}
