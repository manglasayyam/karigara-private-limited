import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ContactInquiry, Product } from "../backend.d.ts";
import { useActor } from "./useActor";

export type { Product, ContactInquiry };

export function useGetFeaturedProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["featuredProducts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProductsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["productsByCategory", category],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching && !!category,
  });
}

export function useGetCategories() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      description,
      price,
      category,
      featured,
    }: {
      name: string;
      description: string;
      price: bigint;
      category: string;
      featured: boolean;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.addProduct(name, description, price, category, featured);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["featuredProducts"] });
      queryClient.invalidateQueries({ queryKey: ["productsByCategory"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}

export function useSubmitContactInquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      phone,
      message,
    }: {
      name: string;
      email: string;
      phone: string;
      message: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.submitContactInquiry(name, email, phone, message);
    },
  });
}
