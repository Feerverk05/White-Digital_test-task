import { Task } from "@/types/task";

// Always use the correct API URL - ensure it's /api/v1, not /api/v
const getApiUrl = () => {
  const envUrl = process.env.NEXT_PUBLIC_API_URL;
  const defaultUrl = "https://683857ff2c55e01d184cee44.mockapi.io/api/v1";
  
  if (!envUrl) {
    return defaultUrl;
  }
  
  // Remove trailing slash and /tasks if present
  let url = envUrl.replace(/\/$/, "").replace(/\/tasks$/, "");
  
  // Fix the common mistake: replace /api/v with /api/v1
  url = url.replace(/\/api\/v(\/|$)/g, "/api/v1$1");
  
  // If URL doesn't contain /api/v1, use default
  if (!url.includes("/api/v1")) {
    return defaultUrl;
  }
  
  return url;
};

const API_URL = getApiUrl();

export async function fetchTasks(): Promise<Task[]> {
  // Ensure the URL is correct: should be /api/v1/tasks, not /api/v/tasks
  let url = `${API_URL}/tasks`;
  
  // Final safety check: replace /api/v/tasks with /api/v1/tasks
  url = url.replace(/\/api\/v\/tasks$/, "/api/v1/tasks");
  
  console.log("Fetching tasks from:", url);
  console.log("API_URL base:", API_URL);
  
  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    console.error("API Error:", response.status, response.statusText);
    console.error("Requested URL:", url);
    throw new Error(`Failed to fetch tasks: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  
  // Map API response to our Task type
  // Handle different possible field names from API
  return data.map((item: any) => {
    // Normalize status: convert API statuses to our format
    let status = item.status || "todo";
    if (status === "in-progress") {
      status = "inProgress";
    } else if (status === "to-do") {
      status = "todo";
    }
    
    return {
      id: item.id || item._id || String(Math.random()),
      title: item.title || item.name || "Untitled Task",
      description: item.description || item.desc || "",
      dueDate: item.dueDate || item.due_date || item.date || new Date().toISOString(),
      status: status as "todo" | "inProgress" | "review" | "completed",
      assignees: item.assignees || item.assignedTo || [],
    };
  });
}

