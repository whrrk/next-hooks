"use client";

import { useFormState } from "react-dom";
import IncrementButton from "./IncrementButton";
import { formAction } from "./actions";

export default function Home() {
  const [state, formDispatch] = useFormState(formAction, 0);
  return (
    <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
      <form action={formDispatch}>
        <IncrementButton />
      </form>
      <span>Count: {state}</span>
    </main>
  );
}
