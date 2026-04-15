import React, { useState } from 'react';

const Calendar = () => {
    const [currentMonth] = useState(new Date());

    const events = [
        { date: 25, title: 'Tech Corp Hearing', time: '10:00 AM', type: 'hearing' },
        { date: 26, title: 'Client Meeting', time: '2:00 PM', type: 'meeting' },
        { date: 28, title: 'Anderson Case Hearing', time: '9:00 AM', type: 'hearing' },
        { date: 30, title: 'Document Review Deadline', time: '5:00 PM', type: 'deadline' },
    ];

    const upcomingEvents = [
        { date: 'Dec 25, 2024', title: 'Tech Corp Hearing', time: '10:00 AM', location: 'High Court, Room 5', type: 'hearing' },
        { date: 'Dec 26, 2024', title: 'Client Meeting - Smith Industries', time: '2:00 PM', location: 'Office', type: 'meeting' },
        { date: 'Dec 28, 2024', title: 'Anderson Case Hearing', time: '9:00 AM', location: 'District Court', type: 'hearing' },
        { date: 'Dec 30, 2024', title: 'Document Review Deadline', time: '5:00 PM', location: '-', type: 'deadline' },
        { date: 'Jan 5, 2025', title: 'Smith Industries Merger Meeting', time: '11:00 AM', location: 'Client Office', type: 'meeting' },
    ];

    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const emptyDays = Array.from({ length: firstDay }, (_, i) => null);

    return (
        <div className="calendar-page">
            <div className="page-title-section">
                <h1>Calendar</h1>
                <p>View and manage your schedule</p>
            </div>

            <div className="calendar-grid">
                <div className="dashboard-card calendar-card">
                    <div className="card-header">
                        <h2>December 2024</h2>
                        <div className="calendar-nav">
                            <button className="cal-nav-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="15 18 9 12 15 6" />
                                </svg>
                            </button>
                            <button className="cal-nav-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div className="card-body">
                        <div className="calendar-week-header">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                                <div key={d} className="week-day">{d}</div>
                            ))}
                        </div>
                        <div className="calendar-days">
                            {emptyDays.map((_, i) => (
                                <div key={`empty-${i}`} className="calendar-day empty"></div>
                            ))}
                            {days.map(day => {
                                const dayEvents = events.filter(e => e.date === day);
                                const isToday = day === 22;
                                return (
                                    <div key={day} className={`calendar-day ${isToday ? 'today' : ''} ${dayEvents.length ? 'has-events' : ''}`}>
                                        <span className="day-number">{day}</span>
                                        {dayEvents.map((e, i) => (
                                            <div key={i} className={`day-event ${e.type}`}></div>
                                        ))}
                                    </div>
                                );
                            })}
                        </div>
                        <div className="calendar-legend">
                            <div className="legend-item"><span className="legend-dot hearing"></span> Hearings</div>
                            <div className="legend-item"><span className="legend-dot meeting"></span> Meetings</div>
                            <div className="legend-item"><span className="legend-dot deadline"></span> Deadlines</div>
                        </div>
                    </div>
                </div>

                <div className="dashboard-card">
                    <div className="card-header">
                        <h2>Upcoming Events</h2>
                    </div>
                    <div className="card-body">
                        {upcomingEvents.map((event, idx) => (
                            <div key={idx} className="event-item">
                                <div className={`event-type-indicator ${event.type}`}></div>
                                <div className="event-details">
                                    <div className="event-title">{event.title}</div>
                                    <div className="event-meta">
                                        <span>{event.date}</span> • <span>{event.time}</span>
                                    </div>
                                    <div className="event-location">{event.location}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Calendar;
