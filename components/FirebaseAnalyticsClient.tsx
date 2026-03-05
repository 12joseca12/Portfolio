"use client";

import { useEffect } from "react";
import { getFirebaseAnalytics } from "@/lib/firebaseClient";

export function FirebaseAnalyticsClient() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID) {
      // Inicializa Analytics en el cliente si hay measurementId
      void getFirebaseAnalytics();
    }
  }, []);

  return null;
}

