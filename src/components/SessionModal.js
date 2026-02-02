import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import api, { setAuthToken } from "../api/axios";

export default function SessionModal({ isOpen, closeModal, taskId }) {
    const [switch_reason, setSwitchReason] = useState("");
    const token = localStorage.getItem("accessToken");
    setAuthToken(token);

    const reasons = [
        { label: "Distracted", value: "distracted" },
        { label: "Urgent", value: "urgent" },
        { label: "Bored", value: "bored" },
        { label: "Notification", value: "notification" },
        { label: "Energy Drop", value: "energy_drop" }
    ];

    const handleSubmit = async () => {
        try {
            await api.post("sessions/", {
                task: taskId,
                switch_reason,
                start_time: new Date().toISOString()
            });
            closeModal();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={closeModal}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black bg-opacity-30" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto flex items-center justify-center p-4">
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0 scale-95"
                        enterTo="opacity-100 scale-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100 scale-100"
                        leaveTo="opacity-0 scale-95"
                    >
                        <Dialog.Panel className="bg-white rounded-2xl p-6 w-full max-w-md shadow-lg">
                            <Dialog.Title className="text-lg font-medium text-gray-900 mb-4">Why are you switching tasks?</Dialog.Title>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {reasons.map((r) => (
                                    <button
                                        key={r.value}
                                        onClick={() => setSwitchReason(r.value)}
                                        className={`px-3 py-1 rounded-full border ${switch_reason === r.value ? "bg-indigo-500 text-white" : "bg-gray-100"}`}
                                    >
                                        {r.label}
                                    </button>
                                ))}
                            </div>
                            <button
                                onClick={handleSubmit}
                                className="w-full p-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600"
                            >
                                Confirm
                            </button>
                        </Dialog.Panel>
                    </Transition.Child>
                </div>
            </Dialog>
        </Transition>
    );
}
