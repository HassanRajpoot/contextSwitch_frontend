// src/pages/Dashboard.js
import useTasks from "../hooks/useTasks";
import TaskCard from "../components/TaskCard";
import AddTaskModal from "../components/AddTaskModal";
import SessionModal from "../components/SessionModal";

export default function Dashboard() {
    const {
        tasks,
        isTaskModalOpen,
        isSessionModalOpen,
        selectedTask,
        handleAddTask,
        handleDelete,
        openEditModal,
        openSessionModal,
        closeModals
    } = useTasks();

    return (
        <div>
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
