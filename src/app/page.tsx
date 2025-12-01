"use client";

import { Clock, MoreVertical } from "lucide-react";
import { useTasks } from "@/hooks/use-tasks";
import { Task as ApiTask } from "@/types/task";

interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: "todo" | "inProgress" | "review" | "completed";
}

function formatDate(date: Date): { dayName: string; date: string } {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const dayName = days[date.getDay()];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  
  return {
    dayName,
    date: `${day} ${month} ${year}`
  };
}

function formatDueDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    const day = date.getDate();
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const month = months[date.getMonth()];
    return `${day} ${month}`;
  } catch {
    return dateString;
  }
}

function TaskCard({ task }: { task: Task }) {
  const formattedDate = formatDueDate(task.dueDate);
  const isCompleted = task.status === "completed";

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-2.5 sm:p-3 md:p-3.5 lg:p-4 mb-2 sm:mb-3 shadow-sm">
      <div className="flex items-start justify-between mb-1.5 sm:mb-2">
        <h3 className="pr-2 flex-1 text-xs sm:text-sm md:text-base" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>{task.title}</h3>
        <button className="text-gray-400 hover:text-gray-600 flex-shrink-0">
          <MoreVertical className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
      <p className="text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2" style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#12121299' }}>
        {task.description}
      </p>
      <div className="flex items-center justify-between gap-1.5 sm:gap-2">
        <div 
          className={`flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs sm:text-sm ${
            isCompleted ? 'bg-gray-100' : ''
          }`}
          style={{ 
            fontFamily: 'Poppins', 
            fontWeight: 400,
            borderRadius: '4px',
            backgroundColor: isCompleted ? '#f3f4f6' : '#64C882'
          }}
        >
          <Clock className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isCompleted ? 'text-gray-400' : 'text-white'}`} />
          <span className={isCompleted ? 'text-gray-400' : 'text-white'}>{formattedDate}</span>
        </div>
        <div className="flex -space-x-1.5 sm:-space-x-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-5.5 md:h-5.5 lg:w-6 lg:h-6 bg-gray-300 rounded-full border-2 border-white"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function EmptyTaskCard() {
  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-5 md:p-6 lg:p-8 mb-2 sm:mb-3 flex items-center justify-center min-h-[80px] sm:min-h-[90px] md:min-h-[100px] lg:min-h-[120px]">
      <div className="text-gray-400 text-xs sm:text-sm">Empty</div>
    </div>
  );
}

function KanbanColumn({
  title,
  count,
  tasks,
  maxEmptyCards = 2,
}: {
  title: string;
  count: number;
  tasks: Task[];
  maxEmptyCards?: number;
}) {
  const emptyCardsCount = Math.max(0, maxEmptyCards - tasks.length);

  return (
    <div className="flex-1 min-w-[140px] sm:min-w-[160px] md:min-w-[180px] lg:min-w-[220px] xl:min-w-[260px] w-full sm:w-auto flex-shrink-0">
      <h2 className="text-sm sm:text-base mb-3 sm:mb-4" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>
        {title} ({count})
      </h2>
      <div className="space-y-2 sm:space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {Array.from({ length: emptyCardsCount }).map((_, index) => (
          <EmptyTaskCard key={`empty-${index}`} />
        ))}
      </div>
    </div>
  );
}

export default function MyTasks() {
  const { data: apiTasks = [], isLoading, error } = useTasks();
  const { dayName, date: dateStr } = formatDate(new Date());

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-500">Loading tasks...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-red-500">Error loading tasks. Please try again.</div>
      </div>
    );
  }

  // Map apiTasks to the local Task interface
  // Status is already normalized in api.ts (in-progress -> inProgress, to-do -> todo)
  const tasks: Task[] = apiTasks.map((apiTask: ApiTask) => ({
    id: apiTask.id,
    title: apiTask.title,
    description: apiTask.description,
    dueDate: apiTask.dueDate,
    status: apiTask.status,
  }));

  const todoTasks = tasks.filter(t => t.status === "todo");
  const inProgressTasks = tasks.filter(t => t.status === "inProgress");
  const reviewTasks = tasks.filter(t => t.status === "review");
  const completedTasks = tasks.filter(t => t.status === "completed");

  return (
    <div className="flex h-screen bg-gray-50 w-full min-w-0">
      {/* Main Content */}
      <div className="flex-1 overflow-auto p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 w-full min-w-0">
        <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-8">
          <h1 className="text-xl sm:text-2xl md:text-2.5xl lg:text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>My Tasks</h1>
          <p className="text-xs sm:text-sm">
            <span style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#64C882' }}>{dayName}</span>
            <span style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#AAAAAA' }}>, {dateStr}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5 md:gap-2.5 lg:gap-4 xl:gap-6 overflow-x-auto pb-4 w-full min-w-0" style={{ scrollbarWidth: 'thin' }}>
          <KanbanColumn
            title="To do"
            count={todoTasks.length}
            tasks={todoTasks}
            maxEmptyCards={0}
          />
          <KanbanColumn
            title="In progress"
            count={inProgressTasks.length}
            tasks={inProgressTasks}
            maxEmptyCards={1}
          />
          <KanbanColumn
            title="Review"
            count={reviewTasks.length}
            tasks={reviewTasks}
            maxEmptyCards={2}
          />
          <KanbanColumn
            title="Completed"
            count={completedTasks.length}
            tasks={completedTasks}
            maxEmptyCards={2}
          />
        </div>
      </div>
    </div>
  );
}