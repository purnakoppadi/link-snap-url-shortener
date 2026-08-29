import { useQuery } from "@tanstack/react-query";
import api from "../api/api";


export const useFetchMyShortUrls = (token) => {
  return useQuery({
    queryKey: ["my-shortenurls"],

    queryFn: async () => {
      const response = await api.get(
        "/api/urls/myurls",
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response;
    },

    select: (data) => {
      const sortedData =  data.data.sort(
        (a,b) => new Date(b.createdDate)- new Date(a.createdDate) 
      )
      return sortedData;
    },

    staleTime: 5000,

    enabled: !!token,
  });
};


export const useFetchTotalClicks = (token) => {
  return useQuery({
    queryKey: ["url-totalclick"],

    queryFn: async () => {
      const response = await api.get(
        "/api/urls/totalClicks?startDate=2025-12-01&endDate=2026-12-31",
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response;
    },

    select: (data) => {
      const convertToArray = Object.keys(data.data).map((key) => ({
        clickDate: key,
        count: data.data[key],
      }));

      return convertToArray;
    },

    staleTime: 5000,

    enabled: !!token,
  });
};