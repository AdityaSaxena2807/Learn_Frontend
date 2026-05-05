import { useState } from "react";

function TodoList() {
  const [taskName, setTaskName] = useState("");
  const [taskList, setTaskList] = useState([]);
  const [isEdit, setisEdit] = useState(false);
  const [editId, seteditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  function addTask() {
    const newtaskId = taskList?.length
      ? taskList[taskList?.length - 1]?.taskId + 1
      : 1;
    setTaskList((prev) => [
      ...prev,
      { taskId: newtaskId, taskName: taskName, completed: false },
    ]);
    setTaskName("");
  }
  function deleteTask(taskId) {
    setTaskList((prev) => prev.filter((task) => task.taskId !== taskId));
  }
  function editTask(task) {
    seteditId(task.taskId);
    setEditValue(task.taskName);
    setisEdit(true);
  }
  function saveTask(taskId) {
    setTaskList((prev) =>
      prev.map((item) =>
        item.taskId === taskId ? { ...item, taskName: editValue } : item,
      ),
    );
    seteditId("");
    setisEdit(false);
    setEditValue("");
  }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl rounded-2xl bg-white shadow-xl p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          ToDo List
        </h1>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            type="text"
            placeholder="Write your task"
          />
          <button
            className="rounded-lg bg-blue-600 px-5 py-3 text-white font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            onClick={() => addTask()}
            disabled={!taskName}
          >
            Add Task
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pending Section */}
          <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4 shadow-sm">
            <h2 className="text-xl font-semibold text-yellow-700 mb-4">
              Pending
            </h2>

            <ul className="space-y-3">
              {taskList
                .filter((task) => task.completed == false)
                .map((task) => (
                  <li
                    key={task?.taskId}
                    className="flex items-center justify-between gap-3 rounded-lg bg-white p-3 shadow-sm border border-gray-200"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => {
                          setTaskList((prev) =>
                            prev.map((item) =>
                              item.taskId === task.taskId
                                ? { ...item, completed: !item.completed }
                                : item,
                            ),
                          );
                        }}
                        className="h-5 w-5 accent-blue-600"
                      />

                      {isEdit && editId == task?.taskId ? (
                        <input
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          type="text"
                          className="flex-1 rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                        />
                      ) : (
                        <span className="text-gray-800 font-medium">
                          {task?.taskName}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {task?.taskId !== editId ? (
                        <button
                          className="rounded-md bg-amber-500 px-3 py-2 text-sm font-medium text-white hover:bg-amber-600 transition"
                          onClick={() => editTask(task)}
                        >
                          Edit
                        </button>
                      ) : (
                        <button
                          className="rounded-md bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700 transition"
                          onClick={() => saveTask(task?.taskId)}
                        >
                          Save
                        </button>
                      )}

                      <button
                        className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 transition"
                        onClick={() => deleteTask(task?.taskId)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
            </ul>
          </div>

          {/* Completed Section */}
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 shadow-sm">
            <h2 className="text-xl font-semibold text-green-700 mb-4">
              Completed
            </h2>

            <ul className="space-y-3">
              {taskList
                .filter((task) => task.completed == true)
                .map((task) => (
                  <li
                    key={task?.taskId}
                    className="flex items-center justify-between gap-3 rounded-lg bg-white p-3 shadow-sm border border-gray-200"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => {
                          setTaskList((prev) =>
                            prev.map((item) =>
                              item.taskId === task.taskId
                                ? { ...item, completed: !item.completed }
                                : item,
                            ),
                          );
                        }}
                        className="h-5 w-5 accent-green-600"
                      />

                      {isEdit && editId == task?.taskId ? (
                        <input
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          type="text"
                          className="flex-1 rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                        />
                      ) : (
                        <span className="text-gray-500 line-through font-medium">
                          {task?.taskName}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {task?.taskId !== editId ? (
                        <button
                          className="rounded-md bg-amber-500 px-3 py-2 text-sm font-medium text-white hover:bg-amber-600 transition"
                          onClick={() => editTask(task)}
                        >
                          Edit
                        </button>
                      ) : (
                        <button
                          className="rounded-md bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700 transition"
                          onClick={() => saveTask(task?.taskId)}
                        >
                          Save
                        </button>
                      )}

                      <button
                        className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 transition"
                        onClick={() => deleteTask(task.taskId)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoList;
