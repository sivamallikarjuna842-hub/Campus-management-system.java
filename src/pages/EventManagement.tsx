import { useState } from 'react';
import { Calendar, MapPin, Users, Clock, Plus, Bell, Share2 } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: 'academic' | 'cultural' | 'sports' | 'workshop';
  attendees: number;
  image: string;
  registered: boolean;
}

const EventManagement = () => {
  const [events] = useState<Event[]>([
    {
      id: 1,
      title: 'AI & Machine Learning Seminar',
      description: 'Learn about the latest trends in AI and ML from industry experts. Interactive sessions and Q&A included.',
      date: '2024-01-20',
      time: '10:00 AM - 12:00 PM',
      location: 'Auditorium A',
      category: 'workshop',
      attendees: 245,
      image: '🤖',
      registered: true,
    },
    {
      id: 2,
      title: 'Annual Sports Day',
      description: 'Inter-class sports competition featuring cricket, badminton, basketball, and more.',
      date: '2024-01-25',
      time: '8:00 AM - 4:00 PM',
      location: 'Sports Ground',
      category: 'sports',
      attendees: 500,
      image: '⚽',
      registered: false,
    },
    {
      id: 3,
      title: 'Tech Meetup: Web3 & Blockchain',
      description: 'Explore blockchain technology, cryptocurrency, and decentralized applications with hands-on coding.',
      date: '2024-01-22',
      time: '3:00 PM - 5:00 PM',
      location: 'Lab Building, Room 301',
      category: 'workshop',
      attendees: 128,
      image: '⛓️',
      registered: true,
    },
    {
      id: 4,
      title: 'Cultural Fest 2024',
      description: 'Celebrate diverse cultures with dance performances, music, food stalls, and art exhibitions.',
      date: '2024-02-05',
      time: '5:00 PM - 10:00 PM',
      location: 'Campus Ground',
      category: 'cultural',
      attendees: 800,
      image: '🎭',
      registered: false,
    },
    {
      id: 5,
      title: 'Data Science Bootcamp',
      description: 'Intensive bootcamp covering data analysis, visualization, and machine learning applications.',
      date: '2024-01-28',
      time: '9:00 AM - 5:00 PM',
      location: 'Computer Lab',
      category: 'academic',
      attendees: 75,
      image: '📊',
      registered: true,
    },
    {
      id: 6,
      title: 'Coding Competition',
      description: '4-hour competitive programming contest. Prizes for top performers. Register now!',
      date: '2024-02-02',
      time: '10:00 AM - 2:00 PM',
      location: 'Lab Block',
      category: 'academic',
      attendees: 156,
      image: '💻',
      registered: false,
    },
  ]);

  const [filteredCategory, setFilteredCategory] = useState<string>('All');
  const [registeredEvents, setRegisteredEvents] = useState<number[]>(
    events.filter(e => e.registered).map(e => e.id)
  );

  const categories = ['All', 'academic', 'cultural', 'sports', 'workshop'];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'academic':
        return 'bg-blue-100 text-blue-700';
      case 'cultural':
        return 'bg-purple-100 text-purple-700';
      case 'sports':
        return 'bg-green-100 text-green-700';
      case 'workshop':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredEvents = filteredCategory === 'All'
    ? events
    : events.filter(event => event.category === filteredCategory);

  const handleRegister = (eventId: number) => {
    if (registeredEvents.includes(eventId)) {
      setRegisteredEvents(registeredEvents.filter(id => id !== eventId));
    } else {
      setRegisteredEvents([...registeredEvents, eventId]);
    }
  };

  const stats = {
    upcoming: events.length,
    registered: registeredEvents.length,
    categories: [...new Set(events.map(e => e.category))].length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Event Management</h2>
          <p className="text-gray-500 mt-1">Discover and register for campus events</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
          <Plus size={20} />
          Create Event
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-indigo-600">
          <p className="text-sm text-gray-600">Upcoming Events</p>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{stats.upcoming}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-600">
          <p className="text-sm text-gray-600">Registered Events</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{stats.registered}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-600">
          <p className="text-sm text-gray-600">Total Attendees</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {events.reduce((sum, e) => sum + e.attendees, 0).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Category</h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilteredCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filteredCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            {/* Event Image/Header */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-center">
              <div className="text-6xl mb-2">{event.image}</div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
                {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
              </span>
            </div>

            {/* Event Content */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{event.description}</p>

              {/* Event Details */}
              <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-3 text-gray-700 text-sm">
                  <Calendar size={18} className="text-indigo-600" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 text-sm">
                  <Clock size={18} className="text-indigo-600" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 text-sm">
                  <MapPin size={18} className="text-indigo-600" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700 text-sm">
                  <Users size={18} className="text-indigo-600" />
                  <span>{event.attendees} people interested</span>
                </div>
              </div>

              {/* Registration Status */}
              {registeredEvents.includes(event.id) && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700 font-medium">✓ You are registered for this event</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleRegister(event.id)}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    registeredEvents.includes(event.id)
                      ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {registeredEvents.includes(event.id) ? 'Unregister' : 'Register Now'}
                </button>
                <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                  <Bell size={18} />
                </button>
                <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                  <Share2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Event Timeline</h3>
        <div className="space-y-3">
          {filteredEvents
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
            .map((event, index) => (
              <div key={event.id} className="flex gap-4 pb-4 border-b border-gray-200 last:border-b-0">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-indigo-600 mt-1.5"></div>
                  {index < filteredEvents.length - 1 && <div className="w-0.5 h-12 bg-indigo-200 my-1"></div>}
                </div>
                <div className="flex-1 pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{event.title}</p>
                      <p className="text-sm text-gray-600">{event.date} at {event.time}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
                      {event.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Notifications Settings */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">📢 Stay Updated</h3>
        <p className="text-gray-700 mb-4">Enable notifications to get reminders for events you registered for</p>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
          Enable Notifications
        </button>
      </div>
    </div>
  );
};

export default EventManagement;
