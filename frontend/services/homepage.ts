import api from "@/lib/api";

export async function getHomepage() {
  const { data } = await api.get("/api/homepage?populate=*");
  return data.data;
}