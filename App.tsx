import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TaskManager from './components/TaskManager';
import { Task, ViewState, Priority, Category } from './types';
import { db } from './services/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>('dashboard');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Subscribe to Firestore updates
    try {
      const q = query(collection(db, "tasks")); // Basic query, can be ordered if indices are set up
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const fetchedTasks: Task[] = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Task));
        setTasks(fetchedTasks);
        setIsLoading(false);
      }, (error) => {
        console.error("Error fetching tasks:", error);
        setIsLoading(false);
      });

      return () => unsubscribe();
    } catch (e) {
      console.error("Firebase connection error:", e);
      setIsLoading(false);
    }
  }, []);

  const handleAddTask = async (newTaskData: Omit<Task, 'id'>) => {
    try {
      await addDoc(collection(db, "tasks"), newTaskData);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };

  const handleUpdateTask = async (updatedTask: Task) => {
    try {
      const { id, ...data } = updatedTask;
      await updateDoc(doc(db, "tasks", id), data as any);
    } catch (e) {
      console.error("Error updating document: ", e);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await deleteDoc(doc(db, "tasks", id));
    } catch (e) {
      console.error("Error deleting document: ", e);
    }
  };

  // Default mock data if DB is empty to show the user something (only for local dev if DB logic wasn't there, but here we rely on DB)
  // We can seed the DB if empty, but for now, let's just assume blank slate is fine or user adds tasks.
  // To help the user see the new format, I will render a "Add your first task" message in TaskManager if empty.

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      
      <main className="flex-1 relative overflow-hidden">
        {/* Decorative Gradients */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 h-full">
          {isLoading ? (
             <div className="h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
             </div>
          ) : activeView === 'dashboard' ? (
            <Dashboard tasks={tasks} />
          ) : (
            <TaskManager 
                tasks={tasks} 
                onAddTask={handleAddTask}
                onUpdateTask={handleUpdateTask}
                onDeleteTask={handleDeleteTask}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;