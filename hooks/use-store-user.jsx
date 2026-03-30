import { useEffect, useState } from "react";
import { useAuth } from "@clerk/nextjs";
import api from "@/lib/axios";

export const useStoreUser = () => {
  const { getToken, isSignedIn, isLoaded } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storeUser = async () => {
      if (!isLoaded) return;

      if (!isSignedIn) {
        setIsLoading(false);
        return;
      }

      try {
        const token = await getToken();

        await api.post(
          "/users/store",
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
      } catch (error) {
        console.error("Store user error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    storeUser();
  }, [isLoaded, isSignedIn]);

  return { isLoading };
};
