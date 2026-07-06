import { useState } from 'react';
import { Briefcase, MapPin, DollarSign, Calendar, Send, Heart, Share2, Users } from 'lucide-react';

interface Job {
  id: number;
  company: string;
  position: string;
  location: string;
  salary: string;
  jobType: 'Full-time' | 'Internship' | 'Contract';
  description: string;
  deadline: string;
  applicants: number;
  skills: string[];
  postedDate: string;
}

const PlacementPortal = () => {
  const [jobs] = useState<Job[]>([
    {
      id: 1,
      company: 'Google',
      position: 'Software Engineer',
      location: 'Bangalore',
      salary: '₹15-20 LPA',
      jobType: 'Full-time',
      description: 'Join our engineering team and build products used by millions. We are looking for talented engineers with strong DSA skills.',
      deadline: '2024-01-31',
      applicants: 245,
      skills: ['Java', 'C++', 'DSA', 'System Design', 'Database'],
      postedDate: '2024-01-08',
    },
    {
      id: 2,
      company: 'Microsoft',
      position: 'Backend Developer',
      location: 'Hyderabad',
      salary: '₹12-18 LPA',
      jobType: 'Full-time',
      description: 'Build scalable backend services and APIs. Work with cloud technologies and microservices.',
      deadline: '2024-02-15',
      applicants: 182,
      skills: ['.NET', 'Azure', 'SQL', 'API Design', 'Cloud'],
      postedDate: '2024-01-10',
    },
    {
      id: 3,
      company: 'Amazon',
      position: 'SDE Internship',
      location: 'Bangalore',
      salary: '₹3-4 LPA',
      jobType: 'Internship',
      description: '3-month internship opportunity to work on real-world problems and learn from experienced engineers.',
      deadline: '2024-01-25',
      applicants: 512,
      skills: ['Java', 'Python', 'Web Development', 'DSA'],
      postedDate: '2024-01-05',
    },
    {
      id: 4,
      company: 'Adobe',
      position: 'Frontend Engineer',
      location: 'Noida',
      salary: '₹10-15 LPA',
      jobType: 'Full-time',
      description: 'Create beautiful and responsive user interfaces. Work with React, TypeScript, and modern web technologies.',
      deadline: '2024-02-05',
      applicants: 178,
      skills: ['React', 'TypeScript', 'CSS', 'Web Design', 'JavaScript'],
      postedDate: '2024-01-08',
    },
    {
      id: 5,
      company: 'TCS',
      position: 'Data Scientist',
      location: 'Pune',
      salary: '₹8-12 LPA',
      jobType: 'Full-time',
      description: 'Analyze large datasets and build machine learning models. Work on AI/ML projects.',
      deadline: '2024-02-10',
      applicants: 134,
      skills: ['Python', 'ML', 'SQL', 'Statistics', 'Data Analysis'],
      postedDate: '2024-01-07',
    },
  ]);

  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);
  const [savedJobs, setSavedJobs] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterJobType, setFilterJobType] = useState<string>('All');

  const handleApply = (jobId: number) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
    }
  };

  const handleSave = (jobId: number) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterJobType === 'All' || job.jobType === filterJobType;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    openPositions: jobs.length,
    applied: appliedJobs.length,
    saved: savedJobs.length,
    companiesHiring: [...new Set(jobs.map(j => j.company))].length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Placement Portal</h2>
        <p className="text-gray-500 mt-1">Explore job opportunities and internships</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-indigo-600">
          <p className="text-sm text-gray-600">Open Positions</p>
          <p className="text-3xl font-bold text-indigo-600 mt-2">{stats.openPositions}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-600">
          <p className="text-sm text-gray-600">Applied</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{stats.applied}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
          <p className="text-sm text-gray-600">Saved Jobs</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{stats.saved}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-600">
          <p className="text-sm text-gray-600">Companies Hiring</p>
          <p className="text-3xl font-bold text-purple-600 mt-2">{stats.companiesHiring}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Search & Filter</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Search by company, position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={filterJobType}
            onChange={(e) => setFilterJobType(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option>All</option>
            <option>Full-time</option>
            <option>Internship</option>
            <option>Contract</option>
          </select>
        </div>
      </div>

      {/* Job Listings */}
      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow border-l-4 border-indigo-600">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase size={24} className="text-indigo-600" />
                    <h3 className="text-lg font-semibold text-gray-900">{job.position}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      job.jobType === 'Full-time' ? 'bg-green-100 text-green-700' :
                      job.jobType === 'Internship' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {job.jobType}
                    </span>
                  </div>
                  <p className="text-indigo-600 font-semibold">{job.company}</p>
                  <p className="text-gray-700 mt-2">{job.description}</p>
                </div>
              </div>

              {/* Job Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-600 uppercase font-semibold">Location</p>
                  <div className="flex items-center gap-1 mt-1 text-gray-900 font-medium">
                    <MapPin size={16} className="text-indigo-600" />
                    {job.location}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase font-semibold">Salary</p>
                  <div className="flex items-center gap-1 mt-1 text-gray-900 font-medium">
                    <DollarSign size={16} className="text-indigo-600" />
                    {job.salary}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase font-semibold">Deadline</p>
                  <div className="flex items-center gap-1 mt-1 text-gray-900 font-medium">
                    <Calendar size={16} className="text-indigo-600" />
                    {job.deadline}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-600 uppercase font-semibold">Applicants</p>
                  <div className="flex items-center gap-1 mt-1 text-gray-900 font-medium">
                    <Users size={16} className="text-indigo-600" />
                    {job.applicants}
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <p className="text-xs text-gray-600 uppercase font-semibold mb-2">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleApply(job.id)}
                  disabled={appliedJobs.includes(job.id)}
                  className={`flex items-center gap-2 flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    appliedJobs.includes(job.id)
                      ? 'bg-gray-200 text-gray-600 cursor-not-allowed'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  <Send size={18} />
                  {appliedJobs.includes(job.id) ? 'Already Applied' : 'Apply Now'}
                </button>
                <button
                  onClick={() => handleSave(job.id)}
                  className={`p-2 rounded-lg font-medium transition-all ${
                    savedJobs.includes(job.id)
                      ? 'bg-red-100 text-red-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart size={18} fill={savedJobs.includes(job.id) ? 'currentColor' : 'none'} />
                </button>
                <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                  <Share2 size={18} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-600 font-medium">No jobs found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Tips Section */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg shadow-lg p-6 border-l-4 border-indigo-600">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">💡 Tips for Success</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Update your profile with a strong resume and cover letter</span>
          </li>
          <li className="flex gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Apply early to increase your chances of getting selected</span>
          </li>
          <li className="flex gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Prepare for technical interviews and coding rounds</span>
          </li>
          <li className="flex gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Build projects and maintain a strong GitHub profile</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default PlacementPortal;
