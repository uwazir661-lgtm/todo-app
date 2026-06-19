import TodoApp from "@/components/TodoApp";

export default function Home() {
  return (
    <main className="min-h-full flex-1 bg-gradient-to-b from-indigo-50/80 to-zinc-50 dark:from-zinc-950 dark:to-zinc-900">
      <TodoApp />
    </main>
  );
}
