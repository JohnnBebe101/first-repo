import React, { useState, useEffect } from 'react';

// Define TypeScript interfaces
interface Task {
  id: string;
  title: string;
  description: string;
  status: 'to-do' | 'in-progress' | 'completed';
  category: string;
  createdAt: string;
  updatedAt: string;
}

interface User {
  id: string;
  email: string;
  name: string;
}

// Mock data
const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  name: 'John Doe',
};

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Complete project proposal',
    description: 'Finish writing and review the project proposal document',
    status: 'in-progress',
    category: 'Work',
    createdAt: '2023-05-15',
    updatedAt: '2023-05-16',
  },
  {
    id: '2',
    title: 'Buy groceries',
    description: 'Get milk, bread, eggs, and fruits',
    status: 'to-do',
    category: 'Personal',
    createdAt: '2023-05-16',
    updatedAt: '2023-05-16',
  },
  {
    id: '3',
    title: 'Schedule team meeting',
    description: 'Arrange meeting with team for next sprint planning',
    status: 'completed',
    category: 'Work',
    createdAt: '2023-05-10',
    updatedAt: '2023-05-14',
  },
  {
    id: '4',
    title: 'Read new book',
    description: 'Start reading the new novel by favorite author',
    status: 'to-do',
    category: 'Personal',
    createdAt: '2023-05-17',
    updatedAt: '2023-05-17',
  },
];

const Dashboard: React.FC = () => {
  // State management based on FEATURES.md requirements
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Initialize dashboard with mock data
  useEffect(() => {
    const initializeDashboard = () => {
      try {
        // Simulate API call delay
        setTimeout(() => {
          setUser(mockUser);
          setTasks(mockTasks);
          setFilteredTasks(mockTasks);
          setIsLoading(false);
        }, 500);
      } catch (err) {
        setError('Failed to load dashboard data');
        setIsLoading(false);
      }
    };

    initializeDashboard();
  }, []);

  // Apply filters based on search, status, and category
  useEffect(() => {
    let result = [...tasks];
    
    // Apply search filter
    if (searchQuery) {
      result = result.filter(task => 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        task.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply status filter
    if (selectedStatus !== 'all') {
      result = result.filter(task => task.status === selectedStatus);
    }
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      result = result.filter(task => task.category === selectedCategory);
    }
    
    setFilteredTasks(result);
  }, [searchQuery, selectedStatus, selectedCategory, tasks]);

  // Calculate task statistics
  const taskStats = {
    total: tasks.length,
    completed: tasks.filter(task => task.status === 'completed').length,
    inProgress: tasks.filter(task => task.status === 'in-progress').length,
    toDo: tasks.filter(task => task.status === 'to-do').length,
  };

  // Get unique categories for filter dropdown
  const categories = ['all', ...Array.from(new Set(tasks.map(task => task.category)))];

  // Handle task status toggle
  const handleStatusToggle = (taskId: string, newStatus: 'to-do' | 'in-progress' | 'completed') => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus, updatedAt: new Date().toISOString() } : task
      )
    );
  };

  // Render loading state
  if (isLoading) {
    return (
      <div className="dashboard-container">
        <div className="loading-skeleton">
          <div className="skeleton-header"></div>
          <div className="skeleton-stats"></div>
          <div className="skeleton-tasks"></div>
        </div>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-message">
          <h2>Error Loading Dashboard</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Dashboard Header */}
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="user-info">
          <span>Welcome, {user?.name}</span>
          <button className="logout-button">Logout</button>
        </div>
      </header>

      {/* Task Statistics */}
      <section className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <p className="stat-number">{taskStats.total}</p>
        </div>
        <div className="stat-card">
          <h3>To Do</h3>
          <p className="stat-number">{taskStats.toDo}</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number">{taskStats.inProgress}</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-number">{taskStats.completed}</p>
        </div>
      </section>

      {/* Search and Filter Controls */}
      <section className="dashboard-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-controls">
          <select 
            value={selectedStatus} 
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="status-filter"
          >
            <option value="all">All Statuses</option>
            <option value="to-do">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-filter"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Task List */}
      <section className="dashboard-tasks">
        <h2>Your Tasks</h2>
        
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found</p>
            <p className="empty-message">
              {searchQuery || selectedStatus !== 'all' || selectedCategory !== 'all' 
                ? 'Try adjusting your search or filters' 
                : 'Create your first task to get started!'}
            </p>
          </div>
        ) : (
          <div className="task-list">
            {filteredTasks.map(task => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <h3>{task.title}</h3>
                  <span className={`status-badge ${task.status}`}>
                    {task.status.replace('-', ' ')}
                  </span>
                </div>
                <p className="task-description">{task.description}</p>
                <div className="task-meta">
                  <span className="category-tag">{task.category}</span>
                  <span className="created-date">Created: {task.createdAt}</span>
                </div>
                <div className="task-actions">
                  <button 
                    className={task.status === 'to-do' ? 'active' : ''}
                    onClick={() => handleStatusToggle(task.id, 'to-do')}
                  >
                    To Do
                  </button>
                  <button 
                    className={task.status === 'in-progress' ? 'active' : ''}
                    onClick={() => handleStatusToggle(task.id, 'in-progress')}
                  >
                    In Progress
                  </button>
                  <button 
                    className={task.status === 'completed' ? 'active' : ''}
                    onClick={() => handleStatusToggle(task.id, 'completed')}
                  >
                    Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;