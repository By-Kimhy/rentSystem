import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { getOptionalUser } from "@/lib/dal";
import { ROLE_HOME, ROLE_LABEL } from "@/lib/roles";

export async function UserNav() {
  const user = await getOptionalUser();

  if (!user) {
    return (
      <div className="flex items-center gap-4 text-sm">
        <Link href="/login" className="whitespace-nowrap hover:underline">
          Sign in
        </Link>
        <Link href="/signup" className="whitespace-nowrap rounded-md bg-zinc-900 px-3 py-1.5 text-white dark:bg-zinc-100 dark:text-zinc-900">
          Sign up
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 items-center gap-4 text-sm">
      <Link href={ROLE_HOME[user.role]} className="min-w-0 truncate hover:underline">
        {user.name} <span className="hidden text-zinc-500 sm:inline">({ROLE_LABEL[user.role]})</span>
      </Link>
      <form action={logout}>
        <button type="submit" className="whitespace-nowrap hover:underline">
          Sign out
        </button>
      </form>
    </div>
  );
}
