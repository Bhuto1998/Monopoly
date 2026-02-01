import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Toast.module.css';

export interface ToastData {
  id: number;
  type: 'roll' | 'money' | 'property' | 'jail' | 'card' | 'system' | 'danger';
  icon: string;
  title: string;
  message: string;
  amount?: number;
  playerColor?: string;
}

interface ToastProps {
  toast: ToastData;
  onRemove: (id: number) => void;
}

function Toast({ toast, onRemove }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <motion.div
      className={`${styles.toast} ${styles[toast.type]}`}
      initial={{ opacity: 0, y: -50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      style={{ borderLeftColor: toast.playerColor }}
    >
      <span className={styles.icon}>{toast.icon}</span>
      <div className={styles.content}>
        <div className={styles.title}>{toast.title}</div>
        <div className={styles.message}>{toast.message}</div>
      </div>
      {toast.amount !== undefined && (
        <div className={`${styles.amount} ${toast.amount >= 0 ? styles.positive : styles.negative}`}>
          {toast.amount >= 0 ? '+' : ''}{toast.amount.toLocaleString()}
        </div>
      )}
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: ToastData[];
  removeToast: (id: number) => void;
}

export default function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
  return (
    <div className={styles.toastContainer}>
      <AnimatePresence>
        {toasts.map(toast => (
          <Toast key={toast.id} toast={toast} onRemove={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
}

// Toast helper functions
let toastId = 0;

export const createToast = (
  type: ToastData['type'],
  icon: string,
  title: string,
  message: string,
  amount?: number,
  playerColor?: string
): ToastData => ({
  id: ++toastId,
  type,
  icon,
  title,
  message,
  amount,
  playerColor,
});
