
import { useEffect, useState } from 'react';
import api from '../api';

const useTasks = (refresh, handleChecked) => {
    const [tasks, setTasks] = useState([]);

    const getTasks = async () => {
        try {
            const response = await api.get('/task');
            setTasks(response.data);
        } catch (e) {
            console.error("Failed to fetch tasks:", e);
        }
    };

    const updateTask = async (id, checked) => {
        try {
            await api.patch(`/task/${id}`, {
                completed: checked
            });

            handleChecked();
        } catch (e) {
            console.error("Failed to update task:", e);
        }
    };

    useEffect(() => {
        getTasks();
    }, [refresh]);

    return { tasks, updateTask };
};

export default useTasks;
