import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

// Fetch current pricing from backend
export function useGetPrices() {
  const { actor, isFetching } = useActor();

  return useQuery<[bigint, bigint]>({
    queryKey: ["prices"],
    queryFn: async () => {
      if (!actor) return [BigInt(199), BigInt(99)];
      return actor.getPrices();
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// Submit contact form
export function useSubmitForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      email,
      serviceType,
      message,
    }: {
      name: string;
      email: string;
      serviceType: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitForm(name, email, serviceType, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submissions"] });
    },
  });
}
