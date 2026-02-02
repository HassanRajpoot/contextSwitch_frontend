

export default function TaskCard({ task, onLogSession, onEdit, onDelete }) {


    return (
        <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition flex flex-col justify-between">
            <div>
                <h2 className="font-semibold text-lg">{task.title}</h2>
                <p className="text-gray-500 mt-2">{task.description}</p>
                <p className="text-gray-400 mt-1 text-sm">Focus today: {task.total_focus_time || 0} min</p>
            </div>
            <div className="mt-4 flex flex-col space-y-2">
                <button
                    onClick={() => onLogSession(task.id)}
                    className="w-full bg-indigo-100 text-indigo-600 py-2 rounded-lg hover:bg-indigo-200 transition"
                >
                    Log Session / Switch
                </button>
                <div className="flex space-x-2">
                    <button
                        onClick={() => onEdit(task)}
                        className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg hover:bg-red-200 transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
