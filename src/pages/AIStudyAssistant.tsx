import { useState } from 'react';
import { Send, Lightbulb, BookOpen, Brain, Zap, Target } from 'lucide-react';

interface ChatMessage {
  id: number;
  type: 'user' | 'ai';
  message: string;
  timestamp: Date;
}

const AIStudyAssistant = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      type: 'ai',
      message: 'Hello! I\'m your AI Study Assistant. I can help you understand concepts, solve problems, and prepare for exams. What would you like to study today?',
      timestamp: new Date(),
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Data Structures');

  const subjects = [
    'Data Structures',
    'Algorithms',
    'Web Development',
    'Database Management',
    'System Design',
    'Machine Learning',
  ];

  const quickPrompts = [
    { text: 'Explain Binary Search Tree', icon: '🌳' },
    { text: 'How does Hash Table work?', icon: '🔑' },
    { text: 'Merge Sort Algorithm', icon: '⚙️' },
    { text: 'REST API Best Practices', icon: '🌐' },
  ];

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const userMessage: ChatMessage = {
        id: messages.length + 1,
        type: 'user',
        message: inputValue,
        timestamp: new Date(),
      };

      setMessages([...messages, userMessage]);

      // Simulate AI response
      setTimeout(() => {
        const aiMessage: ChatMessage = {
          id: messages.length + 2,
          type: 'ai',
          message: getAIResponse(inputValue),
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMessage]);
      }, 1000);

      setInputValue('');
    }
  };

  const getAIResponse = (userInput: string): string => {
    const responses: { [key: string]: string } = {
      'explain binary search tree':
        'A Binary Search Tree (BST) is a node-based binary tree data structure with the following properties:\n\n1. The left subtree of a node contains only nodes with keys less than the node\'s key\n2. The right subtree of a node contains only nodes with keys greater than the node\'s key\n3. Both left and right subtrees must also be BSTs\n\nCommon operations: Insert O(log n), Search O(log n), Delete O(log n)\n\nWould you like to know more about implementing BST or solving problems with it?',
      'how does hash table work':
        'A Hash Table uses a hash function to map keys to array indices:\n\n1. Hash Function: Converts a key into an array index\n2. Collision Resolution: When two keys hash to same index, use chaining or open addressing\n3. Load Factor: Ratio of entries to table size; table resizes when exceeded\n\nTime Complexity:\n- Average: O(1) for insert, search, delete\n- Worst case: O(n) if many collisions\n\nApplications: Caching, Set/Map data structures, frequency counting\n\nWhat would you like to explore further?',
      'merge sort algorithm':
        'Merge Sort is a divide-and-conquer algorithm:\n\nAlgorithm:\n1. Divide: Split array into two halves\n2. Conquer: Recursively sort both halves\n3. Combine: Merge the sorted halves\n\nTime Complexity: O(n log n) in all cases\nSpace Complexity: O(n)\n\nAdvantages:\n- Guaranteed O(n log n) performance\n- Stable sorting algorithm\n- Works well for linked lists\n\nDisadvantages:\n- Requires extra space\n- Not in-place sorting\n\nWould you like code examples or a step-by-step walkthrough?',
      default:
        'Great question! Based on my knowledge of computer science and software engineering, I can provide more detailed insights. Could you provide more context about what specific aspect you\'d like to understand? I\'m here to help clarify concepts, provide examples, and guide your learning!',
    };

    const lowerInput = userInput.toLowerCase();
    for (const [key, value] of Object.entries(responses)) {
      if (lowerInput.includes(key)) {
        return value;
      }
    }
    return responses['default'];
  };

  const handleQuickPrompt = (prompt: string) => {
    setInputValue(prompt);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900">AI Study Assistant</h2>
        <p className="text-gray-500 mt-1">Get instant help with your studies powered by AI</p>
      </div>

      {/* Subject Selector */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Subject</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {subjects.map((subject) => (
            <button
              key={subject}
              onClick={() => setSelectedSubject(subject)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedSubject === subject
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {subject.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex-1 bg-white rounded-lg shadow-lg flex flex-col overflow-hidden">
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  msg.type === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-900 rounded-bl-none'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.message}</p>
                <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-indigo-100' : 'text-gray-500'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Prompts (shown when chat is short) */}
        {messages.length <= 2 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <p className="text-xs text-gray-600 uppercase font-semibold mb-3">Quick Questions</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickPrompt(prompt.text)}
                  className="text-left px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors"
                >
                  <span className="mr-2">{prompt.icon}</span>
                  <span className="text-sm text-gray-700">{prompt.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Ask me anything about your studies..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleSendMessage}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center gap-2"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Brain, title: 'Concept Clarity', desc: 'Get detailed explanations' },
          { icon: Target, title: 'Problem Solving', desc: 'Step-by-step solutions' },
          { icon: Zap, title: 'Quick Tips', desc: 'Fast insights and tricks' },
          { icon: BookOpen, title: 'Learning Path', desc: 'Structured learning guide' },
        ].map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-lg p-4 text-center hover:shadow-xl transition-shadow">
              <Icon size={28} className="text-indigo-600 mx-auto mb-2" />
              <h4 className="font-semibold text-gray-900 text-sm">{feature.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{feature.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Usage Tips */}
      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg shadow-lg p-6 border-l-4 border-purple-600">
        <div className="flex items-start gap-3">
          <Lightbulb size={24} className="text-purple-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Assistant Tips</h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Ask specific questions for better answers</li>
              <li>• Request examples and code snippets</li>
              <li>• Ask for step-by-step explanations</li>
              <li>• Get help with interview preparation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStudyAssistant;
