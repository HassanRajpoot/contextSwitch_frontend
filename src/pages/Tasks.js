import useTasks from "../hooks/useTasks";
import TaskCard from "../components/TaskCard";
import AddTaskModal from "../components/AddTaskModal";
import SessionModal from "../components/SessionModal";

export default function Tasks() {
    const {
        tasks,
        isTaskModalOpen,
        isSessionModalOpen,
        selectedTask,
        setIsTaskModalOpen,
        setSelectedTask,
        handleAddTask,
        handleDelete,
        openEditModal,
        openSessionModal,
        closeModals
    } = useTasks();

    return (
        <div className="flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold">Manage Tasks</h1>
                <button
                    onClick={() => { setSelectedTask(null); setIsTaskModalOpen(true); }}
                    className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
                >
                    + Add Task
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onDelete={handleDelete}
                        onEdit={openEditModal}
                        onLogSession={openSessionModal}
                    />
                ))}
            </div>
            <AddTaskModal
                isOpen={isTaskModalOpen}
                onClose={closeModals}
                onAdd={handleAddTask}
                initialData={selectedTask && selectedTask.action === 'edit' ? selectedTask : null}
            />
            {selectedTask && selectedTask.action === 'session' && (
                <SessionModal
                    isOpen={isSessionModalOpen}
                    closeModal={closeModals}
                    taskId={selectedTask.id}
                />
            )}
        </div>
    );
}
