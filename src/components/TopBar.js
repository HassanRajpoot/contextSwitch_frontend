import { useState, useEffect } from "react";
import api from "../api/axios";

export default function TopBar() {
    const [activeTask, setActiveTask] = useState(null);

    useEffect(() => {
        const fetchActiveTask = async () => {
            try {
                const res = await api.get("sessions/");
                // Assuming active session has no end_time, or just showing the latest one
                const activeSession = res.data.find(s => !s.end_time);
                if (activeSession) {
                    // We might need to fetch task details if session only returns task ID
                    // But for now let's see if session includes task details. 
                    // If not, we might need a follow up call. 
                    // Assuming session serializer returns task object or title.
                    // If session returns task id:
                    if (typeof activeSession.task === 'number') {
                        const taskRes = await api.get(`tasks/${activeSession.task}/`);
                        setActiveTask(taskRes.data);
                    } else {
                        setActiveTask(activeSession.task);
                    }
                } else {
                    setActiveTask(null);
                }
            } catch (err) {
                console.log(err);
                setActiveTask(null);
            }
        };
        fetchActiveTask();
    }, []);

    return (
        <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow mb-6">
            <div>
                {activeTask ? (
                    <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-700">{activeTask.title}</span>
                        <span className="text-sm text-gray-500">{activeTask.timer || "00:00"}</span>
                    </div>
                ) : (
                    <span className="text-gray-400">No active task</span>
                )}
            </div>
            <div className="flex items-center space-x-4">
                <span className="text-gray-500">User</span>
                <div className="h-8 w-8 rounded-full bg-indigo-500 text-white flex items-center justify-center">
                    JD
                </div>
            </div>
        </div>
    );
}
