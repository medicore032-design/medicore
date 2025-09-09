"use server";

import axios from "axios";

type HealthTopic = {
  Id: string;
  Title: string;
  URL: string;
};

// Fetches general health topics from the MyHealthfinder API
export async function getGeneralHealthTopics(): Promise<{
  topics: HealthTopic[] | null;
  error: string | null;
}> {
  try {
    const response = await axios.get(
      "https://odphp.health.gov/myhealthfinder/api/v4/itemlist.json?Type=topic"
    );
    const results = response.data.Result?.Items?.Item;

    if (!results || results.length === 0) {
      return { topics: [], error: "No health topics found from API." };
    }
    // We only need a few topics
    const limitedResults: HealthTopic[] = results.slice(0, 10).map((item: any) => ({
      Id: item.Id,
      Title: item.Title,
      URL: item.URL,
    }));

    return { topics: limitedResults, error: null };
  } catch (error) {
    console.error("Error fetching from MyHealthfinder API:", error);
    return {
      topics: null,
      error: "Failed to fetch general health advice. The API may be down.",
    };
  }
}

// Simulates fetching India-specific precautions from Firestore
export async function getIndiaSpecificPrecautions(): Promise<{
  precautions: {
    water_and_food: string[];
    general_safety: string[];
  } | null;
  error: string | null;
}> {
  try {
    // This data would typically be fetched from a Firestore collection
    const data = {
      water_and_food: [
        "Avoid tap or well water. Drink only bottled, boiled, or filtered water.",
        "Ensure that ice in drinks is made from safe water.",
        "Eat food that is cooked and served hot. Avoid raw or undercooked food.",
        "Wash your hands often with soap and water.",
        "Only eat fruits and vegetables you have washed in safe water or peeled yourself.",
      ],
      general_safety: [
        "Use insect repellent to prevent mosquito-borne illnesses like Dengue and Malaria.",
        "Be up-to-date on all routine vaccines before every trip.",
        "Avoid stray animals to prevent bites and rabies.",
      ],
    };
    return { precautions: data, error: null };
  } catch (error) {
    console.error("Error fetching India-specific precautions:", error);
    return {
      precautions: null,
      error: "Failed to load India-specific precautions.",
    };
  }
}
