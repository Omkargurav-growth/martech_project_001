"use client";

import { useEffect } from "react";
import { client } from "@/lib/appwrite";

export default function AppwritePing() {
  useEffect(() => {
    client.ping()
      .then(() => console.log("Appwrite ping successful!"))
      .catch(console.error);
  }, []);

  return null;
}
