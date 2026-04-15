import React, { useState } from 'react';

const Tasks = () => {
    const [filter, setFilter] = useState('all');

    const tasks = [
        { id: 1, title: 'Review contract for Tech Corp merger', case: 'CAS-2024-001', priority: 'high', due: 'Dec 22, 2024', status: 'pending' },
        { id: 2, title: 'Prepare documents for Anderson hearing', case: 'CAS-2024-002', priority: 'high', due: 'Dec 23, 2024', status: 'pending' },
        { id: 3, title: 'Client meeting preparation', case: 'CAS-2024-003', priority: 'medium', due: 'Dec 24, 2024', status: 'pending' },
        { id: 4, title: 'File quarterly compliance report', case: '-', priority: 'low', due: 'Dec 28, 2024', status: 'pending' },
        { id: 5, title: 'Research case precedents', case: 'CAS-2024-002', priority: 'medium', due: 'Dec 25, 2024', status: 'in-progress' },
        { id: 6, title: 'Draft settlement proposal', case: 'CAS-2024-001', priority: 'high', due: 'Dec 26, 2024', status: 'in-progress' },
        { id: 7, title: 'Update client contact information', case: 'CAS-2024-004', priority: 'low', due: 'Dec 20, 2024', status: 'completed' },
    ];

    const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

    return (
        <div className="tasks-page">
            <div className="page-title-section">
                <h1>Tasks</h1>
                <p>Track and manage your to-do items</p>
            </div>

            <div className="dashboard-card">
                <div className="card-header">
                    <div className="filter-tabs">
                        {['all', 'pending', 'in-progress', 'completed'].map(f => (
                            <button
                                key={f}
                                className={`filter-tab ${filter === f ? 'active' : ''}`}
                                onClick={() => setFilter(f)}
                            >
                                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1).replace('-', ' ')}
                            </button>
                        ))}
                    </div>
                    <button className="btn-upload">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Add Task
                    </button>
                </div>
                <div className="card-body">
                    <div className="tasks-list">
                        {filteredTasks.map((task) => (
                            <div key={task.id} className={`task-row ${task.status}`}>
                                <div className="task-checkbox-lg">
                                    {task.status === 'completed' && (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    )}
                                </div>
                                <div className="task-details">
                                    <h3 className={task.status === 'completed' ? 'completed' : ''}>{task.title}</h3>
                                    <div className="task-row-meta">
                                        {task.case !== '-' && <span className="task-case">{task.case}</span>}
                                        <span className="task-due">Due: {task.due}</span>
                                    </div>
                                </div>
                                <span className={`task-priority ${task.priority}`}>{task.priority}</span>
                                <span className={`task-status-badge ${task.status}`}>
                                    {task.status.replace('-', ' ')}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tasks;
