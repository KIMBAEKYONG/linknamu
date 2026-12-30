import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-100 p-4 dark:bg-black">
      <main className="w-full max-w-md rounded-[2rem] border border-zinc-200 bg-white px-6 py-12 sm:px-10 dark:border-zinc-800 dark:bg-zinc-950">
        <Profile {...profile} />
        <ul className="mt-12 flex flex-col gap-5">
          {links.map((link) => (
            <li key={link.title}>
              <LinkCard {...link} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
