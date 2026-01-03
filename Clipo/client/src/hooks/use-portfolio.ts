import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "./use-auth";

export function usePortfolio(userId?: string) {
  const { user } = useAuth();
  // If no userId passed, try to use current user
  const targetId = userId || user?.id;

  return useQuery({
    queryKey: [api.portfolio.list.path, targetId],
    queryFn: async () => {
      if (!targetId) return [];
      const url = buildUrl(api.portfolio.list.path, { userId: targetId });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch portfolio");
      return api.portfolio.list.responses[200].parse(await res.json());
    },
    enabled: !!targetId,
  });
}

export function useCreatePortfolioItem() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (data: z.infer<typeof api.portfolio.create.input>) => {
      const res = await fetch(api.portfolio.create.path, {
        method: api.portfolio.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to add item");
      }
      return api.portfolio.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      if (user?.id) {
        queryClient.invalidateQueries({ queryKey: [api.portfolio.list.path, user.id] });
      }
      toast({
        title: "Item Added",
        description: "Your portfolio has been updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useDeletePortfolioItem() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.portfolio.delete.path, { id });
      const res = await fetch(url, {
        method: api.portfolio.delete.method,
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to delete item");
    },
    onSuccess: () => {
      if (user?.id) {
        queryClient.invalidateQueries({ queryKey: [api.portfolio.list.path, user.id] });
      }
      toast({
        title: "Deleted",
        description: "Portfolio item removed.",
      });
    },
  });
}
