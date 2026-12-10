"use client";

import { useEffect, useState } from "react";

type Greetings = { message: string; userName: string };

export default function Home() {
  const [message, setMessage] = useState<Greetings | null>(null);

  useEffect(() => {
    async function fetchGreeting(): Promise<void> {
      try {
        fetch("http://localhost:8080/api/greetings").then(async (res) => {
          const data = await res.json();
          setMessage(data);
        });
      } catch (e) {
        console.log(e);
      }
    }

    fetchGreeting();
  });

  return (
    <div>
      <main>
        {message && (
          <div>
            {message.message} <br />
            {message.userName}
          </div>
        )}
      </main>
    </div>
  );
}
