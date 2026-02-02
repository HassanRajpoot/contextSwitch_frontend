import { useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import { useToast } from "../context/ToastContext";

export default function useTasks() {
    const [tasks, setTasks] = useState([]);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const { addToast } = useToast();

    const fetchTasks = useCallback(async () => {
        try {
            const res = await api.get("tasks/");
            setTasks(res.data);
        } catch (err) {
            console.error("Failed to fetch tasks", err);
            addToast("Failed to load tasks", "error");
        }
    }, [addToast]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const handleAddTask = async (taskData) => {
        try {
            if (selectedTask && selectedTask.action === 'edit') {
                await api.put(`tasks/${selectedTask.id}/`, taskData);
                addToast("Task updated successfully", "success");
            } else {
                await api.post("tasks/", taskData);
                addToast("Task created successfully", "success");
            }
            fetchTasks();
            setSelectedTask(null);
        } catch (err) {
            console.error("Failed to save task", err);
            addToast("Failed to save task", "error");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        try {
            await api.delete(`tasks/${id}/`);
            addToast("Task deleted successfully", "success");
            fetchTasks();
        } catch (err) {
            console.error("Failed to delete task", err);
            addToast("Failed to delete task", "error");
        }
    };

    const openEditModal = (task) => {
        setSelectedTask({ ...task, action: 'edit' });
        setIsTaskModalOpen(true);
    };

    const openSessionModal = (id) => {
        setSelectedTask({ id, action: 'session' });
        setIsSessionModalOpen(true);
    };

    const closeModals = () => {
        setIsTaskModalOpen(false);
        setIsSessionModalOpen(false);
        if (!isTaskModalOpen && !isSessionModalOpen) setSelectedTask(null); // Only clear if closing
    };

    return {
        tasks,
        isTaskModalOpen,
        isSessionModalOpen,
        selectedTask,
        setIsTaskModalOpen,
        setIsSessionModalOpen,
        setSelectedTask,
        handleAddTask,
        handleDelete,
        openEditModal,
        openSessionModal,
        fetchTasks,
        closeModals
    };
}
