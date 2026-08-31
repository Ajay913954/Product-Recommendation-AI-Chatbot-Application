import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import PastConversations from './components/PastConversations';
import FeedbackModal from './components/FeedbackModal';
import sampleData from './aiData/sampleData.json';
import sampleProductData from './aiData/sampleProductData.json';
import './App.css';

export default function App() {
  const navigate = useNavigate();

  // Theme state: 'light' | 'dark'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('soul_ai_theme') || 'light';
  });

  // Mobile sidebar state
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Current active conversation ID
  const [currentChatId, setCurrentChatId] = useState(() => {
    return localStorage.getItem('soul_ai_current_chat_id') || `chat_${Date.now()}`;
  });

  // Messages array in active chat
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('soul_ai_current_messages');
    return saved ? JSON.parse(saved) : [];
  });

  // Last product category asked (e.g. "Jeans", "T-Shirt")
  const [lastCategory, setLastCategory] = useState(() => {
    return localStorage.getItem('soul_ai_last_category') || '';
  });

  // Saved past conversations history
  const [pastConversations, setPastConversations] = useState(() => {
    const saved = localStorage.getItem('soul_ai_past_conversations');
    return saved ? JSON.parse(saved) : [];
  });

  // Feedback modal target & visibility
  const [feedbackTargetMessage, setFeedbackTargetMessage] = useState(null);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  // Toast notification
  const [toast, setToast] = useState('');

  // Apply theme attribute to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('soul_ai_theme', theme);
  }, [theme]);

  // Persist current active chat messages
  useEffect(() => {
    localStorage.setItem('soul_ai_current_messages', JSON.stringify(messages));
    localStorage.setItem('soul_ai_last_category', lastCategory);
    localStorage.setItem('soul_ai_current_chat_id', currentChatId);
  }, [messages, lastCategory, currentChatId]);

  // Persist past conversations history
  useEffect(() => {
    localStorage.setItem('soul_ai_past_conversations', JSON.stringify(pastConversations));
  }, [pastConversations]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Helper to query sampleData and sampleProductData
  const processQuery = (userQuery) => {
    // Normalize: "500-1000" → "500 - 1000" to match JSON keys
    const normalizedQuery = userQuery.trim().replace(/(\d)\s*-\s*(\d)/g, '$1 - $2');
    const queryClean = normalizedQuery.toLowerCase();

    // 1. Direct category match in sampleData.json (e.g. "Jeans", "T-Shirt")
    const categoryMatch = sampleData.find(
      (item) => item.question.trim().toLowerCase() === queryClean
    );

    if (categoryMatch) {
      setLastCategory(categoryMatch.question);
      return {
        type: 'string',
        data: categoryMatch.response,
        category: categoryMatch.question
      };
    }

    // 2. Direct product match in sampleProductData.json (e.g. "Jeans 500 - 1000")
    const productMatch = sampleProductData.find(
      (item) => item.question.trim().toLowerCase() === queryClean
    );

    if (productMatch) {
      return {
        type: 'array',
        data: productMatch.response,
        category: null
      };
    }

    // 2b. Combined match: lastCategory + normalizedQuery (e.g. lastCategory="Jeans" + "500 - 1000")
    if (lastCategory) {
      const combinedQuery = `${lastCategory} ${normalizedQuery}`.toLowerCase();
      const combinedMatch = sampleProductData.find(
        (item) => item.question.trim().toLowerCase() === combinedQuery
      );
      if (combinedMatch) {
        return {
          type: 'array',
          data: combinedMatch.response,
          category: null
        };
      }
    }

    // 3. Default fallback response — matches Cypress test expectation exactly
    return {
      type: 'string',
      data: 'Sorry, I did not understand your query!',
      category: null
    };
  };

  // Handle sending a new message
  const handleSendMessage = (text) => {
    const formattedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMessage = {
      id: `msg_user_${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: formattedTime
    };

    const aiResult = processQuery(text);

    if (aiResult.type === 'array') {
      // Create an AI message card for each item in the product suggestions array
      const aiMessages = aiResult.data.map((itemText, idx) => ({
        id: `msg_ai_${Date.now()}_${idx}`,
        sender: 'ai',
        text: itemText,
        category: aiResult.category,
        timestamp: formattedTime,
        thumbsUp: false,
        thumbsDown: false,
        rating: 0,
        feedbackText: ''
      }));

      setMessages((prev) => [...prev, userMessage, ...aiMessages]);
    } else {
      const aiMessage = {
        id: `msg_ai_${Date.now() + 1}`,
        sender: 'ai',
        text: aiResult.data,
        category: aiResult.category,
        timestamp: formattedTime,
        thumbsUp: false,
        thumbsDown: false,
        rating: 0,
        feedbackText: ''
      };

      setMessages((prev) => [...prev, userMessage, aiMessage]);
    }
  };

  // Handle budget selection
  const handleSelectBudget = (budgetRange, category) => {
    const effectiveCat = category || lastCategory;
    const combinedQuery = effectiveCat ? `${effectiveCat} ${budgetRange}` : budgetRange;
    handleSendMessage(combinedQuery);
  };

  // Update AI message state (thumbs, star rating, feedback)
  const handleUpdateMessage = (messageId, updatedProps) => {
    setMessages((prevMessages) => {
      const newMessages = prevMessages.map((msg) =>
        msg.id === messageId ? { ...msg, ...updatedProps } : msg
      );

      // Also update inside pastConversations if saved
      setPastConversations((prevPast) =>
        prevPast.map((chat) =>
          chat.id === currentChatId ? { ...chat, messages: newMessages } : chat
        )
      );

      return newMessages;
    });
  };

  // Open Feedback Modal
  const openFeedbackModal = (message) => {
    setFeedbackTargetMessage(message);
    setIsFeedbackModalOpen(true);
  };

  // Submit Feedback Modal
  const handleFeedbackSubmit = ({ rating, feedbackText }) => {
    if (feedbackTargetMessage) {
      handleUpdateMessage(feedbackTargetMessage.id, {
        rating,
        feedbackText
      });
    }
  };

  // Save current conversation session
  const handleSaveCurrentChat = () => {
    if (messages.length === 0) return;

    const formattedDate = new Date().toLocaleDateString([], {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    setPastConversations((prev) => {
      const existingIdx = prev.findIndex((c) => c.id === currentChatId);
      const chatObject = {
        id: currentChatId,
        date: formattedDate,
        messages: messages
      };

      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = chatObject;
        return updated;
      }
      return [chatObject, ...prev];
    });

    setToast('Conversation saved!');
    setTimeout(() => setToast(''), 2500);
  };

  // Start New Chat
  const handleNewChat = () => {
    if (messages.length > 0) {
      const formattedDate = new Date().toLocaleDateString([], {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
      setPastConversations((prev) => {
        const existingIdx = prev.findIndex((c) => c.id === currentChatId);
        if (existingIdx < 0) {
          return [{ id: currentChatId, date: formattedDate, messages: messages }, ...prev];
        }
        return prev;
      });
    }

    const newId = `chat_${Date.now()}`;
    setCurrentChatId(newId);
    setMessages([]);
    setLastCategory('');
    navigate('/');
  };

  // Select/load past conversation
  const handleSelectPastConversation = (chat) => {
    setCurrentChatId(chat.id);
    setMessages(chat.messages);
    navigate('/');
  };

  // Delete past conversation
  const handleDeletePastConversation = (chatId) => {
    setPastConversations((prev) => prev.filter((c) => c.id !== chatId));
    if (currentChatId === chatId) {
      const newId = `chat_${Date.now()}`;
      setCurrentChatId(newId);
      setMessages([]);
      setLastCategory('');
      navigate('/');
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        onNewChat={handleNewChat}
        theme={theme}
        toggleTheme={toggleTheme}
        isMobileOpen={isMobileOpen}
        closeMobileSidebar={() => setIsMobileOpen(false)}
      />

      <main className="main-content-panel">
        <Routes>
          <Route
            path="/"
            element={
              <ChatWindow
                messages={messages}
                onSendMessage={handleSendMessage}
                onUpdateMessage={handleUpdateMessage}
                onSelectBudget={handleSelectBudget}
                openFeedbackModal={openFeedbackModal}
                onSaveCurrentChat={handleSaveCurrentChat}
                toggleMobileSidebar={() => setIsMobileOpen((prev) => !prev)}
                theme={theme}
                toggleTheme={toggleTheme}
              />
            }
          />
          <Route
            path="/history"
            element={
              <PastConversations
                conversations={pastConversations}
                onSelectConversation={handleSelectPastConversation}
                onDeleteConversation={handleDeletePastConversation}
                onBackToChat={() => navigate('/')}
                currentMessages={messages}
              />
            }
          />
        </Routes>
      </main>

      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        onSubmit={handleFeedbackSubmit}
        initialRating={feedbackTargetMessage?.rating || 0}
        initialFeedback={feedbackTargetMessage?.feedbackText || ''}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="toast-notification">
          ✓ {toast}
        </div>
      )}
    </div>
  );
}
