import { useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

const initialData = {
  todo: [
    { id: "1", text: "🎨 Design UI" },
    { id: "2", text: "⚛️ Setup React" },
  ],
  progress: [{ id: "3", text: "🧩 Create Components" }],
  done: [{ id: "4", text: "✅ Install Tailwind" }],
};

const columnStyles = {
  todo: {
    title: "To Do",
    icon: "📝",
    header: "from-red-500 to-pink-500",
    accent: "bg-red-500",
  },
  progress: {
    title: "In Progress",
    icon: "🚀",
    header: "from-yellow-400 to-orange-500",
    accent: "bg-yellow-500",
  },
  done: {
    title: "Done",
    icon: "🎉",
    header: "from-green-500 to-emerald-600",
    accent: "bg-green-500",
  },
};

export default function App() {
  const [columns, setColumns] = useState(initialData);

  const onDragEnd = ({ source, destination }) => {
    if (!destination) return;

    const sourceItems = [...columns[source.droppableId]];
    const destItems = [...columns[destination.droppableId]];
    const [removed] = sourceItems.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      sourceItems.splice(destination.index, 0, removed);

      setColumns({
        ...columns,
        [source.droppableId]: sourceItems,
      });
    } else {
      destItems.splice(destination.index, 0, removed);

      setColumns({
        ...columns,
        [source.droppableId]: sourceItems,
        [destination.droppableId]: destItems,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-white">
            📋 Kanban Board
          </h1>

          <p className="text-slate-300 mt-3">
            Organize your work with drag & drop
          </p>
        </div>

        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Object.entries(columns).map(([columnId, tasks]) => {
              const style = columnStyles[columnId];

              return (
                <div
                  key={columnId}
                  className="rounded-3xl overflow-hidden bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl"
                >
                  {/* Header */}
                  <div
                    className={`bg-gradient-to-r ${style.header} px-5 py-4 flex items-center justify-between`}
                  >
                    <h2 className="text-white font-bold text-lg flex items-center gap-2">
                      <span>{style.icon}</span>
                      {style.title}
                    </h2>

                    <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {tasks.length}
                    </span>
                  </div>

                  <Droppable droppableId={columnId}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`p-4 min-h-[420px] transition-all duration-300 ${
                          snapshot.isDraggingOver
                            ? "bg-white/10"
                            : ""
                        }`}
                      >
                        <div className="space-y-4">
                          {tasks.map((task, index) => (
                            <Draggable
                              key={task.id}
                              draggableId={task.id}
                              index={index}
                            >
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={`bg-white rounded-2xl p-4 border border-slate-200 shadow-md transition-all duration-300 cursor-grab hover:shadow-xl hover:-translate-y-1 ${
                                    snapshot.isDragging
                                      ? "rotate-2 scale-105 shadow-2xl"
                                      : ""
                                  }`}
                                >
                                  <div className="flex gap-3">
                                    <div
                                      className={`w-1 rounded-full ${style.accent}`}
                                    ></div>

                                    <div className="flex-1">
                                      <p className="font-semibold text-slate-800">
                                        {task.text}
                                      </p>

                                      <p className="text-xs text-slate-400 mt-1">
                                        Drag me anywhere
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))}

                          {provided.placeholder}

                          {tasks.length === 0 && (
                            <div className="border-2 border-dashed border-white/30 rounded-2xl py-12 text-center text-slate-300">
                              <div className="text-4xl mb-2">📥</div>

                              <p className="font-medium">
                                Drop tasks here
                              </p>

                              <p className="text-sm text-slate-400">
                                Drag a task into this column
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>

        {/* Floating Button */}
        <button className="fixed bottom-8 right-8 h-14 w-14 rounded-full bg-blue-600 text-white text-3xl shadow-xl hover:bg-blue-700 hover:scale-110 transition">
          +
        </button>
      </div>
    </div>
  );
}