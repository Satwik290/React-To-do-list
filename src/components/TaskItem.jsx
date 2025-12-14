// TaskItem.jsx
import styles from "../css/TaskItem.module.css";

function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className={styles.taskItem}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <span
        className={`${styles.text} ${
          task.completed ? styles.completed : ""
        }`}
      >
        {task.text}
      </span>

      <button
        className={styles.deleteBtn}
        onClick={() => deleteTask(task.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TaskItem;
